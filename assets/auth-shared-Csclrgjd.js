import{e as Mo,R as In,n as Sa,d as Va,h as Ts,B as Mt,f as _s,M as rn,z as Os,a as oo}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const d of o)if(d.type==="childList")for(const r of d.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const d={};return o.integrity&&(d.integrity=o.integrity),o.referrerPolicy&&(d.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?d.credentials="include":o.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(o){if(o.ep)return;o.ep=!0;const d=a(o);fetch(o.href,d)}})();function Ns(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Xt(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",s=e instanceof Error?e.message:String(e),o=s.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||s;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:o}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(s)?"forbidden":"error",detail:o}}function wa(e,t,a){const s=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(o=>!(o.floorId!==t||s&&(!o.logicalZoneId||!s.has(o.logicalZoneId))))}function uo(e,t,a,s,o){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const d=!!t.allowedZoneIds?.length,r=new Set(wa(a,e,t).map(f=>f.id)),u=s.filter(f=>f.floorId===e&&(!d||r.has(f.deviceId))),y=new Set(u.map(f=>f.id));return{alarms:u,orders:o.filter(f=>f.floorId===e&&(!d||(f.deviceId?r.has(f.deviceId):!!(f.alarmId&&y.has(f.alarmId)))))}}function ea(e,t){const a=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),s=new Set(a.map(f=>f.id)),o=e.buildings.filter(f=>s.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),d=new Set(o.map(f=>f.id)),r=e.floors.filter(f=>d.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),u=new Set(r.map(f=>f.id)),y=e.zones.filter(f=>u.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:a,buildings:o,floors:r,zones:y}}const Us={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Vs(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function pe(e,t=16,a=""){const s=Vs(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Us[e]}</svg>`}const mo="pacom.web.spaceScope.v1";function Hs(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(mo);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let dn=Hs();function Ia(){return dn}function Ha(e){dn=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(mo,JSON.stringify(e))}catch{}return dn}function Co(){dn={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(mo)}catch{}}function St(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ao(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return t.startsWith("B")?-Math.abs(s):s}function Ws(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function Zs(e,t,a){return a==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:a==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function sa(e){const{session:t,isOpen:a,searchKeyword:s}=e,o=ea(e.tree,t.scope),d=e.placement==="content",r=d?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(o.projects.length===0)return`${r}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const u=e.maxGranularity??"floor",y=new Set(e.alarmFloorIds),f=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,m=E=>t.scope.allowedFloorIds.includes(E),b=o.floors.filter(E=>m(E.id)),S=f||o.projects.length<=1&&o.buildings.length<=1&&b.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",k=S==="multi-project"&&u!=="project",$=o.projects.length>0,I=S!=="floors-only"&&u!=="project",v=u==="project"&&o.projects.length<=1||S==="floors-only"&&b.length===0,c=Zs(e.scope??dn,o,u),q=c.level==="all-projects"?null:o.projects.find(E=>E.id===c.projectId)??o.projects[0],Y=c.level==="building"||c.level==="floor"?o.buildings.find(E=>E.id===c.buildingId):null,J=c.level==="floor"?o.floors.find(E=>E.id===c.floorId):null,le=[];if(c.level==="all-projects")le.push(`全部项目（${o.projects.length}）`);else if(c.level==="project")le.push(St(q?.name??"请选择项目"));else if(c.level==="building")q&&le.push(`<span class="pacom-path-muted">${St(q.name)}</span>`),le.push(St(Y?.name??"请选择楼宇"));else{q&&S!=="floors-only"&&le.push(`<span class="pacom-path-muted">${St(q.name)}</span>`),Y&&I&&le.push(`<span class="pacom-path-muted">${St(Y.name)}</span>`);const E=!I&&Y?`${Y.name} ${J?.name??"请选择楼层"}`:J?.name??"请选择楼层";le.push(St(E))}const D='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',ae=[q?.name,Y?.name,J?.name].filter(Boolean).join(" / ")||"全部项目",we=v?`<span class="pacom-path-trigger is-static" tabindex="-1">${le.join(D)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${a}" aria-haspopup="dialog" aria-label="查看范围，${St(ae)}" title="${St(ae)}">
        <span>${le.join(D)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${pe("chevron-down",d?16:12)}</span>
      </button>`;if(!a||v)return`${r}<div class="pacom-path-wrap">${we}</div>`;const R=s.trim().toLowerCase(),ye=c.level==="all-projects"?o.projects[0]?.id??"":c.projectId,fe=c.level==="building"||c.level==="floor"?c.buildingId:o.buildings.find(E=>E.projectId===ye)?.id??"",xe=E=>o.projects.find(W=>W.id===E)?.name??"",Ee=E=>{const W=o.buildings.find(X=>X.id===E);return W?`${xe(W.projectId)} / ${W.name}`:""},ze=o.projects.filter(E=>!R||E.name.toLowerCase().includes(R)),Re=o.buildings.filter(E=>R?Ee(E.id).toLowerCase().includes(R):E.projectId===ye),Pe=o.floors.filter(E=>R?`${Ee(E.buildingId)} / ${E.name}`.toLowerCase().includes(R):E.buildingId===fe).sort((E,W)=>Ao(W.name)-Ao(E.name)),Ce=u==="project"||o.projects.length>1,me=u!=="project"&&$,j=u==="floor";return`
    ${r}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${we}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${pe("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${St(s)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${pe("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Ce?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${k?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${o.projects.length}）</span>
                        ${c.level==="all-projects"?pe("check",14):""}
                      </button>`:""}
                ${ze.map(E=>{const W=c.level==="project"&&c.projectId===E.id;return`<button type="button" class="pacom-space-pop-item ${W?"is-active":""}" data-global-space-pick="project:${St(E.id)}">
                      <span>${St(E.name)}</span>
                      ${W?pe("check",14):pe("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${me?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${St(o.projects.find(E=>E.id===ye)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${St(ye)}">
                  <span>整个项目</span>
                  ${c.level==="project"?pe("check",14):""}
                </button>
                ${Re.map(E=>{const W=c.level==="building"&&c.buildingId===E.id;return`<button type="button" class="pacom-space-pop-item ${W?"is-active":""}" data-global-space-pick="building:${St(E.projectId)}:${St(E.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${St(R?Ee(E.id):E.name)}</span>
                        ${b.some(X=>X.buildingId===E.id&&y.has(X.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${W?pe("check",14):pe("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${j?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${St(o.buildings.find(E=>E.id===fe)?.name??"楼宇")} ｜ 楼层</div>
                ${I&&fe?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===fe?"is-active":""}" data-global-space-pick="building:${St(ye)}:${St(fe)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===fe?pe("check",14):""}
                      </button>`:""}
                ${Pe.map(E=>{const W=m(E.id),X=c.level==="floor"&&c.floorId===E.id,ve=y.has(E.id);return`<button type="button" class="pacom-space-pop-item ${X?"is-active":""}" ${W?"":"disabled"} aria-current="${X}" data-global-space-pick="floor:${St(o.buildings.find(Te=>Te.id===E.buildingId)?.projectId)}:${St(E.buildingId)}:${St(E.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${St(R?`${Ee(E.buildingId)} / ${E.name}`:E.name)}</span>
                        ${ve?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${X?pe("check",14):W?E.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function Wa(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(o=>{o.addEventListener("click",d=>{d.stopPropagation(),t.onToggle()})});const a=e.querySelector("[data-global-space-search]"),s=e.querySelector('[data-role="global-space-pop"]');s?.addEventListener("keydown",o=>{if(o.key==="Escape"){o.preventDefault(),o.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(o.key)||o.target===a&&(o.key==="Home"||o.key==="End"))return;const d=Array.from(s.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!d.length)return;o.preventDefault();const r=d.indexOf(document.activeElement);let u=Math.min(r+1,d.length-1);o.key==="ArrowUp"&&(u=r<0?d.length-1:Math.max(0,r-1)),o.key==="Home"&&(u=0),o.key==="End"&&(u=d.length-1),d[u]?.focus()}),a?.addEventListener("input",o=>{t.onSearch(o.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(o=>{o.addEventListener("click",d=>{d.stopPropagation();const r=o.dataset.globalSpacePick;if(!r)return;const u=Ha(Ws(r));t.onPick(u)})})}function Gs(e){const t=new Map,a=2e3,s=()=>t.clear(),o=(r,u)=>{const y=t.get(r);if(y&&y.expiresAt>Date.now())return y.promise;const f={promise:u(),expiresAt:1/0};return t.set(r,f),f.promise.then(()=>{f.expiresAt=Date.now()+a},()=>{t.get(r)===f&&t.delete(r)}),f.promise};return{adapter:new Proxy(e,{get(r,u,y){if(u==="subscribeFloorEvents")return(m,b)=>r.subscribeFloorEvents(m,S=>((S.type==="telemetry.updated"||S.type==="device.connectivity")&&t.delete(`getFloorDevices:${m}`),S.type==="alarm.changed"&&(t.delete(`listAlarms:${m}`),t.delete(`listWorkOrders:${m}`)),b(S)));if(u==="getSpatialTree")return()=>o("getSpatialTree",()=>r.getSpatialTree());if(u==="getFloorDevices")return m=>o(`getFloorDevices:${m}`,()=>r.getFloorDevices(m));if(u==="listAlarms")return m=>o(`listAlarms:${m}`,()=>r.listAlarms(m));if(u==="listWorkOrders")return m=>o(`listWorkOrders:${m}`,()=>r.listWorkOrders(m));const f=Reflect.get(r,u,y);if(typeof f=="function"){const m=String(u),b=m.startsWith("get")||m.startsWith("list")||m.startsWith("subscribe")||m.startsWith("preview");return(...S)=>(b||s(),f.apply(r,S))}return f}}),clear:s}}const Xn=["org_admin","project_admin","operator","space_user"],Ks=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function Ge(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Jn(e){return e?e.slice(0,16).replace("T"," "):"—"}function kn(e){return e==="deployment"?"系统部署":"运行设置"}async function Ys(e,t,a,s,o){const d=a.scope.canManageMembers,r=a.scope.canGrantOverride,u=a.scope.canViewAuditLogs,y=r||a.role==="operator",f=a.role!=="space_user";let m="profile";const b=t.mode==="live";let S=[],k=[],$=[],I={state:"loaded"},v={state:"loaded"},c={state:"loaded"};function q(V,P){const{status:H,detail:ie}=Xt(V);return H==="forbidden"?{state:"forbidden",message:`无权查看${P}（403）`}:{state:"error",message:`${P}加载失败：${ie}`}}let Y="",J="all",le="all",D="all",ae=!1,we=!1,R="",ye=a.displayName,fe=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",xe=b?"":"138-0013-8072",Ee="",ze="";const Re={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Pe(V){const[P,H,ie,Be]=await Promise.allSettled([V?t.getSession():Promise.resolve(null),f?t.listOrgMembers():Promise.resolve([]),y?t.listOverrides():Promise.resolve([]),u?t.listAuditLogs():Promise.resolve([])]);H.status==="fulfilled"?(S=H.value,I={state:"loaded"}):(S=[],I=q(H.reason,"成员列表")),ie.status==="fulfilled"?(k=ie.value,v={state:"loaded"}):(k=[],v=q(ie.reason,"限时提权记录")),Be.status==="fulfilled"?($=Be.value,c={state:"loaded"}):($=[],c=q(Be.reason,"审计日志")),V&&P.status==="fulfilled"&&P.value&&(a=P.value,s(P.value))}async function Ce(){await Pe(!0),K()}await Pe(!1);function me(){const V=["profile"];return f&&V.push("members","roles"),y&&V.push("overrides"),u&&V.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${V.map(P=>{const H=Re[P],ie=P==="overrides"?k.filter(Be=>Be.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${m===P}" data-anav="${P}">
                  ${pe(H.icon,16)}
                  <span>${H.label}</span>
                  ${ie>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ie}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function j(){return m==="members"&&d?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':m==="overrides"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':m==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function E(){const V=a.scope.activeOverrides.filter(H=>H.status==="active"),P=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${Ge(a.roleLabel)}</span>
        </div>
        ${b?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${Ge(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${Ge(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${Ge(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${Ge(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${Ge(ye)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${Ge(fe)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${Ge(xe)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${Ge(P)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${Ge(Mo[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${Ge(a.roleLabel)}</span>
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
          ${V.length>0?V.map(H=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${Ge(kn(H.module))}（${H.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${Ge(H.approvedBy)} ｜ 到期时间：${Ge(Jn(H.expiresAt))} ｜ 事由：${Ge(H.reason)}</span>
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
    `}function W(){if(I.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${Ge(I.message??"成员列表加载失败")}</div>`;const V=Y.trim().toLowerCase(),P=S.filter(H=>J!=="all"&&H.role!==J?!1:V?`${H.displayName} ${H.email} ${H.roleLabel} ${H.scopeSummary}`.toLowerCase().includes(V):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${Ge(Y)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${J==="all"?"selected":""}>全部角色（${S.length}）</option>
            ${Xn.map(H=>`<option value="${H}" ${J===H?"selected":""}>${Ge(In[H])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${P.length} / ${S.length} 人</span>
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
              ${P.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':P.map(H=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${Ge(H.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${Ge(H.displayName)}</div>
                                ${d?`<div class="pacom-row-sub">${Ge(H.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${H.role==="org_admin"||H.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${Ge(H.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${Ge(H.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${H.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${H.status==="active"?"正常":H.status==="invited"?"邀请中":"已停用"}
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
          ${Xn.map(V=>{const P=S.filter(H=>H.role===V).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${Ge(In[V])}</span>
                  <span class="pacom-setting-desc">${Ge(Mo[V])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${P} 人</span>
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
                ${Ks.map(V=>`
                  <tr>
                    <td><strong style="font-weight:450;">${Ge(V.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${V.org_admin.tone}">${Ge(V.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.project_admin.tone}">${Ge(V.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.operator.tone}">${Ge(V.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.space_user.tone}">${Ge(V.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ve(){return v.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${Ge(v.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${k.filter(P=>P.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${k.length===0?`<tr><td colspan="${r?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${r?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:k.map(P=>`
                          <tr>
                            <td><strong style="font-weight:450;">${Ge(P.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${Ge(kn(P.module))}</span></td>
                            <td>
                              <div>${P.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${Ge(Jn(P.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${Ge(P.approvedBy)}</div>
                              <div class="pacom-row-sub">${Ge(P.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${P.status==="active"?"pacom-badge--online":P.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${P.status==="active"?"生效中":P.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${r?`<td style="text-align:right;">
                                    ${P.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${Ge(P.id)}">提前收回</button>`:`<span class="pacom-row-sub">${P.revokedBy?`${Ge(P.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Te(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${Ge(c.message??"审计日志加载失败")}</div>`;const V=$.filter(P=>{if(le==="success"&&P.result!=="success"||le==="denied"&&P.result==="success")return!1;if(D!=="all"){const H=`${P.action} ${P.target}`.toLowerCase();if(D==="control"&&!H.includes("control")&&!H.includes("scene")||D==="alarm"&&!H.includes("alarm")&&!H.includes("work")||D==="deploy"&&!H.includes("deploy")&&!H.includes("plan")&&!H.includes("hardware")&&!H.includes("project")&&!H.includes("building")&&!H.includes("floor")&&!H.includes("zone")||D==="settings"&&!H.includes("settings")||D==="override"&&!H.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${D==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${D==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${D==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${D==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${D==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${D==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${le==="all"}" data-audit-filter="all">全部（${$.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${le==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${le==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${V.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':V.map(P=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${Ge(P.action)}</div>
                            ${P.detail?`<div class="pacom-row-sub">${Ge(P.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${Ge(P.target)}</code></td>
                          <td>
                            <div>${Ge(P.actor)}</div>
                            <div class="pacom-row-sub">${Ge(In[P.role]??P.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${Ge(Jn(P.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${P.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${P.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function _e(){const V=[];if(ae&&d){const P=a.role==="org_admin"?Xn:["project_admin","operator","space_user"];V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${R?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ge(R)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${P.map(H=>`<option value="${H}" ${H==="space_user"?"selected":""}>${Ge(In[H])}</option>`).join("")}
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
        </div>`)}if(we&&r){const P=S.filter(H=>H.role==="operator");V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${R?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ge(R)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${P.length===0?'<option value="">暂无运营人员</option>':P.map(H=>`<option value="${Ge(H.userId)}">${Ge(H.displayName)}（${Ge(H.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${Ge(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${P.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return V.join("")}function K(){const V=Re[m],P=j();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${Ge(a.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${me()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${P?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${V.label}</h2>
                  <p class="pacom-unified-subtitle">${V.subtitle}</p>
                </div>
                ${P?`<div class="pacom-unified-head-actions">${P}</div>`:""}
              </div>
              ${Ee?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${Ge(Ee)}</span></div>`:""}
              ${ze?`<div class="pacom-alert-banner">${Ge(ze)}</div>`:""}
              ${m==="profile"?E():m==="members"?W():m==="roles"?X():m==="overrides"?ve():Te()}
            </div>
          </div>
        </div>
      </div>
      ${_e()}
    `,se()}function se(){e.querySelectorAll("[data-anav]").forEach(P=>{P.addEventListener("click",()=>{m=P.dataset.anav??"profile",Ee="",ze="",K()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",P=>{P.preventDefault();const H=new FormData(P.currentTarget);ye=String(H.get("displayName")??"").trim()||a.displayName,fe=String(H.get("jobTitle")??"").trim()||fe,xe=String(H.get("phone")??"").trim()||xe,Ee=`已保存个人资料：${ye}（${fe}）｜ ${xe}`,K()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{o()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ae=!0,we=!1,R="",K()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{we=!0,ae=!1,R="",K()}),e.querySelectorAll("[data-close-modals]").forEach(P=>{P.addEventListener("click",()=>{ae=!1,we=!1,R="",K()})}),e.querySelectorAll("[data-modal-scrim]").forEach(P=>{P.addEventListener("click",H=>{H.target===P&&(ae=!1,we=!1,R="",K())})}),e.querySelector("[data-member-search]")?.addEventListener("input",P=>{const H=P.currentTarget,ie=H.selectionStart??H.value.length;Y=H.value,K();const Be=e.querySelector("[data-member-search]");Be&&(Be.focus(),Be.setSelectionRange(ie,ie))}),e.querySelector("[data-role-filter]")?.addEventListener("change",P=>{J=P.currentTarget.value,K()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async P=>{P.preventDefault(),R="",ze="";const H=P.currentTarget;if(H.inert)return;const ie=new FormData(H);H.inert=!0;try{const Be=await t.inviteOrgMember(String(ie.get("email")??""),String(ie.get("role")));ae=!1,R="",Ee=`已向 ${Be.email} 发送「${Be.roleLabel}」邀请。`,await Ce()}catch(Be){if(R=Be instanceof Error?Be.message:String(Be),H.isConnected){const ot=H.querySelector('[data-role="account-modal-error"]'),Se=ot??document.createElement("div");Se.className="pacom-alert-banner",Se.setAttribute("role","alert"),Se.setAttribute("data-role","account-modal-error"),Se.textContent=R,ot||H.querySelector(".dep-modal-body")?.prepend(Se)}}finally{H.inert=!1,R&&H.isConnected&&H.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async P=>{P.preventDefault(),R="",ze="";const H=P.currentTarget;if(H.inert)return;const ie=new FormData(H);H.inert=!0;try{const Be=await t.grantOverride({targetUserId:String(ie.get("targetUserId")??""),module:String(ie.get("module")??"deployment"),durationHours:Number(ie.get("durationHours")??8),reason:String(ie.get("reason")??"")});we=!1,R="",Ee=`已为「${Be.targetUserName}」开启「${kn(Be.module)}」${Be.durationHours} 小时限时修改权，到期自动收回。`,await Ce()}catch(Be){if(R=Be instanceof Error?Be.message:String(Be),H.isConnected){const ot=H.querySelector('[data-role="account-modal-error"]'),Se=ot??document.createElement("div");Se.className="pacom-alert-banner",Se.setAttribute("role","alert"),Se.setAttribute("data-role","account-modal-error"),Se.textContent=R,ot||H.querySelector(".dep-modal-body")?.prepend(Se)}}finally{H.inert=!1,R&&H.isConnected&&H.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(P=>{P.addEventListener("click",async()=>{const H=P.dataset.revokeOverride;if(H){ze="";try{const ie=await t.revokeOverride(H);Ee=`已提前收回「${ie.targetUserName}」的「${kn(ie.module)}」限时修改权。`,await Ce()}catch(ie){ze=ie instanceof Error?ie.message:String(ie),K()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(P=>{P.addEventListener("click",()=>{le=P.dataset.auditFilter??"all",K()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",P=>{D=P.currentTarget.value??"all",K()})}K()}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const ha={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Xs={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Js={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Qs(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function el(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Qn(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function tl(e,t,a){const s=new URLSearchParams(window.location.hash.split("?")[1]??""),o=s.get("alarm"),d=s.get("wo"),r=a.scope.canManageAlarms;let u=ea(await t.getSpatialTree(),a.scope);function y(V){return V.level==="floor"?u.floors.some(P=>P.id===V.floorId)?V:{level:"all-projects"}:V.level==="building"?u.buildings.some(P=>P.id===V.buildingId)?V:{level:"all-projects"}:V.level==="project"?u.projects.some(P=>P.id===V.projectId)?V:{level:"all-projects"}:{level:"all-projects"}}let f=y(Ia()),m=!1,b="",S=[],k=[],$=[],I=d?"workorders":"alarms",v="all",c="all",q="all",Y="impact",J=!1,le="",D=o,ae=d,we=null,R=null,ye="resolved";const fe=new Set,xe=new Map,Ee=new Map,ze=new Map,Re=new Map;let Pe=0,Ce="loaded",me="loaded",j=[],E="",W="";function X(V){if(V.level==="floor")return u.floors.some(P=>P.id===V.floorId)?[V.floorId]:[];if(V.level==="building")return u.buildings.some(P=>P.id===V.buildingId)?u.floors.filter(P=>P.buildingId===V.buildingId).map(P=>P.id):[];if(V.level==="project"){if(!u.projects.some(H=>H.id===V.projectId))return[];const P=new Set(u.buildings.filter(H=>H.projectId===V.projectId).map(H=>H.id));return u.floors.filter(H=>P.has(H.buildingId)).map(H=>H.id)}return u.floors.map(P=>P.id)}function ve(V){const P=Re.get(V.id);if(P)return P;const H=V.id.match(/(\d+)$/),ie=`WO-2026-${H?H[1]:V.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Be={estCost:"¥ 450",actualCost:V.status==="closed"?"¥ 380":"--",cmmsNo:ie,assigneeGroup:"暖通运维组",tasks:[{id:`${V.id}-t1`,label:"核查设备供电与现场指示灯状态",done:V.status!=="open"},{id:`${V.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:V.status==="resolved"||V.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:V.createdAt?V.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ie}）`}]};return Re.set(V.id,Be),Be}async function Te(){const V=++Pe,P=X(f);if(Ce="loaded",me="loaded",j=[],P.length===0){S=[],k=[],$=[],fe.clear(),se();return}const H=[],ie=[],Be=[],ot=[];let Se=0,Je=0,Me=0,Ae=0,re=0,C=0;for(let Q=0;Q<P.length;Q+=4){const de=await Promise.all(P.slice(Q,Q+4).map(async ne=>{const[qe,Ye,De]=await Promise.allSettled([t.listAlarms(ne),t.listWorkOrders(ne),t.getFloorDevices(ne)]);return{fid:ne,aRes:qe,wRes:Ye,dRes:De}}));if(V!==Pe)return;for(const{fid:ne,aRes:qe,wRes:Ye,dRes:De}of de){const _=u.floors.find(G=>G.id===ne),g=[(_?u.buildings.find(G=>G.id===_.buildingId):void 0)?.name,_?.name].filter(Boolean).join(" ")||ne,z=uo(ne,a.scope,De.status==="fulfilled"?De.value:[],qe.status==="fulfilled"?qe.value:[],Ye.status==="fulfilled"?Ye.value:[]);if(a.scope.allowedZoneIds?.length&&De.status==="rejected"){const G=Xt(De.reason);G.status==="forbidden"?(Je++,re++):(Me++,C++),ot.push(`${g} 无法核实功能区的设备范围：${G.detail}`);continue}if(qe.status==="fulfilled")Se+=1,H.push(...z.alarms);else{const G=Xt(qe.reason);G.status==="forbidden"?Je+=1:Me+=1,ot.push(`${g} 告警：${G.status==="forbidden"?"无权查看（403）":G.detail}`)}if(Ye.status==="fulfilled")Ae+=1,ie.push(...z.orders);else{const G=Xt(Ye.reason);G.status==="forbidden"?re+=1:C+=1,ot.push(`${g} 工单：${G.status==="forbidden"?"无权查看（403）":G.detail}`)}if(De.status==="fulfilled")Be.push(...wa(De.value,ne,a.scope));else{const G=Xt(De.reason);ot.push(`${g} 设备资料：${G.status==="forbidden"?"无权查看（403）":G.detail}`)}}}if(V!==Pe)return;S=H,k=ie,$=Be,j=ot,Ce=Je+Me===0?"loaded":Se>0?"partial":Me===0?"forbidden":"error",me=re+C===0?"loaded":Ae>0?"partial":C===0?"forbidden":"error";const x=new Set(S.filter(Q=>Q.status==="active"&&!xe.has(Q.id)).map(Q=>Q.id));for(const Q of Array.from(fe))x.has(Q)||fe.delete(Q);k.forEach(Q=>ve(Q)),se()}function _e(V){if(!V)return{name:"楼层通用",zone:"当前范围",dev:null};const P=$.find(Be=>Be.id===V)??null;if(!P)return{name:V,zone:"当前范围",dev:null};const H=P.logicalZoneId?u.zones.find(Be=>Be.id===P.logicalZoneId)?.name??Js[P.logicalZoneId]:void 0,ie=u.floors.find(Be=>Be.id===P.floorId)?.name??"当前楼层";return{name:P.name,zone:H??ie,dev:P}}async function K(V){const P=_e(V.deviceId).dev;if(!P){ze.set(V.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${V.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),D=V.id,se();return}if(P.connectivity==="offline"){ze.set(V.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${P.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),D=V.id,se();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){ze.set(V.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),D=V.id,se();return}try{const H=await t.runDeploymentDiagnostic({requestId:`ftt-alm-${V.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:P.projectId,floorId:P.floorId,objectId:P.id,deviceIds:[P.id]}),ie=H.results.find(ot=>ot.targetId===P.id),Be=ie?.status==="confirmed";ze.set(V.id,{verdict:Be?"pass":"fail",summary:Be?`自检通过（PASS）：「${P.name}」已收到网关诊断确认回执（${H.requestId}）。`:`自检未通过（FAIL）：「${P.name}」诊断状态 ${ie?.status??"failed"}（${ie?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${H.requestId}（模式：${H.mode}）`,`2. 设备回执状态：${ie?.status??"failed"}${ie?.message?` ｜ ${ie.message}`:""}`]})}catch(H){ze.set(V.id,{verdict:"fail",summary:`单机自检请求失败：${H instanceof Error?H.message:String(H)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}D=V.id,se()}function se(){const V=S.filter(C=>C.status==="active"&&!xe.has(C.id)),P=k.filter(C=>!ve(C).cancelled&&(C.status==="open"||C.status==="assigned"||C.status==="in_progress")),H=S.filter(C=>C.status!=="active").length+Ee.size,ie=0,Be=xe.size,ot=le.trim().toLowerCase(),Se=S.filter(C=>{const x=xe.has(C.id);if(v==="snoozed"){if(!x)return!1}else if(v==="active"){if(C.status!=="active"||x)return!1}else if(v==="acknowledged"){if(C.status!=="acknowledged")return!1}else if(x)return!1;if(q!=="all"&&C.severity!==q)return!1;if(!ot)return!0;const Q=_e(C.deviceId);return`${C.title} ${C.message} ${Q.name} ${Q.zone} ${C.deviceId}`.toLowerCase().includes(ot)}),Je=new Map;for(const C of Se){const x=_e(C.deviceId),Q=x.dev?.hardwareBinding?.gatewayId,de=Q?$.find(De=>De.id===Q&&De.floorId===C.floorId):void 0,ne=J?Q?`gw:${C.projectId}:${C.floorId}:${Q}`:`dev:${C.projectId}:${C.floorId}:${C.deviceId}`:C.id,qe=Q?`根因网关：${de?.name??Q}`:`根因设备：${x.name}`,Ye=Je.get(ne)??{rootLabel:qe,items:[]};Ye.items.push(C),Je.set(ne,Ye)}const Me=Array.from(Je.values());Y==="impact"&&Me.sort((C,x)=>Qn(x.items[0]).costYuan-Qn(C.items[0]).costYuan);const Ae=k.filter(C=>{const x=ve(C);if(c==="cancelled"){if(!x.cancelled)return!1}else if(x.cancelled||c==="open"&&(C.status==="resolved"||C.status==="closed")||c==="resolved"&&C.status!=="resolved"||c==="closed"&&C.status!=="closed")return!1;if(!ot)return!0;const Q=_e(C.deviceId);return`${C.title} ${C.description} ${C.id} ${x.cmmsNo} ${Q.name}`.toLowerCase().includes(ot)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${sa({tree:u,session:a,scope:f,alarmFloorIds:V.map(C=>C.floorId),isOpen:m,searchKeyword:b})}
            </div>

            <div class="pacom-header-meta">
              ${I==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${J}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${pe("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="alarms"}" data-main-tab="alarms">实时告警${Ce==="loaded"?`（${S.length-Be}）`:Ce==="partial"?`（${S.length-Be}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="workorders"}" data-main-tab="workorders">运维工单${me==="loaded"?`（${k.length}）`:me==="partial"?`（${k.length}·不完整）`:"（读取异常）"}</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&v==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Ce==="forbidden"?"无权查看":Ce==="error"?"加载失败":`${V.length}<span class="pacom-kpi-unit">条${Ce==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${me==="forbidden"?"无权查看":me==="error"?"加载失败":`${P.length}<span class="pacom-kpi-unit">单${me==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&v==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${Ce==="loaded"||Ce==="partial"?`${H}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${Ce==="loaded"?`${ie}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${E?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(E)}</span></div>`:""}
          ${j.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Ce==="partial"||me==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(j.slice(0,3).join("；"))}${j.length>3?` 等 ${j.length} 项`:""}</div>`:""}
          ${W?`<div class="pacom-alert-banner">${n(W)}</div>`:""}

          ${I==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(le)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${q==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${q==="critical"?"selected":""}>严重</option>
                      <option value="major" ${q==="major"?"selected":""}>重要</option>
                      <option value="minor" ${q==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${Y==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${Y==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${v==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${v==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${v==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${v==="snoozed"}" data-status-pill="snoozed">已忽略（${Be}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${fe.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${fe.size}）</button>`:""}
                    <span class="pacom-row-sub">${Ce==="forbidden"?"无权查看":Ce==="error"?"加载失败":`共 ${Me.length} 项${Ce==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Ce==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Ce==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':X(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Me.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Me.map(C=>{const x=C.items[0],Q=Xs[x.severity]??{label:x.severity,cls:"pacom-badge--neutral"},de=_e(x.deviceId),ne=el(x),qe=Qn(x),Ye=D===x.id,De=xe.get(x.id),_=!!De,T=fe.has(x.id),g=ze.get(x.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(x.id)}" data-check-alarm="${n(x.id)}" ${T?"checked":""} ${!r||x.status!=="active"||_?"disabled":""} aria-label="选择 ${n(x.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${Q.cls}">${n(Q.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(x.title)}</span>
                                      ${J?`<span class="pacom-badge pacom-badge--accent">${n(C.rootLabel)}${C.items.length>1?` ｜ 影响 ${C.items.length} 项`:""}</span>`:""}
                                      ${g?`<span class="pacom-badge ${g.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(g.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(x.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(de.name)}</div>
                                    <div class="pacom-row-sub">${n(de.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${n(qe.costLabel)}</div>
                                    <div class="pacom-row-sub">${n(qe.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(ne.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${ne.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(ne.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${_?"pacom-badge--neutral":x.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${_?`忽略 ${n(De?.duration)}`:x.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${_?`<button class="pacom-btn" data-unsnooze="${n(x.id)}" ${r?"":"disabled"}>恢复监控</button>`:`
                                            ${x.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(x.id)}" ${r?"":"disabled"}>标记已处置</button>`:""}
                                            ${x.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(x.id)}" ${r?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(x.id)}">${Ye?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ye?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(Qs(x))}
                                            </div>
                                            ${De?`<div class="pacom-info-banner">忽略周期：${n(De.duration)} ｜ 原因备注：${n(De.reason)}</div>`:""}
                                            ${g?`
                                                <div class="pacom-banner ${g.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(g.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${g.steps.map(z=>`<span>${n(z)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(x.id)}</code> ｜ 设备编号 <code>${n(x.deviceId)}</code> ｜ 关联工单 ${n(x.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(x.id)}">单机自检（FTT）</button>
                                              ${!_&&x.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(x.id)}" ${r?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(x.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(x.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${we===x.id?`
                                                <form data-snooze-form="${n(x.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const C=ae?k.find(x=>x.id===ae)??null:null;if(C){const x=_e(C.deviceId),Q=ve(C),de=!!(!r||Q.cancelled||C.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(C.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(C.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(Q.cmmsNo)}</span>
                        ${Q.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(C.id)}" data-wo-status="${n(C.id)}" aria-label="更新工单状态" ${de?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ne=>`<option value="${ne}" ${C.status===ne?"selected":""}>${ha[ne]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${Q.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${R===C.id?`
                        <form data-close-wo-form="${n(C.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${ha[ye]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(Q.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(Q.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(Q.actualCost==="--"?"":Q.actualCost)}" />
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
                          <div class="pacom-row-sub">${n(C.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${Q.tasks.map(ne=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(ne.id)}" data-wo-task="${n(C.id)}" data-task-id="${n(ne.id)}" ${ne.done?"checked":""} ${de?"disabled":""} />
                                    <span>${n(ne.label)}</span>
                                  </span>
                                  ${ne.unit?`<span class="pacom-row-sub">实测：${n(ne.reading??"--")} ${n(ne.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${Q.history.map(ne=>`<span>• <span class="pacom-row-sub">${n(ne.at)}</span> — ${n(ne.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(C.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(Q.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(x.name)}（${n(x.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(Q.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(Q.estCost)} / 实际 ${n(Q.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(Q.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(Q.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(C.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(C.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(le)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Ae.length} 条工单</span>
                  </div>
                  ${Ae.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Ae.map(x=>{const Q=_e(x.deviceId),de=ve(x),ne=!!(!r||de.cancelled||x.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(x.title)}</span>
                                        ${de.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(x.description)} ｜ <code>${n(x.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(Q.name)}</div>
                                      <div class="pacom-row-sub">${n(Q.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${n(de.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(de.assigneeGroup)} ｜ 预估 ${n(de.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(x.id)}" data-wo-status="${n(x.id)}" aria-label="更新工单状态" ${ne?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(qe=>`<option value="${qe}" ${x.status===qe?"selected":""}>${ha[qe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${de.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(x.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${R===x.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(x.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${ha[ye]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(de.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(de.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(de.actualCost==="--"?"":de.actualCost)}" />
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
    `,Wa(e,{onToggle:()=>{m=!m,se(),m&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:C=>{b=C,se();const x=e.querySelector("[data-global-space-search]");x&&(x.focus(),x.setSelectionRange(C.length,C.length))},onPick:C=>{f=C,m=!1,fe.clear(),D=null,ae=null,we=null,R=null,E="",W="",Te()}}),e.querySelectorAll("[data-main-tab]").forEach(C=>{C.addEventListener("click",()=>{I=C.dataset.mainTab??"alarms",E="",se()})}),e.querySelectorAll("[data-kpi-filter]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.kpiFilter;E="",x==="workorders"?(I="workorders",c=c==="open"?"all":"open"):(x==="active"||x==="acknowledged")&&(I="alarms",v=v===x?"all":x),se()})}),e.querySelectorAll("[data-status-pill]").forEach(C=>{C.addEventListener("click",()=>{v=C.dataset.statusPill??"all",se()})}),e.querySelectorAll("[data-wo-pill]").forEach(C=>{C.addEventListener("click",()=>{c=C.dataset.woPill??"all",se()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{E="",Te()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{J=!J,se()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",C=>{q=C.currentTarget.value,se()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",C=>{Y=C.currentTarget.value??"impact",se()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",C=>{const x=C.currentTarget,Q=x.selectionStart??x.value.length;le=x.value,se();const de=e.querySelector("[data-alarm-search]");de&&(de.focus(),de.setSelectionRange(Q,Q))}),e.querySelectorAll("[data-check-alarm]").forEach(C=>{C.addEventListener("change",()=>{if(!r)return;const x=C.dataset.checkAlarm;x&&(C.checked?fe.add(x):fe.delete(x),se())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!r)return;W="";const C=new Set(S.filter(Q=>Q.status==="active"&&!xe.has(Q.id)).map(Q=>Q.id)),x=Array.from(fe).filter(Q=>C.has(Q));if(x.length===0){fe.clear(),se();return}try{for(const Q of x)await t.acknowledgeAlarm(Q,"告警中心批量确认"),Ee.set(Q,"批量确认处置");fe.clear(),E=`已批量确认 ${x.length} 条告警，未来 24 小时持续校验无复发。`,await Te()}catch(Q){W=Q instanceof Error?Q.message:String(Q),se()}}),e.querySelectorAll("[data-expand-alarm]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.expandAlarm??null;D=D===x?null:x,we=null,se()})}),e.querySelectorAll("[data-expand-wo]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.expandWo??null;ae=ae===x?null:x,se()})}),e.querySelectorAll("[data-run-ftt]").forEach(C=>{C.addEventListener("click",()=>{const x=S.find(Q=>Q.id===C.dataset.runFtt);x&&K(x)})}),e.querySelectorAll("[data-open-snooze]").forEach(C=>{C.addEventListener("click",()=>{r&&(we=C.dataset.openSnooze??null,se())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{we=null,se()}),e.querySelectorAll("[data-snooze-form]").forEach(C=>{C.addEventListener("submit",x=>{if(x.preventDefault(),!r)return;const Q=C.dataset.snoozeForm;if(!Q)return;const de=new FormData(C),ne=String(de.get("duration")??"24h"),qe=String(de.get("reason")??"").trim()||"现场核查中";xe.set(Q,{duration:ne,reason:qe}),fe.delete(Q),we=null,E=`已限时忽略该告警（${ne} ｜ ${qe}），可在「已忽略」页签中随时恢复。`,se()})}),e.querySelectorAll("[data-unsnooze]").forEach(C=>{C.addEventListener("click",()=>{if(!r)return;const x=C.dataset.unsnooze;x&&(xe.delete(x),E="已恢复该告警的实时监控。",se())})}),e.querySelectorAll("[data-go-ts]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(x)}`})}),e.querySelectorAll("[data-locate-home]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.locateHome??"";window.location.hash=x?`#home?device=${encodeURIComponent(x)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(C=>{C.addEventListener("click",async()=>{if(!r)return;W="";const x=C.dataset.markActioned;try{await t.acknowledgeAlarm(x,"现场自处理完成（Mark Actioned）"),Ee.set(x,"现场自处理完成"),fe.delete(x),E="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Te()}catch(Q){W=Q instanceof Error?Q.message:String(Q),se()}})}),e.querySelectorAll("[data-to-wo]").forEach(C=>{C.addEventListener("click",async()=>{if(!r)return;W="";const x=S.find(Q=>Q.id===C.dataset.toWo);if(x)try{await t.createWorkOrder({floorId:x.floorId,deviceId:x.deviceId,alarmId:x.id,title:`处置告警：${x.title}`,description:x.message}),E=`已将「${x.title}」转为运维工单并同步 CMMS。`,await Te()}catch(Q){W=Q instanceof Error?Q.message:String(Q),se()}})}),e.querySelectorAll("[data-wo-status]").forEach(C=>{C.addEventListener("change",async()=>{if(!r)return;const x=C.dataset.woStatus,Q=C.value;if(W="",Q==="cancelled"){if(t.mode!=="demo")return;const de=k.find(ne=>ne.id===x);if(de){const ne=ve(de);ne.cancelled=!0,ne.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),E="工单已移入「已取消」分类并锁定编辑。",se()}return}if(Q==="resolved"||Q==="closed"){R=x,ye=Q,se();return}try{await t.updateWorkOrderStatus(x,Q);const de=k.find(ne=>ne.id===x);de&&ve(de).history.unshift({at:"刚刚",text:`状态变更为「${ha[Q]}」`}),E="工单状态已更新并写入审计日志。",await Te()}catch(de){W=de instanceof Error?de.message:String(de),await Te()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{R=null,se()}),e.querySelectorAll("[data-close-wo-form]").forEach(C=>{C.addEventListener("submit",async x=>{if(x.preventDefault(),!r)return;const Q=C.dataset.closeWoForm,de=new FormData(C),ne=String(de.get("cause")??"").trim(),qe=String(de.get("solution")??"").trim(),Ye=String(de.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(Q,ye);const De=k.find(_=>_.id===Q);if(De){const _=ve(De);_.cause=ne,_.solution=qe,Ye&&(_.actualCost=Ye),_.history.unshift({at:"刚刚",text:`流转至「${ha[ye]}」｜ 根因：${ne}`})}R=null,ae=Q,E=`工单已更新为「${ha[ye]}」，根因与方案已沉淀归档。`,await Te()}catch(De){W=De instanceof Error?De.message:String(De),se()}})}),e.querySelectorAll("[data-wo-task]").forEach(C=>{C.addEventListener("change",()=>{if(!r)return;const x=k.find(ne=>ne.id===C.dataset.woTask);if(!x)return;const de=ve(x).tasks.find(ne=>ne.id===C.dataset.taskId);de&&(de.done=C.checked),se()})})}await Te()}const al=pe("chevron-down",12),jn=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],nl={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},ol=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],pa=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function sl(e,t){const a=Number(String(e).replaceAll(",","")),s=t??"";return Number.isFinite(a)?s==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:s,title:`${a.toLocaleString("en-US")} ${s}`.trim()}:{value:e,unit:s,title:`${e} ${s}`.trim()}}function ll(e,t){const a=Math.max(...e.series.map(S=>Math.max(S.value,S.baseline??0)),1),s=46,o=34,d=36,r=Math.max(e.series.length*(s+o)+d*2,620),u=228,y=184,f=132,m=[0,.25,.5,.75,1].map(S=>{const k=Math.round(y-S*f);return`<line x1="${d-8}" y1="${k}" x2="${r-18}" y2="${k}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${S===0?"0":"3 3"}" />`}).join(""),b=e.series.map((S,k)=>{const $=d+k*(s+o),I=Math.max(0,Math.round(S.value/a*f)),v=y-I,c=typeof S.baseline=="number"&&S.value>S.baseline*1.08,q=c?`<rect x="${$-8}" y="34" width="${s+16}" height="${y-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",Y=typeof S.baseline=="number"?`<line x1="${$-5}" y1="${Math.round(y-S.baseline/a*f)}" x2="${$+s+5}" y2="${Math.round(y-S.baseline/a*f)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",J=t&&(c||k===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${$+s/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${$+s/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",le=S.value>=1e4?`${(S.value/1e3).toFixed(1)}k`:S.value.toLocaleString("en-US");return`
        ${q}
        ${Y}
        ${J}
        <g>
          <title>${n(S.label)}：实测 ${S.value.toLocaleString("en-US")} ${n(e.unit)}${S.baseline!==void 0?` / 基线 ${S.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${$}" y="${v}" width="${s}" height="${I}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${$+s/2}" y="${v-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${le}</text>
        <text x="${$+s/2}" y="${y+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(S.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${r} ${u}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${m}
      ${b}
    </svg>
  `}function il(e,t){const a=e.connectivity==="offline";if(e.category==="hvac"){const s=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:a?[23.8,24,24.1,null,null,null,null,null]:[s+.8,s+.6,s+.3,s,s-.2,s+.1,s+.2,s],offline:a,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:a?[24,24,24,null,null,null,null,null]:[s,s,s,s,s,s,s,s],offline:a,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:a?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:a,colorIdx:t+2}]}if(e.category==="lighting"){const s=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(s*.8),s,s,Math.round(s*.6),s,Math.round(s*.9)],offline:a,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:a,colorIdx:t+1}]}if(e.category==="sensor"){const s=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[s-.5,s-.3,s,s+.3,s+.5,s+.2,s+.1,s],offline:a,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:a,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:a,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:a,colorIdx:t}]}function rl(e){const t=e.points.filter(u=>typeof u=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),s=Math.max(...t),o=t.reduce((u,y)=>u+y,0)/t.length,d=e.points[e.points.length-1],r=u=>Math.abs(u)<100&&!Number.isInteger(u)?u.toFixed(1):Math.round(u).toString();return{min:r(a),avg:o.toFixed(Math.abs(o)<100?1:0),max:r(s),curr:typeof d=="number"?r(d):"离线"}}function cl(e,t,a){const s=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const o=(r,u)=>{const v=[];for(const R of r)for(const ye of R.points)typeof ye=="number"&&v.push(ye);const c=v.length?Math.min(...v)*.92:0,q=v.length?Math.max(...v)*1.08:100,Y=Math.max(q-c,1),J=[0,.5,1].map(R=>{const ye=Math.round(26+106*(1-R)),fe=(c+Y*R).toFixed(Y<15?1:0);return`
          <line x1="44" y1="${ye}" x2="662" y2="${ye}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${R===0?"0":"3 3"}" />
          <text x="38" y="${ye+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${fe}</text>
        `}).join(""),le=s.map((R,ye)=>`<text x="${44+ye/(s.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${R}</text>`).join(""),D=r.map((R,ye)=>{const fe=pa[(R.colorIdx+ye)%pa.length],xe=R.points,Ee=[];let ze=44,Re=26+106/2,Pe=!1;xe.forEach((me,j)=>{const E=44+j/(xe.length-1)*618;if(typeof me=="number"){const W=26+106*(1-(me-c)/Y);Ee.push(`${E.toFixed(1)},${W.toFixed(1)}`),ze=E,Re=W}else Pe=!0});const Ce=a?xe.map((me,j)=>{if(typeof me!="number")return null;const E=44+j/(xe.length-1)*618,X=26+106*(1-(me*.96-c)/Y);return`${E.toFixed(1)},${X.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Ce?`<polyline fill="none" stroke="${fe}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Ce}" />`:""}
          ${Ee.length?`<polyline fill="none" stroke="${fe}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Ee.join(" ")}" />`:""}
          ${Pe?`<line x1="${ze.toFixed(1)}" y1="${Re.toFixed(1)}" x2="662" y2="${Re.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Re-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ae=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,we=r.map((R,ye)=>{const fe=pa[(R.colorIdx+ye)%pa.length],xe=rl(R);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${fe};"></span>${n(R.deviceName)} ｜ ${n(R.label)}</span></td>
            <td><strong>${n(xe.curr)}</strong> <span class="pacom-row-sub">${n(R.unit)}</span></td>
            <td>${n(xe.min)} <span class="pacom-row-sub">${n(R.unit)}</span></td>
            <td>${n(xe.avg)} <span class="pacom-row-sub">${n(R.unit)}</span></td>
            <td>${n(xe.max)} <span class="pacom-row-sub">${n(R.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${n(u)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${r.map((R,ye)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${pa[(R.colorIdx+ye)%pa.length]};"></span>${n(R.deviceName)}｜${n(R.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${J}
          ${le}
          ${ae}
          ${D}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${we}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return o(e,"单图叠合对比（Shared）");const d=new Map;for(const r of e){const u=d.get(r.unit)??[];u.push(r),d.set(r.unit,u)}return Array.from(d.entries()).map(([r,u])=>o(u,`按单位分组泳道（${r}）`)).join("")}function dl(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(d=>[d.label,String(d.value),d.baseline!==void 0?String(d.baseline):""].join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(a),o=document.createElement("a");o.href=s,o.download=`pacom-${e.category}-${e.range}.csv`,o.click(),URL.revokeObjectURL(s)}function pl(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(u=>`${u.deviceName}｜${u.label}(${u.unit})`)].join(","),s=t.map((u,y)=>[u,...e.map(f=>String(f.points[y]??"No Data"))].join(",")),o=new Blob([`\uFEFF${[a,...s].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(o),r=document.createElement("a");r.href=d,r.download="pacom-timeseries-export.csv",r.click(),URL.revokeObjectURL(d)}async function ul(e,t,a){const s=new URLSearchParams(window.location.hash.split("?")[1]??""),o=s.get("tab"),d=s.get("cat"),r=s.get("device"),u=s.get("points"),y=s.get("mode"),f=s.get("interval");let m=o==="timeseries"?"timeseries":d&&jn.some(Je=>Je.id===d)?d:"energy",b="7d",S="2026-11-16",k="2026-11-23";const $=await t.getSpatialTree(),I=ea($,a.scope),v=!!a.scope.allowedZoneIds?.length,c=t.mode!=="demo";function q(Je){if(I.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const Me=I.floors[0],Ae=Me?I.buildings.find(de=>de.id===Me.buildingId):I.buildings[0],re=Ae?I.projects.find(de=>de.id===Ae.projectId):I.projects[0],C=()=>Me&&Ae&&re?{scope:{level:"floor",projectId:re.id,buildingId:Ae.id,floorId:Me.id},scopeId:Me.id,scopeLabel:`${re.name} / ${Ae.name} / ${Me.name}`,floorIds:[Me.id]}:Ae&&re?{scope:{level:"building",projectId:re.id,buildingId:Ae.id},scopeId:Ae.id,scopeLabel:`${re.name} / ${Ae.name}`,floorIds:[]}:{scope:{level:"project",projectId:re.id},scopeId:re.id,scopeLabel:re.name,floorIds:[]};if(Je.level==="floor"){const de=I.floors.find(ne=>ne.id===Je.floorId);if(de){const ne=I.buildings.find(Ye=>Ye.id===de.buildingId),qe=ne?I.projects.find(Ye=>Ye.id===ne.projectId):void 0;return{scope:{level:"floor",projectId:qe?.id??Je.projectId,buildingId:ne?.id??Je.buildingId,floorId:de.id},scopeId:de.id,scopeLabel:[qe?.name,ne?.name,de.name].filter(Boolean).join(" / "),floorIds:[de.id]}}return C()}if(v)return C();if(Je.level==="building"){const de=I.buildings.find(ne=>ne.id===Je.buildingId);if(de){const ne=I.projects.find(qe=>qe.id===de.projectId);return{scope:{level:"building",projectId:ne?.id??Je.projectId,buildingId:de.id},scopeId:de.id,scopeLabel:[ne?.name,`${de.name}（整栋）`].filter(Boolean).join(" / "),floorIds:I.floors.filter(qe=>qe.buildingId===de.id).map(qe=>qe.id)}}return C()}if(Je.level==="project"){const de=I.projects.find(ne=>ne.id===Je.projectId);if(de){const ne=new Set(I.buildings.filter(qe=>qe.projectId===de.id).map(qe=>qe.id));return{scope:{level:"project",projectId:de.id},scopeId:de.id,scopeLabel:`${de.name}（全园区）`,floorIds:I.floors.filter(qe=>ne.has(qe.buildingId)).map(qe=>qe.id)}}return C()}const x=I.projects[0],Q=new Set(I.buildings.filter(de=>de.projectId===x.id).map(de=>de.id));return{scope:{level:"project",projectId:x.id},scopeId:x.id,scopeLabel:`${x.name}（全园区）`,floorIds:I.floors.filter(de=>Q.has(de.buildingId)).map(de=>de.id)}}const Y=q(Ia());let J=Y.scope,le=!1,D="",ae=Y.scopeId,we=Y.scopeLabel,R=Y.floorIds,ye="chart",fe=!c,xe="breakdown",Ee=!1,ze=null,Re=null,Pe=0,Ce=0,me=!1,j="",E=[];const W=new Map;let X=[];const ve=new Set,Te=new Set;let _e=[];function K(Je){if(W.clear(),X=[],c){ve.clear(),Te.clear(),_e=[];return}E.forEach((Ae,re)=>{const C=il(Ae,re);W.set(Ae.id,C),X.push(...C)}),ve.clear(),Te.clear();const Me=[];if(Je&&u?u.split(",").forEach(Ae=>{X.some(re=>re.id===Ae)&&Me.push(Ae)}):Je&&r&&W.has(r)&&(W.get(r)??[]).slice(0,2).forEach(Ae=>Me.push(Ae.id)),!Me.length){const Ae=E.find(x=>x.category==="hvac"),re=E.find(x=>x.category==="sensor"),C=E.find(x=>x.category==="lighting");Ae&&(W.get(Ae.id)??[]).slice(0,2).forEach(x=>Me.push(x.id)),re&&(W.get(re.id)??[]).slice(0,1).forEach(x=>Me.push(x.id)),C&&(W.get(C.id)??[]).slice(0,1).forEach(x=>Me.push(x.id)),Me.length||X.slice(0,3).forEach(x=>Me.push(x.id))}Me.forEach(Ae=>ve.add(Ae)),E.filter((Ae,re)=>re<2||(W.get(Ae.id)??[]).some(C=>ve.has(C.id))).forEach(Ae=>Te.add(Ae.id)),_e=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:X.filter(Ae=>Ae.pointKey==="temp"||Ae.pointKey==="setpoint"||Ae.pointKey==="co2").slice(0,4).map(Ae=>Ae.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:X.filter(Ae=>Ae.pointKey==="dimming"||Ae.pointKey==="power").slice(0,4).map(Ae=>Ae.id),mode:"grouped",interval:"15m"}]}async function se(Je){const Me=++Ce,Ae=[...R],re=await Promise.all(Ae.map(C=>t.getFloorDevices(C).catch(()=>[])));Me===Ce&&(E=re.flat(),K(Je))}await se(!0);let V=y==="shared"||y==="grouped"?y:"grouped",P=f==="15m"||f==="1h"||f==="1d"?f:"1h",H=!1,ie="";function Be(){return b==="custom"&&!c?"30d":b==="custom"?"7d":b}async function ot(){const Je=++Pe,Me=ae,Ae=we;if(!Me){ze=null,Re=null,me=!1,j="",Se();return}const re=m==="timeseries"?"energy":m,C=Be();me=!0,j="",Se();try{const x=await t.getAnalysisReport(re,C,Me);if(Je!==Pe)return;if(x?.scopeId!==Me||x.category!==re||x.range!==C)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");ze=x,Re={scopeId:Me,scopeLabel:Ae,category:re,range:C},me=!1,Se()}catch(x){if(Je!==Pe)return;ze=null,Re=null,me=!1,j=x instanceof Error?x.message:String(x),Se()}}function Se(){if(!ae){e.innerHTML=`
        <div class="pacom-shell">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">数据分析</h1>
                ${sa({tree:I,session:a,scope:J,isOpen:le,searchKeyword:D})}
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
      `;return}const Je=m==="timeseries",Me=m==="timeseries"?"energy":m,Ae=Be(),re=!!(!me&&!j&&ze&&Re&&Re.scopeId===ae&&Re.category===Me&&Re.range===Ae),C=jn.find(T=>T.id===Me)??jn[0],x=re?ze:null,Q=J.level==="floor"?J.floorId:null,de=Q?I.floors.find(T=>T.id===Q):I.floors.find(T=>R.includes(T.id)&&!!T.plan?.imageUrl),ne=x?x.zoneBreakdown.filter(T=>T.status==="warning"):[],qe=nl[Me],Ye=x?Math.max(...x.zoneBreakdown.map(T=>T.value),1):1,De=X.filter(T=>ve.has(T.id)),_=Je?!c&&!me&&De.length>0:re;e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${sa({tree:I,session:a,scope:J,isOpen:le,searchKeyword:D})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${b==="today"?"selected":""}>今日</option>
                <option value="7d" ${b==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${b==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${b==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${_?"":"disabled"}>导出 CSV</button>
              ${Je?"":`<button class="pacom-btn ${Ee?"pacom-btn--primary":""}" data-toggle-canvas="1">${Ee?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${jn.map(T=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m===T.id}" data-cat="${T.id}">${T.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${b==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(S)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(k)}" data-custom-end />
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
                    <span class="pacom-row-sub">已选 ${De.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${_e.map(T=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(T.id)}">${pe("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(T.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${E.map(T=>{const g=W.get(T.id)??[],z=Te.has(T.id),G=g.filter(ue=>ve.has(ue.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(T.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(T.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${z?"0deg":"-90deg"}); opacity:0.65;">${al}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(T.name)}</div>
                                <div class="pacom-row-sub">${g.length} 个测点 ｜ ${T.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${G>0?`<span class="pacom-badge pacom-badge--accent">${G}</span>`:""}
                          </button>
                          ${z?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${g.map(ue=>{const et=ve.has(ue.id),Ne=pa[ue.colorIdx%pa.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${et?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(ue.id)}" data-ts-point="${n(ue.id)}" ${et?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${Ne};"></span>
                                            <span style="color:var(--pacom-text-primary);">${n(ue.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(ue.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${ie?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(ie)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${pe("clock",12)} 排程(S) ｜ ${pe("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${H}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${P==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${P==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${P==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${V==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${V==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${cl(De,V,H)}
              </div>
            </div>`:j?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-alert-banner">分析报表加载失败：${n(j)}</div>
              </div>`:x?`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${x.kpis.map(T=>{const g=sl(T.value,T.unit);return`
                      <div class="pacom-kpi-cell" title="${n(g.title)}">
                        <span class="pacom-kpi-label">${n(T.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(g.value)}</span>
                          ${g.unit?`<span class="pacom-kpi-unit">${n(g.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(T.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(C?.label??"趋势")}趋势（${n(x.unit)}）</h2>
                    ${c?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(we)} ｜ 更新于 ${n(x.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${c?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${fe}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${ye==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${ye==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ne.length>0?`关注：${ne.map(T=>n(T.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:c?"":`${n(C?.desc??"空间运行洞察")} ｜ ${n(qe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ye==="chart"?x.series.length?ll(x,fe&&!c):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${n(x.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${x.series.map(T=>{const g=typeof T.baseline=="number"&&T.value>T.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(T.label)}</strong></td>
                                    <td>${T.value.toLocaleString("en-US")}</td>
                                    <td>${T.baseline!==void 0?T.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${T.baseline===void 0?"pacom-badge--neutral":g?"pacom-badge--warning":"pacom-badge--online"}">${T.baseline===void 0?"无基线":g?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${x.zoneBreakdown.length} 个功能区</span>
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
                          ${x.zoneBreakdown.map(T=>{const g=Math.max(0,Math.round(T.value/Ye*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(T.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${g}%; height:100%; border-radius:999px; background:${T.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${T.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n(T.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${T.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${T.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${Ee?`${n(de?.name??"当前范围")} 空间对照预览`:c?"报表范围":Me==="energy"&&xe==="load"?"峰谷负荷分布（Load Profile）":qe.title}</h2>
                    ${!c&&!Ee&&Me==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${xe==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${xe==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${Ee?"与首页状态独立":c?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${Ee?de?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(de.plan.imageUrl)}" alt="${n(de.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':c?`<strong>${n(we)}</strong><span class="pacom-row-sub">已返回 ${x.series.length} 个统计时段、${x.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Me==="environment"?`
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
                        ${(Me==="energy"&&xe==="load"?ol:qe.items).map(T=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${T.name}</span>
                                <span class="pacom-row-sub">${T.detail} ｜ <strong style="color:var(--pacom-text-primary);">${T.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,T.pct)}%; height:100%; border-radius:999px; background:${T.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page" style="padding:24px 4px;">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${n(we)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
      </div>
    `,Wa(e,{onToggle:()=>{le=!le,Se(),le&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:T=>{D=T,Se();const g=e.querySelector("[data-global-space-search]");g&&(g.focus(),g.setSelectionRange(T.length,T.length))},onPick:T=>{const g=q(T);J=g.scope,ae=g.scopeId,we=g.scopeLabel,R=g.floorIds,le=!1,Re=null,se(!1),ot()}}),e.querySelectorAll("[data-cat]").forEach(T=>{T.addEventListener("click",()=>{m=T.dataset.cat??"energy",ie="",m==="timeseries"?Se():ot()})}),e.querySelector("[data-range-select]")?.addEventListener("change",T=>{b=T.currentTarget.value??"7d",ot()}),e.querySelector("[data-custom-start]")?.addEventListener("change",T=>{S=T.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",T=>{k=T.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(T=>{T.addEventListener("click",()=>{ye=T.dataset.chartMode??"chart",Se()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{fe=!fe,Se()}),e.querySelectorAll("[data-energy-right]").forEach(T=>{T.addEventListener("click",()=>{xe=T.dataset.energyRight??"breakdown",Se()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Je?!c&&!me&&De.length>0&&pl(De):re&&x&&dl(x)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{Ee=!Ee,Se()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(T=>{T.addEventListener("click",()=>{const g=T.dataset.tsExpand;g&&(Te.has(g)?Te.delete(g):Te.add(g),Se())})}),e.querySelectorAll("[data-ts-point]").forEach(T=>{T.addEventListener("change",()=>{const g=T.dataset.tsPoint;g&&(T.checked?ve.add(g):ve.delete(g),ie="",Se())})}),e.querySelectorAll("[data-ts-mode]").forEach(T=>{T.addEventListener("click",()=>{V=T.dataset.tsMode??"grouped",Se()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",T=>{P=T.currentTarget.value??"1h",Se()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{H=!H,Se()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const g=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ve).join(","))}&mode=${V}&interval=${P}`,z=`${window.location.origin}${window.location.pathname}${g}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(z).catch(()=>{}),window.history.replaceState(null,"",g),ie=`已复制分享链接（含 ${ve.size} 个测点、${V==="grouped"?"按单位分组":"单图叠合"}、${P} 粒度）。`,Se()}),e.querySelectorAll("[data-load-fav]").forEach(T=>{T.addEventListener("click",()=>{const g=_e.find(z=>z.id===T.dataset.loadFav);g&&(ve.clear(),g.pointIds.forEach(z=>{ve.add(z);const G=z.split(":")[0];G&&Te.add(G)}),V=g.mode,P=g.interval,ie=`已加载收藏视图「${g.name}」。`,Se())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ve.size===0)return;const T=`自定义对比 #${_e.length+1}（${ve.size} 测点）`;_e.push({id:`fav-${Date.now()}`,name:T,pointIds:Array.from(ve),mode:V,interval:P}),ie=`已保存当前时序配置为「${T}」。`,Se()})}await ot()}function os(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function ss(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const s=e.listStatusFilter;if((s==="online"||s==="offline")&&a.connectivity!==s||s==="waiting"&&!os(a)||s==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const o=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),o?.protocol,o?.networkAddress,o?.portOrChannel].some(d=>d?.toLowerCase().includes(t))})}function ml(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const s=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(u=>[u.targetId,u])).size!==t.results.length||t.results.some(u=>!s.includes(u.targetId)||!Number.isFinite(Date.parse(u.recordedAt))||!["queued","confirmed","failed"].includes(u.status)))throw new Error("回执目标或时间无效");const d=t.results.filter(u=>u.status==="confirmed").length,r=t.results.filter(u=>u.status==="failed").length;return{confirmed:d,failed:r,waiting:s.length-d-r,total:s.length}}function ls(e,t){const a=new Set(t.map(r=>r.id)),s=new Map;let o=0;for(const{matchedFloorId:r}of e)!r||!a.has(r)?o++:s.set(r,(s.get(r)??0)+1);const d=new Set([...s].filter(([,r])=>r>1).map(([r])=>r));return{ready:e.length>0&&!o&&!d.size&&e.every(r=>!r.file.type||r.file.type.startsWith("image/")),counts:s,duplicates:d,missing:o}}function Ra(e,t,a){return e.filter(s=>!a.allowedProjectIds.includes(s.projectId)||s.buildingId&&!a.allowedBuildingIds.includes(s.buildingId)||s.floorId&&!a.allowedFloorIds.includes(s.floorId)?!1:t.level==="all-projects"?!0:s.projectId!==t.projectId?!1:t.level==="project"?!0:s.buildingId===t.buildingId&&(t.level==="building"||s.floorId===t.floorId))}function Pn(e){return e.status==="degraded"||e.status==="disconnected"}function fl(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),s=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===s||a[0]?.toUpperCase().endsWith(s)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function ra(e,t,a=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const s=t&&t.level!=="all-projects"?t.projectId:a,o=e.projects.find(d=>d.id===s)??e.projects.find(d=>d.id===a)??e.projects[0];if(!o)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const d=e.buildings.find(r=>r.id===t.buildingId&&r.projectId===t.projectId&&r.projectId===o.id);if(d)return t.level==="floor"&&e.floors.some(r=>r.id===t.floorId&&r.buildingId===d.id)?t:{level:"building",projectId:o.id,buildingId:d.id}}return{level:"project",projectId:o.id}}function _n(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function ua(e,t,a=!1){const s=e.floors.find(r=>r.id===t);if(!s)return"";const o=e.buildings.find(r=>r.id===s.buildingId),d=a&&e.projects.find(r=>r.id===o?.projectId);return[d&&d.name,o?.name,s.name].filter(Boolean).join(" / ")}function is(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(s=>s.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function gl(e,t){const a=t==="device"?"新增设备":"新建分组",s=_n(e.tree,e.viewScope).map(o=>{const d=e.sortedBuildingFloors(o.id).reverse();return d.length?`<optgroup label="${n(is(e,o))}">
      ${d.map(r=>`<option value="${n(r.id)}">${n(o.name+" / "+r.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${pe("x",16)}</button>
      </div>
      <div class="dep-modal-body">
        <label class="dep-field"><span class="dep-field-label">所属楼层</span>
          <select name="target" class="pacom-select" required autofocus><option value="">选择楼层</option>${s}</select>
        </label>
      </div>
      <div class="dep-modal-foot">
        <button type="button" class="pacom-btn" data-close-modals>取消</button>
        <button type="submit" class="pacom-btn pacom-btn--primary">下一步</button>
      </div>
    </form>
  </dialog>`}function vl(e,t){const a=_n(e.tree,e.viewScope),s=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function o(d){const r=e.buildingDevicesByFloor.get(d.id)??[];if(e.activeNav==="device_groups"){const u=t.get(d.id);return u===void 0?"分组信息未提供":`${u} 个分组`}if(e.activeNav==="device_network"){const u=r.filter(y=>y.category==="gateway").length;return r.length?`${u} 网关 · ${r.length-u} 末端`:"暂无设备"}return d.plan?r.length?`${r.filter(u=>u.planPoint).length} / ${r.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${s}</p>
    ${a.map(d=>{const r=e.sortedBuildingFloors(d.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(is(e,d))}</h4><span>${r.length} 个楼层</span></header>
        ${r.length?`<div class="dep-directory-floors">${r.map(u=>{const y=o(u);return`<button type="button" data-deploy-floor="${n(u.id)}" aria-label="${n(ua(e.tree,u.id,!0))}，${n(y)}">
            <strong>${n(u.name)}</strong><small>${n(y)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const bl={};function rs(e,t,a){const s=(o,d)=>`<button type="button" data-rail-scroll="${o}" aria-label="${d}">${pe("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${s("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(o=>`<button type="button" data-${a}="${n(o.id)}" data-rail-pick aria-label="${n(o.name)}" aria-pressed="${o.id===t}" tabindex="${o.id===t?0:-1}">${n(o.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${s("down","向下滚动楼层")}</nav>`}function hl(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const a=t.crs==="GCJ02"?"GCJ02":"WGS84";return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${a})`}function yl(e,t){const a=e.location;if(!a||!Number.isFinite(a.lng)||!Number.isFinite(a.lat)||Math.abs(a.lng)>180||Math.abs(a.lat)>90)return null;const s=(bl?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!s)return null;const o=a.crs==="GCJ02"?"GCJ02":"WGS84";if(s.includes("{lng}")||s.includes("{lat}"))return s.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(o));const d=s.includes("?")?"&":"?",r=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:o});return`${s}${d}${r}`}function qo(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const s=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*s}px`,e.style.height="auto",e.dataset.fitReady="true"}function $l(e,t){const a=e.querySelector("[data-spatial-tree]"),s=a?.querySelector(".dep-tree-scene"),o=s?.querySelector("svg.dep-tree-edges"),d=e.querySelector(".dep-floor-workbench"),r=e.querySelector('[data-role="dep-stage"]'),u=e.querySelector(".dep-floor-rail"),y=u?.querySelector(".dep-rail-scroll"),f=Array.from(u?.querySelectorAll("[data-rail-pick]")??[]),m=f.find(Y=>Y.getAttribute("aria-pressed")==="true"),b=u?.querySelector(".dep-rail-slider");if(!s&&!d&&!r&&!u)return()=>{};b&&t.sliderY!==void 0&&(b.style.transition="none",b.style.transform=`translateY(${t.sliderY}px)`,b.getBoundingClientRect(),b.style.transition="");function S(){if(!s||!o)return;s.style.zoom=String(t.projectZoom);const Y=s.querySelector(".dep-tree-root");if(!Y)return;const J=s.getBoundingClientRect(),le=Y.getBoundingClientRect(),D=t.projectZoom,ae=e.querySelector("[data-tree-zoom-label]");ae&&(ae.textContent=`${Math.round(100*D)}%`);const we=Array.from(s.querySelectorAll(".dep-project-building-card")).map(R=>{const ye=R.getBoundingClientRect(),fe=le.right<ye.left,xe=((fe?le.right:le.left+le.width/2)-J.left)/D,Ee=((fe?le.top+le.height/2:le.bottom)-J.top)/D,ze=((fe?ye.left:ye.left+ye.width/2)-J.left)/D,Re=((fe?ye.top+ye.height/2:ye.top)-J.top)/D;return`<path d="${fe?`M${xe} ${Ee} H${(xe+ze)/2} V${Re} H${ze}`:`M${xe} ${Ee} V${(Ee+Re)/2} H${ze} V${Re}`}" class="${R.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");o.innerHTML!==we&&(o.innerHTML=we)}function k(){if(S(),m&&b&&(t.sliderY=m.offsetTop+(m.offsetHeight-32)/2,b.style.transform=`translateY(${t.sliderY}px)`),d){d.classList.toggle("is-detail-closed",!t.detail);const J=d.querySelector(".dep-fit-area");J&&d.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(le=>qo(le,J,t.floorZoom))}const Y=r?.querySelector(".pacom-plan-img");Y&&r&&qo(Y,r)}function $(Y){if(!y)return;const J=y.getBoundingClientRect(),le=Y.getBoundingClientRect();le.top<J.top?y.scrollTop+=le.top-J.top:le.bottom>J.bottom&&(y.scrollTop+=le.bottom-J.bottom)}u?.addEventListener("keydown",Y=>{if(!(Y.target instanceof HTMLButtonElement))return;const J=f.indexOf(Y.target);if(J<0)return;const le={ArrowUp:J-1,ArrowDown:J+1,Home:0,End:f.length-1}[Y.key];if(le===void 0)return;Y.preventDefault();const D=f[Math.max(0,Math.min(le,f.length-1))];f.forEach(ae=>{ae.tabIndex=ae===D?0:-1}),D.focus({preventScroll:!0}),$(D)}),u?.querySelectorAll("[data-rail-scroll]").forEach(Y=>Y.onclick=()=>y?.scrollBy({top:(Y.dataset.railScroll==="up"?-1:1)*Math.max(44,(y?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(Y=>Y.onclick=()=>{const J=s?"projectZoom":"floorZoom";t[J]=Y.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[J]+Number(Y.dataset.spatialZoom))*10)/10)),Y.dataset.spatialZoom==="reset"&&a&&a.scrollTo(0,0),k()});const I=d?.querySelector("[data-floor-inspector]"),v=()=>{I&&(I.textContent=t.detail?"收起详情":"展开详情",I.setAttribute("aria-expanded",String(t.detail)))};I&&(I.onclick=()=>{t.detail=!t.detail,v(),k()},v());const c=new ResizeObserver(k);[s,d,d?.querySelector(".dep-fit-area"),r,y].forEach(Y=>{Y&&c.observe(Y)});const q=new MutationObserver(()=>k());return d&&q.observe(d,{childList:!0,subtree:!0}),e.addEventListener("load",k,!0),a?.addEventListener("focusin",Y=>{const J=Y.target.closest(".dep-project-building-card");J&&(t.activeBuilding=J.querySelector("[data-drill-building]")?.dataset.drillBuilding),S()}),k(),m&&$(m),a?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{a&&(t.scrollLeft=a.scrollLeft,t.scrollTop=a.scrollTop),c.disconnect(),q.disconnect(),e.removeEventListener("load",k,!0)}}function cs(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${pe("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${pe("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${pe("minus",16)}</button></div>`}function wl(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Ut(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const nn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},zn={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},cn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Pa={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},so=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],ds=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],lo=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],xl=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ma(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&xl.has(e.hardwareBinding.protocol))}function ps(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function pn(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function En(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(s):s}const Do={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},io={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Sl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Il(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function ya(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),s=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(s)||/屋面|屋顶|天面/.test(a))return"RF";const o=s.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(o)return`B${Number(o[1])}`;const d=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(d){const f=/^\d+$/.test(d[1])?Number(d[1]):Do[d[1]];if(f)return`B${f}`}if(/首层|一层/.test(a))return"1F";const r=s.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const u=s.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(u)return`${Number(u[1])}F`;const y=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(y){const f=/^\d+$/.test(y[1])?Number(y[1]):Do[y[1]];if(f)return`${f}F`}return null}function us(e){return new Promise((t,a)=>{const s=new FileReader;s.onload=()=>typeof s.result=="string"?t(s.result):a(new Error("无法读取图片内容")),s.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),s.readAsDataURL(e)})}async function eo(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const s=await us(e);return typeof document>"u"?s:new Promise((o,d)=>{const r=new Image;r.onload=()=>{if(!r.naturalWidth||!r.naturalHeight){d(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){o(s);return}try{const u=Math.min(1,t/Math.max(r.naturalWidth||1,r.naturalHeight||1)),y=Math.max(1,Math.round(r.naturalWidth*u)),f=Math.max(1,Math.round(r.naturalHeight*u)),m=document.createElement("canvas");m.width=y,m.height=f;const b=m.getContext("2d");if(!b){o(s);return}b.drawImage(r,0,0,y,f);const S=m.toDataURL("image/webp",a);o(S.length>0&&S.length<s.length?S:s)}catch{o(s)}},r.onerror=()=>d(new Error("图片无法解码，请移除后重新选择文件")),r.src=s})}function zo(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function ms(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Ts(t.devices,e.deviceCount,a)}function kl(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(d=>d.floorId===t.floorId&&d.id!==t.id&&d.status!=="draft"&&d.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const s=e.deliverySnapshotMetaMap[t.id],o=e.floorCurrentSignatures[t.floorId];return!!(s&&s.snapshotSource!=="legacy_missing"&&o&&s.configSignature!==o)}function fo(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const s of e.buildingDeliveries){if(s.floorId!==t||s.status==="draft")continue;const o=e.deliverySnapshotMetaMap[s.id];if(o&&o.snapshotSource!=="legacy_missing"&&o.devices.length>0&&o.configSignature===a&&(s.status==="delivered"||!ms(s,o,e.isDemoMode?"demo":"live")))return{batch:s,status:s.status==="delivered"?"delivered":"frozen"}}return null}function Na(e,t,a){const s=a??e.deliverySnapshotMetaMap[t.id]??null,o=kl(e,t),d=!o&&ms(t,s,e.isDemoMode?"demo":"live"),r=t.status==="draft"&&!!(s?.rejectedAt||s?.rejectReason),u=fo(e,t.floorId),y=u?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y}:t.status==="draft"?{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:y}:o?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y}:d?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(s?.configSignature&&e.floorCurrentSignatures[t.floorId]===s.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:y}}function fs(e,t,a){const s=a??Ua(e,t);if(s.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(s.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const o=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),d=s.deferred?null:fo(e,t),r=s.deferred?"本期不纳入":d?.status==="delivered"?"已交付":d?.status==="frozen"?"待签收":s.readyForFormalFreeze?"可正式冻结":s.planAlert?"换图待核对":o.length>0?!s.fttRecord&&!s.syncDirty&&s.placedCount===o.length&&s.boundVerifiedCount===o.length&&s.onlineCount===o.length?"待执行自检":"实施中":"待配置",u=s.deferred?"pacom-badge--neutral":d?.status==="delivered"||s.readyForFormalFreeze?"pacom-badge--online":d?.status==="frozen"?"pacom-badge--accent":o.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:r,cls:u,currentVersionTag:d?.batch.versionTag??"",curDelivery:d}}function Ua(e,t){const a=e.tree.floors.find(q=>q.id===t),s=e.floorDeviceLoadState?.[t],o=s?.state??"loaded",d=s?.message,r=o==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],u=e.deferredFloorIds.has(t),y=!!a?.plan,f=r.filter(q=>!!q.planPoint).length,m=r.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,b=r.filter(q=>q.connectivity==="online").length,S=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),k=!S||S.dirty||!S.lastSyncedAt,$=e.planChangeAlerts[t]??null,I=Sa(a),v=!k&&!$&&!I?e.floorFttRecords[t]??null:null,c=[];return u||(o==="forbidden"?c.push(d||"无权查看本层设备（403）"):o==="error"?c.push(d||"设备列表加载失败"):(y||c.push("待上传平面底图"),r.length===0&&c.push("本层尚无登记设备"),r.length>0&&f<r.length&&c.push(`未标记 ${r.length-f} 台`),r.length>0&&m<r.length&&c.push(`待绑定或复核 ${r.length-m} 台`),r.length>0&&b<r.length&&c.push(`待入网或离线 ${r.length-b} 台`),k&&c.push("待同步边缘配置"),$&&c.push("换图后待核对点位"),I&&c.push("管理边界待复核"),a&&e.tree.zones.some(q=>q.floorId===t&&Va(q,a))&&c.push("功能区轮廓待复核"),r.length>0&&!v&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:y,deviceLoadState:o,deviceLoadError:d,deviceCount:r.length,placedCount:f,boundVerifiedCount:m,onlineCount:b,syncDirty:k,planAlert:$,fttRecord:v,deferred:u,blockers:c,readyForFormalFreeze:!u&&o==="loaded"&&r.length>0&&c.length===0}}function jl(e,t){return(e.pointMappings??[]).map(a=>{const s=t.find(r=>r.id===a.deviceId&&r.projectId===e.projectId&&(!e.floorId||r.floorId===e.floorId)),o=s?.telemetry[a.pointKey],d=!!o&&o.value!=null&&Number.isFinite(Date.parse(o.collectedAt));return{deviceId:s?.id??"",deviceName:s?.name??"设备资料不可用",pointName:o?.label??a.pointKey,value:d?`${o.value}${o.unit?" "+o.unit:""}`:"暂无采样",interval:"",lastSeen:d?o.collectedAt:"",quality:d?o.stale?"delayed":"online":"unknown"}})}function On(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(o=>ya(o.name)??o.name.toUpperCase())),s=[];for(let o=1;o<=e.aboveFloors;o+=1){const d=`${o}F`;a.has(d)||s.push({kind:"above",level:o,name:d})}for(let o=1;o<=e.belowFloors;o+=1){const d=`B${o}`;a.has(d)||s.push({kind:"below",level:-o,name:d})}return e.hasRoof&&!a.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function xa(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${n(t)}" aria-label="${n(e)}" aria-expanded="false">${pe("info",14)}</button>`}function ka(e,t,a="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${pe(a,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function gs(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(d=>[d.id,d])),s=new Set(t.map(d=>d.category==="gateway"?d.id:d.hardwareBinding?.gatewayId??"")),o=d=>{const r=pn(d.connectivity,!!d.hardwareBinding),u=d.hardwareBinding,y=[e.tree.projects.find(f=>f.id===d.projectId)?.name,e.tree.buildings.find(f=>f.id===d.buildingId)?.name,e.tree.floors.find(f=>f.id===d.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(d.id)}"><strong>${n(d.name)}</strong>${d.category==="gateway"?`<small>${n(y)}</small>`:""}<span>${n(e.getZoneLabel(d.logicalZoneId))} · ${n(r.label)}</span><small>${n(u?[u.protocol.toUpperCase(),u.networkAddress,u.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...s].map(d=>{const r=a.get(d),u=t.filter(y=>y.category!=="gateway"&&(y.hardwareBinding?.gatewayId??"")===d);return`<div class="dep-graph-branch"><div class="dep-graph-root">${r?o(r):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${u.map(y=>`<li data-binding-to="${n(y.id)}" class="${y.connectivity==="offline"?"is-offline":""}">${o(y)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Nn(e,t,a,s){return`<div class="dep-review-switch" role="group" aria-label="${n(e)}">${a.map(([o,d])=>`<button type="button" data-${t}="${n(o)}" aria-pressed="${o===s}">${n(d)}</button>`).join("")}</div>`}function Bo(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function El(e){const{tree:t,canEdit:a,caps:s,viewScope:o}=e;if(!t.projects.length)return ka(a,s.spatial,"plug");const d=Ra(e.connections,o,e.session.scope),r=o.level==="all-projects"?t.projects.length:1,u=r-e.unreadConnectionProjects,y=e.unreadConnectionProjects>0,f=y?`<div class="pacom-alert-banner" role="status">已读取 ${u} / ${r} 个项目的通道。${u?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",m=R=>[t.projects.find(ye=>ye.id===R.projectId)?.name,t.buildings.find(ye=>ye.id===R.buildingId)?.name,t.floors.find(ye=>ye.id===R.floorId)?.name].filter(Boolean).join(" / "),b=R=>n(fl(R,o.level==="floor"?t.floors.find(ye=>ye.id===R.floorId)?.name:void 0)),S=e.connSearch.trim().toLowerCase(),k=d.filter(R=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Pn(R):e.connStatusFilter===R.status))&&[R.name,R.protocol,R.endpoint,m(R)].some(ye=>ye.toLowerCase().includes(S))),$=d.filter(Pn),I=k.find(R=>R.id===e.expandedConnId),v=[...e.buildingDevicesByFloor.values()].flat(),c=Bo(a,s.manageConnections,"接入服务尚未提供编辑能力"),q=Bo(a,e.canDiagnose,"诊断服务尚未接通"),Y=R=>{const ye=jl(R,v);return ye.length?ye.map(fe=>`<div class="pacom-setting-row"><div><strong>${n(fe.pointName)}</strong><div>${n(fe.deviceName)} · ${n(fe.value)} · ${n(fe.lastSeen||"暂无采样时间")}${fe.quality==="delayed"?" · 过期":""}</div></div>${fe.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(fe.deviceId)}" data-conn-jump-floor="${n(v.find(xe=>xe.id===fe.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},J=R=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(R.id)}" ${q}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(R.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===R.id}">更多</button>${e.connMenuOpenId===R.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(R.id)}" data-endpoint-val="${n(R.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(R.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${n(R.id)}" ${c}>删除</button></div>`:""}</div>`,le=R=>`<span class="pacom-badge ${zn[R.status]?.cls}">${zn[R.status]?.label??"未知"}</span>`,D=R=>d.reduce((ye,fe)=>ye+fe[R],0),ae=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${k.map(R=>`<tr><td><strong>${b(R)}</strong>${o.level!=="floor"?`<small>${n(m(R))}</small>`:""}</td><td>${n(R.protocol.toUpperCase())}</td><td>${n(R.endpoint)}</td><td>${R.collectedPoints} 采集 / ${R.calculatedPoints} 计算</td><td>${le(R)}</td><td><button class="pacom-btn" data-expand-conn="${n(R.id)}" aria-expanded="${I?.id===R.id}">点位</button>${J(R)}</td></tr>${I?.id===R.id?`<tr class="pacom-table-detail-row"><td colspan="6">${Y(R)}</td></tr>`:""}`).join("")}</tbody></table></div>`,we=`<div class="dep-review-split"><div class="dep-connection-graph">${k.map(R=>{const ye=v.find(fe=>fe.id===R.gatewayId);return`<div class="dep-channel-path" data-channel="${n(R.id)}" data-state="${n(R.status)}"><span class="dep-graph-node ${ye?"":"is-unknown"}">${n(ye?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(R.id)}" aria-pressed="${I?.id===R.id}"><strong>${b(R)}</strong><small>${n(R.protocol.toUpperCase())} · ${n(R.endpoint)}</small>${le(R)}</button><i></i><span class="dep-graph-node ${R.pointMappings?.length?"":"is-unknown"}">${R.pointMappings?.length?`已映射 ${R.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${I?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(I.id)}" aria-label="关闭通道详情">×</button><h3>${b(I)}</h3><p>${n(m(I))}</p><p>端点　${n(I.endpoint)}</p><p>最近心跳　${n(I.lastHeartbeatAt||"暂无记录")}</p>${Y(I)}${J(I)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${f}<div class="dep-summary-strip"><span>通道连通 <b>${u?`${d.filter(R=>R.status==="connected").length} / ${d.length}`:"未知"}</b></span><span>登记采集点 <b>${u?D("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${u?D("calculatedPoints"):"未知"}</b></span></div>
    ${$.length?`<div class="dep-issue-line">${$.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n($[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Nn("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(R=>`<option value="${R}" ${e.connStatusFilter===R?"selected":""}>${R==="attention"?"异常（降级或断开）":zn[R]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${k.length?e.connViewMode==="list"?ae:we:`<div class="pacom-empty-state">${u?y?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Ta(e){const t=e.viewScope;return _n(e.tree,t).flatMap(s=>e.sortedBuildingFloors(s.id).slice().reverse()).filter(s=>e.session.scope.allowedFloorIds.includes(s.id)&&(t.level!=="floor"||s.id===t.floorId))}function Ro(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Ll(e){const{tree:t,canEdit:a,caps:s}=e;if(t.projects.length===0)return ka(a,s.spatial,"clipboard-check");const o=Ta(e),d=j=>ua(t,j,e.viewScope.level==="all-projects"),r=e.buildingDeliveries.filter(j=>o.some(E=>E.id===j.floorId)),u=new Map(o.map(j=>[j.id,Ua(e,j.id)])),y=o.filter(j=>!u.get(j.id)?.deferred),f=o.length-y.length,m=y.filter(j=>!!j.plan).length,b=y.filter(j=>u.get(j.id)?.deviceLoadState==="loaded"),S=y.length-b.length,k=b.flatMap(j=>e.buildingDevicesByFloor.get(j.id)??[]),$=k.filter(j=>!!j.planPoint).length,I=k.filter(j=>j.connectivity==="online").length,v=k.filter(j=>j.physicalInstalled&&!!j.hardwareBinding).length,c=b.filter(j=>u.get(j.id)?.deviceCount),q=c.filter(j=>e.edgeSyncByFloor[j.id]?.lastSyncedAt&&!e.edgeSyncByFloor[j.id]?.dirty).length,Y=c.filter(j=>!!u.get(j.id)?.fttRecord).length,J=b.filter(j=>!u.get(j.id)?.deviceCount),le=`${c.length} 层已有登记设备 · ${J.length} 层待登记`,D=S?[b.length?`已读 ${b.length} 层中，${le}`:"设备登记状态待核实",`${S} 层读取失败/无权`].join(" · "):le,ae=new Map(o.map(j=>[j.id,fs(e,j.id,u.get(j.id))])),we=y.filter(j=>ae.get(j.id)?.curDelivery?.status==="delivered").length,R=y.filter(j=>ae.get(j.id)?.curDelivery?.status==="frozen").length,ye=y.filter(j=>u.get(j.id)?.readyForFormalFreeze&&!ae.get(j.id)?.curDelivery).length,fe=[];ye>0&&fe.push(`待冻结 ${ye} 层`),R>0&&fe.push(`待签收 ${R} 层`),we>0&&fe.push(`已交付 ${we} 层`);const xe=e.acceptanceFilter,Ee=xe==="active"?c:xe==="pending"?J:o,ze=[["底图",m,y.length,"层"],["设备标记",$,k.length,"台"],["现场核验",v,k.length,"台"],["设备在线",I,k.length,"台"],["边缘同步",q,c.length,"层"],["全层自检",Y,c.length,"层"],["签收交付",we,y.length,"层"]],Re=c.flatMap(j=>(e.buildingDevicesByFloor.get(j.id)??[]).flatMap(E=>{const W=E.planPoint?!E.hardwareBinding||!E.physicalInstalled?"待绑定或复核":E.connectivity!=="online"?"待恢复连接":"":"待标记";return W?[{floor:j,device:E,problem:W}]:[]})),Pe=c.find(j=>!ae.get(j.id)?.curDelivery)??c.find(j=>ae.get(j.id)?.curDelivery?.status==="frozen")??y[0],Ce=()=>{if(!Pe)return"";const j=n(Pe.id),E=(Te,_e)=>`<div class="dep-issue-line"><span>下一步 · ${n(d(Pe.id))}</span><button class="pacom-btn pacom-btn--primary" ${_e}>${n(Te)}</button></div>`,W=u.get(Pe.id),X=ae.get(Pe.id)?.curDelivery;if(W.deviceLoadState!=="loaded")return W.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':E("重新读取设备",'data-refresh-dep="1"');if(X?.status==="delivered")return"";if(X)return E("查看交付快照",`data-open-snapshot="${n(X.batch.id)}"`);if(!a)return"";if(!W.hasPlan||W.blockers.some(Te=>Te.includes("边界")||Te.includes("轮廓")))return E("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${j}"`);if(W.planAlert)return E("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${j}"`);const ve=Re.find(Te=>Te.floor.id===Pe.id);return ve?E(`处理 ${ve.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${j}" data-matrix-device="${n(ve.device.id)}"`):W.deviceCount?W.syncDirty?E("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${j}"`):!W.fttRecord&&e.canDiagnose?E("执行全层自检",`data-floor-ftt="${j}"`):W.readyForFormalFreeze?E("冻结本层基线",`data-open-freeze-floor="${j}"`):"":E("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${j}"`)},me=e.batchFttResult&&o.some(j=>j.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(o.map(j=>j.buildingId)).size} 栋楼宇 · ${o.length} 个楼层</span>${Nn("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${y.length} 层 · 暂缓 ${f} 层 · ${D}</p>
    <div class="dep-progress-steps">${ze.map(([j,E,W,X])=>{const ve=S>0&&j!=="底图",Te=ve?b.length&&W&&j!=="签收交付"?`已读 ${E} / ${W} ${X} · 部分楼层未读取`:"数据未读全":W?`${E} / ${W} ${X}`:"不适用";return`<div><span>${j}</span><strong>${Te}</strong>${W&&!ve?`<progress aria-label="${j}" value="${E}" max="${W}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Ce():""}
    ${Re.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Re.length} 台</span></h3>${Re.map(({floor:j,device:E,problem:W})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(j.id)}" data-matrix-device="${n(E.id)}"><strong>${n(E.name)}</strong><span>${n(d(j.id))} · ${W}</span>${pe("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${me?`<div class="pacom-banner ${me.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(me.floorName)} ｜ ${me.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${me.passed}/${me.total} 台${me.failedNames.length?` ｜ 异常：${n(me.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${pe("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${fe.length>0?`当前验收进展：${fe.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",o.length],["active","已登记设备",c.length],["pending","待登记设备",J.length]].map(([j,E,W])=>{const X=j==="all"||!S?W:b.length?`已读 ${W}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${xe===j}" id="dep-accept-tab-${j}" aria-controls="dep-accept-floor-panel" data-acc-filter="${j}">${E} ${X}</button>`}).join("")}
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
                  ${Ee.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${S&&xe!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:Ee.map(j=>{const E=e.buildingDevicesByFloor.get(j.id)??[],W=t.zones.filter(ie=>ie.floorId===j.id),X=u.get(j.id),ve=E.some(ie=>ie.connectivity!=="online"&&!ma(ie)),Te=ve?"device_list":"device_network",_e=ae.get(j.id),K=_e.curDelivery,se=e.buildingDeliveries.find(ie=>ie.floorId===j.id&&ie.status!=="draft"),V=_e.label,P=_e.cls,H=s.deferredFloors&&!K;return`
                              <tr style="${X.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(d(j.id))}</strong>
                                    <span class="pacom-row-sub">${j.areaSqm?`${j.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${_e.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(_e.currentVersionTag)}</div>`:se?`<div class="pacom-row-sub dep-nowrap">历史 ${n(se.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(j.id)}">
                                    <span class="pacom-dot ${X.planAlert?"pacom-dot--warning":X.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${X.planAlert?"换图待核对":X.hasPlan?`已传图 ｜ ${W.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${X.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(j.id)}">
                                        <span class="pacom-dot ${E.length>0&&X.placedCount===E.length&&!X.planAlert?"pacom-dot--online":E.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${E.length>0?`${X.placedCount}/${E.length}`:a?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${E.length?"":"disabled"} data-matrix-nav="${Te}" data-matrix-floor="${n(j.id)}" ${ve?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${E.length>0&&X.onlineCount===E.length?"pacom-dot--online":E.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${E.length>0?`${X.onlineCount}/${E.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${E.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(j.id)}">
                                        <span class="pacom-dot ${E.length>0&&X.boundVerifiedCount===E.length?"pacom-dot--online":E.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${E.length>0?`${X.boundVerifiedCount}/${E.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${P}" title="${n(X.blockers.join("；"))}">${V}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${H?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(j.id)}" data-defer-next="${X.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${X.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!X.deferred&&E.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(j.id)}" ${!a||!e.canDiagnose||X.blockers.some(ie=>!ie.includes("FTT"))?`disabled title="${n(X.blockers.filter(ie=>!ie.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${K?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(K.batch.id)}">查看交付</button>`:K?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(K.batch.id)}">${Na(e,K.batch).canSignOff&&s.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(j.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${X.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${xa("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${r.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':r.map(j=>{const E=d(j.floorId),W=Na(e,j),X=e.deliverySnapshotMetaMap[j.id];return`
                          <tr style="${W.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(j.versionTag)}</div>

                            </td>
                            <td>${n(E)}</td>
                            <td><strong>${j.verifiedCount}</strong> / ${j.deviceCount} 台</td>
                            <td>
                              <div>${n(j.frozenBy)}${W.isRejected&&X?.rejectedBy?` → ${n(X.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(j.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${W.badgeCls}">${W.badgeLabel}</span><div class="pacom-row-sub">${W.actionLabel} · ${n(W.validityLabel)}</div>${j.status==="frozen"&&(W.missingEvidence||W.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${W.canSignOff&&s.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(j.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(j.id)}">${j.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Po(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(o=>o.name==="name"||o.name.startsWith("data-"))??[...t.attributes].find(o=>["id","aria-label","type"].includes(o.name));if(!a)return;const s=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:s,index:[...e.querySelectorAll(s)].indexOf(t)}}function to(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}const Fl='button[role="tab"]:not(:disabled)';function Ml(e){for(const t of e.querySelectorAll('[role="tablist"]')){const a=[...t.querySelectorAll(Fl)],s=d=>a.forEach(r=>{r.tabIndex=r===d?0:-1}),o=a.find(d=>d.getAttribute("aria-selected")==="true")??a[0];s(o),t.addEventListener("focusout",d=>{(!(d.relatedTarget instanceof Node)||!t.contains(d.relatedTarget))&&s(o)}),t.addEventListener("keydown",d=>{const r=a.indexOf(d.target);if(r<0||d.altKey||d.ctrlKey||d.metaKey)return;let u;switch(d.key){case"ArrowLeft":u=(r+a.length-1)%a.length;break;case"ArrowRight":u=(r+1)%a.length;break;case"Home":u=0;break;case"End":u=a.length-1;break;default:return}d.preventDefault(),s(a[u]),a[u]?.focus()})}}function Cl(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],s=o=>o?.getAttribute("aria-label")??"";return function(){const d=a().filter(k=>k.open),r=d.at(-1),u=document.activeElement,y=Po(r??e,u),f=u?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),m=u?.closest("[popover]")?.id,b=m?e.querySelector(`[popovertarget="${CSS.escape(m)}"]`):u?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),S=Po(e,b??null);return function(){if(!e.isConnected)return;const $=a(),I=$.at(-1),v=r&&!$.some(q=>s(q)===s(r)),c=v?t.get(s(r)):void 0;for(const q of d)$.some(Y=>s(Y)===s(q))||t.delete(s(q));I&&!d.some(q=>s(q)===s(I))&&t.set(s(I),S??y);for(const q of $)d.some(Y=>s(Y)===s(q))&&q.setAttribute("data-redrawn",""),q.showModal();if(I){if(v&&to(I,c)||s(I)===s(r)&&to(I,y))return;(I.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??I.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else v?to(e,c)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Al(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const s=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(r=>r.tabIndex>=0&&!r.matches(":disabled")&&r.getClientRects().length&&getComputedStyle(r).visibility==="visible"),o=s[0],d=s.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?o:d))&&(e.preventDefault(),(e.shiftKey?d:o)?.focus())}function _a(e,t){return e==="roof"?{kind:e,level:Mt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function To(e){if(e==="RF")return _a("roof",Mt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),s=t??a;if(!s)return null;const o=Number(s[1]),d=t?"above":"below";return!Number.isSafeInteger(o)||o<1||o>Mt[d]?null:_a(d,o)}function Tn(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),s=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Mt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Mt.above} 的整数；仅管理地下楼层时填 0。`};if(s&&(!/^\d+$/.test(s)||Number(s)>Mt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Mt.below} 的整数，未填写表示无地下楼层。`};for(let o=1;o<=Number(a);o+=1)t.push(_a("above",o));for(let o=1;o<=Number(s);o+=1)t.push(_a("below",o));if(e.hasRoof&&t.push(_a("roof",Mt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const o=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(o.length>Mt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Mt.total} 个楼层。`};const d=new Set;for(const r of o){const u=r.split("-"),y=To(u[0]??""),f=u.length===2?To(u[1]??""):null;if(!y||u.length>2||u.length===2&&(!f||y.kind!==f.kind||y.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${r}”不是有效楼层。支持 1F–${Mt.above}F、B1–B${Mt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const m=[];if(f){const b=Math.min(Math.abs(y.level),Math.abs(f.level)),S=Math.max(Math.abs(y.level),Math.abs(f.level));for(let k=b;k<=S;k+=1)m.push(_a(y.kind,k))}else m.push(y);for(const b of m){if(d.has(b.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${b.name} 重复，请删除重复项或重叠范围。`};d.add(b.name),t.push(b)}if(t.length>Mt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Mt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,s)=>a.level-s.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function ca(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function Ln(e,t,a,s){const o=e==="project",d=o?"项目封面图":"楼宇外观 / 白模图",r=o?"项目封面预览":"楼宇外观预览",u=o?t?"projCoverUpload":"newProjCover":t?"bldImgUpload":"newBldImg",y=t?o?"更换封面":"替换图片":a?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${e}" data-object-preview>
      ${a?`<img src="${n(a)}" alt="${r}" />`:pe(o?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${d}${t?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${y}</span>
      <input name="${u}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${e}" aria-label="${y}，${d}" ${s?"":"disabled"} />
    </label>
  </div>`}function _o(e=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${e?"checked":""} /><span></span></label>`}function Oo(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function vs(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Tn(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const No=new WeakSet;function ql(e){if(!e.matches("[data-create-bld]")||No.has(e))return;No.add(e);const t=o=>e.querySelector(`[name="${o}"]`)?.value??"",a=()=>{const o=e.querySelector('[name="bFloorMode"]:checked')?.value,d=o==="whole"||o==="selected"?o:"",r=e.dataset.floorPlanReadonly==="true",u={floorMode:d,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(b=>{const S=b.dataset.projectFloorPanel===d;b.hidden=!S,b.querySelectorAll("input").forEach(k=>{k.disabled=r||!S,k.required=S&&(k.name==="bAbove"||k.name==="bSelectedFloors"),k.removeAttribute("aria-invalid")})});const y=Tn(u);if(!y.ok&&d){const b={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[y.field];e.querySelector(`[name="${b}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),m=vs(u);f&&f.innerHTML!==m&&(f.innerHTML=m)},s=o=>{o.target instanceof HTMLInputElement&&o.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",s),e.addEventListener("change",s),a()}function Dl(e){const{tree:t,canEdit:a,caps:s}=e,o=[];let d="";const r=t.projects.find(f=>f.id===e.activeProjectId)??t.projects[0]??null,u=t.buildings.find(f=>f.id===e.activeBuildingId)??(r?t.buildings.find(f=>f.projectId===r.id):null)??null;if(e.showNewProjectModal){const f=e.projFormDraft;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card dep-object-form" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${Ln("project",!1,f?.imageUrl,a&&s.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${n(f?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${n(f?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${n(f?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" placeholder="如：113.3824" value="${n(f?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" placeholder="如：23.0652" value="${n(f?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
            ${_o(f?.confirmed)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showEditProjectModal&&r){const f=e.projFormDraft;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${n(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${n(r.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${Ln("project",!0,f?.imageUrl??r.imageUrl,a&&s.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${n(f?.name??r.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${n(f?.city??r.city??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${n(f?.address??r.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${n(f?f.lng:r.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${n(f?f.lat:r.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
            ${_o(f?.confirmed)}
            ${Oo("proj",r.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&r){const f=e.bldFormDraft,m={floorMode:f?.floorMode??"",above:f?.above??"",below:f?.below??"",hasRoof:f?.hasRoof??!1,selectedFloors:f?.selectedFloors??""},b=a&&s.createBuilding,S=b?"":"disabled",k=b&&m.floorMode==="whole"?"":"disabled",$=b&&m.floorMode==="selected"?"":"disabled";o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${n(r.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${n(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${Ln("building",!1,f?.imageUrl,b)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${n(f?.name??"")}" required ${S} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${n(f?.area??"")}" ${S} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${m.floorMode==="whole"?"checked":""} required ${S} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${m.floorMode==="selected"?"checked":""} required ${S} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${m.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Mt.above}" step="1" placeholder="填写实际层数" value="${n(m.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${m.floorMode==="whole"?"required":""} ${k} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Mt.below}" step="1" placeholder="留空表示无地下楼层" value="${n(m.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${k} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${m.hasRoof?"checked":""} ${k} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${m.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(m.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${m.floorMode==="selected"?"required":""} ${$} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${vs(m)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(f?.stdFloorArea??"")}" ${S} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const y=e.editingBuildingId?t.buildings.find(f=>f.id===e.editingBuildingId)??null:null;if(y){const f=e.bldFormDraft,m=e.sortedBuildingFloors(y.id),b=y.managedFloorMode==="selected",S=On(y,m);o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${n(y.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${n(y.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${Ln("building",!0,f?.imageUrl??y.imageUrl,a&&s.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??y.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(f?.area??y.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${b?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Mt.above}" value="${n(f?.above??y.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Mt.below}" value="${n(f?.below??y.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${b?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${f?.hasRoof??y.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${S.length>0?`<span class="pacom-row-sub">已建 ${m.length} 个楼层，待补齐 ${S.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${m.length} 个楼层</span>`}
            </div>
            ${Oo("building",y.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&u){const f=e.floorFormDraft;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${n(u.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${n(u.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${n(f?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${n(f?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showBatchModal&&u){const f=e.sortedBuildingFloors(u.id),{counts:m,duplicates:b,missing:S,ready:k}=ls(e.pendingBatchUploads,f),$=m.size,I=b.size>0,v=Array.from(m.keys()).filter(c=>!!f.find(q=>q.id===c)?.plan).length;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(c=>c.id===u.projectId)?.name??"")} / ${n(u.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${n(u.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!s.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!s.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${n(u.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!s.spatial?"disabled":""} />
              </label>
            </div>
            ${I?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:v>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${v} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${$} 层 · 待选 ${S} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(c=>{const q=!!(c.matchedFloorId&&b.has(c.matchedFloorId)),Y=c.matchedFloorId?!!f.find(J=>J.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${q?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(c.file.name)}">${n(c.file.name)}</div>
                              ${q?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':Y?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(c.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${f.map(J=>`<option value="${n(J.id)}" ${c.matchedFloorId===J.id?"selected":""}>${n(J.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${n(c.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${c.error?`<span role="alert">${n(c.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(n).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!k||e.batchBusy||!a||!s.spatial?"disabled":""}>确认导入（${$} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&u){const f=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(u.id).filter(b=>b.id!==e.copyZoneSourceFloorId);f&&m.length>0&&o.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(f.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ca(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(b=>{const S=e.copyTargetFloorIds.has(b.id),k=t.zones.filter($=>$.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${S?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(b.id)}" data-copy-target-floor="${n(b.id)}" ${S?"checked":""} style="margin:0;" />
                        <span>${n(b.name)}${k>0?` (${k}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${n(f.id)}" ${e.copyTargetFloorIds.size===0||!a||!s.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const f=t.zones.filter(m=>m.floorId===e.activeFloorId);o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${so.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${f.map(m=>`<option value="${n(m.id)}">${n(m.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <span class="pacom-row-sub">新增设备初始为「待入网 ｜ 未标记」状态，创建后将引导点图落点并完成硬件绑定。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.groupModal){const f=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(q=>q.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,b=io[m],S=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],k=new Set(e.groupModal.draftMemberIds),$=m==="mesh_auto"?e.floorDevices.filter(q=>q.category==="gateway"):[],I=new Set($.map(q=>q.id));m==="mesh_auto"&&I.forEach(q=>k.add(q));const v=m==="mesh_auto"?e.floorDevices.filter(q=>ma(q)&&q.category!=="gateway"):e.floorDevices,c=m==="mesh_auto"&&S.includes("灯")&&!v.some(q=>q.category==="lighting"&&k.has(q.id));o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${n(e.groupModal.draftName)}" required />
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
                  ${b.map(q=>`<option value="${q}" ${S===q?"selected":""}>${q}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${$.length>0?n($.map(q=>q.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${$.map(q=>`<input type="hidden" name="gMemberIds" value="${n(q.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${v.length} 台）</span>
                  ${xa("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&v.some(q=>q.category==="lighting"||q.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${v.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':v.map(q=>{const Y=k.has(q.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(q.id)}" ${Y?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(q.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${cn[q.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.deviceGroups?"disabled":""}>${f?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const f=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(c=>c.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,b=f?.projectId??m?.projectId??"",S=t.buildings.filter(c=>c.projectId===b),k=m?.buildingId??f?.buildingId??"",$=k?e.sortedBuildingFloors(k):[],I=m?.floorId??f?.floorId??"",v=m?.protocol??f?.protocol??"bacnet_ip";o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${f||e.viewScope.level!=="all-projects"?`<strong>${n(t.projects.find(c=>c.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(c=>`<option value="${n(c.id)}" ${c.id===b?"selected":""}>${n(c.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${n(m?.name??f?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${S.map(c=>`<option value="${n(c.id)}" ${k===c.id?"selected":""}>${n(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${k?"":"disabled"}>
                  <option value="">${k?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${$.map(c=>`<option value="${n(c.id)}" ${I===c.id?"selected":""}>${n(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,q])=>`<option value="${c}" ${v===c?"selected":""}>${q}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${n(m?.endpoint??f?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.manageConnections?"disabled":""}>${f?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(q=>q.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(q.id))?.id??"",b=t.floors.find(q=>q.id===m),S=m?Ua(e,m):null,k=m&&!S?.deferred?fo(e,m):null,$=!S||S.deviceCount===0,I=!!S?.deferred,v=!!k,c=!!S?.readyForFormalFreeze&&!v;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${xa("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${n(ua(t,m,!0))}</strong></div>
            ${I?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${n(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:$?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:v&&k?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${k.status==="delivered"?`当前基线已完成签收交付（${n(k.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(k.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${k.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${n(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${S.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${n(S.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${$||I||v?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${v&&k?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(k.batch.id)}">${k.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!$&&!I&&!c&&s.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(m)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!a||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:f,meta:m}=e.snapshotDetailModal,b=Na(e,f,m),S=m.snapshotSource==="legacy_missing";d=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(f.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ca(e.modalError)}
            <p class="pacom-row-sub">${n(b.actionLabel)} · ${n(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${n(m.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${n(m.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${m.planVersion>0?`v${m.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${m.edgeSyncVersion?`v${m.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${f.verifiedCount} / ${f.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${n(f.frozenBy)} ｜ 时间：${n(f.frozenAt.replace("T"," ").slice(0,19))}${m.fttPassedAt?` ｜ 自检凭证：${n(m.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${S?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(k=>{const $=pn(k.connectivity,k.bound),I=k.placed&&k.planX!==void 0&&k.planY!==void 0?`${Math.round(k.planX*100)}% / ${Math.round(k.planY*100)}%`:k.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(k.name)}</strong>
                                          <div class="pacom-row-sub">${n(k.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${I}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${k.bound?`${n((k.protocol??"").toUpperCase())} ${n(k.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(k.gatewayName??"—")}${k.portOrChannel?` ｜ ${n(k.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(k.paramsSummary??"未记录参数")}</span><div>${k.diagnostic?`${k.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(k.diagnostic.recordedAt)} · ${n(k.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${k.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${k.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${$.cls}" style="margin-left:4px;">${$.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${f.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${n(m.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${m.signedOffAt?`签收时间：${n(m.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${n(m.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?S?`<div class="pacom-row-sub">当前记录核验进度 ${f.verifiedCount}/${f.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${f.verifiedCount}/${f.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:b.canSignOff&&s.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${n(f.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                               ${s.rejectDelivery&&a?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${e.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary">确认签收交付</button>
                             </div>
                           </form>
                           ${e.snapshotRejectOpen&&s.rejectDelivery&&a?`<form data-confirm-reject-delivery="${n(f.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong style="font-size:13px; font-weight:500; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${n(e.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:b.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${n(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${n(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${n(m.rejectReason??f.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${n(f.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const f=t.floors.find($=>$.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],S=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter($=>!!$.planPoint),k=e.lightMarkers.filter($=>$.floorId===e.planSwapReviewFloorId);if(f&&m){const $=Sa(f),I=a&&e.session.scope.allowedFloorIds.includes(f.id)&&!e.session.scope.allowedZoneIds?.length,v=$?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",c=[...S.map(q=>({name:q.name,point:q.planPoint})),...k.map(q=>({name:q.label,point:q}))];o.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(f.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${S.length} 台 ｜ 关联回路灯点 ${k.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:q,point:Y})=>`<div class="dep-check-item">
                  <span>${n(q)}</span>
                  <span class="pacom-row-sub">${Math.round(Y.x*100)}%, ${Math.round(Y.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${v?`<p class="pacom-row-sub">${n(v)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${n(f.id)}" ${v?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const f=e.confirmDialog;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${n(f.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${n(f.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${pe("x",16)}</button>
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
      </dialog>`)}return e.lightboxPlan&&o.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${n(e.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${n(e.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${pe("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:o.join(""),evidenceDock:d}}function Uo(e,t,a,s,o,d,r){const u=a.buildings.filter(c=>e==="project"?c.projectId===t:c.id===t),y=new Set(u.map(c=>c.id)),f=e==="project"?t:u[0]?.projectId,m=a.floors.filter(c=>y.has(c.buildingId)),b=o&&s.canEditDeployment&&f!==void 0&&a.projects.some(c=>c.id===f)&&s.allowedProjectIds.includes(f)&&u.every(c=>s.allowedBuildingIds.includes(c.id))&&m.every(c=>s.allowedFloorIds.includes(c.id))&&!s.allowedZoneIds?.length,S=new Map;for(const c of m){const q=d.get(c.id);b&&q&&r[c.id]?.state==="loaded"&&q.every(Y=>Y.floorId===c.id)&&S.set(c.id,q)}const k=new Map;let $=!1;function I(){if(!b)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!$&&k.size)return{state:"retry",reason:[...k.values()].some(Y=>Y==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(S.size!==m.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const c=Ns([...S.values()].flat());return{state:c?"blocked":"ready",reason:c}}async function v(c,q){if($||!b)return;const Y=m.filter(J=>!S.has(J.id));$=!0;try{for(let J=0;J<Y.length&&q();J+=4)await Promise.all(Y.slice(J,J+4).map(async le=>{try{const D=await c(le.id);if(D.some(ae=>ae.floorId!==le.id))throw new Error("设备清单与楼层不符");S.set(le.id,D),k.delete(le.id)}catch(D){k.set(le.id,Xt(D).status)}}))}finally{$=!1}}return{kind:e,id:t,status:I,readMissing:v}}function zl(){let e=null,t=null;function a(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function s(y,f){const m=y.getBoundingClientRect(),b=f.getBoundingClientRect(),S=16,k=8;let $=m.left+m.width/2-b.width/2;$=Math.max(S,Math.min(window.innerWidth-b.width-S,$));let I=m.bottom+k;I+b.height+S>window.innerHeight&&(I=m.top-b.height-k),I=Math.max(S,Math.min(window.innerHeight-b.height-S,I)),y.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&m.right+k+b.width<=window.innerWidth-S&&($=m.right+k,I=Math.max(S,Math.min(window.innerHeight-b.height-S,m.top+(m.height-b.height)/2))),f.style.left=`${Math.round($)}px`,f.style.top=`${Math.round(I)}px`}function o(y){const f=y.hasAttribute("data-dep-hint"),m=(y.dataset.depHint??y.dataset.depInfo)?.trim();if(!m)return;if(e===y){f||a();return}a(),e=y,f||y.setAttribute("aria-expanded","true");const b=document.createElement("div");b.className="pacom-info-popover",f&&(b.dataset.passive=""),b.setAttribute("role","tooltip"),b.textContent=m,b.id="dep-active-info",y.setAttribute("aria-describedby",b.id),(y.closest("dialog:modal")??document.body).appendChild(b),t=b,s(y,b)}const d=y=>{const f=y.target;t&&(t.contains(f)||e?.contains(f))||a()},r=y=>{y.key==="Escape"&&t&&(y.preventDefault(),y.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),a())},u=()=>{e&&t&&(document.body.contains(e)?s(e,t):a())};return document.addEventListener("click",d),document.addEventListener("keydown",r),window.addEventListener("resize",u),window.addEventListener("scroll",u,!0),{bind(y){e&&!document.body.contains(e)&&a(),y.querySelectorAll("[data-dep-hint]").forEach(f=>{f.addEventListener("pointerenter",m=>{m.pointerType!=="touch"&&o(f)}),f.addEventListener("focus",()=>{f.matches(":focus-visible")&&o(f)}),f.addEventListener("pointerleave",()=>{e===f&&!f.matches(":focus-visible")&&a()}),f.addEventListener("blur",()=>{e===f&&a()})}),y.querySelectorAll("[data-dep-info]").forEach(f=>{f.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),o(f)})})},close:a,destroy(){a(),document.removeEventListener("click",d),document.removeEventListener("keydown",r),window.removeEventListener("resize",u),window.removeEventListener("scroll",u,!0)}}}function ro(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function go(e,t,a={}){const s=e.managementBoundary,o=[],d=[];s?.mode==="partial"&&o.push(`<polygon class="plan-management-line${Sa(e)?" needs-review":""}" points="${ro(s.vertices)}"><title>${n(s.areaName)}</title></polygon>`);for(const r of t){if(r.floorId!==e.id||!r.outline||r.id===a.omitId)continue;const u=a.selectedId===r.id,y=Va(r,e),f=a.action==="filter-zone"&&u?"all":r.id,m=a.action?` data-${a.action}="${n(f)}"`:"",b=a.detail?.(r),S=n(r.name+(y?" · 待复核":"")+(b?` · ${b}`:""));if(o.push(`<polygon class="plan-zone-shape${u?" is-selected":""}${y?" needs-review":""}" data-zone-shape="${n(r.id)}" points="${ro(r.outline.vertices)}"${m}><title>${S}</title></polygon>`),a.labels===!1)continue;const k=_s(r.outline.vertices);if(!k)continue;const $=`left:${k.x*100}%;top:${k.y*100}%`;d.push(m?`<button type="button" class="plan-zone-label" style="${$}"${m} aria-pressed="${u}">${S}</button>`:`<span class="plan-zone-label" style="${$}">${S}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${o.join("")}</svg>${d.join("")}`}function Oa(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function bs(e,t,a){const s=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${s}" data-object-actions="${s}" aria-label="${n(t)}的更多操作">${pe("more-horizontal",16)}</button>
    <div popover="auto" id="${s}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function hs(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(v=>v.id===e.selectedId)??null;if(!a)return"";const{canEdit:s,caps:o}=e,d=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:ps(e.activeFloorId)},r=e.lightMarkers.filter(v=>v.deviceId===a.id),u=e.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},y=pn(a.connectivity,!!a.hardwareBinding),f=Oa(s,o.lightMarkers,"待后端回路灯点接口对接"),m=Oa(s,o.meshRoles,"待后端蓝牙 Mesh 接口对接"),b=Oa(s,o.deviceParams,"待后端自治参数下发接口对接"),S=Oa(s,o.manageDevice,"待后端设备管理接口对接"),k=e.tree.zones.filter(v=>v.floorId===e.activeFloorId),$=e.floorDevices.filter(v=>v.category==="gateway"),I=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:$[0]?.id??""),protocol:a.hardwareBinding?.protocol??lo[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${y.cls}">${y.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(cn[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${S}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${pe("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${n(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${n(a.name)}" required ${S} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${S}>
                <option value="">暂不分配</option>
                ${k.map(v=>`<option value="${n(v.id)}" ${a.logicalZoneId===v.id?"selected":""}>${n(v.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${n(a.id)}" ${S}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${S}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${s?"":'disabled title="当前角色为只读权限"'}>${e.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n(a.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${s?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${r.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${n(a.id)}" ${f}>+ 添加灯点</button>
                </div>
                ${r.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':r.map(v=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${n(v.channel)}</strong> ｜ ${n(v.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${n(v.id)}" ${f}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ma(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${xa("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${n(d.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${d.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${n(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${d.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${n(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${s?"":"disabled"}>
                    ${$.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${$.map(v=>`<option value="${n(v.id)}" ${I.gatewayId===v.id?"selected":""}>${n(v.name)}${v.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${n(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${s?"":"disabled"}>
                  ${lo.map(v=>`<option value="${v}" ${I.protocol===v?"selected":""}>${v.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${n(I.networkAddress)}" ${s?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${n(I.portOrChannel)}" ${s?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${I.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${n(I.modbusUnitId)}" ${s?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${I.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${s?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${s?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:`
          <form data-save-dev-params="${n(a.id)}" data-dev-cat="${n(a.category)}" class="dep-drawer-section">
            ${a.category==="hvac"?`
                <div>
                  <div class="dep-drawer-section-title">暖通温控与保护参数</div>
                  <div class="pacom-row-sub">设定温度安全边界与无人节能回退，保存后需重同步并复检</div>
                </div>
                <div class="dep-param-grid">
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${u.coolMinC??22}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${u.heatMaxC??26}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${u.unoccupiedDelayMin??20}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${u.minCycleMin??5}" ${b} /></label>
                </div>`:a.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${u.heartbeatSec??30}" ${b} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${u.offlineHoldMin??120}" ${b} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${u.cacheFlushSec??60}" ${b} /></label>
                  </div>`:a.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${u.pollSec??15}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${u.ctRatio??1}" ${b} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${u.demandWindowMin??15}" ${b} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${u.offDelayMin}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${u.restoreMin}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${u.luxOn}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${u.luxOff}" ${b} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${b}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function Bl(e){const{tree:t,canEdit:a,caps:s}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${ka(a,s.spatial,"map-pin")}</div>
        </main>
      </div>`;const o=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],d=o.find(c=>c.id===e.activeFloorId)??o[0],r=e.floorDevices,u=t.zones.filter(c=>c.floorId===e.activeFloorId),y=e.drawerOpen?r.find(c=>c.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),m=r.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||f&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(f))),b=r.filter(c=>!c.planPoint).length,S=e.planChangeAlerts[e.activeFloorId]??null,k=r.find(c=>c.category==="lighting")??null,$=e.canvasBrush==="light_marker"&&y?.category==="lighting"&&a&&s.lightMarkers,I=!!d?.plan,v=Oa(a,s.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${I?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${pe("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${pe("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${r.length}${b>0?` ｜ 未标记 ${b}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${n(d?.name??"当前楼层")} 设备池（${m.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${pe("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${r.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${r.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${r.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${m.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':m.map(c=>`
                                <div class="pacom-row ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${n(c.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px; font-weight:450;">${n(c.name)}</div>
                                    <div class="pacom-row-sub">${n(e.getZoneLabel(c.logicalZoneId))} ｜ ${c.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${c.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${c.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${n(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${pe("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&y?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(y.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(y.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${k?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(k.id)}">选中 ${n(zo(k))}</button>`:""}
                   </div>`:S?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${S.currentVersion}，请核对本层 ${r.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${n(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&d?.plan&&!u.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${n(d.id)}">前往楼层配置</button></div>`:d?.plan&&r.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||$?"crosshair":"grab"};">
          ${d?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${n(d.plan.imageUrl)}" alt="${n(d.name)} 平面底图" />
                  ${go(d,u,{labels:e.canvasBrush==="zone"})}
                  ${r.filter(c=>c.planPoint).map(c=>{const q=a&&e.canvasBrush==="device"&&!e.placingMode,Y=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${q?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(c.id)}" ${q?`data-drag-pin="${n(c.id)}"`:""}
                          title="${n(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${q?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${Y}"></span>
                          <span>${n(zo(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>r.some(q=>q.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${n(c.label)}（${n(c.channel)}）">
                              ${pe("sparkles",12)}<span>${n(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${n(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${pe("upload",20)}</div>
                    <strong class="dep-empty-title">${n(d?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&s.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&s.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${n(d?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${n(e.activeFloorId)}" accept="image/*" data-upload-floor="${n(e.activeFloorId)}" style="display:none;" ${v} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${n(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${rs(o,e.activeFloorId,"scrubber-floor")}

        ${I?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${pe("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${pe("plus",16)}</button>
            </div>`:""}
      </main>
      ${hs(e,!1)}
    </div>
  `}function Rl(e){if(e.tree.projects.length===0)return ka(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,s=ss(e),o=a.filter(I=>I.connectivity==="online").length,d=a.filter(I=>I.connectivity==="offline").length,r=a.filter(os).length,u=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),y=e.floorDeviceLoadState??{},f=t?Object.entries(y).filter(([,I])=>I.state!=="loaded"):e.activeFloorId&&y[e.activeFloorId]&&y[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,y[e.activeFloorId]]]:[],m=f.length>0,b=I=>m?"":`（${I}）`,S=t?Object.values(y).filter(I=>I.state==="loaded").length:m?0:1,k=m&&f.every(([,I])=>I.state==="forbidden"),$=m?S===0?k?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${s.length} 台 · 已读取 ${a.length} 台（已读 ${S} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${s.length} 台 · 当前范围 ${a.length} 台（${o} 在线、${d} 离线${r?`、${r} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Nn("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${n(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${b(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${b(o)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${b(d)}</option>
              ${r>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${b(r)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${b(a.filter(I=>!I.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(cn).map(I=>`<option value="${I}" ${e.listCategoryFilter===I?"selected":""}>${cn[I]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${pe("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n($)}</span>
        </div>

        ${e.inventoryView==="topology"?gs(e,s):`<div class="pacom-table-card">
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
                ${s.length===0?a.length===0?m?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${k?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(f.map(([,I])=>I.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${u?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:s.map(I=>`
                          <tr style="${t?"":"cursor:pointer;"} ${I.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(I.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(I.name)}</div>
                              <div class="pacom-row-sub">${t?n(ua(e.tree,I.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(I.logicalZoneId))} ｜ ${n(cn[I.category])} ｜ v${I.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${I.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${I.hardwareBinding?I.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span>
                                ${I.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${I.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${I.planPoint?`${Math.round(I.planPoint.x*100)}%, ${Math.round(I.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${I.hardwareBinding?`<strong>${n(I.hardwareBinding.protocol.toUpperCase())} · ${n(I.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(I.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const v=pn(I.connectivity,!!I.hardwareBinding);return`<span class="pacom-badge ${v.cls}">${v.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(I.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(I.id)}">查看绑定</button>
                                ${bs("dep-device-"+I.id,I.name,`
                                ${I.hardwareBinding&&!I.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${n(I.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${n(I.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${n(I.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${n(I.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${hs(e,!0)}
    </div>
  `}function Pl(e){if(e.tree.projects.length===0)return ka(e.canEdit,e.caps.spatial,"folder-kanban");const t=Oa(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(m=>[m.id,m])),s=e.groupSearch.trim().toLowerCase(),o=e.groups.filter(m=>[m.name,...m.deviceIds.map(b=>a.get(b)?.name??"")].some(b=>b.toLowerCase().includes(s))),d=o.filter(m=>m.track==="mesh_auto"),r=o.filter(m=>m.track==="cloud_biz"),u=o.find(m=>m.id===e.selectedGroupId)??o[0],y=m=>{const b=m.map(S=>a.get(S)?.name??S).slice(0,3);return b.length===0?"暂未编排成员设备":`${b.join("、")}${m.length>3?` 等 ${m.length} 台`:""}`},f=m=>{const b=m.deviceIds.map(k=>a.get(k)),S=m.track==="mesh_auto"&&m.groupType.includes("灯")&&!b.some(k=>k?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${m.id===u?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(m.id)}" aria-expanded="${m.id===u?.id}">${n(m.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(m.groupType)}</span>
          ${S?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${m.deviceIds.length} 台成员 · ${b.filter(k=>!k||k.connectivity!=="online").length} 台待检查 ｜ ${n(y(m.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(m.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${bs("dep-group-"+m.id,m.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(m.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${n(m.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${n(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${d.length}）</span>
            ${xa("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${d.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${s?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:d.map(f).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${r.length}）</span>
            ${xa("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${s?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:r.map(f).join("")}
        </div>
      </section>
    </div>
    ${u?`<section class="dep-section-card"><h3>${n(u.name)} · 成员</h3>${u.deviceIds.map(m=>{const b=a.get(m);return b?`<div class="pacom-setting-row"><span>${n(b.name)} <small>${n(pn(b.connectivity,!!b.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(m)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Tl(e){if(e.tree.projects.length===0)return ka(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(o=>o.category==="gateway"),s=t.filter(o=>o.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(o=>o.category!=="gateway"&&o.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(o=>o.category!=="gateway"&&o.hardwareBinding&&ma(o)).length}</b> · 有线末端 <b>${t.filter(o=>o.category!=="gateway"&&o.hardwareBinding&&!ma(o)).length}</b></span><span>在线 <b>${s.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Nn("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(o=>`<p>${n(o.title)} ${o.deviceId?`<button class="pacom-btn" data-topo-jump="${n(o.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?gs(e):`<div class="dep-binding-graph">${e.groups.map(o=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(o.name)}<small>${n(o.groupType)}</small></strong><ul class="dep-graph-targets">${o.deviceIds.map(d=>{const r=t.find(u=>u.id===d);return r?`<li><button class="dep-graph-node" data-topo-jump="${n(d)}">${n(r.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function $a(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function _l(e,t,a){const{tree:s,canEdit:o,caps:d}=e;if(s.projects.length===0)return ka(o,d.spatial,"layers");const r=s.projects.find(y=>y.id===e.activeProjectId)??s.projects[0],u=s.buildings.filter(y=>y.projectId===r.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const y=u.find(f=>f.id===e.activeBuildingId)??u[0]??null;if(!y)return Vo(e,r,u);if(e.projectDrill==="floor"){const f=e.sortedBuildingFloors(y.id),m=f.find(b=>b.id===e.activeFloorId)??f[0]??null;if(m)return Nl(e,r,y,f,m,t,a)}return Ol(e,r,u,y)}return Vo(e,r,u)}function ys(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function $s(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function Vo(e,t,a){const{canEdit:s,caps:o}=e,d=$a(s,o.spatial,"待后端空间建档接口对接"),r=$a(s,o.createBuilding,"暂不支持创建楼宇与楼层"),u=a.flatMap(S=>e.sortedBuildingFloors(S.id)),y=yl(t),f=hl(t),m=u.filter(S=>!!S.plan).length,b=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${n(t.imageUrl)}" alt="" />`:pe("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${n(t.name)}</strong>
            <span class="pacom-row-sub">${n(b)}</span>
            <span class="pacom-row-sub">${a.length} 栋楼宇 · ${u.length} 个已建楼层${u.length?` · 底图 ${m}/${u.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>编辑项目</button>
      </div>
      ${a.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${pe("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${y?`<a class="pacom-btn" href="${n(y)}" target="_blank" rel="noopener noreferrer">项目地图 ${pe("map-pin",14)}</a>`:f?`<span class="pacom-row-sub" data-project-coords="${n(f)}">${pe("map-pin",14)} 坐标：${n(f)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${r}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${cs()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${n(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${pe("building-2",16)} ${n(t.name)}</div><ul class="dep-spatial-children">
              ${a.map(S=>{const k=e.sortedBuildingFloors(S.id),$=k.filter(v=>!!v.plan).length,I=S.managedFloorMode==="whole"?On(S,k):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${n(S.id)}" aria-label="进入 ${n(S.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${S.imageUrl?`<img src="${n(S.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${pe("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${n(S.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${n(ys(S,k))}</span>
                        <span class="pacom-row-sub">${k.length?`底图 ${$}/${k.length}${$===k.length?" · 已齐全":` · 待上传 ${k.length-$} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${pe("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${I.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${n(S.id)}" ${d}>补齐 ${I.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${n(S.id)}" ${d}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${y?`<a class="pacom-btn" href="${n(y)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${pe("map-pin",14)}</a>`:f?`<span class="pacom-row-sub" data-project-coords="${n(f)}">${pe("map-pin",14)} 坐标：${n(f)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function Ol(e,t,a,s){const{canEdit:o,caps:d}=e,r=$a(o,d.spatial,"待后端空间建档接口对接"),u=e.sortedBuildingFloors(s.id),y=u.filter(c=>!c.plan),f=y.length,m=f===1?y[0]:null,b=u.filter(c=>e.tree.zones.filter(q=>q.floorId===c.id).length===0).length,S=s.managedFloorMode==="whole"?On(s,u):[],k=u.filter(c=>!c.areaSqm),$=k.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),I=e.floorListSearch.trim().toLowerCase(),v=u.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(q=>q.floorId===c.id).length>0)return!1;if(I){const q=e.tree.zones.filter(Y=>Y.floorId===c.id).map(Y=>Y.name).join(" ");if(!`${c.name} ${q}`.toLowerCase().includes(I))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${$s(t.name,s.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(c=>`<option value="${n(c.id)}" ${c.id===s.id?"selected":""}>${n(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${n(ys(s,u))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${pe("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(s.id)}" ${r}>楼宇参数</button>
                   ${k.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(s.id)}" ${r}>批量填面积</button>`:""}
                   ${u.length>0&&S.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${n(s.id)}" ${r}>补齐缺失 ${S.length} 层</button>`:""}
                   ${u.length>0&&f===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${u.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!d.spatial?"0.45":"1"};">
                 <span>上传 ${n(m.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${n(m.id)}" accept="image/*" data-upload-floor="${n(m.id)}" ${r} />
               </label>`:f>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${u.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${pe("layers",20)}</div>
          <strong class="dep-empty-title">${n(s.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${u.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${f}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${b}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${n(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${n(s.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${$.length===0||!o||!d.spatial?"disabled":""}>应用至 ${$.length} 个空缺层</button>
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
                ${v.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':v.map(c=>{const q=e.tree.zones.filter(Y=>Y.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(c.managementBoundary.areaName)}</span>${Sa(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${n(s.name)} ${n(c.name)} 平面底图" data-lb-src="${n(c.plan.imageUrl)}" title="查看大图"><img src="${n(c.plan.imageUrl)}" alt="${n(c.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!d.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${n(c.id)}" accept="image/*" data-upload-floor="${n(c.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${q.length>0?`<span>${q.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(q.slice(0,2).map(Y=>Y.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${q.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${n(c.id)}">${o?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${v.length} / ${u.length} 层 ｜ 已传底图 ${u.length-f} 层</span>
          </div>
        </div>`}
    </div>
  `}function Nl(e,t,a,s,o,d,r){const{canEdit:u,caps:y}=e,f=$a(u,y.spatial,"待后端空间建档接口对接"),m=$a(u,y.floorDocs,"待后端工程资料接口对接"),b=e.tree.zones.filter(v=>v.floorId===o.id),S=e.floorDocs.filter(v=>v.floorId===o.id),k=e.floorDevices.filter(v=>v.floorId===o.id),$=s.filter(v=>v.id!==o.id),I=u&&y.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${$s(t.name,a.name,o.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${o.plan?`底图 v${o.plan.planVersion}`:"待上传底图"} · ${b.length} 个功能区</span>
        </div>
      </div>
      ${o.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(o.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${rs(s,o.id,"drill-floor-btn")}${o.plan?cs():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${o.plan?d(o):""}
    <div class="dep-plan-preview-box" ${I?`data-single-floor-drop="${n(o.id)}"`:""}>
      ${o.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${n(a.name)} ${n(o.name)} 平面底图" data-lb-src="${n(o.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${I?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${n(o.id)}" accept="image/*" data-upload-floor="${n(o.id)}" ${f} />
        </label>
        ${o.managementBoundary?.mode==="partial"||b.some(v=>v.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${n(o.id)}" ${f}>移除底图</button>`}
      </div>`:""}
      ${o.plan?r(o):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${pe("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${n(o.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${I?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":u?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${I?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${n(o.id)}" accept="image/*" data-upload-floor="${n(o.id)}" ${f} />
               </label>`:""}
             </div>`}
    </div>

    ${o.plan?"":d(o)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${k.length} 台设备 ｜ ${b.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${n(o.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${n(o.name)}" required ${f} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${n(o.areaSqm??"")}" placeholder="选填" ${f} />
            </label>
            <button type="submit" class="pacom-btn" ${f}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(o.id)}" ${!u||!y.spatial||k.length>0?`disabled title="${k.length>0?`已关联 ${k.length} 台设备，请先解绑后再删除`:u?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${b.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${S.length}）</button>
            </div>
            ${xa("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?b.length>0&&$.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${n(o.id)}" ${f}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!u||!y.floorDocs?"not-allowed":"pointer"}; opacity:${!u||!y.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${n(o.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${n(o.id)}" style="display:none;" ${m} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${b.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${ds.map(v=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(v.key)}" data-tpl-floor="${n(o.id)}" ${f}>+ ${n(v.label)}</button>`).join("")}
                    </div>
                  </div>`:b.map(v=>e.editingZoneId===v.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${n(v.id)}" data-zone-floor="${n(o.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${n(v.name)}" required ${f} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${f}>
                                  ${Object.keys(Pa).map(c=>`<option value="${c}" ${v.category===c?"selected":""}>${Pa[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(v.name)} <span class="pacom-badge pacom-badge--neutral">${n(Pa[v.category]??v.category)}</span></span><span class="pacom-row-sub">${v.outline?Va(v,o)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${o.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(v.id)}" ${Sa(o)?'disabled title="请先复核管理边界"':f}>${v.outline?Va(v,o)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${n(v.id)}" ${f}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${n(v.id)}" ${f}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${n(o.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${n(o.name)} 东侧实验区" required ${f} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${f}>
                    ${Object.keys(Pa).map(v=>`<option value="${v}">${Pa[v]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${f}>+ 添加功能区</button>
              </form>`:S.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':S.map(v=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${n(v.name)}</span>
                        <span class="pacom-row-sub">${n(v.boundScope)} · ${v.planVersion?`关联底图 v${v.planVersion}`:"未记录底图版本"} ｜ ${n(v.size)} ｜ ${n(v.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${n(v.id)}" data-doc-category="${n(v.id)}" aria-label="资料分类" style="width:108px;" ${$a(u,y.manageDocs,"待后端资料分类接口对接")}>
                          ${Sl.map(c=>`<option value="${c}" ${v.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(v.id)}">${v.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(v.id)}" ${$a(u,y.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Fn(e,t,a){const s=e.projects.find(r=>r.id===t?.projectId);if(!s)return{level:"overview",projectId:(e.projects.find(u=>u.id===a)??e.projects[0])?.id??""};const o=e.buildings.find(r=>r.id===t?.buildingId&&r.projectId===s.id);if(!o||t?.level==="overview")return{level:"overview",projectId:s.id};const d=e.floors.find(r=>r.id===t?.floorId&&r.buildingId===o.id);return!d||t?.level!=="floor"?{level:"building",projectId:s.id,buildingId:o.id}:{level:"floor",projectId:s.id,buildingId:o.id,floorId:d.id}}function Yt(e,t){return e.querySelector(`input[name="${t}"]`)?.value??""}function Ul(e,t){return{name:Yt(e,"pName"),city:Yt(e,"pCity"),address:Yt(e,"pAddr"),lng:Yt(e,"pLng"),lat:Yt(e,"pLat"),imageUrl:t,confirmed:e.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function Vl(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Yt(e,"bName"),area:Yt(e,"bArea"),stdFloorArea:Yt(e,"bStdFloorArea"),above:Yt(e,"bAbove"),below:Yt(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Yt(e,"bSelectedFloors"),imageUrl:t}}function ws(e,t){const a=e.lng.trim(),s=e.lat.trim();if(!a&&!s)return{valid:!0,changed:!!t,point:null};const o={lng:Number(a),lat:Number(s)};return{valid:!!a&&!!s&&Number.isFinite(o.lng)&&Number.isFinite(o.lat)&&Math.abs(o.lng)<=180&&Math.abs(o.lat)<=90,changed:!t||o.lng!==t.lng||o.lat!==t.lat,point:o}}function Ho(e,t,a){const s=e.name.trim(),o=ws(e,t?.location);if(!s||!o.valid||o.changed&&!e.confirmed)return null;const d={};s!==t?.name.trim()&&(d.name=s);for(const r of["city","address"]){const u=e[r].trim();u!==(t?.[r]??"").trim()&&(d[r]=u)}return e.imageUrl&&e.imageUrl!==t?.imageUrl&&(d.imageUrl=e.imageUrl),o.changed&&(d.location=o.point?{...o.point,crs:t?.location?.crs??"GCJ02",confirmed:!0,confirmedAt:a}:null),d}function Wo(e,t){const a=e.name.trim(),s=e.area.trim()?Number(e.area):null;if(!a||s!==null&&(!Number.isFinite(s)||s<0))return null;const o={};if(a!==t.name.trim()&&(o.name=a),s!==(t.areaSqm??null)&&(o.areaSqm=s),e.imageUrl&&e.imageUrl!==t.imageUrl&&(o.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const d=Number(e.above),r=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(d)||d<0||d>Mt.above||!Number.isInteger(r)||r<0||r>Mt.below||!(d||r||e.hasRoof))return null;d!==t.aboveFloors&&(o.aboveFloors=d),r!==t.belowFloors&&(o.belowFloors=r),e.hasRoof!==t.hasRoof&&(o.hasRoof=e.hasRoof)}return o}function on(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Hl(e,{floor:t,zones:a}){const s=a.find(o=>o.id===e.id);return(!e.id||!!s)&&e.revision===(s?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Ba=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Wl={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Mn=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Zl(){const e=new Map,t=new Map;function a(d,r){if(!d.plan)return;const u=structuredClone(r?.outline?.vertices??[]);e.set(d.id,{id:r?.id,name:r?.name??"",category:r?.category??"office",revision:r?.revision??0,planVersion:d.plan.planVersion,boundaryRevision:d.managementBoundary?.revision??0,vertices:u,history:[],selected:-1,cursor:u.at(-1)??{x:.5,y:.5},saving:!1,error:""}),r&&t.set(d.id,r.id)}function s(d){const{floor:r,zones:u,devices:y,canWrite:f}=d;if(!r.plan)return"";const m=e.get(r.id),b=m&&f(m.id)?m:void 0,S=u.find(q=>q.id===t.get(r.id)),k=Sa(r),$=!!(b&&(b.conflict||!Hl(b,d))),I=!!b&&!$,v=u.filter(q=>q.outline).length,c=b?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(r.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${b?`<strong>${b.id?"编辑功能区":"绘制功能区"}</strong>`:`${u.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${u.length}）</option>
            ${u.map(q=>`<option value="${n(q.id)}"${q.id===S?.id?" selected":""}>${n(q.name)}${q.outline?Va(q,r)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${S&&f(S.id)?`<button type="button" class="pacom-btn" data-zone-edit${k?" disabled":""}>${S.outline?Va(S,r)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${k?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(b.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Pa).map(([q,Y])=>`<option value="${q}"${b.category===q?" selected":""}>${Y}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(r.plan.imageUrl)}" alt="${n(r.name)} 平面底图" draggable="false">
        ${go(r,u,{selectedId:S?.id,omitId:I?b.id:void 0,action:b?void 0:"pick-zone",labels:!b})}
        ${y.filter(q=>q.floorId===r.id&&q.planPoint).map(q=>`<span class="dep-zone-device" data-zone-device="${n(q.id)}" style="${Mn(q.planPoint)}" title="${n(q.name)}"></span>`).join("")}
        ${I?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${$?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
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
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${b.saving?"保存中…":"保存功能区"}</button></div>`:!$&&(k||v<u.length)?`<p class="pacom-row-sub">${k?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${u.length-v} 个功能区待绘制。`}</p>`:""}
    </section>`}function o(d,r,u){const{floor:y,zones:f}=r,m=d.querySelector("[data-zone-workspace]");if(!m||m.dataset.zoneWorkspace!==y.id)return;const b=E=>m.querySelector(E),S=E=>{m.isConnected&&(m.outerHTML=s(r),o(d,r,u),d.querySelector(E)?.focus())},k=E=>{t.set(y.id,E),S("[data-zone-choice]")};b("[data-zone-search]")?.addEventListener("input",E=>{const W=E.currentTarget.value.trim().toLowerCase();m.querySelectorAll("[data-zone-choice] option").forEach(X=>{X.hidden=!!X.value&&!X.text.toLowerCase().includes(W)})}),b("[data-zone-choice]")?.addEventListener("change",E=>k(E.currentTarget.value)),m.querySelectorAll("[data-pick-zone]").forEach(E=>E.addEventListener("click",()=>k(E.dataset.pickZone)));const $=f.find(E=>E.id===t.get(y.id));b("[data-zone-new]")?.addEventListener("click",()=>{a(y),S("[data-zone-name]")}),b("[data-zone-edit]")?.addEventListener("click",()=>{a(y,$),S("[data-zone-name]")}),b("[data-zone-remove]")?.addEventListener("click",()=>{$&&u.remove($)}),b("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(y.id),S("[data-zone-choice]")}),b("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(y.id),await u.reload()});const I=e.get(y.id),v=b("[data-zone-canvas]");if(!I||!v)return;const c=I,q=b("[data-zone-vertex]"),Y=b("[data-zone-save]"),J=b("[data-zone-name]"),le=b("[data-zone-type]"),D=b("[data-zone-drop-vertex]"),ae=b("[data-zone-insert]"),we=b("[data-zone-undo]"),R=b("[data-zone-handles]"),ye=b("[data-zone-line]"),fe=b("[data-zone-cursor]"),xe=b("[data-zone-error]"),Ee=b("[data-zone-count]");function ze(E){ye.setAttribute("points",ro(E)),R.innerHTML=E.map((W,X)=>`<i class="dep-zone-handle${X===c.selected?" is-selected":""}" style="${Mn(W)}"></i>`).join(""),fe.style.cssText=Mn(c.cursor)}function Re(){ze(c.vertices);const E=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;q.innerHTML=`<option value="-1">${E}</option>`+c.vertices.map((X,ve)=>`<option value="${ve}">顶点 ${ve+1}</option>`).join(""),q.value=String(c.selected),D.disabled=c.saving||c.selected<0,ae.disabled=D.disabled||c.vertices.length>=rn,we.disabled=c.saving||!c.history.length,Ee.textContent=`${c.vertices.length} 个顶点`;const W=Os(y,f,c.vertices,c.id);xe.textContent=c.error||(c.vertices.length>=3?W:""),xe.hidden=!xe.textContent,Y.disabled=c.saving||!c.name.trim()||!!W}function Pe(E,W){c.history.push(c.vertices),c.vertices=E,on(c,W),c.error="",Re()}function Ce(E){if(!c.saving)if(c.cursor=E,c.selected>=0){const W=c.vertices[c.selected];(W.x!==E.x||W.y!==E.y)&&Pe(c.vertices.map((X,ve)=>ve===c.selected?E:X),c.selected)}else if(c.vertices.length<rn){const W=[...c.vertices];W.splice(c.insertAfter===void 0?W.length:c.insertAfter+1,0,E),Pe(W,-1)}else c.error=`最多可绘制 ${rn} 个顶点。`,Re()}const me=E=>{const W=v.getBoundingClientRect();return{x:Ba((E.clientX-W.left)/W.width),y:Ba((E.clientY-W.top)/W.height)}};let j;v.addEventListener("pointerdown",E=>{if(E.button!==0||c.saving||j)return;E.preventDefault(),v.focus({preventScroll:!0});const W=me(E),X=v.getBoundingClientRect();let ve=-1,Te=E.pointerType==="touch"?13:8;c.vertices.forEach((_e,K)=>{const se=Math.hypot((W.x-_e.x)*X.width,(W.y-_e.y)*X.height);se<Te&&(ve=K,Te=se)}),ve>=0&&on(c,ve),j={id:E.pointerId,vertex:ve,x:E.clientX,y:E.clientY},v.setPointerCapture(E.pointerId),Re()}),v.addEventListener("pointermove",E=>{if(j?.id!==E.pointerId||j.vertex<0)return;const W=me(E);ze(c.vertices.map((X,ve)=>ve===j.vertex?W:X))}),v.addEventListener("pointerup",E=>{if(j?.id!==E.pointerId)return;const W=Math.hypot(E.clientX-j.x,E.clientY-j.y)>2;j.vertex<0||W?Ce(me(E)):Re(),j=void 0}),v.addEventListener("pointercancel",()=>{j=void 0,Re()}),v.addEventListener("keydown",E=>{if(c.saving)return;const W=Wl[E.key];if(W){E.preventDefault();const X=E.shiftKey?.05:.01;c.cursor={x:Ba(c.cursor.x+W[0]*X),y:Ba(c.cursor.y+W[1]*X)},fe.style.cssText=Mn(c.cursor)}else(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),Ce({...c.cursor}))}),q.addEventListener("change",()=>{on(c,Number(q.value)),Re(),v.focus()}),J.addEventListener("input",()=>{c.name=J.value,Re()}),le.addEventListener("change",()=>{c.category=le.value}),ae.addEventListener("click",()=>{const E=c.selected,W=c.vertices[E],X=c.vertices[(E+1)%c.vertices.length];on(c,-1),c.insertAfter=E,c.cursor={x:Ba((W.x+X.x)/2),y:Ba((W.y+X.y)/2)},Re(),v.focus()}),D.addEventListener("click",()=>{Pe(c.vertices.filter((E,W)=>W!==c.selected),-1),v.focus()}),we.addEventListener("click",()=>{c.vertices=c.history.pop(),on(c,-1),c.error="",Re(),v.focus()}),Y.addEventListener("click",async()=>{if(!(Y.disabled||c.saving)){c.saving=!0;for(const E of m.querySelectorAll("input,select,button"))E.disabled=!0;Y.textContent="保存中…";try{const E=await u.save({id:c.id,name:c.name.trim(),category:c.category,floorId:y.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(y.id)===c&&e.delete(y.id),t.set(y.id,E.id),u.saved(E)}catch(E){c.saving=!1,c.conflict=[404,409,412].includes(Number(E?.status))||/^(404|409|412) /.test(String(E instanceof Error?E.message:E)),c.error=(E instanceof Error?E.message:String(E)).replace(/^\d{3} [A-Z_]+: /,""),m.isConnected?S(c.conflict?"[data-zone-reload]":"[data-zone-name]"):d.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===y.id&&await u.reload()}}}),Re()}return{render:s,bind:o,open(d,r){e.has(d.id)||a(d,r)},removed(d,r){e.get(d)?.id===r&&e.delete(d),t.get(d)===r&&t.delete(d)}}}const Cn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function xs(e,t){const a=e.map(({x:r,y:u})=>`${r*1e3},${u*1e3}`).join(" "),s=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,o=e.map(({x:r,y:u})=>`<circle class="dep-boundary-vertex" cx="${r*1e3}" cy="${u*1e3}" r="7" />`).join(""),d=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return s+o+d}function Bn(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&oo(e.vertices))}function Zo(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Ss(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Gl(e,t){if(!Ss(e,t))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const s=t.mode==="partial",o=t.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${o}>
        <option value="whole"${s?"":" selected"}>整层</option>
        <option value="partial"${s?" selected":""}${e.plan?"":" disabled"}>部分区域</option>
      </select>
    </label>
    ${s&&e.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${n(t.areaName)}"${o} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${n(e.plan.imageUrl)}" alt="${n(e.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${xs(t.vertices)}</svg>
        </div>
      </div>
      <div class="dep-boundary-editor-tools">
        <span class="pacom-row-sub" data-boundary-count aria-live="polite">${t.vertices.length} 个顶点</span>
        <div>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-undo${t.vertices.length&&!t.saving?"":" disabled"}>撤销上一步</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-redraw${o}>重新绘制</button>
        </div>
      </div>
    `:""}
    <p class="dep-boundary-error" data-boundary-error role="alert"${t.error?"":" hidden"}>${n(t.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${o}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Bn(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Kl(){const e=new Map;function t(s,o){const d=s.managementBoundary,r=o?e.get(s.id):void 0,u=Sa(s),y=d?.mode==="partial"?`${d.areaName} · 部分区域${u?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(s.id)}" data-boundary-plan-version="${s.plan?.planVersion??0}" data-boundary-revision="${d?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(y)}</p>
        </div>
        ${!r&&o&&s.plan?`<button type="button" class="pacom-btn" data-boundary-open>${u?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${s.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${u&&!r?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${r?Gl(s,r):""}
    </section>`}function a(s,o,d,r){const u=s.querySelector("[data-floor-management-boundary]");if(!u||u.dataset.floorManagementBoundary!==o.id||!d)return;function y(J){u?.isConnected&&(u.outerHTML=t(o,d),a(s,o,d,r),J&&s.querySelector(J)?.focus())}u.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(o.id,Zo(o)),y("[data-boundary-mode]")}),u.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(o.id,Zo(o)),y("[data-boundary-mode]")}),u.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(o.id),y("[data-boundary-open]")});const f=e.get(o.id);if(!f||!Ss(o,f))return;const m=f,b=u.querySelector("[data-boundary-canvas]"),S=u.querySelector("[data-boundary-save]"),k=u.querySelector("[data-boundary-undo]"),$=u.querySelector("[data-boundary-count]"),I=u.querySelector("[data-boundary-error]");let v=m.vertices.at(-1)??{x:.5,y:.5},c=!1;function q(){b&&(b.innerHTML=xs(m.vertices,c?v:void 0)),S&&(S.disabled=!Bn(m)),k&&(k.disabled=!m.vertices.length||m.saving),$&&($.textContent=`${m.vertices.length} 个顶点`),I&&(I.textContent=m.error,I.hidden=!m.error)}function Y(J){m.saving||(m.vertices.length>=rn?m.error=`边界最多可添加 ${rn} 个顶点。`:(m.vertices.push(J),m.error=m.vertices.length>=3&&!oo(m.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),q())}u.querySelector("[data-boundary-mode]")?.addEventListener("change",J=>{m.mode=J.currentTarget.value==="whole"?"whole":"partial",m.error="",y("[data-boundary-mode]")}),u.querySelector("[data-boundary-name]")?.addEventListener("input",J=>{m.areaName=J.currentTarget.value,S&&(S.disabled=!Bn(m))}),u.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{m.vertices=[],m.error="",q(),b?.focus()}),k?.addEventListener("click",()=>{m.vertices.pop(),m.error=m.vertices.length>=3&&!oo(m.vertices)?"请继续调整边界顶点。":"",q(),k.disabled&&b?.focus()}),b?.addEventListener("click",J=>{const le=b.getBoundingClientRect();!le.width||!le.height||(v={x:Cn((J.clientX-le.left)/le.width),y:Cn((J.clientY-le.top)/le.height)},Y(v))}),b?.addEventListener("focus",()=>{c=!0,q()}),b?.addEventListener("blur",()=>{c=!1,q()}),b?.addEventListener("keydown",J=>{if(m.saving)return;if(J.key==="Enter"||J.key===" "){J.preventDefault(),Y({...v});return}const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[J.key];if(!D)return;J.preventDefault();const ae=J.shiftKey?.05:.01;v={x:Cn(v.x+D[0]*ae),y:Cn(v.y+D[1]*ae)},q()}),S?.addEventListener("click",async()=>{if(!Bn(m))return;m.saving=!0,y();let J;try{J=await r({floorId:o.id,expectedPlanVersion:m.expectedPlanVersion,expectedBoundaryRevision:m.expectedBoundaryRevision,boundary:m.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:m.areaName.trim(),vertices:structuredClone(m.vertices)}}),e.get(o.id)===m&&e.delete(o.id)}catch(R){m.error=(R instanceof Error?R.message:String(R)).replace(/^\d{3} [A-Z_]+: /,""),m.saving=!1}const le=s.querySelector("[data-floor-management-boundary]");if(!le||le.dataset.floorManagementBoundary!==o.id)return;const D=Number(le.dataset.boundaryPlanVersion),ae=Number(le.dataset.boundaryRevision);if(D!==m.expectedPlanVersion||ae!==m.expectedBoundaryRevision&&ae!==J?.managementBoundary?.revision)return;const we=J??o;le.outerHTML=t(we,d),a(s,we,d,r),s.querySelector(J?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function Go(e,t){const a=t?`${t}：`:"",{status:s,detail:o}=Xt(e);return s==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${o}`}}function oa(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ao(){return{imageSequence:0,readingImage:!1,saving:!1}}const Yl="pacom.web.deployState.v2";function Xl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Jl(e,t,a,s){let o=a;const d=wl(t),r=zl(),u=Kl(),y=Zl(),f=[Yl,t.mode,t.getActiveOrganizationId?.()??"",o.userId].map(encodeURIComponent).join(":"),m=Xl(f),b=new URLSearchParams(window.location.hash.split("?")[1]??""),S=b.get("sec"),k=b.get("floor");let $=S?S==="floorplan"||S==="devices"?"device_marking":S==="inventory"?"device_list":S==="groups"?"device_groups":S==="network"||S==="network_topo"?"device_network":S==="connections"?"connections":S==="overview"||S==="acceptance"?"acceptance":"project_config":m.activeNav??"project_config",I=S==="floors"?"floor":!S&&m.projectDrill?m.projectDrill:"overview",v=Ia(),c=!1,q=!0,Y=$,J="",le=await t.getSpatialTree(),D=ea(le,o.scope),ae=[];const we=new Map;let R={};const ye=new Map;let fe=[],xe={};const Ee=()=>({version:0,dirty:!0,lastSyncedAt:null});let ze=Ee(),Re={};const Pe=new Map;let Ce=[],me=[],j=[],E=new Set,W=[],X={},ve={},Te={},_e={},K=new Set;const se=new Map;let V=0,P=!1;const H=v.level==="all-projects"?m.activeProjectId:v.projectId;let ie=ra(D,m.reviewScope,H);v=ra(D,m.workScope,H),($==="connections"||$==="acceptance")&&(v=ie);const Be=v.level!=="all-projects"?v.projectId:"",ot=v.level==="building"||v.level==="floor"?v.buildingId:"",Se=v.level==="floor"?v.floorId:"",Je=k?D.floors.find(w=>w.id===k):null,Me=Je?D.buildings.find(w=>w.id===Je.buildingId):null,Ae=!!(k&&(!Me||!D.projects.some(w=>w.id===Me.projectId)));Ae&&($="project_config",I="overview");let re=(Ae?void 0:Me?.projectId)??(Be&&D.projects.some(w=>w.id===Be)?Be:m.activeProjectId&&D.projects.some(w=>w.id===m.activeProjectId)?m.activeProjectId:D.projects[0]?.id??""),C=(Ae?void 0:Me?.id)??(ot&&D.buildings.some(w=>w.id===ot&&w.projectId===re)?ot:m.activeBuildingId&&D.buildings.some(w=>w.id===m.activeBuildingId&&w.projectId===re)?m.activeBuildingId:D.buildings.find(w=>w.projectId===re)?.id??""),x=(Ae?void 0:Je?.id)??(Se&&D.floors.some(w=>w.id===Se&&w.buildingId===C)?Se:m.activeFloorId&&D.floors.some(w=>w.id===m.activeFloorId&&w.buildingId===C)&&I==="floor"&&$==="project_config"?m.activeFloorId:"");Je&&Me&&!Ae&&(v={level:"floor",projectId:Me.projectId,buildingId:Me.id,floorId:Je.id},($==="connections"||$==="acceptance")&&(ie=v));let Q="all",de="",ne=m.projectLocation;const qe=new Map;let Ye,De=!1,_=!1,T=!1,g=!1,z=b.get("tab")==="docs"?"docs":"zones",G=null,ue="device",et="",Ne="",pt="all",st=!1,Ie=!1,yt="binding",Le=null,tt=null;const zt=new Map;let Ct=!1,It=!1,Bt=1,Rt=0,At=0,Wt="list",ja="",kt=null,Nt="",Ea="all",Ga="all",un="mesh",Ka=[],La="list",Jt="",ut="all",Tt=null,Pt=null,Fa=null,B=!1,ee="checks",U="all",M=null,L="",O=null,oe=b.get("new")==="project"&&o.scope.canEditDeployment&&d.spatial;oe&&($="project_config",I="overview");let ge=null,he=ao(),je=!1,Oe=!1,He=null,Xe=null,vt=!1,We=null,lt=!1,xt=!1,ft=[],ta=!1,Ya=[];const Xa=m.markingOrigin;if($==="device_marking"&&(!S||k===m.activeFloorId)&&Xa?.userId===o.userId&&Xa.orgId===t.getActiveOrganizationId?.()&&Xa.level==="floor"&&Xa.projectId===re){const w=Fn(D,Xa,re),F=D.floors.find($e=>$e.id===w.floorId&&o.scope.allowedFloorIds.includes($e.id));F&&(O={nav:"project_config",label:`${F.name} 配置`,projectOrigin:w})}let Ja=null,aa=new Set,Ma=null,mn=!1,jt=null,Qa=null,Ca=null,fn=!1,gn="",Lt=null,Aa=!1,en="",vn=null,qt=null,na=null,it="",Dt="",fa,la=null;function Et(w){Dt="",la=null,$==="device_marking"?(Ne=w,it=""):(it=w,Ne="")}function ct(w,F=null){it="",Ne="",Dt=Ut(w),la=F}function Ls(){if($==="project_config"&&(ne=Fn(D,{level:I,projectId:re,buildingId:C,floorId:x},re)),!Ae&&k&&window.location.hash.startsWith("#deployment?")){const w=$==="device_marking"?"floorplan":$==="project_config"&&I==="floor"?"floors":"",F=w&&x?`#deployment?sec=${w}&floor=${encodeURIComponent(x)}${w==="floors"&&z==="docs"?"&tab=docs":""}`:"#deployment";F!==window.location.hash&&history.replaceState(history.state,"",F)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(f,JSON.stringify({activeNav:$,projectDrill:I,activeProjectId:re,activeBuildingId:C,activeFloorId:x,projectLocation:ne,workScope:v,reviewScope:ie,markingOrigin:$==="device_marking"&&O?.projectOrigin?{...O.projectOrigin,userId:o.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function Ot(w){if(!w){tt=null;return}const F=zt.get(w.id);if(F){tt={...F.draft};return}const $e=ae.filter(Z=>Z.category==="gateway");tt={deviceId:w.id,gatewayId:w.hardwareBinding?.gatewayId??(w.category==="gateway"?w.id:$e[0]?.id??""),protocol:w.hardwareBinding?.protocol??lo[0],networkAddress:w.hardwareBinding?.networkAddress??"",portOrChannel:w.hardwareBinding?.portOrChannel??"",modbusUnitId:String(w.hardwareBinding?.modbusUnitId??""),physicalInstalled:w.physicalInstalled}}function Zt(w){return[...D.floors.filter(F=>F.buildingId===w)].sort((F,$e)=>En($e.name)-En(F.name))}function Un(w){if(!w)return"未分配功能区";const F=D.zones.find(Z=>Z.id===w);if(!F)return w;const $e=D.floors.find(Z=>Z.id===F.floorId);return $e?F.name.replace(new RegExp(`^${$e.name}\\s*`,"i"),""):F.name}function bo(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function bn(){qt&&(je||Xe)?qt=null:Qe()}function Qe(){if(!(ta||he.saving)){if(Lt){const w=Lt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(w)}"]`)?.focus({preventScroll:!0}))}lt&&(ft=[],Ya=[],queueMicrotask(bo)),L="",oe=!1,ge=null,he=ao(),je=!1,Oe=!1,He=null,Xe=null,vt=!1,We=null,lt=!1,Ja=null,Ma=null,mn=!1,jt=null,Qa=null,Ca=null,fn=!1,Lt=null,Aa=!1,en="",vn=null,qt=null}}function Fs(){return!!(oe||je||Oe||Xe||vt||lt||Ja||Ma||mn||jt||Qa||fn||Lt||vn||qt)}function tn(){if($==="connections"||$==="acceptance"){v=ie=ra(D,ie,re);return}if($==="project_config"){const w=Fn(D,{level:I,projectId:re,buildingId:C,floorId:x},re);w.level==="floor"?v={level:"floor",projectId:w.projectId,buildingId:w.buildingId,floorId:w.floorId}:w.level==="building"?v={level:"building",projectId:w.projectId,buildingId:w.buildingId}:v=ra(D,void 0,w.projectId)}else v=ra(D,v,re)}function Gt(w){const F=D.floors.find(ke=>ke.id===w);if(!F)return;x&&x!==F.id&&(Le?se.set(x,{selectedId:Le,drawerOpen:Ie,drawerTab:yt}):se.delete(x)),x=F.id,C=F.buildingId;const $e=D.buildings.find(ke=>ke.id===F.buildingId);$e&&(re=$e.projectId,v={level:"floor",projectId:$e.projectId,buildingId:$e.id,floorId:F.id});const Z=se.get(F.id);Z?(Le=Z.selectedId,Ie=Z.drawerOpen,yt=Z.drawerTab):(Le=null,Ie=!1),It=!1,G=null,Bt=1,Rt=0,At=0}function qa(){if($!=="project_config")return;const w=I==="building"?C:I==="overview"?re:"",F=e.querySelector("#deployment-content");w&&F&&qe.set(w,F.scrollTop)}function ho(w){const F=Fn(D,w,re);re=F.projectId,C=F.buildingId??"",x=F.floorId??"",I=F.level,Ye=F.level==="floor"?{selector:"[data-jump-floor-marking]"}:F.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:qe.get(C)}:{selector:"[data-project-config-heading]",scrollTop:qe.get(re)}}async function dt(){const w=++V,F=x;if(!F){ae=[],fe=[],xe={},ze=Ee(),Ce=[],me=[];return}let $e=null;const Z=[],ke=(l,i)=>{const{status:p,detail:h}=Xt(i);Z.push(p==="forbidden"?`无权查看${l}（403）`:`${l}加载失败：${h}`)},[at,rt,nt,Ze,Ue,Ve,Fe,Ke]=await Promise.all([t.getFloorDevices(F).catch(l=>($e=l,null)),t.listLightMarkers?t.listLightMarkers(F).catch(l=>(ke("照明灯点",l),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(F).catch(l=>(ke("Mesh 角色",l),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(F).catch(Ee):Promise.resolve(Ee()),t.listDeviceGroups?t.listDeviceGroups(F).catch(l=>(ke("设备分组",l),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(F).catch(l=>(ke("工程资料",l),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(F).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(F).catch(()=>""):Promise.resolve("")]);if(w!==V||F!==x)return;if($e!==null){const l=Go($e,ua(D,F,!0));ae=[],we.delete(F),R[F]=l,ct(l.message??"设备列表加载失败")}else ae=at??[],we.set(F,ae),R[F]={state:"loaded"},Z.length>0&&ct(Z.join("；"));if(fe=rt,xe=nt,ze=Ze,Re[F]=Ze,Ce=Ue,me=Ve,Ke?ve[F]=Ke:delete ve[F],Fe?_e[F]=Fe:delete _e[F],t.getDeviceParams&&ae.length>0&&await Promise.all(ae.map(async l=>{const i=await t.getDeviceParams(l.id).catch(()=>null);i&&w===V&&Pe.set(l.id,i)})),w!==V||F!==x)return;Le&&!ae.some(l=>l.id===Le)&&(Le=null,Ie=!1,Ct=!1,tt=null);const gt=ae.find(l=>l.id===Le);(!tt||tt.deviceId!==gt?.id)&&Ot(gt)}let hn=0,Vn=0;async function ga(){const w=++Vn,F=v.level==="all-projects"?D.projects.map(Z=>Z.id):[v.projectId].filter(Boolean),$e=await Promise.allSettled(F.map(Z=>t.listConnections(Z)));w===Vn&&(j=[],E=new Set,$e.forEach((Z,ke)=>{const at=F[ke];Z.status==="fulfilled"?j.push(...Z.value.filter(rt=>rt.projectId===at)):E.add(at)}))}async function Kt(){const w=++hn,F=v,$e=_n(D,F),Z=$e.flatMap(Fe=>Zt(Fe.id)).filter(Fe=>F.level!=="floor"||Fe.id===F.floorId),ke=$==="acceptance"||F.level==="floor",at=$==="device_groups"&&F.level!=="floor",rt=await Promise.all($e.map(async Fe=>{const[Ke,gt,l]=await Promise.all([t.listPlanChangeAlerts?.(Fe.id),ke?t.listDeferredFloorIds?.(Fe.id):void 0,ke?t.listDeliverySnapshotMeta?.(Fe.id):void 0]);return{alerts:Ke,deferred:gt??[],evidence:l}})),nt=async Fe=>{let Ke=null;const[gt,l,i,p,h,N]=await Promise.all([t.getFloorDevices(Fe.id).catch(te=>(Ke=te,null)),ke?t.getEdgeSyncState?.(Fe.id):void 0,ke?t.getFloorFttRecord?.(Fe.id):void 0,ke?t.listDeliveryBatches(Fe.id):void 0,ke?t.getFloorCurrentSignature?.(Fe.id):void 0,at?t.listDeviceGroups?.(Fe.id):void 0]);return{id:Fe.id,devices:gt,deviceError:Ke,sync:l,ftt:i,deliveries:p??[],signature:h,floorGroups:N}},Ze=[];for(let Fe=0;Fe<Z.length;Fe+=4){if(w!==hn)return;Ze.push(...await Promise.all(Z.slice(Fe,Fe+4).map(nt)))}if(w!==hn)return;ye.clear(),we.clear(),R={},Re={},_e={},Te={},K=new Set,X={},ve={};const Ue=new Map;for(const Fe of rt){Object.assign(Te,Fe.alerts),Object.assign(X,Fe.evidence);for(const Ke of Fe.deferred)K.add(Ke)}const Ve=[];for(const Fe of Ze){if(Fe.deviceError!==null||Fe.devices===null){const Ke=Go(Fe.deviceError,ua(D,Fe.id,!0));R[Fe.id]=Ke,Ve.push(Ke.message??"设备列表加载失败")}else we.set(Fe.id,Fe.devices),R[Fe.id]={state:"loaded"};Fe.floorGroups&&ye.set(Fe.id,Fe.floorGroups.length),Fe.sync&&(Re[Fe.id]=Fe.sync),Fe.ftt&&(_e[Fe.id]=Fe.ftt),Fe.signature&&(ve[Fe.id]=Fe.signature);for(const Ke of Fe.deliveries)Ke.floorId===Fe.id&&Ue.set(Ke.id,Ke)}Ve.length>0&&ct(Ve.join("；")),W=[...Ue.values()].sort((Fe,Ke)=>Ke.frozenAt.localeCompare(Fe.frozenAt))}async function Ft(w){Dt="",la=null;const F=await t.getSession().catch(()=>null);if(F&&(o=F),le=await t.getSpatialTree(),D=ea(le,o.scope),w?.kind==="project")re=D.projects[Math.min(w.index,D.projects.length-1)]?.id??"",Ye={selector:re?".pacom-path-trigger":"[data-open-new-proj]"};else if(w?.kind==="building"){const $e=D.buildings.filter(ke=>ke.projectId===re),Z=$e[Math.min(w.index,$e.length-1)];Ye={selector:Z?`[data-drill-building="${CSS.escape(Z.id)}"]`:"[data-open-new-bld]"}}if(D.projects.length===0)re="",C="",x="",I="overview";else{D.projects.some(ke=>ke.id===re)||(re=D.projects[0].id,I="overview");const $e=D.buildings.filter(ke=>ke.projectId===re);$e.some(ke=>ke.id===C)||(C=$e[0]?.id??"",I!=="overview"&&(I="overview"),x=""),(C?Zt(C):[]).some(ke=>ke.id===x)||(x="",I==="floor"&&(I=C?"building":"overview"))}tn(),await Promise.all([ga(),Kt()]),await dt(),w&&(fa=void 0),A()}async function Hn(w){try{await Ft(w)}catch{if(!e.isConnected)return;fa=w,Ye={selector:"[data-reload-after-deletion]"},A()}}const Wn=w=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Wn),document.removeEventListener("click",yn),xn?.(),r.destroy();return}if(w.key==="Escape"){const F=e.querySelector(".dep-action-popover:popover-open");if(F){w.preventDefault(),F.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(F.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&w.preventDefault(),he.saving)return;na?(na=null,A()):Fs()?(bn(),A()):B||Pt||De?(B=!1,Pt=null,De=!1,A()):c?(c=!1,A(),e.querySelector(".pacom-path-trigger")?.focus()):It?(It=!1,A()):Ie&&Lo();return}Al(w,e)},yn=w=>{if(!document.body.contains(e)){document.removeEventListener("click",yn);return}const F=w.target;B&&!F?.closest(".dep-more-wrap")&&(B=!1,A()),Pt&&!F?.closest(".dep-conn-ops")&&(Pt=null,A()),De&&!F?.closest(".dep-l2-more-wrap")&&(De=!1,A()),c&&!F?.closest('[data-role="global-space-wrap"]')&&(c=!1,A())};document.addEventListener("keydown",Wn),document.addEventListener("click",yn);function $n(){const w=e.querySelector('[data-role="dep-viewport"]');w&&(w.style.transform=`translate(${Rt}px, ${At}px) scale(${Bt})`);const F=e.querySelector('[data-role="dep-zoom-label"]');F&&(F.textContent=`${Math.round(Bt*100)}%`)}let va,Zn=!1;function wn(w){return w.kind==="connection_probe"?$==="connections"&&Ra(j,v,o.scope).some(F=>F.id===w.objectId&&F.projectId===w.projectId):w.kind==="floor_test"&&$==="acceptance"?Ta(Qt()).some(F=>F.id===w.floorId):re===w.projectId&&x===w.floorId}async function Da(w,F,$e,Z,ke=!1){if(Zn||!o.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const at=w==="connection_probe"?Ra(j,v,o.scope).find(Ze=>Ze.id===F):void 0;if(w==="connection_probe"&&!at)return;const rt=at?.projectId??D.buildings.find(Ze=>Ze.id===D.floors.find(Ue=>Ue.id===Z)?.buildingId)?.projectId;if(!rt||!o.scope.allowedProjectIds.includes(rt)||Z&&!o.scope.allowedFloorIds.includes(Z))return;const nt=ke?va?.request:{requestId:crypto.randomUUID(),kind:w,objectId:F,projectId:rt,floorId:Z,deviceIds:$e};if(!(!nt||!wn(nt))){Zn=!0,ke||(va=void 0),Dt="",it="",A();try{const Ze=w==="floor_test"&&Z?ve[Z]:void 0,Ue=ke&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(nt.requestId,nt):await t.runDeploymentDiagnostic(nt),Ve=ml(nt,Ue,t.mode);if(wn(nt)){va={request:nt,receipt:Ue};const Ke=`${t.mode==="demo"?"演示回执":"设备回执"}：${Ve.confirmed} 已确认、${Ve.waiting} 待回读、${Ve.failed} 失败。`;Ve.failed?ct(Ke):Et(Ke)}if(w==="floor_test"&&Z&&Ve.total&&Ve.confirmed===Ve.total&&t.recordFloorFttPass){if(!Ze||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(Z)!==Ze)throw new Error("楼层配置已变化，请重新发起全层自检");const Fe=await t.recordFloorFttPass(Z,Ve.total,{requestId:nt.requestId,configSignature:Ze});(Ta(Qt()).some(Ke=>Ke.id===Z)||x===Z)&&(_e[Z]=Fe)}}catch(Ze){wn(nt)&&ct(`未取得有效设备回执。${Ut(Ze)}`)}finally{Zn=!1,A()}}}function yo(w){Da("device_test",w.id,[w.id],w.floorId)}async function $o(w){const F=we.get(w)??[],$e=Ua(Qt(),w);if($e.deferred||$e.blockers.some(Z=>!Z.includes("FTT"))||!F.length||Re[w]?.dirty||F.some(Z=>!Z.planPoint||!Z.physicalInstalled||!Z.hardwareBinding||Z.connectivity!=="online")){ct("请先完成本层标记、绑定、现场复核、入网与配置同步。"),A();return}await Da("floor_test",w,F.map(Z=>Z.id),w)}function Ms(){const w=ae.filter(ma),F=[],$e=w.filter(Ve=>Ve.connectivity==="offline"),Z=w.filter(Ve=>Ve.connectivity==="unknown"||!Ve.hardwareBinding&&Ve.connectivity!=="offline"),ke=w.filter(Ve=>Ve.connectivity==="online"),at=w.filter(Ve=>!Ve.planPoint),rt=w.filter(Ve=>xe[Ve.id]?.proxy).length,nt=w.filter(Ve=>xe[Ve.id]?.relay).length,Ze=w.length?nt/w.length:0;w.length===0?F.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):($e.length>0&&$e.forEach(Ve=>F.push({level:"fail",title:`无线节点不可达：${Ve.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Ve.id})),Z.length>0&&F.push({level:"warn",title:`尚有 ${Z.length} 台无线节点待绑定入网`,detail:`${Z.map(Ve=>Ve.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Z[0]?.id}),$e.length===0&&Z.length===0&&ke.length>0&&F.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${ke.length} 台已绑定无线节点均正常响应心跳。`})),w.length>0&&rt<1?F.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):rt>0&&F.push({level:"ok",title:`代理节点配置合理（${rt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ze>.25&&w.length>=4&&F.push({level:"warn",title:`中继比例偏高（${Math.round(Ze*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),at.length>0&&F.push({level:"warn",title:`尚有 ${at.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ka=F;const Ue=F.filter(Ve=>Ve.level!=="ok").length;Et(`已完成无线蓝牙 Mesh 网络体检（检测 ${w.length} 台节点，在线 ${ke.length} 台，待处理 ${Ue} 项）。`),A()}function Cs(){const w=Ue=>`"${String(Ue).replaceAll('"','""')}"`,F=Qt(),$e=Ue=>ua(D,Ue,!0);if($==="acceptance"){const Ue=Ta(F).filter(i=>!F.deferredFloorIds.has(i.id)),Ve=Ue.filter(i=>R[i.id]&&R[i.id].state!=="loaded");if(Ve.length>0){const i=Ve.map(p=>R[p.id]?.message??`${$e(p.id)}：设备读取失败`).join("；");ct(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${i}）。`),A();return}const Fe=[`[楼层部署汇总 - ${Ro(F)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ue.map(i=>{const p=Ua(F,i.id),h=fs(F,i.id,p);return[$e(i.id),p.deferred?"本期不纳入（暂缓）":"纳入本期",p.planAlert?"换图待核对":p.hasPlan?`已就绪(v${i.plan?.planVersion??1})`:"待传底图",`${p.placedCount}/${p.deviceCount}`,`${p.boundVerifiedCount}/${p.deviceCount}`,`${p.onlineCount}/${p.deviceCount}`,p.deferred?"本期不纳入":p.deviceCount===0?"未部署":p.syncDirty?"待同步":"已同步",p.deferred?"不适用":p.deviceCount===0?"未部署":p.fttRecord?"已通过":"未自检",h.label,h.currentVersionTag||"—",p.blockers.join(" / ")||"无"].map(w).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ue.flatMap(i=>(we.get(i.id)??[]).map(p=>[$e(i.id),p.name,p.category,Un(p.logicalZoneId),p.planPoint?`${Math.round(p.planPoint.x*100)}%/${Math.round(p.planPoint.y*100)}%`:"未标记",p.hardwareBinding?`${p.hardwareBinding.protocol} ${p.hardwareBinding.networkAddress}`:"未绑定",p.physicalInstalled?"已复核":"待复核",p.connectivity==="online"?"在线":p.connectivity==="unknown"?"待入网":"离线"].map(w).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...W.filter(i=>Ue.some(p=>p.id===i.floorId)).map(i=>{const p=Na(F,i),h=X[i.id],N=h?.signedOffBy?`签收:${h.signedOffBy}`:h?.rejectedBy?`退回:${h.rejectedBy}`:"—";return[i.versionTag,$e(i.floorId),`${i.verifiedCount}/${i.deviceCount}`,p.actionLabel,p.validityLabel,p.latestEffectiveVersion,i.frozenBy,N,i.frozenAt,i.note??""].map(w).join(",")})],Ke=new Blob([`\uFEFF${Fe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),gt=URL.createObjectURL(Ke),l=document.createElement("a");l.href=gt,l.download=`pacom-deployment-checklist-${Ro(F).replaceAll(" / ","-")}.csv`,l.click(),URL.revokeObjectURL(gt);return}const Z=$==="device_list"?ss(F):ae,ke=($==="device_list"&&v.level!=="floor"?Object.entries(R):x&&R[x]?[[x,R[x]]]:[]).filter(([,Ue])=>Ue.state!=="loaded");if(ke.length>0&&Z.length===0){ct(`当前范围设备列表读取失败或无权查看，无法导出：${ke.map(([,Ue])=>Ue.message).filter(Boolean).join("；")}`),A();return}const at=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Z.map(Ue=>[ua(D,Ue.floorId,!0),Ue.name,Ue.category,Un(Ue.logicalZoneId),Ue.planPoint?`${Math.round(Ue.planPoint.x*100)}%/${Math.round(Ue.planPoint.y*100)}%`:"未标记",Ue.hardwareBinding?`${Ue.hardwareBinding.protocol} ${Ue.hardwareBinding.networkAddress}`:"未绑定",Ue.physicalInstalled?"已复核":"待复核",Ue.connectivity==="online"?"在线":Ue.connectivity==="unknown"?"待入网":"离线"].map(w).join(",")),...ke.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...ke.map(([Ue,Ve])=>[$e(Ue),Ve.state==="forbidden"?"无权查看（403）":"读取失败",Ve.message??""].map(w).join(","))]:[]],rt=new Blob([`\uFEFF${at.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),nt=URL.createObjectURL(rt),Ze=document.createElement("a");Ze.href=nt,Ze.download="pacom-device-list.csv",Ze.click(),URL.revokeObjectURL(nt),ke.length>0&&(ct(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${ke.map(([Ue])=>$e(Ue)).join("、")}`),A())}async function As(w){const F=D.buildings.find(Z=>Z.id===w);if(!F||!t.upsertFloor)return 0;const $e=On(F,Zt(F.id));for(const Z of $e)await t.upsertFloor({buildingId:F.id,kind:Z.kind,level:Z.level,name:Z.name});return $e.length}function qs(w,F){const $e=Ze=>`"${String(Ze).replaceAll('"','""')}"`,Z=Na(Qt(),w,F),ke=[`[PACOM Station 单批交付快照 - ${w.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[w.versionTag,Z.actionLabel,Z.validityLabel,Z.latestEffectiveVersion,F.floorName,F.planVersion>0?`v${F.planVersion}`:"无底图",`v${F.edgeSyncVersion}`,`${w.verifiedCount}/${w.deviceCount}`,w.frozenBy,w.frozenAt,F.signedOffBy??"—",F.signedOffAt??"—",F.rejectedBy??"—",F.rejectReason??"—",F.signOffNote??w.note??""].map($e).join(","),"","[逐设备核验快照]",...F.snapshotSource==="legacy_missing"?[$e("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...F.devices.map(Ze=>[Ze.name,Ze.category,Ze.zoneLabel,Ze.placed&&Ze.planX!==void 0&&Ze.planY!==void 0?`${Math.round(Ze.planX*100)}%/${Math.round(Ze.planY*100)}%`:Ze.placed?"已标记":"未标记",Ze.gatewayName??"—",Ze.bound?`${(Ze.protocol??"").toUpperCase()} ${Ze.address??""}`:"未绑定",Ze.portOrChannel??"—",Ze.paramsSummary??"默认参数",Ze.physicalInstalled?"已复核":"待复核",Ze.connectivity==="online"?"在线":Ze.connectivity==="unknown"?"待入网":"离线"].map($e).join(","))]],at=new Blob([`\uFEFF${ke.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(at),nt=document.createElement("a");nt.href=rt,nt.download=`pacom-snapshot-${w.versionTag}.csv`,nt.click(),URL.revokeObjectURL(rt)}function wo(){return v.level==="all-projects"?E.size:Number(E.has(v.projectId))}function Ds(){const w=Ra(j,v,o.scope).filter(Pn).length,F=wo(),Z=(w?`当前范围有 ${w} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(F?`${F} 个项目的通道未能读取。`:""),ke=(at,rt,nt,Ze)=>`
      <button type="button" class="pacom-unified-item" aria-current="${$===at}" data-dep-nav="${at}" ${Ze&&nt?`data-dep-hint="${n(Ze)}"`:""}>
        ${rt?pe(rt,16):""}
        <span>${nn[at].title}</span>
        ${nt?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${nt}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${fa?'inert aria-disabled="true"':""}>
        ${ke("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${$.startsWith("device_")&&!q}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${q}" aria-controls="dep-device-children" aria-label="${q?"收起":"展开"}设备部署子菜单">${pe("network",16)}${pe("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${q?"":"hidden"}>
            ${ke("device_marking")}
            ${ke("device_list")}
            ${ke("device_groups")}
            ${ke("device_network",void 0,x&&v.level==="floor"&&ze.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${ke("connections","plug",w?"crit":F?"warn":void 0,Z)}
        ${ke("acceptance","clipboard-check")}
      </nav>
    `}function xo(w){if(D.projects.length===0)return"";if($==="project_config"){if(I!=="overview")return"";const F=oa(w,d.spatial,"待后端空间建档接口对接"),$e=D.buildings.some(Z=>Z.projectId===re);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${F}>+ 新建项目</button>
        ${$e?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${oa(w,d.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if($.startsWith("device_")&&v.level!=="floor"){const F=$==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if($==="device_network")return"";const $e=$==="device_groups",Z=Ta(Qt()).length?oa(w,$e?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return F+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+($e?"group":"device")+'" '+Z+">"+($e?"+ 新建分组":"+ 新增设备")+"</button>"}if($==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${oa(w,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if($==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!w||ae.length===0?`disabled title="${w?R[x]?.state!=="loaded"?n(R[x]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${oa(w,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if($==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${oa(w,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if($==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${oa(w,d.edgeSync,"待后端边缘同步接口对接")}>${ze.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if($==="connections"){const F=oa(w,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${B}" aria-label="更多操作" title="更多操作">${pe("more-horizontal",16)}</button>
          ${B?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${F}>
                     ${pe("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${oa(w,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Gn(w){return{floor:w,zones:D.zones.filter(F=>F.floorId===w.id),devices:ae.filter(F=>F.floorId===w.id),canWrite:F=>!!t.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(w.id)&&(!o.scope.allowedZoneIds?.length||!!(F&&o.scope.allowedZoneIds.includes(F)))}}function So(w){Qe(),qt={title:`删除功能区「${w.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:w.id,revision:w.revision??0}},A()}function Io(w){return!!t.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(w)}function Qt(){return{session:o,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:D,activeNav:$,projectDrill:I,activeProjectId:re,activeBuildingId:C,activeFloorId:x,floorDevices:$==="device_list"&&v.level!=="floor"?[...we.values()].flat():ae,buildingDevicesByFloor:we,floorDeviceLoadState:R,lightMarkers:fe,meshRoles:xe,edgeSync:ze,edgeSyncByFloor:Re,deviceParams:Pe,groups:Ce,floorDocs:me,connections:j,unreadConnectionProjects:wo(),buildingDeliveries:W,deliverySnapshotMetaMap:X,floorCurrentSignatures:ve,planChangeAlerts:Te,floorFttRecords:_e,deferredFloorIds:K,floorListFilter:Q,floorListSearch:de,l2MoreOpen:De,batchAreaOpen:_,batchAreaIncludeBelow:T,batchAreaIncludeRoof:g,floorDetailTab:z,editingZoneId:G,canvasBrush:ue,canvasSearch:et,canvasNotice:Ne,deviceFilter:pt,hudPoolOpen:st,drawerOpen:Ie,drawerTab:yt,selectedId:Le,bindingDraft:tt,bindingDraftVersion:Le?zt.get(Le)?.version:void 0,editingDeviceMeta:Ct,placingMode:It,zoom:Bt,panX:Rt,panY:At,listSearch:Nt,inventoryView:Wt,groupSearch:ja,selectedGroupId:kt,listStatusFilter:Ea,listCategoryFilter:Ga,topoMode:un,meshFindings:Ka,connViewMode:La,connSearch:Jt,connStatusFilter:ut,expandedConnId:Tt,selectedTopoConnId:Tt,viewScope:v,connMenuOpenId:Pt,copiedEndpointId:Fa,connMoreOpen:B,acceptanceFilter:U,progressView:ee,batchFttResult:M,modalError:L,returnTrail:O,showNewProjectModal:oe,projFormDraft:ge,showEditProjectModal:je,showNewBuildingModal:Oe,bldFormDraft:He,editingBuildingId:Xe,showNewFloorModal:vt,floorFormDraft:We,showBatchModal:lt,batchDropActive:xt,pendingBatchUploads:ft,batchBusy:ta,batchCompleted:Ya,copyZoneSourceFloorId:Ja,copyTargetFloorIds:aa,showNewDevModal:mn,groupModal:jt,connModal:Qa,connFormDraft:Ca,showFreezeModal:fn,freezeTargetFloorId:gn,snapshotDetailModal:Lt,snapshotRejectOpen:Aa,snapshotRejectReason:en,planSwapReviewFloorId:vn,confirmDialog:qt,lightboxPlan:na,sortedBuildingFloors:Zt,getZoneLabel:Un}}const ko=new Map;let xn;const zs=Cl(e);function Bs(w){const F=he,$e=w.matches("[data-create-project], [data-save-project]"),Z=w.matches("[data-create-project], [data-create-bld]"),ke=F.project,at=F.building,rt=()=>o.scope.canEditDeployment&&($e?Z?!!t.createProject:!!t.updateProject&&!!ke&&o.scope.allowedProjectIds.includes(ke.id):Z?!!t.createBuildingWithFloors&&o.scope.allowedProjectIds.includes(w.dataset.createBld??""):!!t.updateBuilding&&!!at&&o.scope.allowedBuildingIds.includes(at.id));!$e&&Z&&ql(w),F.deletion&&(an(),w.querySelector("[data-retry-object-inventory]").onclick=()=>{Kn()});const nt=Ve=>{const Fe=w.querySelector('button[type="submit"]');let Ke=!1;if($e){const gt=w.querySelector('[name="pConfirmLocation"]'),l=Ul(w,ge?.imageUrl);Ve instanceof HTMLInputElement&&["pLng","pLat"].includes(Ve.name)&&(l.lng!==ge?.lng||l.lat!==ge?.lat)&&(gt.checked=l.confirmed=!1);const i=ws(l,ke?.location),p=gt.closest("label");p.hidden=!(i.changed&&i.valid),p.hidden&&(gt.checked=l.confirmed=!1),p.querySelector("span").textContent=i.point?`确认${Z?"使用":"更新"}以上坐标（${ke?.location?.crs??"GCJ02"}）`:"确认清除项目坐标",w.querySelector("[data-coordinate-error]").hidden=i.valid,ge=l;const h=Ho(l,ke);Ke=!!h&&Object.keys(h).length>0}else{const gt=Vl(w,He?.imageUrl);if(He=gt,Z)Ke=!!gt.name.trim()&&Tn(gt).ok;else if(at){const l=Wo(gt,at);Ke=!!l&&Object.keys(l).length>0}}Fe.disabled=!rt()||F.saving||F.readingImage||!Ke||w.matches(":invalid")};w.addEventListener("input",Ve=>nt(Ve.target)),w.addEventListener("change",Ve=>nt(Ve.target)),nt(),F.saving&&Ze();function Ze(){w.setAttribute("aria-busy","true"),w.querySelectorAll("input,button").forEach(Ve=>{Ve.disabled=!0})}const Ue=w.querySelector("[data-object-image]");Ue.addEventListener("cancel",()=>Ue.focus({preventScroll:!0})),Ue.addEventListener("change",async()=>{const Ve=Ue.files?.[0];if(!Ve||!rt()||F.saving)return;const Fe=++F.imageSequence;F.readingImage=!0,Ue.value="",Ue.focus({preventScroll:!0}),L="",w.querySelector("[data-object-error]").textContent="",nt();try{const Ke=await eo(Ve,$e?1400:1200,$e?.82:.84);if(F!==he||Fe!==F.imageSequence||!e.isConnected)return;$e&&ge&&(ge.imageUrl=Ke),!$e&&He&&(He.imageUrl=Ke)}catch(Ke){if(F!==he||Fe!==F.imageSequence)return;L=Ut(Ke)}finally{F===he&&Fe===F.imageSequence&&e.isConnected&&(F.readingImage=!1,A())}}),w.addEventListener("submit",async Ve=>{if(Ve.preventDefault(),F!==he||F.saving||F.readingImage||!rt()||(nt(),w.querySelector('button[type="submit"]').disabled||!w.reportValidity()))return;const Fe=ge,Ke=He;F.saving=!0,Ze();let gt,l;try{if($e&&Fe){const i=Ho(Fe,ke,new Date().toISOString());if(Z){const p=await t.createProject({...i,name:Fe.name.trim(),location:i.location??void 0});if(F!==he||!e.isConnected)return;$="project_config",I="overview",re=p.id,C=x="",v=ie=Ha({level:"project",projectId:p.id}),gt={selector:"[data-open-new-bld]"},l=`已创建项目「${p.name}」。`}else await t.updateProject(ke.id,i),l=`已保存项目「${Fe.name.trim()}」信息。`}else if(Ke&&Z){const i=Tn(Ke);if(!i.ok||!Ke.floorMode)throw new Error("请检查楼层范围。");const p={projectId:w.dataset.createBld,name:Ke.name.trim(),managedFloorMode:Ke.floorMode,aboveFloors:i.aboveFloors,belowFloors:i.belowFloors,hasRoof:i.hasRoof,areaSqm:Ke.area?Number(Ke.area):null,imageUrl:Ke.imageUrl,floors:i.floors.map(be=>({...be,areaSqm:be.kind==="above"&&Ke.stdFloorArea?Number(Ke.stdFloorArea):null}))},h=JSON.stringify(p);F.createRequest?.key!==h&&(F.createRequest={key:h,id:crypto.randomUUID()});const N=await t.createBuildingWithFloors({...p,requestId:F.createRequest.id});if(F!==he||!e.isConnected)return;qa(),C=N.building.id;const te=N.floors.length===1?N.floors[0]:void 0;x=te?.id??"",I=te?"floor":"building",z="zones",Q="all",de="",gt={selector:"[data-project-location-current]"},l=te?`已创建「${N.building.name}」，请上传 ${te.name} 底图。`:`已创建「${N.building.name}」及 ${N.floors.length} 个楼层。`}else{const i=Wo(Ke,at);await t.updateBuilding(at.id,i),l=`已保存楼宇「${Ke.name.trim()}」参数。`}}catch(i){F===he&&e.isConnected&&(F.saving=!1,L=Ut(i),A());return}if(!(F!==he||!e.isConnected)){F.saving=!1,Qe(),it=l,gt&&(Ye=gt);try{await Ft()}catch{Dt="已保存。页面加载失败，请刷新后继续。",A()}}})}function A(){const w=zs();xn?.(),$!==Y&&$.startsWith("device_")&&(q=!0),Y=$,Ls(),r.close();const F=Qt(),{canEdit:$e}=F,Z=o.scope.activeOverrides.find(h=>h.module==="deployment"&&h.status==="active"),ke=Z?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Z.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(Z.approvedBy)} ｜ 到期自动收回：${n(Z.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(Z.reason)}</span>
          </div>
        </div>`:"",at=nn[$],rt=!!D.projects.length&&v.level!=="floor"&&["device_marking","device_groups","device_network"].includes($),nt=$==="device_marking"&&!rt,Ze=$==="project_config"&&I!=="overview",Ue=D.projects.length&&!Ze?sa({tree:D,session:o,scope:v,maxGranularity:at.granularity,isOpen:c,searchKeyword:J,placement:"content"}):"",Ve=va?.request,Fe=Ve&&wn(Ve)?va:void 0,Ke=Fe?.request.kind==="connection_probe"?[Fe.request.objectId]:Fe?.request.deviceIds??[],gt=Fe?`<details class="dep-receipts"><summary>逐对象回执（${Fe.receipt.results.length} / ${Ke.length}）</summary>
      ${Ke.map(h=>{const N=Fe.receipt.results.find(be=>be.targetId===h),te=ae.find(be=>be.id===h)?.name??j.find(be=>be.id===h)?.name??h;return`<p>${n(te)} · ${N?{queued:"已排队",confirmed:"已确认",failed:"失败"}[N.status]:"待回读"} ${N?`<time>${n(N.recordedAt)}</time> ${n(N.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",l=(Dt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(Dt)}</span>
           ${la?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${la.nav}">${n(la.label)}</button>`:""}
         </div>`:"")+gt,i=Ma?{dialogs:gl(F,Ma),evidenceDock:""}:Dl(F);e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <div class="pacom-unified-sheet">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${$e?Z?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>
          ${Ds()}
          <div class="dep-content-bounds">
            <main id="deployment-content" tabindex="-1" aria-label="部署正文">
          ${fa?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${fa.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:nt?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${at.title}</h2>
                        ${O?`<button type="button" class="dep-return-pill" data-return-trail="1">${pe("arrow-left",14)}<span>返回${n(O.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${at.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${xo($e)}
                    </div>
                  </div>
                  ${Ue}
                  ${ke}
                  ${l}
                  ${Bl(F)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ze?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${$==="project_config"?'tabindex="-1" data-project-config-heading':""}>${at.title}</h2>
                              ${O?`<button type="button" class="dep-return-pill" data-return-trail="1">${pe("arrow-left",14)}<span>返回${n(O.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${at.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${xo($e)}
                          </div>
                        </div>`}
                  ${Ze&&O?`<button type="button" class="dep-return-pill" data-return-trail>${pe("arrow-left",14)} 返回${n(O.label)}</button>`:""}
                  ${Ue}
                  ${ke}
                  ${it?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(it)}</span></div>`:""}
                  ${l}
                  ${rt?vl(F,ye):$==="project_config"?_l(F,h=>u.render(h,Io(h.id)),h=>y.render(Gn(h))):$==="device_list"?Rl(F):$==="device_groups"?Pl(F):$==="device_network"?Tl(F):$==="connections"?El(F):Ll(F)}
                </div>
              </div>`}
            </main>
          </div>
          ${i.evidenceDock}
        </div>
      </div>
      ${i.dialogs}
    `;const p=e.querySelector(".pacom-header-meta");if(p&&s?.(p),Ps(),Ml(e),r.bind(e),w(),Ye){const{selector:h,scrollTop:N}=Ye;Ye=void 0;const te=e.querySelector("#deployment-content");te&&N!==void 0&&(te.scrollTop=N),(e.querySelector(h)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:N!==void 0})}}function jo(w,F){const $e=w==="project"?!!t.deleteProject:!!t.deleteBuilding;he.deletion=Uo(w,F,le,o.scope,$e,we,R)}function an(){const w=e.querySelector(".dep-object-danger"),F=he.deleteIssue??he.deletion?.status();if(!w||!F)return;const $e=w.querySelector("[data-delete-reason]"),Z=w.querySelector("[data-retry-object-inventory]"),ke=w.querySelector("[data-delete-proj], [data-delete-building]");Z===document.activeElement&&F.state!=="retry"&&$e.focus({preventScroll:!0}),Z.hidden=F.state!=="retry",Z.disabled=he.saving,ke.disabled=he.saving||F.state!=="ready",$e.textContent=F.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Kn(){const w=he;if(!w.deletion||w.saving||w.deleteIssue&&w.deleteIssue.state!=="retry")return;const F=()=>he===w&&e.isConnected;if(w.deleteIssue){const{kind:Z,id:ke}=w.deletion;w.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},an();try{const[at,rt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!F())return;if(!at)throw new Error("无权继续删除，请重新登录。");w.deletion=Uo(Z,ke,rt,at.scope,!0,new Map,{}),w.deleteIssue=void 0}catch(at){F()&&Eo(w,at);return}}const $e=w.deletion.readMissing(Z=>t.getFloorDevices(Z),F);an(),await $e,F()&&an()}function Eo(w,F){const{status:$e,detail:Z}=Xt(F);w.deleteIssue={state:$e==="forbidden"?"blocked":"retry",reason:Z||"删除未获确认，请重新核查。"},an()}function Sn(w,F){const $e=he.deletion;if(!o.scope.canEditDeployment||!$e||$e.id!==F||$e.kind!==w)return"无法核实该对象的删除权限。";const Z=he.deleteIssue??$e.status();return Z.state==="ready"?"":Z.reason}async function Rs(w){if(he.saving)return;const F=he,$e=w.kind==="delete_project"||w.kind==="delete_building";if($e){F.saving=!0;const Z=e.querySelector("[data-confirm-dialog-ok]");Z&&(Z.disabled=!0)}try{if(w.kind==="delete_project"){const Z=D.projects.find(rt=>rt.id===w.projectId);if(!Z||!t.deleteProject)throw new Error("当前对象不可删除。");const ke=Sn("project",Z.id);if(ke)throw new Error(ke);const at=D.projects.indexOf(Z);if(await t.deleteProject(Z.id),F!==he||!e.isConnected)return;F.saving=!1,Qe(),I="overview",it=`已删除项目「${Z?.name??w.projectId}」。`,await Hn({kind:"project",index:at})}else if(w.kind==="delete_building"){const Z=D.buildings.find(rt=>rt.id===w.buildingId);if(!Z||!t.deleteBuilding)throw new Error("当前对象不可删除。");const ke=Sn("building",Z.id);if(ke)throw new Error(ke);const at=D.buildings.filter(rt=>rt.projectId===Z.projectId).indexOf(Z);if(await t.deleteBuilding(Z.id),F!==he||!e.isConnected)return;F.saving=!1,Qe(),I="overview",it=`已删除楼宇「${Z?.name??w.buildingId}」。`,await Hn({kind:"building",index:at})}else if(w.kind==="delete_floor"){const Z=D.floors.find(ke=>ke.id===w.floorId);await t.deleteFloor?.(w.floorId),Qe(),I="building",it=`已删除楼层「${Z?.name??w.floorId}」。`,await Ft()}else if(w.kind==="clear_floor_plan"){const Z=D.floors.find(ke=>ke.id===w.floorId);Z&&await t.upsertFloor?.({id:Z.id,buildingId:Z.buildingId,kind:Z.kind,level:Z.level,name:Z.name,areaSqm:Z.areaSqm,expectedPlanVersion:Z.plan?.planVersion??0,planImageUrl:null}),Qe(),it=`已清空「${Z?.name??""}」平面底图。`,await Ft()}else if(w.kind==="delete_zone"){const Z=D.zones.find(ke=>ke.id===w.zoneId);await t.deleteZone?.(w.zoneId,w.revision),Z&&y.removed(Z.floorId,Z.id),G===w.zoneId&&(G=null),Ye={selector:"[data-zone-choice]"},Qe(),it=`已删除功能区「${Z?.name??""}」。`,await Ft()}else if(w.kind==="delete_doc"){const Z=me.find(ke=>ke.id===w.docId);await t.deleteFloorDoc?.(w.docId),Qe(),it=`已移除工程资料「${Z?.name??""}」。`,await dt(),A()}else if(w.kind==="delete_device"){const Z=ae.find(ke=>ke.id===w.deviceId);await t.deleteDeploymentDevice?.(w.deviceId),Le===w.deviceId&&(Le=null,Ie=!1,Ct=!1,tt=null),Qe(),it=`已删除设备「${Z?.name??""}」（关联分组与灯点已同步清理）。`,await Kt(),await dt(),A()}else if(w.kind==="delete_group"){const Z=Ce.find(ke=>ke.id===w.groupId);await t.deleteDeviceGroup?.(w.groupId),Qe(),it=`已删除设备分组「${Z?.name??""}」。`,await dt(),A()}else if(w.kind==="delete_connection"){const Z=j.find(ke=>ke.id===w.connectionId);await t.deleteConnection?.(w.connectionId),Qe(),it=`已删除接入通道「${Z?.name??""}」。`,await ga(),A()}else w.kind==="restart_edge"&&(await t.restartEdgeService?.(w.projectId),Qe(),it="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",A())}catch(Z){if($e&&F===he&&e.isConnected){F.saving=!1,qt=null,Eo(F,Z),A(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if($e)return;Qe(),ct(Z),A()}}let Yn="binding";function Lo(){if(Ie=!1,It=!1,Ct=!1,A(),!Le)return;const w=CSS.escape(Le);($==="device_list"?e.querySelector(Yn==="binding"?`[data-view-binding="${w}"]`:`[data-object-actions="dep-device-${w}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${w}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Ps(){e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",l=>{fa&&(l.currentTarget.disabled=!0,Hn(fa))}),e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const p=i.getBoundingClientRect();l.style.left=Math.max(8,Math.min(p.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(p.bottom+l.offsetHeight+8<innerHeight?p.bottom+4:Math.max(8,p.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const w=I==="overview"&&$==="project_config"?re:C,F=ko.get(w)??{projectZoom:1,floorZoom:1,detail:!0};if(ko.set(w,F),xn=$l(e,F),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(va){const l=va.request;Da(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),$==="project_config"&&I==="floor"){const l=D.floors.find(i=>i.id===x&&i.buildingId===C);l&&u.bind(e,l,Io(l.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==x||$!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const p=await t.saveFloorManagementBoundary(i);return D={...D,floors:D.floors.map(h=>h.id===p.id?p:h)},$==="project_config"&&I==="floor"&&x===p.id&&A(),p}),l&&y.bind(e,Gn(l),{save:i=>{if(!t.upsertZone||$!=="project_config"||I!=="floor"||x!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{D={...D,zones:D.zones.some(p=>p.id===i.id)?D.zones.map(p=>p.id===i.id?i:p):[...D.zones,i]},$==="project_config"&&I==="floor"&&x===i.floorId&&(Et(`已保存「${i.name}」的功能区轮廓。`),A(),e.querySelector("[data-zone-choice]")?.focus())},remove:So,reload:Ft})}Wa(e,{onToggle:()=>{c=!c,A(),e.querySelector(c?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:l=>{J=l,A();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(l.length,l.length))},onPick:async l=>{const i=ra(D,l,re);c=!1,J="",it="",Dt="",$==="project_config"&&qa(),($==="connections"||$==="acceptance"||i.level==="project")&&(ie=i),$==="connections"&&(ut="all",Jt="",Tt=null,Pt=null),v=i,re=i.level==="all-projects"?D.projects[0]?.id??"":i.projectId,i.level==="floor"?Gt(i.floorId):(C=i.level==="building"?i.buildingId:"",x="",Le=null,Ie=!1,It=!1),$==="project_config"&&(I="overview",Ye={selector:"[data-project-config-heading]",scrollTop:qe.get(re)}),O=null,await Promise.all([Kt(),ga(),dt()]),A(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const $e=e.querySelector("[data-device-disclosure]");function Z(l){q=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String($.startsWith("device_")&&!l));const i=e.querySelector("#dep-device-children");i&&(i.hidden=!l),$e?.setAttribute("aria-expanded",String(l)),$e?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}$e?.addEventListener("click",()=>Z(!q)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Z(!0);const l=$.startsWith("device_")?$:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===$?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{Qe(),Ma=l.currentTarget.dataset.pickTarget==="group"?"group":"device",A()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const i=Ma,p=String(new FormData(l.currentTarget).get("target")??"");if(!i||!o.scope.canEditDeployment||!Ta(Qt()).some(N=>N.id===p))return;const h=v;Qe(),Gt(p),O={nav:$,label:nn[$].title,scope:h,floorId:p},await dt(),A(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const i=l.dataset.deployFloor,p=v;D.floors.some(h=>h.id===i)&&(Gt(i),O={nav:$,label:"楼层列表",scope:p,floorId:i},await dt(),A(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.depNav??"project_config",p=!!l.closest(".pacom-unified-rail"),h=i==="connections"&&p;if(!($===i&&p&&!h)){if(h&&(ie=v,ut=Ra(j,v,o.scope).some(Pn)?"attention":"all",Jt="",Tt=null),i.startsWith("device_")&&(q=!0),qa(),$=i,Ie=!1,It=!1,B=!1,Pt=null,De=!1,O=null,it="",Ne="",Dt="",la=null,i==="project_config"){ho(ne),await Ft();return}if((i==="acceptance"||i==="connections")&&(ie.level!=="all-projects"&&ie.projectId!==re&&(ie=ra(D,void 0,re)),v=ie),v.level==="floor"?Gt(v.floorId):(x="",C=v.level==="building"?v.buildingId:"",Le=null),tn(),await Promise.all([Kt(),ga()]),await dt(),A(),p){const N=h&&ut==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${i}"]`;e.querySelector(N)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!O)return;const{nav:l,projectOrigin:i,scope:p,deviceId:h,floorId:N}=O;if(p&&(v=ra(D,p,re),(l==="connections"||l==="acceptance")&&(ie=v),x=v.level==="floor"?v.floorId:"",C=v.level==="floor"||v.level==="building"?v.buildingId:"",v.level!=="all-projects"&&(re=v.projectId),Ie=!1,Le=null),O=null,$=l,it="",Ne="",Dt="",l==="project_config"){ho(i),await Ft();return}await Kt(),l==="connections"&&await ga(),await dt(),A(),N&&e.querySelector(`[data-deploy-floor="${CSS.escape(N)}"], [data-matrix-floor="${CSS.escape(N)}"]`)?.focus(),h&&e.querySelector(`[data-open-scoped-device="${CSS.escape(h)}"], [data-topo-jump="${CSS.escape(h)}"], [data-matrix-device="${CSS.escape(h)}"]`)?.focus(),Le&&e.querySelector(`[data-topo-jump="${CSS.escape(Le)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Ne="",A()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),De=!De,A()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{De=!1,_=!_,A()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(T=l.checked),l.dataset.batchAreaOpt==="roof"&&(g=l.checked),A()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{_=!1,A()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.applyBatchArea,h=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(h)||h<=0)return;const N=Zt(p).filter(te=>te.areaSqm?!1:te.kind==="above"?!0:te.kind==="below"?T:te.kind==="roof"?g:!1);if(N.length===0){ct("当前勾选范围内没有空缺面积的楼层。"),A();return}try{for(const te of N)await t.upsertFloor?.({id:te.id,buildingId:te.buildingId,kind:te.kind,level:te.level,name:te.name,areaSqm:h});_=!1,Et(`已为 ${N.length} 个楼层（${N.map(te=>te.name).slice(0,4).join("、")}${N.length>4?" 等":""}）批量填入面积 ${h} m²。`),await Ft()}catch(te){ct(te),A()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const i=async()=>{const p=l.dataset.drillBuilding;if(!p)return;const h=D.buildings.find(N=>N.id===p);h&&(qa(),re=h.projectId,C=h.id,x="",Le=null,Ie=!1,It=!1,De=!1,Q="all",de="",I="building",Ye={selector:"[data-project-location-current]",scrollTop:qe.get(h.id)},tn(),await Kt(),await dt(),A())};l.addEventListener("click",p=>{const h=p.target?.closest("button, label, input");h&&h!==l||i()}),l.addEventListener("keydown",p=>{!(l instanceof HTMLButtonElement)&&(p.key==="Enter"||p.key===" ")&&p.target===l&&(p.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.projDrill??"overview";Ye=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(x)}"]`,scrollTop:qe.get(C)}:{selector:`[data-drill-building="${CSS.escape(C)}"]`,scrollTop:qe.get(re)},I=i,tn(),G=null,De=!1,it="",Dt="",la=null,A()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async l=>{const i=l.currentTarget.value,p=D.buildings.find(h=>h.id===i);!i||!p||(qa(),re=p.projectId,C=p.id,x="",Le=null,Ie=!1,It=!1,De=!1,Q="all",de="",Ye={selector:"[data-switch-drill-building]",scrollTop:qe.get(p.id)},tn(),await Kt(),await dt(),A())});const ke=async l=>{D.floors.some(i=>i.id===l&&i.buildingId===C)&&(qa(),Gt(l),I="floor",Ye={selector:"[data-rail-pick][aria-pressed=true]"},await dt(),A())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const p=l.dataset.drillFloor;p&&ke(p)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=l.dataset.drillFloorBtn;p&&ke(p).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{Q=l.dataset.floorListFilter??"all",A()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",l=>{de=l.currentTarget.value,A();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(de.length,de.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{z=l.dataset.floorDetailTab??"zones",A()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async i=>{i.stopPropagation();const p=l.dataset.jumpFloorMarking,h=D.floors.find(N=>N.id===p&&N.buildingId===C);h&&(O={nav:"project_config",label:`${h.name} 配置`,projectOrigin:{level:"floor",projectId:re,buildingId:C,floorId:h.id}},Gt(h.id),$="device_marking",await dt(),A())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const i=l.currentTarget.dataset.jumpFloorConfig;i&&Gt(i),$="project_config",I=i?"floor":"overview",O=null,await dt(),A()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",i=>{i.target===l&&(i.preventDefault(),!he.saving&&(na?na=null:bn(),A()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{he.saving||(bn(),A())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",i=>{i.target===l&&!he.saving&&(bn(),A())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{qt&&Rs(qt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{Qe(),oe=!0,l.focus({preventScroll:!0}),A()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Qe(),he.project=D.projects.find(l=>l.id===re),je=!0,jo("project",re),A(),Kn()}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{Qe(),Oe=!0,A()})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation(),De=!1,Qe(),Xe=l.dataset.editBuilding??null,he.building=D.buildings.find(p=>p.id===Xe),Xe&&jo("building",Xe),l.focus({preventScroll:!0}),A(),Kn()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Qe(),vt=!0,A()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Qe(),De=!1,lt=!0,A()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{Qe(),mn=!0,A()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Qe(),jt={mode:"create",track:"mesh_auto",draftName:"",draftType:io.mesh_auto[0],draftMemberIds:[]},A()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const i=Ce.find(p=>p.id===l.dataset.editGroup);i&&(Qe(),jt={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},A())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{jt&&(jt.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{jt&&(jt.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!jt)return;const i=new Set(jt.draftMemberIds);l.checked?i.add(l.value):i.delete(l.value),jt.draftMemberIds=Array.from(i),L="",A()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!jt)return;const i=l.currentTarget.value??"mesh_auto",p=io[i],h=p.includes(jt.draftType)?jt.draftType:p[0],N=new Set((i==="mesh_auto"?ae.filter(ma):ae).map(te=>te.id));jt={...jt,track:i,draftType:h,draftMemberIds:jt.draftMemberIds.filter(te=>N.has(te))},A()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Qe(),B=!1,Pt=null,Qa={mode:"create"};const l=v;Ca={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},A()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.editConn;i&&(Qe(),Pt=null,Qa={mode:"edit",connectionId:i},A())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.openFreezeFloor??"";Qe(),gn=i||x,fn=!0,A()})});const at=e.querySelector("form.dep-object-form");at&&Bs(at),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.deleteProj,p=D.projects.find(h=>h.id===i);!i||!p||Sn("project",i)||(qt={title:`删除项目「${p.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},A())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.deleteBuilding,p=D.buildings.find(h=>h.id===i);!i||!p||Sn("building",i)||(qt={title:`删除楼宇「${p.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},A())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async i=>{i.stopPropagation(),De=!1;const p=l.dataset.fillMissingFloors;if(p)try{const h=await As(p);Et(h>0?`已自动补齐 ${h} 个楼层。`:"当前楼宇楼层已完整。"),await Ft()}catch(h){ct(h),A()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.createFloor,h=new FormData(i),N=String(h.get("fName")??"").trim().toUpperCase(),te=String(h.get("fArea")??"").trim();if(We={name:N,area:te},!N)return;const be=ya(N)??N;if(Zt(p).some(_t=>(ya(_t.name)??_t.name.toUpperCase())===be)){L=`楼层「${N}」已存在，请使用其他名称。`,A(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const wt=En(N),bt=wt>=999?"roof":wt<0?"below":"above",mt=wt>=999?99:wt||1;try{const _t=await t.upsertFloor?.({buildingId:p,kind:bt,level:mt,name:N,areaSqm:te?Number(te):null});Qe(),_t&&(x=_t.id),it=`已新增楼层「${N}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Ft()}catch(_t){L=Ut(_t),A()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.saveFloor,h=D.floors.find(Vt=>Vt.id===p);if(!h)return;const N=new FormData(i),te=String(N.get("fName")??"").trim()||h.name,be=String(N.get("fArea")??"").trim(),$t=ya(te)??te.toUpperCase();if(Zt(h.buildingId).some(Vt=>Vt.id!==h.id&&(ya(Vt.name)??Vt.name.toUpperCase())===$t)){Dt=`楼层「${te}」已存在，请避免重复命名。`,A();return}const bt=En(te),mt=bt>=999?"roof":bt<0?"below":"above",_t=bt>=999?99:bt||h.level;try{await t.upsertFloor?.({id:h.id,buildingId:h.buildingId,kind:mt,level:_t,name:te,areaSqm:be?Number(be):null}),it=`已保存楼层「${te}」属性。`,await Ft()}catch(Vt){ct(Vt),A()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.deleteFloor,p=D.floors.find(h=>h.id===i);!i||!p||(Qe(),qt={title:`删除楼层「${p.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},A())});async function rt(l,i){const p=D.floors.find(h=>h.id===l);if(p)try{const h=await eo(i,1800,.84);await t.upsertFloor?.({id:p.id,buildingId:p.buildingId,kind:p.kind,level:p.level,name:p.name,areaSqm:p.areaSqm,expectedPlanVersion:p.plan?.planVersion??0,planImageUrl:h}),M?.floorId===p.id&&(M=null),Et(`已更新「${p.name}」平面底图（${i.name}）。`),await Ft()}catch(h){ct(h),A()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const i=l.dataset.uploadFloor,p=l.files?.[0];i&&p&&rt(i,p)})});const nt=e.querySelector("[data-single-floor-drop]");nt&&o.scope.canEditDeployment&&d.spatial&&(nt.addEventListener("dragover",l=>{l.preventDefault(),nt.classList.add("is-drop-active")}),nt.addEventListener("dragleave",()=>{nt.classList.remove("is-drop-active")}),nt.addEventListener("drop",l=>{l.preventDefault(),nt.classList.remove("is-drop-active");const i=nt.dataset.singleFloorDrop,p=Array.from(l.dataTransfer?.files??[]).find(h=>h.type.startsWith("image/"));i&&p&&rt(i,p)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.clearFloorPlan,p=D.floors.find(h=>h.id===i);!i||!p||(Qe(),qt={title:`清空「${p.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},A())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=l.dataset.lbTitle??"平面底图预览",h=l.dataset.lbSrc??"";h&&(na={title:p,imageUrl:h},A())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{na=null,A()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(na=null,A())});function Ze(l,i){if(!l||i.length===0)return;const p=Zt(l),h=new Map;p.forEach(N=>{const te=ya(N.name)??N.name.toUpperCase();h.set(te,h.has(te)?null:N)}),!ta&&(ft.push(...i.map(N=>{const te=ya(N.name),be=te?h.get(te):void 0;return{id:crypto.randomUUID(),file:N,matchedFloorId:be?.id??null,error:N.type&&!N.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),L="",lt=!0,A())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const i=l.currentTarget;Ze(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const Ue=e.querySelector("[data-batch-dropzone]");Ue&&o.scope.canEditDeployment&&d.spatial&&(Ue.addEventListener("dragover",l=>{l.preventDefault(),xt||(xt=!0,Ue.style.borderColor="var(--pacom-accent-solid)",Ue.style.background="var(--pacom-accent-soft)")}),Ue.addEventListener("dragleave",()=>{xt=!1,Ue.style.borderColor="",Ue.style.background=""}),Ue.addEventListener("drop",l=>{l.preventDefault(),xt=!1;const i=Array.from(l.dataTransfer?.files??[]);Ze(Ue.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const i=ft.find(p=>p.id===l.dataset.batchOverrideFloor);i&&(i.matchedFloorId=l.value||null,A())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ft=[],A()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{ta||(ft=ft.filter(i=>i.id!==l.dataset.removeBatchFile),A())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(ta||!o.scope.canEditDeployment||!t.upsertFloor)return;const l=Zt(C);if(!ls(ft,l).ready){L="请逐张选择不同的目标楼层，或移除不需要的文件。",A();return}const i=[...ft];ta=!0,L="",A();for(const p of i){const h=l.find(N=>N.id===p.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(h.id))throw new Error("当前账号无法更换该楼层图纸");const N=await eo(p.file,1800,.84);await t.upsertFloor({id:h.id,buildingId:h.buildingId,kind:h.kind,level:h.level,name:h.name,areaSqm:h.areaSqm,expectedPlanVersion:h.plan?.planVersion??0,planImageUrl:N}),ft=ft.filter(te=>te.id!==p.id),Ya.push(`${p.file.name} → ${h.name}`),M?.floorId===h.id&&(M=null)}catch(N){p.error=Ut(N)}}ta=!1,ft.length?L="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(it=`已导入 ${Ya.length} 张底图：${Ya.join("、")}。`,Qe()),await Ft(),lt||bo()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const i=ds.find(h=>h.key===l.dataset.applyZoneTpl),p=D.floors.find(h=>h.id===l.dataset.tplFloor);if(!(!i||!p))try{for(const h of i.items)await t.upsertZone?.({floorId:p.id,name:`${p.name} ${h.suffix}`,category:h.category});it=`已按「${i.label}」模板为 ${p.name} 创建 ${i.items.length} 个功能区。`,await Ft()}catch(h){ct(h),A()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const i=l.currentTarget,p=i.dataset.attachDoc,h=i.files?.[0],N=D.floors.find(be=>be.id===p);if(!p||!h||!N||!t.attachFloorDoc)return;const te=h.size>=1024*1024?`${(h.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(h.size/1024))} KB`;try{if(!h.size||h.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const be=await us(h);await t.attachFloorDoc({floorId:p,name:h.name,category:Il(h.name),boundScope:`${N.name} ｜ 工程资料`,planVersion:N.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:te,fileUrl:be,mimeType:h.type||void 0}),it=`已为 ${N.name} 关联文档「${h.name}」。`,await dt(),A()}catch(be){ct(be),A()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const i=l.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,l.value),it=`已更新资料分类为「${l.value}」。`,await dt(),A()}catch(p){ct(p),A()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delDoc,p=me.find(h=>h.id===i);!i||!p||(Qe(),qt={title:`移除工程资料「${p.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},A())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const i=me.find(h=>h.id===l.dataset.previewDoc);if(!i)return;let p=i.fileUrl;if(t.getFloorDocContent)try{if(p=(await t.getFloorDocContent(i.id)).fileUrl,!p||!/^data:[\w.+/-]*;base64,/i.test(p))throw new Error("附件内容不可用，请重新打开资料。");if(x!==i.floorId||!me.some(h=>h.id===i.id))return}catch(h){ct(h),A();return}if(p&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){na={title:i.name,imageUrl:p},A();return}if(p){const h=document.createElement("a");h.href=p,h.download=i.name,h.target="_blank",h.rel="noopener noreferrer",h.click(),it=`已打开 / 下载工程附件「${i.name}」。`,A();return}it=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,A()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget.dataset.addZone,p=new FormData(l.currentTarget),h=String(p.get("zoneName")??"").trim(),N=String(p.get("zoneCat")??"office");if(h)try{await t.upsertZone?.({floorId:i,name:h,category:N}),it=`已添加功能区「${h}」。`,await Ft()}catch(te){ct(te),A()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const i=D.floors.find(h=>h.id===x),p=D.zones.find(h=>h.id===l.dataset.zoneListDraw&&h.floorId===x);!i||!p||!Gn(i).canWrite(p.id)||(y.open(i,p),A(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{G=l.dataset.editZone??null,A()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{G=null,A()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=new FormData(i),h=String(p.get("zName")??"").trim(),N=String(p.get("zCat")??"office");if(h)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:h,category:N,expectedRevision:D.zones.find(te=>te.id===i.dataset.saveEditZone)?.revision??0}),G=null,it=`已更新功能区「${h}」。`,await Ft()}catch(te){ct(te),A()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delZone,p=D.zones.find(h=>h.id===i);p&&So(p)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.openCopyZones??null;Qe(),Ja=i,aa=new Set,A()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.copyPreset,p=Zt(C).filter(h=>h.id!==Ja);i==="empty"?aa=new Set(p.filter(h=>h.kind==="above"&&D.zones.filter(N=>N.floorId===h.id).length===0).map(h=>h.id)):i==="above"?aa=new Set(p.filter(h=>h.kind==="above").map(h=>h.id)):aa.clear(),A()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const i=l.dataset.copyTargetFloor;i&&(l.checked?aa.add(i):aa.delete(i),A())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const i=l.currentTarget.dataset.confirmCopyZones,p=Array.from(aa);if(!(!i||p.length===0))try{const h=await t.copyZonesToFloors?.(i,p)??0;Qe(),aa.clear(),it=`已将当前层功能区复用至 ${p.length} 个目标楼层（共新增 ${h} 个功能区）。`,await Ft()}catch(h){ct(h),A()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.scrubberFloor;i&&(Gt(i),await dt(),A(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{st=!0,A(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ve=e.querySelector("[data-dep-canvas-search]");Ve?.addEventListener("focus",()=>{st||(st=!0,A(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ve?.addEventListener("input",l=>{et=l.currentTarget.value,st=!0,A();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(et.length,et.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{st=!st,A()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{st=!1,A();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{pt=l.dataset.devFilter??"all",A()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{ue=l.dataset.brush??"device",A()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.depZoom;i==="in"?Bt=Math.min(2.6,Number((Bt+.2).toFixed(2))):i==="out"?Bt=Math.max(.6,Number((Bt-.2).toFixed(2))):(Bt=1,Rt=0,At=0),$n()})});const Fe=e.querySelector('[data-role="dep-stage"]');if(Fe&&!It){let l=!1,i=0,p=0,h=0,N=0;Fe.addEventListener("pointerdown",be=>{be.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,i=be.clientX,p=be.clientY,h=Rt,N=At,Fe.classList.add("is-panning"),Fe.setPointerCapture?.(be.pointerId))}),Fe.addEventListener("pointermove",be=>{l&&(Rt=h+(be.clientX-i),At=N+(be.clientY-p),$n())});const te=()=>{l&&(l=!1,Fe.classList.remove("is-panning"))};Fe.addEventListener("pointerup",te),Fe.addEventListener("pointercancel",te),Fe.addEventListener("wheel",be=>{be.preventDefault();const $t=be.deltaY<0?.12:-.12;Bt=Math.max(.6,Math.min(2.6,Number((Bt+$t).toFixed(2)))),$n()},{passive:!1}),Fe.addEventListener("dblclick",be=>{be.target?.closest("button")||(Bt=1,Rt=0,At=0,$n())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",i=>{if(i.button!==0||It||ue!=="device"||!o.scope.canEditDeployment)return;const p=e.querySelector('[data-role="deploy-plan"]');if(!p)return;const h=l.dataset.dragPin,N=l.style.left,te=l.style.top,be=i.clientX,$t=i.clientY;let wt=!1,bt=.5,mt=.5;const _t=Ht=>{const ba=Math.hypot(Ht.clientX-be,Ht.clientY-$t);if(!wt&&ba<5)return;wt=!0,l.classList.add("is-dragging");const za=p.getBoundingClientRect();bt=Math.max(.02,Math.min(.98,(Ht.clientX-za.left)/za.width)),mt=Math.max(.02,Math.min(.98,(Ht.clientY-za.top)/za.height)),l.style.left=`${(bt*100).toFixed(2)}%`,l.style.top=`${(mt*100).toFixed(2)}%`},Vt=()=>{window.removeEventListener("pointermove",_t),window.removeEventListener("pointerup",Fo),window.removeEventListener("pointercancel",ia),l.classList.remove("is-dragging")},ia=()=>{Vt(),l.style.left=N,l.style.top=te},Fo=async()=>{if(Vt(),!wt)return;P=!0,window.setTimeout(()=>{P=!1},120);const Ht=ae.find(ba=>ba.id===h);if(Ht){if(Ht.planPoint&&Math.abs(Ht.planPoint.x-bt)<.001&&Math.abs(Ht.planPoint.y-mt)<.001){l.style.left=N,l.style.top=te;return}try{const ba=D.floors.find(za=>za.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Ht.id,floorId:x,planVersion:ba,x:bt,y:mt,expectedVersion:Ht.version}),Et(`已拖拽微调「${Ht.name}」坐标（硬件绑定与物理复核保持不变）。`),await dt(),A()}catch(ba){l.style.left=N,l.style.top=te,ct(ba),A()}}};window.addEventListener("pointermove",_t),window.addEventListener("pointerup",Fo),window.addEventListener("pointercancel",ia)})}),e.querySelector("[data-list-search]")?.addEventListener("input",l=>{Nt=l.currentTarget.value,A();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(Nt.length,Nt.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{Ea=l.currentTarget.value??"all",A()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{Ga=l.currentTarget.value??"all",A()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Nt="",Ea="all",Ga="all",A()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Ft(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(l.currentTarget),p=String(i.get("devName")??"").trim(),h=String(i.get("devPreset")??"sensor"),N=String(i.get("devZone")??"")||null,te=so.find(be=>be.key===h)??so[0];if(!(!p||!x))try{const be=await t.createDeploymentDevice({projectId:re,buildingId:C,floorId:x,logicalZoneId:N,name:p,category:te.category,defaultProxy:te.defaultProxy,defaultRelay:te.defaultRelay});Qe(),Le=be.id,Ie=!0,yt="binding",Ct=!1;const $t=!!D.floors.find(wt=>wt.id===x)?.plan;It=$==="device_marking"&&$t,!$t&&$==="device_marking"&&(st=!0),Et(It?`已新增「${p}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${p}」（待入网 ｜ 未标记，${te.hint}）。`),await dt(),Ot(ae.find(wt=>wt.id===be.id)),A()}catch(be){L=Ut(be),A()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",i=>{if(i.stopPropagation(),P)return;Le=l.dataset.pickDev??null,Ie=!0,yt="binding",Ct=!1;const p=ae.find(h=>h.id===Le);Ot(p),A()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",i=>{if(i.target?.closest("button"))return;Le=l.dataset.openDevDrawer??null,Ie=!0,yt="binding",Ct=!1;const p=ae.find(h=>h.id===Le);Ot(p),A()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation(),Yn="more",Le=l.dataset.openDevParams??null,Ie=!0,yt="params",Ct=!1;const p=ae.find(h=>h.id===Le);Ot(p),A()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async i=>{i.stopPropagation();const p=ae.find(h=>h.id===l.dataset.quickVerifyDev);if(!(!p||!p.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:p.id,gatewayId:p.hardwareBinding.gatewayId,protocol:p.hardwareBinding.protocol,networkAddress:p.hardwareBinding.networkAddress,portOrChannel:p.hardwareBinding.portOrChannel,modbusUnitId:p.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:p.version}),it=`已完成「${p.name}」现场物理安装一键复核。`,await dt(),Le===p.id&&Ot(ae.find(h=>h.id===p.id)),A()}catch(h){ct(h),A()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{Ct=!Ct,A()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const i=l.currentTarget,p=i.dataset.saveDevMeta,h=new FormData(i),N=String(h.get("editDevName")??"").trim(),te=String(h.get("editDevZone")??"")||null;if(N)try{await t.updateDeploymentDevice(p,{name:N,logicalZoneId:te}),Ct=!1,it=`已更新设备基础信息「${N}」。`,await dt(),A()}catch(be){ct(be),A()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.delDev,p=ae.find(h=>h.id===i);!i||!p||(Qe(),qt={title:`删除设备「${p.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},A())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.openPlanSwapReview??x;Qe(),vn=i,A()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const i=l.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const p=Te[i];if(!p||i!==x)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:p.currentVersion,devices:ae.filter(h=>h.floorId===i&&h.planPoint).map(h=>({deviceId:h.id,version:h.version})),lightMarkers:fe.filter(h=>h.floorId===i).map(({id:h,x:N,y:te})=>({id:h,x:N,y:te}))}),await dt(),delete Te[i],Qe(),Et("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),A()}catch(p){ct(p),A()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{yt=l.dataset.drawerTab??"binding",A()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Lo),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{$!=="device_marking"?($="device_marking",It=!0):It=!It,A()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const i=()=>{const p=ae.find(N=>N.id===Le);if(!p||((!tt||tt.deviceId!==p.id)&&Ot(p),!tt))return;const h=l.dataset.bindingField;if(h==="protocol"?tt.protocol=l.value:h==="gatewayId"?tt.gatewayId=l.value:h==="networkAddress"?tt.networkAddress=l.value:h==="portOrChannel"?tt.portOrChannel=l.value:h==="modbusUnitId"&&(tt.modbusUnitId=l.value),h==="protocol"){const N=e.querySelector("[data-modbus-unit]");N&&(N.hidden=!l.value.startsWith("modbus_"))}zt.set(p.id,{draft:{...tt},version:zt.get(p.id)?.version??p.version})};l.addEventListener("input",i),l.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=ae.find(i=>i.id===Le);l&&((!tt||tt.deviceId!==l.id)&&Ot(l),tt&&(tt.physicalInstalled=!tt.physicalInstalled,zt.set(l.id,{draft:{...tt},version:zt.get(l.id)?.version??l.version})),A())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=ae.find(h=>h.id===l.dataset.pingDev);p&&Da("identify",p.id,[p.id],p.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const i=l.currentTarget.dataset.addLightMarker,p=fe.filter(h=>h.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:x,channel:`回路 ${p}`,label:`照明点位 ${p}`,x:Math.min(.86,.35+p*.1),y:.42}),ue="light_marker",Et(`已新增「回路 ${p}」可视化灯点。`),await dt(),A()}catch(h){ct(h),A()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=l.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await dt(),A()}catch(p){ct(p),A()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=l.dataset.meshDev,p=l.dataset.toggleMeshRole,h=xe[i]??{proxy:!1,relay:!1,meshUuid:ps(x)};try{await t.updateMeshRole(i,x,{[p]:!h[p]}),M?.floorId===x&&(M=null),Et(`已更新节点 ${p.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await dt(),A()}catch(N){ct(N),A()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(P)return;const i=ae.find(te=>te.id===Le),p=l.currentTarget.getBoundingClientRect(),h=Math.max(.02,Math.min(.98,(l.clientX-p.left)/p.width)),N=Math.max(.02,Math.min(.98,(l.clientY-p.top)/p.height));if(It&&i){try{const te=D.floors.find(be=>be.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:x,planVersion:te,x:h,y:N,expectedVersion:i.version}),It=!1,Et(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await dt(),A()}catch(te){ct(te),A()}return}if(ue==="light_marker"&&i?.category==="lighting"&&o.scope.canEditDeployment&&t.addLightMarker){const te=fe.filter(be=>be.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:x,channel:`回路 ${te}`,label:`灯点 ${te}`,x:Number(h.toFixed(4)),y:Number(N.toFixed(4))}),Et(`已为「${i.name}」布置「回路 ${te}」可视化灯点。`),await dt(),A()}catch(be){ct(be),A()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=Le;l&&(zt.delete(l),await dt(),Ot(ae.find(i=>i.id===l)),A(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const i=ae.find(be=>be.id===Le);if(!i)return;const p=new FormData(l.currentTarget),h=String(p.get("gatewayId")??"").trim(),N=String(p.get("networkAddress")??"").trim(),te=String(p.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!h){Dt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",A();return}if(!N){Dt="请填写设备网络地址或通信主题后再保存硬件绑定。",A();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:h,protocol:String(p.get("protocol")),networkAddress:N,portOrChannel:te,modbusUnitId:String(p.get("protocol")).startsWith("modbus_")&&p.get("modbusUnitId")?Number(p.get("modbusUnitId")):void 0,physicalInstalled:tt?.deviceId===i.id?tt.physicalInstalled:i.physicalInstalled,expectedVersion:zt.get(i.id)?.version??i.version}),zt.delete(i.id),Dt="",M?.floorId===x&&(M=null),Et(`已保存「${i.name}」硬件绑定与物理复核状态。`),await dt(),Le===i.id&&Ot(ae.find(be=>be.id===i.id)),A()}catch(be){ct(be),A()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.saveDeviceParams)return;const i=l.currentTarget,p=i.dataset.saveDevParams,h=i.dataset.devCat??"sensor",N=new FormData(i),te=Pe.get(p)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},be={...te};h==="hvac"?(be.coolMinC=Number(N.get("coolMinC")??te.coolMinC??22),be.heatMaxC=Number(N.get("heatMaxC")??te.heatMaxC??26),be.unoccupiedDelayMin=Number(N.get("unoccupiedDelayMin")??te.unoccupiedDelayMin??20),be.minCycleMin=Number(N.get("minCycleMin")??te.minCycleMin??5)):h==="gateway"?(be.heartbeatSec=Number(N.get("heartbeatSec")??te.heartbeatSec??30),be.offlineHoldMin=Number(N.get("offlineHoldMin")??te.offlineHoldMin??120),be.cacheFlushSec=Number(N.get("cacheFlushSec")??te.cacheFlushSec??60)):h==="meter"?(be.pollSec=Number(N.get("pollSec")??te.pollSec??15),be.ctRatio=Number(N.get("ctRatio")??te.ctRatio??1),be.demandWindowMin=Number(N.get("demandWindowMin")??te.demandWindowMin??15)):(be.offDelayMin=Number(N.get("offDelayMin")??te.offDelayMin),be.restoreMin=Number(N.get("restoreMin")??te.restoreMin),be.luxOn=Number(N.get("luxOn")??te.luxOn),be.luxOff=Number(N.get("luxOff")??te.luxOff));try{await t.saveDeviceParams(p,x,be),M?.floorId===x&&(M=null),Et("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await dt(),A()}catch($t){ct($t),A()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=ae.find(i=>i.id===Le);l&&yo(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=ae.find(h=>h.id===l.dataset.fttDev);p&&yo(p)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void $o(x))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.floorFtt;i&&$o(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{M=null,A()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>Cs())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!jt)return;const l=ae.filter(p=>ma(p)&&(p.category==="lighting"||p.category==="sensor")).map(p=>p.id),i=new Set([...jt.draftMemberIds,...l]);jt.draftMemberIds=Array.from(i),L="",A()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const i=l.currentTarget,p=i.dataset.saveGroup||void 0,h=new FormData(i),N=String(h.get("gName")??"").trim(),te=h.get("gTrack")??"mesh_auto",be=String(h.get("gType")??"灯光联动组"),$t=Array.from(new Set(h.getAll("gMemberIds").map(bt=>String(bt)).filter(Boolean)));if(!N)return;const wt=$t.map(bt=>ae.find(mt=>mt.id===bt)).filter(bt=>!!(bt&&bt.category!=="gateway"));if(te==="mesh_auto"&&be.includes("灯")&&!wt.some(bt=>bt.category==="lighting")){L="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",A();return}if(wt.length===0){L="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",A();return}try{await t.upsertDeviceGroup({id:p,track:te,groupType:be,name:N,floorId:x,includesAdapter:te==="mesh_auto",deviceIds:$t}),Qe(),Et(`${p?"已更新":"已新建"}${te==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${N}」（${$t.length} 台成员）。`),await dt(),A()}catch(bt){L=Ut(bt),A()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delGroup,p=Ce.find(h=>h.id===i);!i||!p||(Qe(),qt={title:`删除设备分组「${p.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},A())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const i=Ce.find(h=>h.id===l.dataset.testGroup);if(!i)return;const p=ae.filter(h=>i.deviceIds.includes(h.id)&&h.category!=="gateway");p.length&&Da("group_test",i.id,p.map(h=>h.id),x)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Ms()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ka=[],A()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!x){ct("当前未选中可同步的楼层或后端同步接口未就绪。"),A();return}const l=ze.version,i=ze.dirty;try{const p=await t.syncEdgeGateway(x);ze=p,Re[x]=p,!i&&p.version===l?Et(`本层已是最新边缘基线 v${p.version}（无新增配置变更），已重新校验网关连通。`):(delete _e[x],M?.floorId===x&&(M=null),Et(`已将本层配置下发至边缘网关（基线 v${p.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),A()}catch(p){ct(p,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),A()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{un=l.dataset.topoMode??"mesh",A()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{Wt=l.dataset.inventoryView==="topology"?"topology":"list",A(),e.querySelector(`[data-inventory-view="${Wt}"]`)?.focus()}});const Ke=e.querySelector("[data-group-search]");Ke?.addEventListener("input",()=>{ja=Ke.value,A(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{kt=l.dataset.selectGroup??null,A(),e.querySelector(`[data-select-group="${CSS.escape(kt??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{Yn="binding",Le=l.dataset.viewBinding??null,Ie=!0,yt="binding",Ot(ae.find(i=>i.id===Le)),A()}});async function gt(l,i){const p=[...we.values()].flat().find(te=>te.id===l);if(!p||!o.scope.allowedFloorIds.includes(p.floorId))return;const h=v,N=$;$=i,Gt(p.floorId),await dt(),!(x!==p.floorId||!ae.some(te=>te.id===l))&&(Le=l,Ie=!0,yt="binding",O={nav:N,label:nn[N].title,scope:h,deviceId:l},Ot(p),A(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{gt(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(v.level!=="floor"){gt(l.dataset.topoJump,"device_marking");return}Le=l.dataset.topoJump??null,Ie=!0,yt="binding",Ct=!1,O={nav:$,label:nn[$].title},$="device_marking";const i=ae.find(p=>p.id===Le);Ot(i),A()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await ga(),A(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{Tt=l.currentTarget.dataset.inspectConnection??null,ut="attention",Jt="",A(),Tt&&e.querySelector(`[data-select-topo-conn="${CSS.escape(Tt)}"],[data-expand-conn="${CSS.escape(Tt)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),B=!B,Pt=null,A()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=l.dataset.toggleConnRowMenu??null;Pt=Pt===p?null:p,B=!1,A()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{Tt=l.dataset.selectTopoConn??null,A()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.connJumpDev??null,p=l.dataset.connJumpFloor??"",h=v;p&&Gt(p),Le=i,Ie=!0,yt="binding",O={nav:"connections",label:"系统接入",scope:h},$="device_list",await dt(),Ot(ae.find(N=>N.id===i)),A()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{B=!1,Qe(),qt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:re}},A()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{La=l.dataset.connView??"list",A()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",l=>{Jt=l.currentTarget.value,A();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(Jt.length,Jt.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{ut=l.currentTarget.value??"all",A()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const i=l.currentTarget.value,p=e.querySelector("[data-save-conn]"),h=new FormData(p);Ca={projectId:i,buildingId:"",floorId:"",name:String(h.get("cName")??""),protocol:String(h.get("cProto")??"bacnet_ip"),endpoint:String(h.get("cEndpoint")??"")},A(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const i=l.currentTarget.value,p=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!p)return;if(!i){p.disabled=!0,p.innerHTML='<option value="">全项目不限楼层</option>';return}p.disabled=!1;const h=Zt(i);p.innerHTML=`<option value="">整栋 / 不限楼层</option>${h.map(N=>`<option value="${n(N.id)}">${n(N.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const i=l.currentTarget,p=i.dataset.saveConn||void 0,h=new FormData(i),N=String(h.get("cName")??"").trim(),te=String(h.get("cProto")??"bacnet_ip"),be=String(h.get("cEndpoint")??"").trim(),$t=String(h.get("cBuilding")??"").trim(),wt=String(h.get("cFloor")??"").trim(),bt=j.find(mt=>mt.id===p)?.projectId??String(h.get("cProject")??Ca?.projectId??"");if(Ca={projectId:bt,name:N,buildingId:$t,floorId:wt,protocol:te,endpoint:be},!N||!be||!D.projects.some(mt=>mt.id===bt)||$t&&!D.buildings.some(mt=>mt.id===$t&&mt.projectId===bt)||wt&&!D.floors.some(mt=>mt.id===wt&&mt.buildingId===$t)){L="请选择有效的项目和服务范围。",A();return}try{const mt=await t.upsertConnection({id:p,projectId:bt,buildingId:$t,floorId:wt,name:N,protocol:te,endpoint:be});Qe(),Dt="";const _t=Ra([mt],v,o.scope).length>0;if(it=`已保存通道「${N}」。${zn[mt.status]?.label??""}`,_t)Jt="",ut="all",Tt=mt.id;else{const Vt=[D.projects.find(ia=>ia.id===mt.projectId)?.name,D.buildings.find(ia=>ia.id===mt.buildingId)?.name,D.floors.find(ia=>ia.id===mt.floorId)?.name].filter(Boolean).join(" / ");it+=` · 归属 ${Vt}，超出当前查看范围。`}await ga(),A(),_t&&e.querySelector(`[data-expand-conn="${CSS.escape(mt.id)}"],[data-select-topo-conn="${CSS.escape(mt.id)}"]`)?.focus()}catch(mt){L=Ut(mt),A(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delConn,p=j.find(h=>h.id===i);!i||!p||(Qe(),Pt=null,qt={title:`删除接入通道「${p.name}」`,body:`删除后将停止对端点 ${p.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},A())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.expandConn??null;Tt=Tt===i?null:i,A()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=j.find(p=>p.id===l.dataset.pingConn);i&&Da("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.endpointVal??"",p=l.dataset.copyEndpoint??null;Pt=null;try{await navigator.clipboard.writeText(i),Fa=p,it=`已复制接入端点：${i}`,A(),window.setTimeout(()=>{Fa=null,A()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{U=l.dataset.accFilter??"all",A()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.toggleDeferFloor,p=l.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const h=await t.toggleFloorDeferred(i,p);K=new Set(h);const N=D.floors.find(te=>te.id===i)?.name??i;it=p?`已将「${N}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${N}」恢复纳入本期交付范围。`,A()}catch(h){ct(h),A()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.openSnapshot,p=W.find(N=>N.id===i);if(!i||!p)return;Qe();const h=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(h)Lt={batch:p,meta:h};else{const N=D.floors.find(te=>te.id===p.floorId)?.name??p.floorId;Lt={batch:p,meta:{batchId:p.id,floorId:p.floorId,floorName:N,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}A()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=l.currentTarget,p=i.dataset.signOffDelivery,h=new FormData(i),N=String(h.get("signRecipient")??"").trim(),te=String(h.get("signNote")??"").trim();if(!N){L="请填写接收方签收人姓名与部门后再确认签收。",A();return}try{const be=Lt?.meta;if(!be||be.batchId!==p||!be.configSignature||!Lt||!Na(Qt(),Lt.batch,be).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const $t=await t.signOffDeliveryBatch(p,N,te,be.configSignature);await Kt();const wt=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(p).catch(()=>null):null;wt&&(Lt={batch:$t,meta:wt}),L="",Et(`交付基线 ${$t.versionTag} 已由「${N}」正式签收交付（状态：已交付）。`),A()}catch(be){L=Ut(be),A()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Aa=!Aa,L="",A(),Aa&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Aa=!1,en="",L="",A()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{en=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=l.currentTarget,p=i.dataset.confirmRejectDelivery,h=String(new FormData(i).get("rejectReason")??"").trim();if(en=h,!h){L="请填写具体退回整改原因后再确认退回。",A(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!Lt||Lt.batch.id!==p||Lt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(i.inert)return;i.inert=!0;const N=Lt.batch,te=Lt.meta?.configSignature;if(!te)throw new Error("缺少冻结版本，请刷新交付记录。");const be=await t.rejectDeliveryBatch(p,h,te);if(be.id!==N.id||be.floorId!==N.floorId||be.projectId!==N.projectId||be.versionTag!==N.versionTag||be.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(Lt?.batch.id!==p||!i.isConnected)return;await Kt(),Qe(),Et(`基线 ${be.versionTag} 已退回整改（原因：${h}）。`),A()}catch(N){L=Ut(N),A()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Lt&&qs(Lt.batch,Lt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{ee=l.dataset.progressView==="history"?"history":"checks",A(),e.querySelector(`[data-progress-view="${ee}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.matrixFloor,p=l.dataset.matrixNav??"device_marking",h=l.dataset.matrixOffline==="1",N=v;$=p,i&&Gt(i),O={nav:"acceptance",label:"配置进度",scope:N,deviceId:l.dataset.matrixDevice,floorId:i},Le=l.dataset.matrixDevice||null,Ie=!!Le,Le&&(yt="binding"),p==="project_config"&&(I=i?"floor":"overview"),p==="device_list"&&h&&(Ea="offline"),await dt(),A()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async l=>{if(!t.saveDeliveryStageSnapshot)return;const i=l.currentTarget.dataset.submitStageSnapshot||gn;if(!i)return;const p=e.querySelector("[data-confirm-freeze]"),h=p?String(new FormData(p).get("freezeNote")??"").trim():"";try{const N=await t.saveDeliveryStageSnapshot(i,h||"阶段性施工留档");Qe(),Dt="",it=`已保存阶段留档 ${N.versionTag}（已核验 ${N.verifiedCount}/${N.deviceCount} 台，状态：阶段留档）。`,await Kt(),await dt(),A()}catch(N){L=Ut(N),A()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.confirmFreeze||gn||x;if(!p)return;const h=new FormData(i),N=String(h.get("freezeNote")??"").trim();try{const te=ve[p];if(!te||!Ua(Qt(),p).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const be=await t.freezeDeliveryBatch(p,N||"全层自检通过，正式交付冻结",te);Qe(),Et(`已生成正式交付冻结基线 ${be.versionTag}（核验 ${be.verifiedCount}/${be.deviceCount}），可在下方记录中执行「去签收」。`),await Kt(),await dt(),A()}catch(te){L=Ut(te),A()}})}return await Ft(),Ae&&(Dt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",A()),()=>{V+=1,hn+=1,Vn+=1,document.removeEventListener("keydown",Wn),document.removeEventListener("click",yn),he=ao(),xn?.(),r.destroy()}}function Ql(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Rn(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function da(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,s]=t.split(".");return e.category===a&&!!(s&&e.telemetry[s]?.writable)}function Ko(e){const t=Ql(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",s=Rn(e,a);return s!==null?`${t} ${s}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const Yo={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},ei={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},ti=pe("chevron-down",12);function ce(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Xo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return t.startsWith("B")?-Math.abs(s):s}async function ai(e,t,a){const s=ea(await t.getSpatialTree(),a.scope),o=a.scope.canControlDevices,d=a.scope.canManageAlarms,r=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,u=B=>a.scope.allowedFloorIds.includes(B),y=s.floors.filter(B=>u(B.id)),f=r||s.projects.length<=1&&s.buildings.length<=1&&y.length<=1?"floors-only":s.projects.length>1?"multi-project":s.buildings.length>1?"single-project-multi-building":"single-building",m=f==="multi-project",b=f==="multi-project"||f==="single-project-multi-building",S=f!=="floors-only",k=f==="floors-only"&&y.length<=1;let $=Ia(),I="devices",v=!1,c=!1,q="",Y="",J="all",le="all";const D=new URLSearchParams(window.location.hash.split("?")[1]??""),ae=y.find(B=>B.id===D.get("floor")),we=s.buildings.find(B=>B.id===(ae?.buildingId??D.get("building"))),R=s.projects.find(B=>B.id===D.get("project"));R&&($={level:"project",projectId:R.id}),we&&($={level:"building",projectId:we.projectId,buildingId:we.id}),ae&&we&&($={level:"floor",projectId:we.projectId,buildingId:we.id,floorId:ae.id});const ye=D.get("device"),fe=D.get("zone");let xe=ye,Ee=!!ye,ze="control",Re="",Pe=!1,Ce="today",me="devices";const j=t.mode==="demo",E=new Set,W=new Set;let X=[],ve=[],Te=[],_e=[],K=null,se=null,V=null,P=null,H=[],ie=0,Be="",ot=!1,Se="",Je="",Me=!1,Ae=0;const re=new Map,C=new Map;let x=[],Q=[];function de(B){const ee=Ye(B,X,x,Q);ve=ee.alarms,Te=ee.orders}const ne={devices:new Set,alarms:new Set,orders:new Set};function qe(B,ee){const U=ne[B].size;if(!U)return String(ee);const M=st($).length;return U>=M?"暂无数据":`${ee}（已读 ${M-U}/${M} 层）`}function Ye(B,ee,U,M){return uo(B,a.scope,ee,U,M)}let De=1,_=0,T=0,g=null,z=!1;function G(B,ee){const U=Xt(B);return U.status==="forbidden"?`当前账号无权查看${ee}（403）`:`${ee}加载失败：${U.detail}`}function ue(B,ee){if(ee<=1)return{left:50,top:48};if(ee===2)return B===0?{left:56,top:44}:{left:34,top:60};const U=Math.min(3,Math.ceil(Math.sqrt(ee))),M=Math.ceil(ee/U),L=B%U,O=Math.floor(B/U),oe=U===1?50:20+60/(U-1)*L,ge=M===1?48:24+52/(M-1)*O;return{left:Math.round(oe),top:Math.round(ge)}}function et(){return s.zones.filter(B=>!($.level==="floor"&&B.floorId!==$.floorId||r&&!r.includes(B.id)))}function Ne(B){return[...s.floors.filter(U=>U.buildingId!==B?!1:f==="floors-only"?a.scope.allowedFloorIds.includes(U.id):!0)].sort((U,M)=>Xo(M.name)-Xo(U.name))}function pt(B){const ee=Ne(B),U=ee.filter(O=>O.kind==="above").sort((O,oe)=>O.level-oe.level),M=U.find(O=>!!O.plan),L=U.find(O=>O.level===1)??U[0];return M??L??ee.find(O=>!!O.plan)??ee[0]??null}function st(B){if(B.level==="floor")return y.filter(ee=>ee.id===B.floorId);if(B.level==="building")return Ne(B.buildingId).filter(ee=>u(ee.id));if(B.level==="project"){const ee=new Set(s.buildings.filter(U=>U.projectId===B.projectId).map(U=>U.id));return y.filter(U=>ee.has(U.buildingId))}return y}function Ie(B){if(B.level==="all-projects")return"全部项目";const ee=s.projects.find(L=>L.id===B.projectId);if(B.level==="project")return ee?.name??"当前项目";const U=s.buildings.find(L=>L.id===B.buildingId);if(B.level==="building")return[ee?.name,U?.name].filter(Boolean).join(" ")||"当前楼宇";const M=s.floors.find(L=>L.id===B.floorId);return[ee?.name,U?.name,M?.name].filter(Boolean).join(" ")||"当前楼层"}function yt(B){const ee=new Set(Ne(B).map(U=>U.id));return ve.some(U=>ee.has(U.floorId)&&U.status==="active")}function Le(B){return ve.some(ee=>ee.floorId===B&&ee.status==="active")}function tt(B){const ee=s.projects[0];if(!ee)return{level:"all-projects"};let U=B;if(U.level==="floor"){const M=U.floorId,L=s.floors.find(oe=>oe.id===M&&u(oe.id)),O=L?s.buildings.find(oe=>oe.id===L.buildingId):null;L&&O?U={level:"floor",projectId:O.projectId,buildingId:O.id,floorId:L.id}:U={level:"all-projects"}}else if(U.level==="building"){const M=U.buildingId,L=s.buildings.find(O=>O.id===M);L?U={level:"building",projectId:L.projectId,buildingId:L.id}:U={level:"all-projects"}}else if(U.level==="project"){const M=U.projectId;s.projects.find(O=>O.id===M)||(U={level:"all-projects"})}if(U.level==="all-projects"&&!m&&(U={level:"project",projectId:ee.id}),U.level==="project"&&!b){const M=U.projectId,L=s.buildings.find(O=>O.projectId===M)??s.buildings[0];L&&(U={level:"building",projectId:L.projectId,buildingId:L.id})}if(U.level==="building"&&!S){const M=pt(U.buildingId)??y[0];M&&(U={level:"floor",projectId:s.buildings.find(O=>O.id===M.buildingId)?.projectId??U.projectId,buildingId:M.buildingId,floorId:M.id})}return U}async function zt(B,ee=!1){const U=++ie;if(s.projects.length===0){$={level:"all-projects"},Ha($),X=[],ve=[],Te=[],_e=[],se=null,V=null,P=null,H=[],ut();return}const M=tt(B);if(Be="",Me=!1,K=null,re.clear(),x=[],Q=[],Se="",Je="",Object.values(ne).forEach(L=>L.clear()),X=[],ve=[],Te=[],xe=ee?ye:null,Ee=!1,ot=!0,$=M,Ha(M),se=null,V=null,P=null,H=[],_e=[],Re="",le=ee&&fe?fe:"all",Pe=!1,c=!1,v=!1,W.clear(),De=1,_=0,T=0,g&&(g(),g=null),ut(),$.level==="floor"){const L=$.floorId,[O,oe,ge,he]=await Promise.allSettled([t.getFloorDevices(L),t.listAlarms(L),t.listWorkOrders(L),t.listFloorDocs?t.listFloorDocs(L):Promise.resolve([])]);if(z||U!==ie||$.level!=="floor"||$.floorId!==L)return;O.status==="fulfilled"?(X=wa(O.value,L,a.scope),Be=L):(X=[],xe=null,Ee=!1,ne.devices.add(L),se=G(O.reason,"该楼层设备")),oe.status==="fulfilled"?x=oe.value:(ve=[],ne.alarms.add(L),V=G(oe.reason,"该楼层告警")),ge.status==="fulfilled"?Q=ge.value:(Te=[],ne.orders.add(L),P=G(ge.reason,"该楼层工单")),de(L),r&&O.status==="rejected"&&(ne.alarms.add(L),ne.orders.add(L)),_e=he.status==="fulfilled"?he.value:[],Je=he.status==="rejected"?G(he.reason,"楼层文档"):"",se||(X.some(He=>He.id===xe)?ee&&ye&&(Ee=!0):(xe=X[1]?.id??X[0]?.id??null,Ee=!1));const je=()=>!z&&U===ie,Oe={device:0,alarm:0,receipt:0};g=t.subscribeFloorEvents(L,async He=>{if(!je())return;const Xe=He.type==="control.receipt.updated"?"receipt":He.type==="alarm.changed"?"alarm":He.type==="telemetry.updated"||He.type==="device.connectivity"?"device":null;if(!Xe)return;const vt=He.type==="control.receipt.updated"?re.get(He.batchId):void 0;if(Xe==="receipt"&&!vt)return;const We=vt?++vt.revision:++Oe[Xe],lt=()=>je()&&(vt?vt.revision:Oe[Xe])===We;try{if(He.type==="control.receipt.updated"){const xt=await t.getControlBatch(He.batchId);lt()&&vt&&xt.batchId===He.batchId&&Bt(xt,vt)}else if(Xe==="device"){const xt=await t.getFloorDevices(L);if(!lt())return;X=wa(xt,L,a.scope),Be=L,ne.devices.delete(L),se=null,r&&(V||ne.alarms.delete(L),P||ne.orders.delete(L)),de(L)}else{const xt=await t.listAlarms(L);if(!lt())return;x=xt,de(L),ne.alarms.delete(L),V=null}}catch(xt){if(!lt())return;Xe==="device"?(X=[],Be="",Ee=!1,r&&(ve=[],Te=[],ne.alarms.add(L),ne.orders.add(L)),ne.devices.add(L),se=G(xt,"该楼层设备")):Xe==="alarm"?(x=[],de(L),ne.alarms.add(L),V=G(xt,"该楼层告警")):Se=G(xt,"控制回执")}lt()&&At()})}else{Ee=!1;const L=st($);if(L.length===0)X=[],ve=[],Te=[];else{const O=[],oe=[],ge=[],he=[];for(let je=0;je<L.length;je+=4){const Oe=await Promise.all(L.slice(je,je+4).map(async He=>{const[Xe,vt,We]=await Promise.allSettled([t.getFloorDevices(He.id),t.listAlarms(He.id),t.listWorkOrders(He.id)]);return{fl:He,dRes:Xe,aRes:vt,wRes:We}}));if(U!==ie)return;for(const{fl:He,dRes:Xe,aRes:vt,wRes:We}of Oe){const xt=[s.buildings.find(ta=>ta.id===He.buildingId)?.name??"",He.name].filter(Boolean).join(" ")||He.id,ft=Ye(He.id,Xe.status==="fulfilled"?Xe.value:[],vt.status==="fulfilled"?vt.value:[],We.status==="fulfilled"?We.value:[]);r&&Xe.status==="rejected"&&(ne.alarms.add(He.id),ne.orders.add(He.id)),Xe.status==="fulfilled"?O.push(...wa(Xe.value,He.id,a.scope)):(ne.devices.add(He.id),he.push(`${xt} 设备：${G(Xe.reason,"设备")}`)),vt.status==="fulfilled"?oe.push(...ft.alarms):(ne.alarms.add(He.id),he.push(`${xt} 告警：${G(vt.reason,"告警")}`)),We.status==="fulfilled"?ge.push(...ft.orders):(ne.orders.add(He.id),he.push(`${xt} 工单：${G(We.reason,"工单")}`))}}if(U!==ie)return;X=O,ve=oe,Te=ge,H=he}}ot=!1,ut()}function Ct(B){return B?s.zones.find(ee=>ee.id===B)?.name??B:"未分配逻辑区"}function It(){const B=Y.trim().toLowerCase();return X.filter(ee=>le!=="all"&&ee.logicalZoneId!==le||J!=="all"&&ee.category!==J?!1:B?ee.name.toLowerCase().includes(B)||ee.id.toLowerCase().includes(B)||Ct(ee.logicalZoneId).toLowerCase().includes(B):!0)}function Bt(B,ee){if($.level!=="floor"||B.floorId!==$.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(B.receipts.map(M=>M.deviceId)).size!==B.receipts.length||B.receipts.some(M=>!ee.ids.has(M.deviceId)||M.command!==ee.command||M.targetValue!==ee.value))throw new Error("控制回执与下发对象不一致。");(!K||(re.get(K.batchId)?.sequence??0)<=ee.sequence)&&(K=B);for(const M of B.receipts)M.status!=="verified_success"||!X.some(L=>L.id===M.deviceId)||(C.get(M.deviceId)??0)>ee.sequence||(C.set(M.deviceId,ee.sequence),M.command==="device.restore_auto"?E.delete(M.deviceId):E.add(M.deviceId))}async function Rt(B,ee,U){if(z||Me||$.level!=="floor"||Be!==$.floorId||!o||!B.length)return;const M=[...new Set(B)];if(M.map(ge=>X.find(he=>he.floorId===Be&&he.id===ge)).some(ge=>!ge||!da(ge,ee))){Se="所选设备未全部开放此控制项。",At();return}const O=ie,oe={sequence:++Ae,ids:new Set(M),command:ee,value:U,revision:0};Me=!0,Se="正在提交设备控制…",At();try{const ge=await t.dispatchControlBatch({floorId:Be,idempotencyKey:crypto.randomUUID(),targets:M.map(he=>({deviceId:he,command:ee,targetValue:U}))});if(z||O!==ie)return;if(!ge.batchId)throw new Error("缺少控制批次号。");Bt(ge,oe),re.set(ge.batchId,oe),Se=ge.receipts.length?"":"已提交，等待逐设备回执。"}catch(ge){if(z||O!==ie)return;Se=ge instanceof Error?`控制未确认：${ge.message}`:"控制未确认，请核对设备状态。"}finally{!z&&O===ie&&(Me=!1,At())}}function At(){const B=document.activeElement,ee=B?.dataset?.role,U=B&&"selectionStart"in B?B.selectionStart:null,M=B&&"selectionEnd"in B?B.selectionEnd:null,L=e.querySelector(".pacom-list")?.scrollTop??0;ut();const O=e.querySelector(".pacom-list");if(O&&(O.scrollTop=L),ee==="search"||ee==="space-search"){const oe=e.querySelector(`[data-role="${ee}"]`);oe&&(oe.focus(),U!==null&&M!==null&&oe.setSelectionRange(U,M))}}function Wt(){const B=e.querySelector('[data-role="canvas-viewport"]');B&&(B.style.transform=`translate(${_}px, ${T}px) scale(${De})`);const ee=e.querySelector('[data-role="zoom-label"]');ee&&(ee.textContent=`${Math.round(De*100)}%`)}function ja(B){if(B==="all")return{level:"all-projects"};const ee=B.split(":");return ee[0]==="project"&&ee[1]?{level:"project",projectId:ee[1]}:ee[0]==="building"&&ee[1]&&ee[2]?{level:"building",projectId:ee[1],buildingId:ee[2]}:ee[0]==="floor"&&ee[1]&&ee[2]&&ee[3]?{level:"floor",projectId:ee[1],buildingId:ee[2],floorId:ee[3]}:{level:"all-projects"}}function kt(B){const ee=$;if(ee.level==="all-projects"){const U=Y.trim().toLowerCase(),M=s.projects.filter(L=>!U||L.name.toLowerCase().includes(U));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${M.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${pe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${M.map(L=>{const O=s.buildings.filter(oe=>oe.projectId===L.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ce(L.id)}">
                  <div>
                    <div class="pacom-row-title">${ce(L.name)}</div>
                    <div class="pacom-row-sub">${ce(L.city??"")} ｜ ${O} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(ee.level==="project"){const U=Y.trim().toLowerCase(),M=s.buildings.filter(L=>L.projectId===ee.projectId&&(!U||L.name.toLowerCase().includes(U)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${M.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${pe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${M.map(L=>{const O=new Set(Ne(L.id).map(Oe=>Oe.id)),oe=X.filter(Oe=>O.has(Oe.floorId)),ge=oe.filter(Oe=>Oe.connectivity==="online").length,he=yt(L.id),je=oe.length?Math.round(ge/oe.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ce(L.projectId)}:${ce(L.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${he?"pacom-dot--warning":ge>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ce(L.name)}</div>
                      <div class="pacom-row-sub">地上 ${L.aboveFloors} 层 ｜ ${L.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${je!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${je!==null?`在线 ${je}%`:"暂无设备"}</span>
                </button>`}).join("")}
        </div>
      `}if(ee.level==="building"){const U=Y.trim().toLowerCase(),M=Ne(ee.buildingId).filter(O=>!U||O.name.toLowerCase().includes(U)),L=s.buildings.find(O=>O.id===ee.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${ce(L?.name??"楼宇")} 楼层导览（${M.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${pe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${M.map(O=>{const oe=u(O.id),ge=ve.filter(he=>he.floorId===O.id&&he.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${oe?"":"opacity:0.6;"}" data-nav-scope="floor:${ce(ee.projectId)}:${ce(ee.buildingId)}:${ce(O.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ge>0?"pacom-dot--warning":O.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ce(L?.name??"")} ${ce(O.name)}</div>
                      <div class="pacom-row-sub">${O.plan?"2D 平面控图就绪":"暂未上传平面图"}${ge>0?` ｜ ${ge} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${oe&&O.plan?"pacom-badge--online":"pacom-badge--neutral"}">${oe?O.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(I==="devices"){const U=It(),M=et(),L=Array.from(W);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${r?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${r.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${J==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${J==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${J==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${J==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${J==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${U.length} 台${o&&L.length?` ｜ 已选 ${L.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${pe("x",14)}</button>
          </div>
          ${M.length>0&&!se?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${le==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${M.map(O=>`<button type="button" class="pacom-zone-pill ${le===O.id?"is-active":""}" data-filter-zone="${ce(O.id)}">${ce(O.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${se?`<div class="pacom-alert-banner">${ce(se)}</div>`:U.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':U.map(O=>{const oe=O.id===xe&&Ee,ge=W.has(O.id),he=O.connectivity==="offline",je=he?"pacom-dot--critical":"pacom-dot--online",Oe=he?"离线":O.category==="lighting"?`${O.telemetry.dimming?.value??"--"}%`:O.category==="hvac"?`${O.telemetry.setpoint?.value??"--"}°C`:O.category==="sensor"?`${O.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${oe?"is-selected":""}" data-select-device="${ce(O.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${o?`<input type="checkbox" name="devCheck-${ce(O.id)}" data-check-device="${ce(O.id)}" ${ge?"checked":""} style="margin-top:3px;" aria-label="勾选 ${ce(O.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${ce(O.name)}</div>
                              <div class="pacom-row-sub">${ce(Ct(O.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ce(Yo[O.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${he?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${je}"></span>${ce(Oe)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${o&&L.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${L.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(I==="zones"){const U=et(),M={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${U.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${pe("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${U.map(L=>{const O=X.filter(Oe=>Oe.logicalZoneId===L.id),oe=O.filter(Oe=>Oe.connectivity==="online").length,ge=O.filter(Oe=>Oe.category==="lighting"||Oe.category==="hvac").length,he=le===L.id,je=M[L.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${he?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${he?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ce(he?"all":L.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${ce(L.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${oe}/${O.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${je.temp} ｜ ${je.occ}</div>
                  ${ge>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ce(L.id)}" data-zone-val="true" ${o?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ce(L.id)}" data-zone-val="false" ${o?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${ve.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${pe("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${V?`<div class="pacom-alert-banner">${ce(V)}</div>`:ve.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':ve.map(U=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${ce(U.title)}</strong>
                      <span class="pacom-badge ${U.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${U.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${ce(U.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${ce(U.deviceId)}">定位设备</button>
                      ${U.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${ce(U.id)}" ${d?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Nt(B){const ee=$,U=et().length,M=ee.level==="floor"?"搜索设备或区域…":ee.level==="building"?"搜索楼层…":ee.level==="project"?"搜索楼宇…":"搜索园区…",L=ee.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${v&&I==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${qe("devices",X.length)}</button>
          <button type="button" class="pacom-hud-pill ${v&&I==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${U}</button>
          <button type="button" class="pacom-hud-pill ${B>0?"pacom-hud-pill--alert":""} ${v&&I==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${qe("alarms",B)}</button>
        `:ee.level==="building"?`
            <button type="button" class="pacom-hud-pill ${v?"is-active":""}" data-toggle-hud="1">楼层 ${Ne(ee.buildingId).length}</button>
            ${B>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${qe("alarms",B)}</button>`:""}
          `:ee.level==="project"?`
              <button type="button" class="pacom-hud-pill ${v?"is-active":""}" data-toggle-hud="1">楼宇 ${s.buildings.filter(O=>O.projectId===ee.projectId).length}</button>
              ${B>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${qe("alarms",B)}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${v?"is-active":""}" data-toggle-hud="1">园区 ${s.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${pe("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${M}" value="${ce(Y)}" aria-label="${M}" />
          ${L}
        </div>
        ${v?`<div class="pacom-hud-sheet" data-role="hud-sheet">${kt()}</div>`:""}
      </div>
    `}function Ea(B){if(k||$.level!=="building"&&$.level!=="floor")return"";const ee=$.buildingId,U=$.projectId,M=Ne(ee);return!S&&M.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${S?`<button type="button" class="pacom-elev-item ${$.level==="building"?"is-active":""}" data-nav-scope="building:${ce(U)}:${ce(ee)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${M.map(L=>{const O=u(L.id),oe=$.level==="floor"&&$.floorId===L.id,ge=ve.filter(je=>je.floorId===L.id&&je.status==="active").length,he=ge>0;return`
              <button type="button" class="pacom-elev-item ${oe?"is-active":""} ${O?"":"is-locked"}"
                data-nav-scope="floor:${ce(U)}:${ce(ee)}:${ce(L.id)}"
                title="${ce(L.name)}${O?he?` ｜ ${ge} 条告警`:"":"（无权限）"}">
                ${he?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ce(L.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ga(B,ee){const U=$;if(U.level==="floor")return se?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${me==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${me==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${me==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${pe("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(De*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${pe("plus",14)}</button>
        </div>
      `;const M=X.length>0?Math.round(B/X.length*100):null,L=j?U.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",O=j?"96.2%":"暂无数据",oe=j?String(Math.round(96.2*.45+93.6*.35+(M??100)*.2)):M!==null?`${M}%`:"暂无数据",ge=j?"健康":"在线率",he=U.level==="building"?pt(U.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${M!==null&&M>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${ge} <strong>${oe}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${O}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${L}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${ee>0||ne.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${qe("alarms",ee)}</strong></span>
        </button>
        ${U.level==="building"&&he?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ce(U.projectId)}:${ce(U.buildingId)}:${ce(he.id)}">进入 ${ce(he.name)} 平面图 →</button>`:""}
      </div>
    `}function un(B,ee){const U=$;if(U.level==="all-projects")return`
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
            ${s.projects.map((oe,ge)=>{const he=new Set(s.buildings.filter(lt=>lt.projectId===oe.id).map(lt=>lt.id)),je=new Set(s.floors.filter(lt=>he.has(lt.buildingId)).map(lt=>lt.id)),Oe=X.filter(lt=>je.has(lt.floorId)),He=Oe.filter(lt=>lt.connectivity==="online").length,Xe=ve.filter(lt=>je.has(lt.floorId)&&lt.status==="active").length,vt=[...je].some(lt=>ne.devices.has(lt))?"设备数据不完整":Oe.length>0?`在线 ${Math.round(He/Oe.length*100)}%${Xe>0?` ｜ 告警 ${Xe}`:""}`:"暂无设备",We=ue(ge,s.projects.length);return`
                <button type="button" class="pacom-pin ${ge===0?"is-selected":""}" style="left:${We.left}%; top:${We.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ce(oe.id)}">
                  <span class="pacom-dot ${Xe>0||[...je].some(lt=>ne.alarms.has(lt)||ne.devices.has(lt))?"pacom-dot--warning":He>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ce(oe.name)} ｜ ${vt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(U.level==="project"){const oe=s.projects.find(je=>je.id===U.projectId)??s.projects[0],ge=s.buildings.filter(je=>!oe||je.projectId===oe.id),he=ge.map((je,Oe)=>{const He=new Set(Ne(je.id).map(ft=>ft.id)),Xe=X.filter(ft=>He.has(ft.floorId)),vt=Xe.filter(ft=>ft.connectivity==="online").length,We=ve.filter(ft=>He.has(ft.floorId)&&ft.status==="active").length,lt=[...He].some(ft=>ne.devices.has(ft))?"设备数据不完整":Xe.length>0?`在线 ${Math.round(vt/Xe.length*100)}%${We>0?` ｜ 告警 ${We}`:""}`:"暂无设备",xt=ue(Oe,ge.length);return`
            <button type="button" class="pacom-pin ${Oe===0?"is-selected":""}" style="left:${xt.left}%; top:${xt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ce(je.projectId)}:${ce(je.id)}">
              <span class="pacom-dot ${We>0||[...He].some(ft=>ne.alarms.has(ft)||ne.devices.has(ft))?"pacom-dot--warning":vt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ce(je.name)} ｜ ${lt}</span>
            </button>`}).join("");return oe?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${ce(oe.imageUrl)}" alt="${ce(oe.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${he}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${pe("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${ce(oe?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ge.map(je=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ce(je.projectId)}:${ce(je.id)}">${ce(je.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(U.level==="building"){const oe=s.buildings.find(Xe=>Xe.id===U.buildingId),ge=pt(U.buildingId),he=Ne(U.buildingId);if(!oe?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${pe("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${ce(oe?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${he.slice(0,6).map(Xe=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ce(U.projectId)}:${ce(U.buildingId)}:${ce(Xe.id)}">${ce(Xe.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const je=ge?X.filter(Xe=>Xe.floorId===ge.id):[],Oe=je.filter(Xe=>Xe.connectivity==="online").length,He=ge&&ne.devices.has(ge.id)?"设备数据不完整":je.length>0?`在线 ${Oe}/${je.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ce(oe.imageUrl)}" alt="${ce(oe.name)} 整栋实景图" style="max-height:74vh;" />
            ${ge?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ce(U.projectId)}:${ce(U.buildingId)}:${ce(ge.id)}">
                    <span class="pacom-dot ${Le(ge.id)||ne.devices.has(ge.id)||ne.alarms.has(ge.id)?"pacom-dot--warning":Oe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ce(oe.name)} ${ce(ge.name)} ｜ ${He}</span>
                  </button>`:""}
          </div>
        </div>
      `}const M=s.floors.find(oe=>oe.id===U.floorId),L=s.buildings.find(oe=>oe.id===U.buildingId),O=et();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${se?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ce(se)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:M?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${_}px, ${T}px) scale(${De});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ce(M.plan.imageUrl)}" alt="${ce(L?.name??"楼宇")} ${ce(M.name)} 平面图" />
                  ${go(M,O,{selectedId:le,action:"filter-zone",detail:oe=>{if(me==="devices")return"";const ge=X.filter(je=>je.floorId===M.id&&je.logicalZoneId===oe.id).map(je=>je.telemetry[me]).filter(je=>je&&!je.stale);if(me==="temp"){const je=ge.flatMap(Oe=>typeof Oe.value=="number"&&Oe.unit==="°C"?[Oe.value]:[]);return je.length?`${(je.reduce((Oe,He)=>Oe+He,0)/je.length).toFixed(1)} °C`:"暂无温度数据"}const he=ge.flatMap(je=>typeof je.value=="boolean"?[je.value]:[]);return he.length?he.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${X.filter(oe=>oe.planPoint).map(oe=>{const ge=ve.some(Xe=>Xe.deviceId===oe.id&&Xe.status==="active"),he=v&&I==="alarms",je=le!=="all"&&oe.logicalZoneId!==le||he&&!ge,Oe=he&&ge?"background:var(--pacom-status-critical);":"",He=oe.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${oe.id===xe&&Ee?"is-selected":""} ${oe.connectivity==="offline"?"pacom-pin--offline":""} ${je?"pacom-pin--dimmed":""}"
                          style="left:${(oe.planPoint.x*100).toFixed(2)}%; top:${He.toFixed(2)}%; ${Oe}"
                          data-pin-device="${ce(oe.id)}" title="${ce(oe.name)}">
                          <span class="pacom-dot ${ge?"pacom-dot--critical":oe.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${ce(Ko(oe))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${pe("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${ce(L?.name??"")} ${ce(M?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(M?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ka(){if($.level!=="floor"||!Ee)return"";const B=X.find(We=>We.id===xe);if(!B)return"";const ee=B.category==="lighting",U=B.category==="hvac",M=Rn(B,"dimming"),L=typeof M=="number"?M:50,O=Rn(B,"setpoint"),oe=typeof O=="number"?O:24,ge=E.has(B.id),he=ve.filter(We=>We.deviceId===B.id&&We.status==="active"),je=Te.filter(We=>We.deviceId===B.id&&We.status!=="closed"),Oe=B.hardwareBinding?.gatewayId,He=Oe?X.find(We=>We.id===Oe)?.name??`已绑定网关（${Oe}，详情不可见）`:"未绑定上游网关",Xe=_e,vt=j?ee?[{label:"当前开关",value:L>0?"开启":"关闭"},{label:"当前亮度",value:`${L}%`},{label:"实时功率",value:L>0?`${Math.round(L*1.4)} W`:"0 W"},{label:"运行模式",value:ge?"人工覆盖":"自动策略"}]:U?[{label:"室内温度",value:`${B.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${oe.toFixed(1)}°C`},{label:"运行工况",value:B.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:ge?"人工覆盖":"自动策略"}]:B.category==="sensor"?[{label:"实时温度",value:`${B.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${B.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${B.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:B.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:B.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:B.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:B.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:B.connectivity==="online"?"18 ms":"--"}]:Object.values(B.telemetry).map(We=>({label:We.label||We.key,value:Rn(B,We.key)===null?"暂无数据":`${We.value}${We.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ce(B.name)}</h2>
            <div class="pacom-row-sub">${ce(Ct(B.logicalZoneId))} ｜ ${ce(Yo[B.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${B.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${B.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${pe("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="trend"}" data-drawer-tab="trend">趋势与告警${he.length>0?` (${he.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ze==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${vt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${vt.map(We=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${ce(We.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${ce(We.value)}</strong>
                  </div>`).join("")}
            </div>

            ${U&&j?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${B.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ce(B.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${B.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${B.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${B.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${B.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${oe.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${ee||U?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${ge&&o?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ce(B.id)}">恢复自动策略</button>`:o?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${B.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${ee?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${o&&da(B,"lighting.power")&&!Me?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${o&&da(B,"lighting.power")&&!Me?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${M===null&&!j?"待选择":`${L}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${L}" data-ctrl-slider="lighting.dimming" ${o&&da(B,"lighting.dimming")&&!Me?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${o&&da(B,"hvac.power")&&!Me?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${o&&da(B,"hvac.power")&&!Me?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${oe-.5}" ${o&&da(B,"hvac.setpoint")&&typeof O=="number"&&!Me?"":"disabled"}>-0.5°C</button>
                        <strong>${oe.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${oe+.5}" ${o&&da(B,"hvac.setpoint")&&typeof O=="number"&&!Me?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${K?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ce(K.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${K.receipts.map(We=>{const lt=ei[We.status]??{text:We.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ce(We.deviceId)}</strong> ｜ ${ce(We.command)} → ${ce(We.targetValue)}</div>
                              ${We.errorMessage?`<div style="color:var(--pacom-status-critical);">${ce(We.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${lt.badge}">${lt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ze==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${ee?"亮度 %":U?"温度 °C":B.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ce(B.id)}">查看完整时序 →</button>
                </div>
                ${j?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${B.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${ee?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":U?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${he.length===0&&je.length===0?`<div class="pacom-row-sub">${V||P?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${he.map(We=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ce(We.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ce(We.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${je.map(We=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ce(We.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ce(We.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ce(He)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ce(Ko(B))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ce(Ct(B.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Re?`<div class="pacom-info-banner">${ce(Re)}</div>`:""}
                ${Xe.length===0?`<div class="pacom-row-sub">${Je?ce(Je):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:Xe.map(We=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ce(We.name)}">${ce(We.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ce(We.id)}" data-drawer-doc-name="${ce(We.name)}" data-drawer-doc-url="${ce(We.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${pe("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ce(B.id)}</code> ｜ v${B.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${B.planPoint?`x=${B.planPoint.x.toFixed(2)}, y=${B.planPoint.y.toFixed(2)} (图 v${B.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${B.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${B.hardwareBinding?`${B.hardwareBinding.protocol.toUpperCase()} ｜ ${B.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function La(B,ee){const U=Ce==="week",M=X.flatMap(O=>{const oe=O.telemetry.temp;return O.connectivity==="online"&&oe&&!oe.stale&&(!oe.unit||["°C","℃","C"].includes(oe.unit))&&typeof oe.value=="number"&&Number.isFinite(oe.value)?[oe.value]:[]}),L=M.length?`${Number((M.reduce((O,oe)=>O+oe,0)/M.length).toFixed(1))}°C`:"暂无数据";return{isWeek:U,periodTitle:U?"本周运行汇总简报":"今日值班晨报",filename:U?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:j?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:U?"本周累计节能":"昨日能耗偏差",energyValue:j?U?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:L,onlineDisplay:qe("devices",`${B}/${X.length}`),alarmDisplay:qe("alarms",ee),offlineCount:qe("devices",X.filter(O=>O.connectivity==="offline").length),overrideCount:X.filter(O=>E.has(O.id)).length,openWorkOrderCount:qe("orders",Te.filter(O=>O.status!=="closed").length)}}function Jt(B,ee){if(!Pe)return"";const U=La(B,ee),M=ve.filter(L=>L.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${ce(Ie($))} ${U.periodTitle}</strong>
            <div class="pacom-row-sub">${ce(U.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!U.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${U.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${pe("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${U.energyLabel}</span><strong style="color:${j?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ce(U.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${ce(U.tempDisplay)} ｜ ${U.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${U.alarmDisplay} 告警 ｜ ${U.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${U.overrideCount} 覆盖 ｜ ${U.openWorkOrderCount} 工单</strong></div>
        </div>
        ${M.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${M.map(L=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ce(L.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ce(L.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function ut(){if(ot){e.innerHTML=`<div class="pacom-shell"><header class="pacom-header"><h1 class="pacom-title">首页</h1>${sa({tree:s,session:a,scope:$,isOpen:c,searchKeyword:q})}</header><p class="pacom-empty" role="status">正在读取当前空间…</p></div>`,Tt();return}if(s.projects.length===0){const O=a.scope.canEditDeployment;e.innerHTML=`
        <div class="pacom-shell" style="position:relative;">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">首页</h1>
                ${sa({tree:s,session:a,scope:$,isOpen:!1,searchKeyword:""})}
              </div>
            </div>
          </header>
          <main class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${pe("building-2",20)}</div>
              ${O?`<strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">尚未创建任何项目</strong>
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
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const B=ve.filter(O=>O.status==="active").length,ee=X.filter(O=>O.connectivity==="online").length,U=La(ee,B),M=[];V&&M.push(V),P&&M.push(P),H.length>0&&M.push(...H);const L=U.tempDisplay!=="暂无数据"?`${U.onlineDisplay} 在线 ｜ ${U.tempDisplay} ｜ 简报`:`${U.onlineDisplay} 在线 ｜ 简报`;e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${sa({tree:s,session:a,scope:$,alarmFloorIds:Array.from(new Set(ve.filter(O=>O.status==="active").map(O=>O.floorId))),isOpen:c,searchKeyword:q})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${se?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Pe}" title="点击查看运行简报">
                      <span class="pacom-dot ${M.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ce(L)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ti}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${Se?`<p class="pacom-info-banner" role="status">${ce(Se)}</p>`:""}
        ${Jt(ee,B)}

        <main class="pacom-spatial-stage">
          ${M.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ce(M.slice(0,3).join("；"))}${M.length>3?` 等 ${M.length} 项`:""}
                </div>`:""}
          ${Nt(B)}
          ${un()}
          ${Ea()}
          ${Ga(ee,B)}
          ${Ka()}
        </main>
      </div>
    `,Pt()}function Tt(){Wa(e,{onToggle:()=>{c=!c,c&&(Pe=!1,v=!1),ut(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:B=>{q=B,ut();const ee=e.querySelector("[data-global-space-search]");ee&&(ee.focus(),ee.setSelectionRange(B.length,B.length))},onPick:B=>{c=!1,zt(B)}})}function Pt(){Tt(),e.querySelectorAll("[data-nav-scope]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation(),M.dataset.navScope&&zt(ja(M.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation();const O=M.dataset.hudTab;v&&I===O?v=!1:(I=O,v=!0,c=!1,Pe=!1),ut()})}),e.querySelectorAll("[data-toggle-hud]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation(),v=!v,v&&(c=!1,Pe=!1),ut()})}),e.querySelectorAll("[data-close-hud]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation(),v=!1,ut()})});const B=e.querySelector('[data-role="search"]');B?.addEventListener("focus",()=>{v||(v=!0,c=!1,Pe=!1,At())}),B?.addEventListener("input",M=>{Y=M.currentTarget.value,v=!0,At()}),e.querySelector('[data-role="category"]')?.addEventListener("change",M=>{J=M.currentTarget.value,ut()}),e.querySelectorAll("[data-filter-zone]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation(),le=M.dataset.filterZone??"all",ut()})}),e.querySelectorAll("[data-select-device]").forEach(M=>{M.addEventListener("click",L=>{L.target.tagName!=="INPUT"&&(xe=M.dataset.selectDevice??null,Ee=!0,ut())})}),e.querySelectorAll("[data-check-device]").forEach(M=>{M.addEventListener("change",()=>{const L=M.dataset.checkDevice;L&&(M.checked?W.add(L):W.delete(L),ut())})}),e.querySelectorAll("[data-pin-device]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation(),xe=M.dataset.pinDevice??null,Ee=!0,c=!1,Pe=!1,ut()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{Ee=!1,ut()}),e.querySelectorAll("[data-drawer-tab]").forEach(M=>{M.addEventListener("click",()=>{ze=M.dataset.drawerTab??"control",Re="",ut()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(M=>{M.addEventListener("click",async()=>{const L=M.dataset.drawerDocId??"",O=M.dataset.drawerDocName??"未命名文档";let oe=M.dataset.drawerDocUrl??"";try{if(L&&t.getFloorDocContent){const ge=await t.getFloorDocContent(L);ge?.fileUrl&&(oe=ge.fileUrl)}oe?(typeof window.open=="function"&&window.open(oe,"_blank","noopener,noreferrer"),Re=`已打开「${O}」。`):Re=`文档「${O}」暂未关联可访问文件。`}catch(ge){Re=`文档「${O}」读取失败：${ge instanceof Error?ge.message:String(ge)}`}ut()})}),e.querySelectorAll("[data-briefing-period]").forEach(M=>{M.addEventListener("click",()=>{Ce=M.dataset.briefingPeriod??"today",ut()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.goAlarmId??"";window.location.hash=L?`#alarms?alarm=${encodeURIComponent(L)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.goWoId??"";window.location.hash=L?`#alarms?wo=${encodeURIComponent(L)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",M=>{const L=M.currentTarget.dataset.releaseOverride;L&&Rt([L],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation();const O=M.dataset.zonePower,oe=M.dataset.zoneVal==="true";if(!O)return;const ge=X.filter(je=>je.logicalZoneId===O&&je.category==="lighting").map(je=>je.id),he=X.filter(je=>je.logicalZoneId===O&&je.category==="hvac").map(je=>je.id);ge.length?Rt(ge,"lighting.power",oe):he.length&&Rt(he,"hvac.power",oe)})}),e.querySelectorAll("[data-locate-device]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.locateDevice;L&&(xe=L,Ee=!0,v=!1,ut())})}),e.querySelectorAll("[data-go-alarms]").forEach(M=>{M.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(M=>{M.addEventListener("click",L=>{L.stopPropagation(),Pe=!Pe,Pe&&(c=!1,v=!1),ut()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const M=X.filter(Oe=>Oe.connectivity==="online").length,L=ve.filter(Oe=>Oe.status==="active").length,O=La(M,L),oe=[`PACOM Station ${O.periodTitle}（${Ie($)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,O.weatherLine,`${O.energyLabel}：${O.energyValue}`,`当前有效测点均温：${O.tempDisplay}`,`设备在线：${O.onlineDisplay}（离线 ${O.offlineCount} 台）`,`待处理告警：${O.alarmDisplay}`,`本次确认人工覆盖：${O.overrideCount} 台 ｜ 未结工单：${O.openWorkOrderCount} 项`].join(`
`),ge=new Blob([oe],{type:"text/plain;charset=utf-8;"}),he=URL.createObjectURL(ge),je=document.createElement("a");je.href=he,je.download=O.filename,je.click(),URL.revokeObjectURL(he)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(M=>{M.addEventListener("click",()=>{if(!xe||!M.dataset.ctrlCmd)return;const L=M.dataset.ctrlVal??"",O=L==="true"?!0:L==="false"?!1:Number(L);Rt([xe],M.dataset.ctrlCmd,O)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",M=>{const L=M.currentTarget;!xe||!L.dataset.ctrlSlider||Rt([xe],L.dataset.ctrlSlider,Number(L.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(M=>{M.addEventListener("click",()=>{const L=Array.from(W),O=M.dataset.batchVal??"",oe=O==="true"?!0:O==="false"?!1:O;Rt(L,M.dataset.batchCmd,oe)})}),e.querySelectorAll("[data-ack-alarm]").forEach(M=>{M.addEventListener("click",async()=>{if(!M.dataset.ackAlarm||$.level!=="floor"||!d||!ve.some(ge=>ge.id===M.dataset.ackAlarm)||M.disabled)return;M.disabled=!0;const L=$.floorId,O=ie;let oe=!1;try{await t.acknowledgeAlarm(M.dataset.ackAlarm,"首页快速确认"),oe=!0;const ge=await t.listAlarms(L);if(z||O!==ie||$.level!=="floor"||$.floorId!==L)return;x=ge,de(L),Se="",ne.alarms.delete(L),V=null,ut()}catch(ge){if(z||O!==ie)return;oe&&(V=G(ge,"告警列表"),ne.alarms.add(L)),Se=oe?"已确认，告警列表刷新失败。":G(ge,"告警确认"),ut()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.canvasLayer;L&&(me=L,ut())})}),e.querySelectorAll("[data-zoom]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.zoom;L==="in"?De=Math.min(2.6,Number((De+.2).toFixed(2))):L==="out"?De=Math.max(.6,Number((De-.2).toFixed(2))):(De=1,_=0,T=0),Wt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",M=>{M.preventDefault();const L=$;if(L.level!=="building"&&L.level!=="floor")return;const O=Ne(L.buildingId),oe=[...S?[{level:"building",projectId:L.projectId,buildingId:L.buildingId}]:[],...O.map(je=>({level:"floor",projectId:L.projectId,buildingId:L.buildingId,floorId:je.id}))],ge=oe.findIndex(je=>je.level==="building"?L.level==="building":je.level==="floor"&&L.level==="floor"&&je.floorId===L.floorId);if(ge<0)return;const he=Math.max(0,Math.min(oe.length-1,ge+(M.deltaY>0?1:-1)));he!==ge&&oe[he]&&zt(oe[he])},{passive:!1});const U=e.querySelector('[data-role="canvas-stage"]');if(U&&!se){let M=!1,L=!1,O=0,oe=0,ge=0,he=0;U.addEventListener("pointerdown",Oe=>{Oe.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(M=!0,L=!1,O=Oe.clientX,oe=Oe.clientY,ge=_,he=T,U.classList.add("is-panning"),U.setPointerCapture?.(Oe.pointerId))}),U.addEventListener("pointermove",Oe=>{if(!M)return;const He=Oe.clientX-O,Xe=Oe.clientY-oe;(Math.abs(He)>3||Math.abs(Xe)>3)&&(L=!0),_=ge+He,T=he+Xe,Wt()});const je=()=>{M&&(M=!1,U.classList.remove("is-panning"),!L&&(v||c||Pe)&&(v=!1,c=!1,Pe=!1,ut()))};U.addEventListener("pointerup",je),U.addEventListener("pointercancel",je),U.addEventListener("wheel",Oe=>{Oe.preventDefault();const He=Oe.deltaY<0?.12:-.12;De=Math.max(.6,Math.min(2.6,Number((De+He).toFixed(2)))),Wt()},{passive:!1}),U.addEventListener("dblclick",Oe=>{Oe.target?.closest("button")||(De=1,_=0,T=0,Wt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",M=>{M.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(v||c||Pe)&&(v=!1,c=!1,Pe=!1,ut())})}const Fa=B=>{B.key==="Escape"&&(c||Pe||v||Ee)&&(c=!1,Pe=!1,v=!1,Ee=!1,ut())};return e.addEventListener("keydown",Fa),await zt($,!0),()=>{z=!0,ie+=1,g&&(g(),g=null),e.removeEventListener("keydown",Fa)}}const ni=new Set(["lighting","hvac","alarm_rules"]),Jo={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},An=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function oi(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function si(e,t,a){const s=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
    <div style="width:150px; display:flex; flex-direction:column; gap:3px;">
      <div style="position:relative; height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
        ${e<t?`<div style="position:absolute; left:${e/24*100}%; width:${(t-e)/24*100}%; top:0; bottom:0; border-radius:999px; background:${s};"></div>`:`
        <div style="position:absolute; left:${e/24*100}%; width:${(24-e)/24*100}%; top:0; bottom:0; border-radius:999px; background:${s};"></div>
        <div style="position:absolute; left:0; width:${t/24*100}%; top:0; bottom:0; border-radius:999px; background:${s};"></div>`}
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--pacom-text-muted);">
        <span>00</span><span>12</span><span>24</span>
      </div>
    </div>
  `}function Qo(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Is(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function qn(e){const a=Is(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function li(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function ii(e,t){const a=t.trim();if(e==="lighting.power"){const o=a.toLowerCase();return o==="true"?{ok:!0,value:!0}:o==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const o=Number(a);return Number.isFinite(o)?o<0||o>100?{ok:!1,error:`照明调光目标值 ${o} 超出允许范围（0–100%）。`}:{ok:!0,value:o}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const o=Number(a);return Number.isFinite(o)?o<16||o>32?{ok:!1,error:`空调设定温度 ${o}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:o}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const s=Number(a);return Number.isFinite(s)?{ok:!0,value:s}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function ri(e,t){const a=e.floors.find(d=>d.id===t);if(!a)return t;const s=e.buildings.find(d=>d.id===a.buildingId);return[(s?e.projects.find(d=>d.id===s.projectId):void 0)?.name,s?.name,a.name].filter(Boolean).join(" / ")}function ks(e,t){const a=e.floors.find(o=>o.id===t);return a?e.buildings.find(o=>o.id===a.buildingId)?.projectId??"":""}function es(e,t){if(t.level==="floor"&&e.floors.some(d=>d.id===t.floorId)){const d=e.floors.find(y=>y.id===t.floorId),r=e.buildings.find(y=>y.id===d.buildingId);return{projectId:r?.projectId??"",scopeFloorIds:[d.id],defaultCreateFloorId:d.id,scopeLabel:[r?.name,d.name].filter(Boolean).join(" ")||d.name}}if(t.level==="building"&&e.buildings.some(d=>d.id===t.buildingId)){const d=e.buildings.find(u=>u.id===t.buildingId),r=e.floors.filter(u=>u.buildingId===d.id).map(u=>u.id);return{projectId:d.projectId,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:d.name}}if(t.level==="project"&&e.projects.some(d=>d.id===t.projectId)){const d=e.projects.find(y=>y.id===t.projectId),r=new Set(e.buildings.filter(y=>y.projectId===d.id).map(y=>y.id)),u=e.floors.filter(y=>r.has(y.buildingId)).map(y=>y.id);return{projectId:d.id,scopeFloorIds:u,defaultCreateFloorId:u[0]??"",scopeLabel:d.name}}const a=e.floors.map(d=>d.id),s=a[0]??"";return{projectId:s?ks(e,s):e.projects[0]?.id??"",scopeFloorIds:a,defaultCreateFloorId:s,scopeLabel:e.projects.length>1?`全部项目（${e.projects.length}）`:e.projects[0]?.name??"当前范围"}}const Dn={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function ci(e,t,a){let s=Ia(),o=!1,d="";const r=await t.getSpatialTree(),u=ea(r,a.scope);let y=es(u,s),f=y.projectId,m=y.scopeFloorIds,b=y.defaultCreateFloorId,S=y.scopeLabel,k=[],$=Dn,I=[];const v=new Map;let c=[],q=0,Y=!1,J=!1,le="",D="manual",ae="balanced",we="all",R=null,ye="",fe=!1,xe="",Ee="",ze=!1,Re=!1,Pe="all",Ce=null,me="",j="";const E=t.mode==="demo",W=new Set,X=new Map;let ve=0,Te="",_e=E?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const K=E?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],se=E?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let V=[];function P(){return b?v.get(b)??[]:[]}function H(){return E?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${$.calendar.workdayStart} – ${$.calendar.workdayEnd}（节假日跳过）`,scope:`${S} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${S} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${$.calendar.nightGuardStart} – 次日 ${$.calendar.nightGuardEnd}`,scope:`${S} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let ie=[];function Be(Me,Ae){if(!Me.batchId||Me.floorId!==Ae.floorId)throw new Error("场景回执范围不一致。");const re=[...Ae.actions];for(const x of Me.receipts){const Q=re.findIndex(de=>de.deviceId===x.deviceId&&de.command===x.command&&de.targetValue===x.targetValue);if(Q<0)throw new Error("场景回执的设备、指令或目标值不一致。");re.splice(Q,1)}const C=li(Me);return re.length&&C==="verified"?"pending":C}async function ot(){const Me=++q,Ae=[...m],re=f;J=!0,c.forEach(_=>_()),c=[];let C=!1;const[x,Q,de]=await Promise.all([Promise.allSettled(Ae.map(_=>t.listScenes(_))),re?t.getRuntimeSettings(re).catch(()=>(C=!0,Dn)):Promise.resolve(Dn),Promise.allSettled(Ae.map(_=>t.getFloorDevices(_)))]);if(Y||Me!==q)return;W.clear();const ne=[];re&&(Q.projectId!==re||Q.rules.some(_=>_.projectId!==re))&&(C=!0),ve=x.filter(_=>_.status==="rejected").length,C&&ne.push("项目策略读取失败");const qe=new Map;x.forEach((_,T)=>{const g=Ae[T];_.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&de[T]?.status==="rejected"&&ve++,_.status==="rejected"&&ne.push(`${u.floors.find(ue=>ue.id===g)?.name??g} 场景读取失败`);const z=de[T],G=new Set(wa(z?.status==="fulfilled"?z.value:[],g,a.scope).map(ue=>ue.id));if(_.status==="fulfilled")for(const ue of _.value)ue.floorId!==g||a.scope.allowedZoneIds?.length&&!ue.actions.every(et=>G.has(et.deviceId))||qe.has(ue.id)||qe.set(ue.id,ue)}),k=Array.from(qe.values()),$=C?Dn:Q,le=C?"":re,v.clear();const Ye=[];Ae.forEach((_,T)=>{const g=de[T];g?.status!=="fulfilled"&&(W.add(_),ne.push(`${u.floors.find(G=>G.id===_)?.name??_} 设备读取失败`));const z=g?.status==="fulfilled"?wa(g.value,_,a.scope):[];v.set(_,z),Ye.push(...z)}),I=Ye,Te=ne.join("；"),(!b||!Ae.includes(b))&&(b=Ae[0]??"");const De=P();V=[qn(De[0])],ie=H(),J=!1;for(const _ of Ae){const T=t.subscribeFloorEvents(_,async g=>{if(Y||Me!==q||g.type!=="control.receipt.updated")return;const z=X.get(g.batchId);if(!z||z.scene.floorId!==_)return;const G=++z.revision;try{const ue=await t.getControlBatch(g.batchId);if(Y||Me!==q||G!==z.revision)return;if(ue.batchId!==g.batchId)throw new Error("返回的回执批次不一致。");const et=Be(ue,z.scene),Ne=K.find(pt=>pt.batchId===g.batchId);Ne&&(Ne.status=et),R?.batchId===g.batchId&&(R=ue)}catch(ue){if(Y||Me!==q||G!==z.revision)return;j=ue instanceof Error?ue.message:"回执读取失败。"}Se()});c.push(T)}}await ot();function Se(){const Me=ye.trim().toLowerCase(),Ae=Me?k.filter(g=>`${g.name} ${g.description}`.toLowerCase().includes(Me)):k,re=$.rules.filter(g=>ni.has(g.category)),C=we==="all"?re:we==="cbm"?[]:re.filter(g=>g.category===we),x=we==="all"||we==="cbm",Q=Pe==="issues"?K.filter(g=>g.status!=="verified"):K,de=An.find(g=>g.id===ae)??An[1],ne=a.scope.canControlDevices,qe=a.scope.canEditScenes,Ye=a.scope.canEditSettings,De=a.scope.activeOverrides.find(g=>g.module==="settings"&&g.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${sa({tree:u,session:a,scope:s,isOpen:o,searchKeyword:d})}
            </div>

            <div class="pacom-header-meta">
              ${D==="rules"?Ye?De?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${E?`<button type="button" class="pacom-badge ${_e.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${_e.length>0?`人工覆盖中：${_e.length} 台 ${pe("chevron-down",12)}`:`全部自动托管 ${pe("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${K.length}）</button>
              ${D==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${qe?"":"disabled"}>${fe?"收起表单":"+ 新建场景"}</button>`:D==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${D==="manual"}" data-scene-tab="manual">快捷场景${ve===0?`（${k.length}）`:ve<m.length?`（已读 ${k.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${D==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${D==="rules"}" data-scene-tab="rules">条件联动（${re.length+se.length}）</button>
          </nav>
        </header>

        ${ze?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${_e.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${pe("x",16)}</button>
              </div>
              ${_e.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':_e.map(g=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(g.name)}</div>
                            <div class="pacom-row-sub">${n(g.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(g.id)}" ${ne?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${_e.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${ne?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${Re?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${pe("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${Pe==="all"}" data-log-filter="all">全部（${K.length}）</button>
                  <button class="pacom-tab" aria-selected="${Pe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${Q.length} 条</span>
              </div>
              ${!E&&!Q.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${Q.map(g=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${n(g.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${n(g.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${n(g.action)} ｜ ${n(g.at)}</span>
                      </div>
                      <span class="pacom-badge ${g.status==="verified"?"pacom-badge--online":g.status==="pending"?"pacom-badge--accent":g.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${g.status==="verified"?"回读确认":g.status==="pending"?"等待回读":g.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(me)}</span></div>`:""}
          ${Te?`<div class="pacom-alert-banner" role="status">${n(Te)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${j?`<div class="pacom-alert-banner">${n(j)}</div>`:""}

          ${D==="manual"?`
              ${R?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(R.batchId)}</span>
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
                            ${R.receipts.map(g=>`
                                <tr>
                                  <td><code style="font-size:12px;">${n(g.deviceId)}</code></td>
                                  <td>${n(g.command)}</td>
                                  <td>${n(String(g.targetValue))}${g.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(g.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${g.status==="verified_success"?"pacom-badge--online":g.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${n(g.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${fe?(()=>{const g=P();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${m.length>1?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${J?"disabled":""}>
                                ${m.map(z=>`<option value="${n(z)}" ${z===b?"selected":""}>${n(ri(u,z))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(xe)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(Ee)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${V.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${J||g.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${g.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':V.map((z,G)=>{const ue=g.find(Ne=>Ne.id===z.deviceId)??g[0],et=Is(ue);return`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${G}" data-draft-dev="${G}" aria-label="目标设备" ${J?"disabled":""}>
                                ${g.map(Ne=>`<option value="${n(Ne.id)}" ${Ne.id===z.deviceId?"selected":""}>${n(Ne.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${G}" data-draft-cmd="${G}" aria-label="执行指令" ${J?"disabled":""}>
                                ${et.map(Ne=>`<option value="${Ne.value}" ${z.command===Ne.value?"selected":""}>${n(Ne.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${G}" data-draft-val="${G}" value="${n(z.targetValue)}" placeholder="目标值" aria-label="目标值" ${J?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${G}" ${V.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!qe||J||!b||g.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(ye)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${ve?"已读取的场景":`共 ${Ae.length} 个一键场景`}</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${Ae.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${ve?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Ae.map(g=>{const z=oi(g),G=g.actions.slice(0,3).map(ue=>{const et=I.find(pt=>pt.id===ue.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??ue.deviceId,Ne=ue.command==="lighting.dimming"?`亮度 ${ue.targetValue}%`:ue.command==="hvac.setpoint"?`设温 ${ue.targetValue}°C`:ue.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(et)} → ${n(Ne)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${n(g.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${z.map(ue=>`<span class="pacom-badge pacom-badge--accent">${n(ue)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${g.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(g.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${G}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(g.lastExecutedAt?g.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(g.id)}" ${ne?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:D==="schedule_oss"?E?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${de.title}</div>
                    <span class="pacom-kpi-delta">${de.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${de.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${de.savedHours}</div>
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
                      <button type="button" class="pacom-mode-card" aria-pressed="${ae===g.id}" data-oss-mode="${g.id}" ${ne?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${g.title}</strong>
                          <span class="pacom-badge ${ae===g.id?"pacom-badge--online":"pacom-badge--neutral"}">${ae===g.id?"当前生效":g.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${g.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${g.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${n(S)} 自动排程时间表</h2>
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
                          ${ie.map(g=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(g.name)}</span>
                                    ${g.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(g.windowLabel)}</div>
                                </td>
                                <td>${si(g.startHour,g.endHour,g.enabled)}</td>
                                <td><span class="pacom-row-sub">${n(g.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${g.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${g.enabled}"
                                      aria-label="切换排程 ${n(g.name)}"
                                      data-toggle-schedule="${n(g.id)}"
                                      ${ne?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(g=>{const z=g==="all"?"全部":Jo[g]??g,G=g==="all"?re.length+se.length:g==="cbm"?se.length:re.filter(ue=>ue.category===g).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${we===g}" data-rule-cat="${g}">
                              <span>${z}</span><span class="pacom-count-num">${G}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${C.map(g=>{const z=Ce===g.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(Jo[g.category]??g.category)}</span>
                                  <span>${n(g.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${g.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(g.summary)} ｜ 范围：${n(g.scopeLabel)} ｜ 回执：${n(g.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(g.id)}">${z?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${g.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${g.enabled?"true":"false"}"
                                  aria-label="切换 ${n(g.name)}"
                                  data-toggle-strategy-rule="${n(g.id)}"
                                  data-rule-ver="${g.version}"
                                  data-rule-next="${!g.enabled}"
                                  ${Ye?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${z?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${E?`<div><strong>IF 触发条件：</strong>${g.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":g.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(g.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(g.scopeLabel)} ｜ 当前版本：v${g.version} ｜ 最近同步：${n(g.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${x?se.map(g=>{const z=Math.min(100,Math.round(g.runtimeHours/g.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(g.name)}</span>
                                      <span class="pacom-badge ${z>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${g.runtimeHours} / ${g.thresholdHours} h（${z}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${z}%; background:${z>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(g.equipment)} ｜ 上次重置：${n(g.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${g.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${g.enabled}" data-toggle-cbm="${n(g.id)}" aria-label="切换 ${n(g.name)}" ${Ye?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,Wa(e,{onToggle:()=>{o=!o,Se(),o&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:g=>{d=g,Se();const z=e.querySelector("[data-global-space-search]");z&&(z.focus(),z.setSelectionRange(g.length,g.length))},onPick:g=>{s=g,o=!1,y=es(u,g),f=y.projectId,m=y.scopeFloorIds,b=y.defaultCreateFloorId,S=y.scopeLabel,R=null,E||(K.length=0),X.clear(),Te="",me="",j="",J=!0,Se(),ot().then(()=>Se())}}),e.querySelectorAll("[data-scene-tab]").forEach(g=>{g.addEventListener("click",()=>{D=g.dataset.sceneTab??"manual",me="",Se()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(g=>{g.addEventListener("click",()=>{ze=!ze,Se()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{ne&&(_e=[],me="已释放全部人工覆盖设备，自动节能策略已恢复托管。",Se())}),e.querySelectorAll("[data-release-one]").forEach(g=>{g.addEventListener("click",()=>{if(!ne)return;const z=g.dataset.releaseOne;_e=_e.filter(G=>G.id!==z),me="已恢复该设备的自动策略托管。",Se()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(g=>{g.addEventListener("click",()=>{Re=!Re,Se()})}),e.querySelectorAll("[data-log-filter]").forEach(g=>{g.addEventListener("click",()=>{Pe=g.dataset.logFilter??"all",Se()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{R=null,Se()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(g=>{g.addEventListener("click",()=>{if(!ne)return;const z=g.dataset.ossMode;if(!z)return;ae=z;const G=An.find(ue=>ue.id===z);me=`已切换至「${G?.title??z}」模式（明日预测启动 ${G?.predictedStart??""}）。`,Se()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(g=>{g.addEventListener("click",()=>{if(!ne)return;const z=g.dataset.toggleSchedule,G=ie.find(ue=>ue.id===z);G&&(G.enabled=!G.enabled,me=`排程「${G.name}」已${G.enabled?"恢复启用":"临时暂停"}。`,Se())})}),e.querySelectorAll("[data-rule-cat]").forEach(g=>{g.addEventListener("click",()=>{we=g.dataset.ruleCat??"all",Se()})}),e.querySelectorAll("[data-expand-rule]").forEach(g=>{g.addEventListener("click",()=>{const z=g.dataset.expandRule??null;Ce=Ce===z?null:z,Se()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(g=>{g.addEventListener("click",()=>{if(!Ye)return;const z=se.find(G=>G.id===g.dataset.toggleCbm);z&&(z.enabled=!z.enabled,me=`工时维保规则「${z.name}」已${z.enabled?"启用":"停用"}。`,Se())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(g=>{g.addEventListener("click",async()=>{const z=f,G=q,ue=g.dataset.toggleStrategyRule,et=$.rules.find(Ne=>Ne.id===ue&&Ne.projectId===z);if(!(!Ye||!et||J||le!==z||s.level==="all-projects"&&u.projects.length!==1)){j="";try{if(await t.toggleRuntimeRule(et.id,g.dataset.ruleNext==="true",et.version),Y||G!==q)return;const Ne=await t.getRuntimeSettings(z);if(Y||G!==q)return;if(Ne.projectId!==z||Ne.rules.some(pt=>pt.projectId!==z))throw new Error("返回的规则范围与当前项目不一致。");$=Ne,me="条件联动规则已更新。"}catch(Ne){if(Y||G!==q)return;j=Ne instanceof Error?Ne.message:String(Ne)}Se()}})}),e.querySelectorAll("[data-toggle-create]").forEach(g=>{g.addEventListener("click",()=>{!qe&&!fe||(fe=!fe,Se())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",g=>{const z=g.currentTarget.value;if(m.includes(z)){b=z;const G=P();V=[qn(G[0])],j="",Se()}});const _=e.querySelector('[data-role="new-scene-form"]');_?.querySelector('input[name="name"]')?.addEventListener("input",g=>{xe=g.currentTarget.value}),_?.querySelector('input[name="description"]')?.addEventListener("input",g=>{Ee=g.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!qe||J)return;const g=P();V.push(qn(g[0])),Se()}),e.querySelectorAll("[data-del-draft-action]").forEach(g=>{g.addEventListener("click",()=>{if(!qe)return;const z=Number(g.dataset.delDraftAction);V.length>1&&(V.splice(z,1),Se())})}),e.querySelectorAll("[data-draft-dev]").forEach(g=>{g.addEventListener("change",()=>{if(!qe)return;const z=V[Number(g.dataset.draftDev)];if(!z)return;z.deviceId=g.value;const G=P().find(ue=>ue.id===g.value);if(G&&!Qo(G,z.command).ok){const ue=qn(G);z.command=ue.command,z.targetValue=ue.targetValue}Se()})}),e.querySelectorAll("[data-draft-cmd]").forEach(g=>{g.addEventListener("change",()=>{if(!qe)return;const z=V[Number(g.dataset.draftCmd)];z&&(z.command=g.value)})}),e.querySelectorAll("[data-draft-val]").forEach(g=>{g.addEventListener("change",()=>{if(!qe)return;const z=V[Number(g.dataset.draftVal)];z&&(z.targetValue=g.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",g=>{const z=g.currentTarget,G=z.selectionStart??z.value.length;ye=z.value,Se();const ue=e.querySelector("[data-scene-search]");ue&&(ue.focus(),ue.setSelectionRange(G,G))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ot().then(Se)),e.querySelectorAll("[data-exec-scene]").forEach(g=>{g.addEventListener("click",async()=>{if(!ne)return;j="";const z=k.find(ue=>ue.id===g.dataset.execScene),G=q;try{if(!z||J||W.has(z.floorId)||g.disabled)return;g.disabled=!0;const ue=await t.executeScene(z.id);if(Y||G!==q)return;const et=Be(ue,z);X.set(ue.batchId,{scene:z,revision:0}),R=ue,z.lastExecutedAt=ue.createdAt,K.unshift({id:`cmd-${Date.now()}`,batchId:R.batchId,at:"刚刚",source:"快捷场景",device:z?.name??"快捷场景",action:`${R.receipts.length} 台设备联动下发`,status:et}),Se()}catch(ue){if(Y||G!==q)return;j=ue instanceof Error?ue.message:String(ue),Se()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async g=>{if(g.preventDefault(),!qe||J)return;const z=new FormData(g.currentTarget);xe=String(z.get("name")??xe),Ee=String(z.get("description")??Ee),j="";const G=b,ue=G?ks(u,G):"";if(!ue||!G||!m.includes(G)){j="当前无可用的已授权项目或楼层，无法创建场景。",Se();return}const et=P(),Ne=[];for(let pt=0;pt<V.length;pt++){const st=V[pt];if(!st.deviceId){j=`第 ${pt+1} 条动作未选择有效目标设备。`,Se();return}const Ie=et.find(tt=>tt.id===st.deviceId);if(!Ie||Ie.floorId&&Ie.floorId!==G){j=`第 ${pt+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,Se();return}const yt=Qo(Ie,st.command);if(!yt.ok){j=`第 ${pt+1} 条动作指令与设备能力不匹配：${yt.error}`,Se();return}const Le=ii(st.command,st.targetValue);if(!Le.ok){j=`第 ${pt+1} 条动作参数无效：${Le.error}`,Se();return}Ne.push({deviceId:st.deviceId,command:st.command,targetValue:Le.value})}try{await t.createScene({projectId:ue,floorId:G,name:xe,description:Ee,actions:Ne}),xe="",Ee="",await ot(),fe=!1,me=`快捷场景已保存（共绑定 ${Ne.length} 条联动动作）。`,Se()}catch(pt){j=pt instanceof Error?pt.message:String(pt),Se()}})}Se();const Je=()=>{Y||(Y=!0,q+=1,c.forEach(Me=>Me()),c=[])};return window.addEventListener("hashchange",Je,{once:!0}),Je}const ts={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function sn(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function di(e,t,a){let s="calendar",o=Ia(),d=!1,r="";const u=ea(await t.getSpatialTree(),a.scope);function y(me){return me.level!=="all-projects"&&u.projects.some(j=>j.id===me.projectId)?me.projectId:u.projects[0]?.id??""}function f(me=""){return{projectId:me,calendar:{projectId:me,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function m(me){const j=u.projects.find(_e=>_e.id===me)?.name??"当前项目",W=u.buildings.filter(_e=>_e.projectId===me)[0],X=W?u.floors.find(_e=>_e.buildingId===W.id):void 0,ve=W?`${j} / ${W.name}`:j,Te=W&&X?`${W.name} ${X.name}`:ve;return[{id:"nr-1",groupName:"暖通运维组",scope:ve,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Te,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${j}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let b=y(o),S="",k=0,$=!1,I="",v=f(""),c=v.calendar.workdayStart,q=v.calendar.workdayEnd,Y=!0,J=[];const le=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let D="flat";const ae=t.mode!=="demo",we={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},R={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ye={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},fe={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let xe=m(b),Ee="",ze="";async function Re(me,j=!0){const E=++k;if(b=me,S="",$=!!me,I="",J=[],Ee="",ze="",xe=m(me),!me){v=f(""),c=v.calendar.workdayStart,q=v.calendar.workdayEnd,$=!1,Ce();return}j&&Ce();try{const W=await t.getRuntimeSettings(me);if(E!==k||b!==me)return;v={...W,projectId:me,calendar:{...W.calendar,projectId:me}},S=me,c=v.calendar.workdayStart,q=v.calendar.workdayEnd,$=!1,Ce()}catch(W){if(E!==k||b!==me)return;const X=Xt(W);S="",v=f(""),$=!1,I=X.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${X.detail}`,Ce()}}function Pe(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(j=>{const E=ts[j];return`
                <button type="button" class="pacom-unified-item" aria-current="${s===j}" data-stab="${j}">
                  ${pe(E.icon,16)}
                  <span>${E.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function Ce(){const me=!!b&&!$&&!I&&S===b&&v.projectId===b,j=a.scope.canEditSettings&&me,E=a.scope.activeOverrides.find(K=>K.module==="settings"&&K.status==="active"),W=u.projects.find(K=>K.id===b)?.name??"当前项目",X=me?v.rules.filter(K=>K.category==="weather_area"):[],ve=me?v.rules.filter(K=>K.category==="metering_carbon"):[],Te=me?v.rules.filter(K=>K.category==="templates"):[],_e=ts[s];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${sa({tree:u,session:a,scope:o,maxGranularity:"project",isOpen:d,searchKeyword:r})}
            </div>
            <div class="pacom-header-meta">
              ${$?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?E?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Pe()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${_e.label}</h2>
                <p class="pacom-unified-subtitle">${_e.subtitle}</p>
              </div>
              ${E?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${E.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(E.approvedBy)} ｜ 到期自动收回：${n(E.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(E.reason)}</span>
                      </div>
                    </div>`:""}
              ${Ee?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(Ee)}</span></div>`:""}
              ${I?`<div class="pacom-alert-banner">${n(I)}</div>`:""}
              ${ze?`<div class="pacom-alert-banner">${n(ze)}</div>`:""}

              ${s==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${me?`版本 v${v.calendar.version}`:$?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(c)}" aria-label="工作日上班时间" ${j?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n(q)}" aria-label="工作日下班时间" ${j?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${n(v.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${n(v.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ae?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${Y?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${Y}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${j?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${me?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${j?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ae?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${le.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${le.map(K=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(K.date)}</span><span class="pacom-badge pacom-badge--accent">${n(K.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(K.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(K.id)}" ${j?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
                        <input class="pacom-input" name="date" type="date" required ${j?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${j?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${j?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${j?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${J.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${J.length} 条</span>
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
                                ${J.map(K=>`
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
                      </section>`:""}`:ae?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${s==="energy_weather"?"计费、气象基准参数尚未接入。":s==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${s==="energy_weather"?sn([...X,...ve],j):s==="guardrails"?sn(Te,j):""}</section>`:s==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!j||ae?"disabled":""}>
                              <option value="regional_station" ${we.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${we.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(W)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(we.billingArea)}" aria-label="计费面积" ${j?"":"disabled"} />
                          </div>
                        </div>
                        ${sn(X,j)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${D==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${D==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${D==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(we.tariffYuan)}" aria-label="综合电价" ${j?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(we.tariffPeak)}" aria-label="峰段电价" ${j?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(we.tariffFlat)}" aria-label="平段电价" ${j?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(we.tariffValley)}" aria-label="谷段电价" ${j?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${j?"":"disabled"}>
                              <option value="0.5271" ${we.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${we.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${sn(ve,j)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ae?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!j||ae?"disabled":""}>保存口径参数</button>
                        </div>
                      </div>
                    </section>`:s==="guardrails"?`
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(R.minTemp)}" aria-label="最低设定温度" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(R.maxTemp)}" aria-label="最高设定温度" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${j?"":"disabled"}>
                                <option value="2h" ${R.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${R.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${R.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${R.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(R.readbackTimeoutSec)}" aria-label="回读超时阈值" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ae?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!j||ae?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${sn(Te,j)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(fe.dailyDigestTime)}" aria-label="每日简报发送时间" ${j?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${j?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${j?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(ye.delayMin)}" aria-label="自动派单延迟分钟数" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${j?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${j?"":"disabled"}>
                                <option value="暖通运维组" ${ye.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ye.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ye.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${j?"":"disabled"}>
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
                                ${xe.map(K=>`
                                    <tr>
                                      <td><strong>${n(K.groupName)}</strong></td>
                                      <td>${n(K.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(K.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(K.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${K.enabled}" data-toggle-nr="${n(K.id)}" aria-label="切换 ${n(K.groupName)} 通知规则" ${j?"":"disabled"}>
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
    `,Wa(e,{onToggle:()=>{d=!d,Ce(),d&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:K=>{r=K,Ce();const se=e.querySelector("[data-global-space-search]");se&&(se.focus(),se.setSelectionRange(K.length,K.length))},onPick:K=>{o=K,d=!1;const se=y(K);if(se!==b||!me){Re(se,!0);return}Ce()}}),e.querySelectorAll("[data-stab]").forEach(K=>{K.addEventListener("click",()=>{s=K.dataset.stab??"calendar",Ee="",ze="",Ce()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!j||ae||(Y=!Y,Ee=`法定节假日自动跳过已${Y?"开启":"关闭"}。`,Ce())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",K=>{if(K.preventDefault(),!j||ae)return;const se=new FormData(K.currentTarget);le.push({id:`sd-${Date.now()}`,date:String(se.get("date")??""),label:String(se.get("label")??""),mode:String(se.get("mode")??"保持工作日工况")}),Ee="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Ce()}),e.querySelectorAll("[data-del-sd]").forEach(K=>{K.addEventListener("click",()=>{if(!j||ae)return;const se=le.findIndex(V=>V.id===K.dataset.delSd);se>=0&&le.splice(se,1),Ce()})}),e.querySelectorAll("[data-tariff-mode]").forEach(K=>{K.addEventListener("click",()=>{D=K.dataset.tariffMode??"flat",Ce()})}),e.querySelectorAll("[data-energy-field]").forEach(K=>{K.addEventListener("change",()=>{if(!j||ae)return;const se=K.dataset.energyField;se&&(we[se]=K.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!j||ae||(Ee=D==="flat"?`能耗计费与气象口径已保存（面积 ${we.billingArea} m² ｜ 综合电价 ¥${we.tariffYuan}/kWh ｜ 因子 ${we.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${we.tariffPeak} / 平 ¥${we.tariffFlat} / 谷 ¥${we.tariffValley}）。`,Ce())}),e.querySelectorAll("[data-guard-field]").forEach(K=>{K.addEventListener("change",()=>{if(!j||ae)return;const se=K.dataset.guardField;se&&(R[se]=K.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!j||ae||(Ee=`控制保护参数已保存（温区 ${R.minTemp}–${R.maxTemp}°C ｜ 超时 ${R.readbackTimeoutSec}s）。`,Ce())}),e.querySelectorAll("[data-auto-wo]").forEach(K=>{K.addEventListener("change",()=>{if(!j)return;const se=K.dataset.autoWo;se&&(ye[se]=K.value),Ee="超时自动派单配置已更新。",Ce()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(K=>{K.addEventListener("click",()=>{if(!j)return;const se=K.dataset.toggleAutowo;se&&(ye[se]=!ye[se],Ee="自动派单保护策略已更新。",Ce())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",K=>{j&&(fe.dailyDigestTime=K.currentTarget.value,Ee=`每日晨间简报发送时刻已更新为 ${fe.dailyDigestTime}。`,Ce())}),e.querySelectorAll("[data-notify-key]").forEach(K=>{K.addEventListener("click",()=>{if(!j)return;const se=K.dataset.notifyKey;se&&(fe[se]=!fe[se],Ee="消息通知偏好已更新。",Ce())})}),e.querySelectorAll("[data-toggle-nr]").forEach(K=>{K.addEventListener("click",()=>{if(!j)return;const se=xe.find(V=>V.id===K.dataset.toggleNr);se&&(se.enabled=!se.enabled,Ee=`工作组「${se.groupName}」的分流推送规则已${se.enabled?"启用":"停用"}。`,Ce())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",K=>{j&&(c=K.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",K=>{j&&(q=K.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!me||!b)return;const K=k,se=b;ze="";try{const V=await t.previewCalendarImpact(se,c,q);if(K!==k||b!==se)return;J=V,Ce()}catch(V){if(K!==k||b!==se)return;ze=V instanceof Error?V.message:String(V),Ce()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!j||!b||S!==b||v.projectId!==b)return;const K=k,se=b,V=v.calendar.version;ze="";try{const P=await t.saveWorkCalendar(se,c,q,V);if(K!==k||b!==se)return;v={...v,calendar:{...P,projectId:se}},c=P.workdayStart,q=P.workdayEnd,Ee=`工作时间配置已保存至 v${P.version}（工作日 ${P.workdayStart}–${P.workdayEnd}）`,J=[],Ce()}catch(P){if(K!==k||b!==se)return;ze=P instanceof Error?P.message:String(P),Ce()}}),e.querySelectorAll("[data-toggle-rule]").forEach(K=>{K.addEventListener("click",async()=>{if(!j||!b||S!==b||v.projectId!==b)return;const se=K.dataset.toggleRule,V=v.rules.find(ie=>ie.id===se);if(!V)return;const P=k,H=b;ze="";try{if(await t.toggleRuntimeRule(se,K.dataset.ruleNext==="true",V.version),P!==k||b!==H)return;const ie=await t.getRuntimeSettings(H);if(P!==k||b!==H)return;v={...ie,projectId:H,calendar:{...ie.calendar,projectId:H}},S=H,Ee="策略状态与版本回执已更新。",Ce()}catch(ie){if(P!==k||b!==H)return;ze=ie instanceof Error?ie.message:String(ie),Ce()}})})}await Re(b,!1)}const as="pacom.web.sidebar.collapsed",pi=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,co=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],po=Object.fromEntries([...co.map(e=>[e.id,e.label]),["account","机构与账户"]]);function no(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in po?e:"home"}function ht(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const ln=new WeakMap;function Si(e){ln.get(e)?.()}async function Ii(e,t,a,s,o,d){ln.get(e)?.(),e.classList.remove("bare-login");const{adapter:r,clear:u}=Gs(t);let y=a,f=no(),m=localStorage.getItem(as)==="1";const b=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",S=window.matchMedia("(max-width: 850px)");let k=!1,$=!1,I=!1,v="",c=!1,q=!1,Y=!1;function J(_){return y.orgId||y.orgName?[{id:y.orgId??"org-current",name:y.orgName??"当前机构",projectCount:_}]:_===0&&y.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:_}]}let le=r.listOrganizations?await r.listOrganizations().catch(()=>J(y.scope.allowedProjectIds.length)):J(y.scope.allowedProjectIds.length),D=r.getActiveOrganizationId?.()||le[0]?.id||"",ae="",we=!1,R=null,ye=0,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function xe(_){return y.scope.visibleModules.includes(_)}xe(f)||(f="home",window.location.hash="#home");function Ee(){return le.find(_=>_.id===D)??le[0]??{id:y.orgId??"",name:y.orgName??"暂无机构信息",projectCount:0}}function ze(_){if(r.mode==="demo"&&_.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const T=_.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${ht(T)}</span>`}async function Re(_,T=Pe){if(r.listOrganizations){const g=await r.listOrganizations().catch(()=>J(_??y.scope.allowedProjectIds.length));if(T!==Pe||q||Y)return;le=g,D=r.getActiveOrganizationId?.()||le[0]?.id||""}else le=J(_??y.scope.allowedProjectIds.length),D=le[0]?.id??""}let Pe=0,Ce="loading",me=[],j=[],E=new Map;async function W(){if(q||Y)return;const _=++Pe;Ce="loading";let T=!1;const g=z=>z.catch(()=>(T=!0,[]));me=[],j=[],E=new Map,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const z=ea(await r.getSpatialTree(),y.scope);if(_!==Pe)return;const G=new Map(z.projects.map(Le=>[Le.id,Le.name])),ue=new Map(z.buildings.map(Le=>[Le.id,[G.get(Le.projectId),Le.name].join(" / ")]));j=[...z.projects.map(Le=>({id:Le.id,title:Le.name,category:"项目",hash:"#home?project="+encodeURIComponent(Le.id)})),...z.buildings.map(Le=>({id:Le.id,title:ue.get(Le.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Le.id)})),...z.floors.map(Le=>({id:Le.id,title:[ue.get(Le.buildingId),Le.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Le.id)}))],Te(),await Re(z.projects.length,_);const et=[],Ne=[],pt=[],st=[],Ie=new Map,yt=[];for(let Le=0;Le<z.floors.length;Le+=6){if(_!==Pe)return;await Promise.all(z.floors.slice(Le,Le+6).map(async tt=>{const[zt,Ct,It,Bt]=await Promise.all([g(r.getFloorDevices(tt.id)),xe("alarms")?g(r.listAlarms(tt.id)):[],xe("alarms")?g(r.listWorkOrders(tt.id)):[],xe("scenes")?g(r.listScenes(tt.id)):[]]),Rt=z.buildings.find(kt=>kt.id===tt.buildingId),At=[z.projects.find(kt=>kt.id===Rt?.projectId)?.name,Rt?.name,tt.name].filter(Boolean).join(" / ");if(xe("deployment")){const kt="#deployment?sec=floors&floor="+encodeURIComponent(tt.id);tt.plan&&yt.push({id:tt.id,title:At+" · 楼层图",category:"图纸",hash:kt});for(const Nt of r.listFloorDocs?await g(r.listFloorDocs(tt.id)):[])yt.push({id:Nt.id,title:At+" · "+Nt.name,category:Nt.category,hash:kt+"&tab=docs"})}for(const kt of zt)kt.floorId===tt.id&&(!y.scope.allowedZoneIds?.length||y.scope.allowedZoneIds.includes(kt.logicalZoneId??""))&&(et.push(kt),Ie.set(kt.id,At));const Wt=uo(tt.id,y.scope,zt,Ct,It);Ne.push(...Wt.alarms),pt.push(...Wt.orders);const ja=new Set(et.map(kt=>kt.id));st.push(...Bt.filter(kt=>kt.floorId===tt.id&&(!y.scope.allowedZoneIds?.length||kt.actions.every(Nt=>ja.has(Nt.deviceId)))))}))}if(_!==Pe)return;me=yt.sort((Le,tt)=>Le.title.localeCompare(tt.title,"zh-CN",{numeric:!0})),E=Ie,fe={devices:et,zones:z.zones,alarms:Ne,workOrders:pt,scenes:st},ye=Ne.filter(Le=>Le.status==="active").length,Ae()}catch{T=!0}finally{_===Pe&&(Ce=T?"partial":"ready",Te())}}function X(){const _=co.filter(g=>xe(g.id));let T=!1;return _.map(g=>`
        ${(g.id==="settings"||g.id==="deployment")&&!T?(T=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${g.id}" data-route="${g.id}" aria-current="${f===g.id?"page":"false"}" aria-label="${g.label}" title="${g.label}">
          ${pe(g.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${g.label}</span>
          ${g.id==="alarms"&&ye>0?`<span class="pacom-nav-count" title="待处理告警 ${ye} 条">${ye}</span>`:""}
        </a>`).join("")}function ve(){const _=ae.trim().toLowerCase(),T=co.filter(Ie=>xe(Ie.id)),g=_?T.filter(Ie=>Ie.label.toLowerCase().includes(_)).slice(0,4):T,z=_?fe.devices.filter(Ie=>`${Ie.name} ${Ie.id} ${Ie.category} ${E.get(Ie.id)??""}`.toLowerCase().includes(_)).slice(0,5):fe.devices.slice(0,3),G=_?fe.zones.filter(Ie=>Ie.name.toLowerCase().includes(_)).slice(0,3):[],ue=xe("alarms")?_?fe.alarms.filter(Ie=>`${Ie.title} ${Ie.message} ${Ie.id}`.toLowerCase().includes(_)).slice(0,4):fe.alarms.filter(Ie=>Ie.status==="active").slice(0,2):[],et=xe("alarms")?_?fe.workOrders.filter(Ie=>`${Ie.title} ${Ie.id}`.toLowerCase().includes(_)).slice(0,3):[]:[],Ne=xe("scenes")?_?fe.scenes.filter(Ie=>`${Ie.name} ${Ie.description}`.toLowerCase().includes(_)).slice(0,3):[]:[],pt=xe("deployment")?_?me.filter(Ie=>`${Ie.title} ${Ie.category}`.toLowerCase().includes(_)).slice(0,4):me.slice(0,2):[],st=[];if(_){const Ie=_.split(/\s+/),yt=j.filter(Le=>Ie.every(tt=>Le.title.toLowerCase().includes(tt))).slice(0,6);yt.length&&st.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+yt.map(Le=>`<button type="button" class="pacom-search-hit" data-search-hash="${ht(Le.hash)}"><span>${ht(Le.title)}</span><span class="pacom-badge pacom-badge--neutral">${Le.category}</span></button>`).join(""))}return z.length&&st.push(`<div class="pacom-search-group">${_?"设备（首页）":"常用设备直达"}</div>`+z.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ie.floorId)}&amp;device=${encodeURIComponent(Ie.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(Ie.name)}<small class="pacom-row-sub" style="display:block">${ht(E.get(Ie.id)??"")}</small></span><span class="pacom-badge ${Ie.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ie.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),G.length&&st.push('<div class="pacom-search-group">功能区</div>'+G.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ie.floorId)}&amp;zone=${encodeURIComponent(Ie.id)}"><span>${ht(Ie.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ue.length&&st.push(`<div class="pacom-search-group">${_?"告警":"待处理告警"}</div>`+ue.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ie.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(Ie.title)}</span><span class="pacom-badge pacom-badge--warning">${Ie.status==="active"?"待处理":"已确认"}</span></button>`).join("")),et.length&&st.push('<div class="pacom-search-group">运维工单</div>'+et.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ie.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(Ie.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Ne.length&&st.push('<div class="pacom-search-group">场景</div>'+Ne.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${ht(Ie.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),pt.length&&st.push('<div class="pacom-search-group">图纸与工程文档</div>'+pt.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ie.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(Ie.title)}</span><span class="pacom-badge pacom-badge--neutral">${ht(Ie.category)}</span></button>`).join("")),g.length&&st.push('<div class="pacom-search-group">工作区</div>'+g.map(Ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ie.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${pe(Ie.icon,14)}${ht(Ie.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Ce!=="ready"&&st.push(`<div class="pacom-nav-empty" role="status">${Ce==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),st.length?st.join(""):`<div class="pacom-nav-empty">未找到与「${ht(ae)}」匹配的设备、区域、告警、工单或图纸</div>`}function Te(){const _=e.querySelector('[data-role="cmd-body"]');if(!we||!_)return;const T=document.activeElement,g=T&&_.contains(T)?T.dataset.searchHash:void 0;_.innerHTML=ve(),_e(_),g&&(_.querySelector(`[data-search-hash="${CSS.escape(g)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function _e(_){_.querySelectorAll("[data-search-hash]").forEach(T=>{T.addEventListener("click",()=>{const g=T.dataset.searchHash||"#home";we=!1,ae="",V(),k=!1,window.location.hash===g?(f=no(),Q(!0)):window.location.hash=g})})}function K(){we=!1,V();const _=S.matches&&!k?"mobile-menu-btn":"open-cmd";(R?.isConnected?R:e.querySelector(`[data-role="${_}"]`))?.focus(),R=null}function se(){const _=document.activeElement;R=_ instanceof HTMLElement&&_!==document.body?_:null,$=!1,re(),we=!0,V()}function V(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!we)return;const _=document.createElement("div");_.className="pacom-cmd-scrim",_.dataset.role="cmd-scrim",_.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${pe("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${ht(ae)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ve()}
        </div>
      </div>
    `,e.appendChild(_),_.addEventListener("click",z=>{z.target===_&&K()});const T=_.querySelector('[data-role="cmd-input"]'),g=_.querySelector('[data-role="cmd-body"]');g&&_e(g),_.addEventListener("keydown",z=>{const G=Array.from(_.querySelectorAll("[data-search-hash]")),ue=G.indexOf(document.activeElement);if(G.length&&(z.key==="ArrowDown"||z.key==="ArrowUp"))z.preventDefault(),G[z.key==="ArrowDown"?(ue+1)%G.length:ue<=0?G.length-1:ue-1]?.focus();else if(z.key==="Tab"){const et=G.at(-1)??T;z.shiftKey&&document.activeElement===T?(z.preventDefault(),et?.focus()):!z.shiftKey&&document.activeElement===et&&(z.preventDefault(),T?.focus())}}),T?.focus(),T?.addEventListener("input",z=>{ae=z.currentTarget.value,Te()})}function P(){if(!$)return"";const _=y.displayName.slice(0,1)||"U",T=!!(r.createOrganization&&y.role==="org_admin");return`
      <div class="pacom-org-popover ${m?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${v?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${ht(v)}</div>`:""}
        ${le.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':le.map(g=>{const z=g.id===D;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${z}" data-pop-org="${ht(g.id)}" ${c?"disabled":""}>
                    ${ze(g)}
                    <span class="pacom-pop-text">
                      <b>${ht(g.name)}</b>
                      <small>${g.projectCount>0?`${g.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${z?pe("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${T?I?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${pe("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${pe("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${ht(_)}</span>
          <span class="pacom-pop-text">
            <b>${ht(y.displayName)}</b>
            <small>${ht(y.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${pe("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let H=null,ie=0,Be=null;function ot(){const _=e.querySelector(".pacom-skip-to-content");_&&(_.hidden=!Be);const T=S.matches&&Be?e.querySelector(".pacom-mobile-bar"):Be;d?.(T)}function Se(){ie++,Be=null,ot(),H?.(),H=null}async function Je(_){Se();const T=ie,g=new Proxy(r,{get(G,ue){const et=Reflect.get(G,ue);if(typeof et!="function")return et;const Ne=()=>{if(T!==ie)throw new DOMException("工作区已关闭","AbortError")};return(...pt)=>{Ne();const st=et.apply(G,pt);return st instanceof Promise?st.then(Ie=>(Ne(),Ie)):st}}}),z=G=>{T===ie?H=G??null:G?.()};xe(f)||(f="home",window.location.hash="#home"),document.title=`${po[f]} ｜ PACOM Station`;try{switch(f){case"home":z(await ai(_,g,y));return;case"analysis":await ul(_,g,y);return;case"alarms":await tl(_,g,y);return;case"scenes":z(await ci(_,g,y));return;case"settings":await di(_,g,y);return;case"deployment":z(await Jl(_,g,y,G=>{ie===T&&(Be=G,ot())}));return;case"account":await Ys(_,g,y,G=>{T===ie&&(y=G,o?.(G),Ae(),re())},Me);return}}catch(G){if(T===ie)throw G}}async function Me(){$=!1,k=!1,we=!1,Co(),De();try{await r.logout()}finally{window.location.hash="#login",s()}}function Ae(){const _=e.querySelector('[data-role="nav-list"]');if(!_)return;const T=document.activeElement,g=T instanceof HTMLElement&&_.contains(T)?T.dataset.route:void 0;_.innerHTML=X(),g&&_.querySelector(`[data-route="${CSS.escape(g)}"]`)?.focus({preventScroll:!0})}function re(){e.querySelector('[data-role="org-popover"]')?.remove();const _=e.querySelector('[data-role="org-menu-btn"]');if(_&&_.setAttribute("aria-expanded",String($)),!$)return;const T=document.createElement("div");T.innerHTML=P().trim();const g=T.firstElementChild;g&&(e.appendChild(g),x())}async function C(_){if(!r.switchOrganization||c)return;c=!0,v="";const T=Ia();let g=!1;q=!0,Pe++,Se(),u(),$=!1,we=!1,ye=0,me=[],j=[],E.clear(),fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Co();const z=(ue,et=!1)=>{Y||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${ht(ue)}</p>${et?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void G()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Me()))},G=async()=>{z("正在确认机构和访问范围…");try{const ue=await r.getSession();if(Y)return;if(!ue){De(),window.location.hash="#login",s();return}if(g&&(ue.orgId??(r.mode==="demo"?r.getActiveOrganizationId?.():""))!==_)throw new Error("会话尚未确认目标机构，请重新读取。");const[et,Ne]=await Promise.all([r.getSpatialTree(),r.listOrganizations?.()]);if(Y)return;y=ue,o?.(ue),le=Ne??J(et.projects.length),D=ue.orgId??r.getActiveOrganizationId?.()??"";const pt=ea(et,ue.scope).projects;Ha(pt.length===1?{level:"project",projectId:pt[0].id}:{level:"all-projects"}),q=!1,c=!1,k=!1,I=!1,f="home",history.replaceState(null,"","#home"),await Q(!0),W()}catch(ue){z(ue instanceof Error?ue.message:"机构权限加载失败。",!0)}};z("正在切换机构…");try{await r.switchOrganization(_),g=!0,Y||await G()}catch(ue){if(Y)return;typeof ue=="object"&&ue!==null&&"status"in ue&&ue.status===403?(q=!1,c=!1,$=!0,v=ue instanceof Error?ue.message:"无权切换机构",Ha(T),await Q(!0),W()):z(ue instanceof Error?ue.message:"未能确认机构切换结果。",!0)}}function x(){e.querySelectorAll("[data-pop-org]").forEach(_=>{_.addEventListener("click",()=>{const T=_.dataset.popOrg;if(T){if(T===D){$=!1,v="",re();return}C(T)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",_=>{_.stopPropagation(),v="",I=!I,re(),I&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async _=>{if(_.preventDefault(),!r.createOrganization||c)return;const T=new FormData(_.currentTarget),g=String(T.get("orgName")??"").trim();if(!g)return;c=!0,v="",re();let z;try{z=await r.createOrganization(g)}catch(G){c=!1,v=G instanceof Error&&G.message.trim()?G.message.trim():"新建机构失败，请稍后重试。",re();return}c=!1,await C(z.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(_=>{_.addEventListener("click",()=>{$=!1,I=!1,k=!1,f="account",window.location.hash==="#account"?Q(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Me()})}async function Q(_){if(q||Y)return;const T=e.querySelector('[data-role="main-stage"]');if(!_&&T){const z=e.querySelector(".pacom-nav-rail");z&&(z.classList.toggle("is-collapsed",m&&!S.matches),z.classList.toggle("is-mobile-open",k),z.inert=S.matches&&!k);const G=e.querySelector('[data-role="mobile-scrim"]');G&&G.classList.toggle("is-open",k),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(k)),re();return}e.innerHTML=`
      <div class="pacom-app-frame">
        ${f==="deployment"?'<a class="pacom-skip-to-content" href="#deployment-content" hidden>跳至部署正文</a>':""}
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${k}" aria-label="打开导航菜单">
            ${pe("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${po[f]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${ht(y.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${k?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${m&&!S.matches?"is-collapsed":""} ${k?"is-mobile-open":""}" aria-label="主导航" ${S.matches&&!k?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${pi}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${m?"展开侧栏":"收起侧栏"}" aria-label="${m?"展开侧栏":"收起侧栏"}">
              ${pe("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${b}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${pe("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${b}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${X()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${f==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${$}" aria-label="${ht(Ee().name)}，机构与账户" title="${ht(Ee().name)} ｜ ${ht(y.displayName)}">
              ${ze(Ee())}
              <span class="pacom-org-name">${ht(Ee().name)}</span>
              ${pe("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{m=!m,$=!1,localStorage.setItem(as,m?"1":"0");const z=e.querySelector(".pacom-nav-rail"),G=e.querySelector('[data-role="toggle-sidebar"]');z&&z.classList.toggle("is-collapsed",m),G&&(G.title=m?"展开侧栏":"收起侧栏",G.setAttribute("aria-label",G.title),G.innerHTML=pe("panel-left",16)),re()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",se),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{k=!k,Q(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{k=!1,$=!1,Q(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",z=>{z.stopPropagation(),$=!$,$||(v=""),re()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",z=>{if(z.button!==0||z.ctrlKey||z.metaKey||z.shiftKey||z.altKey)return;const G=z.target instanceof Element?z.target.closest("a[data-route]"):null;G?.dataset.route===f&&(k&&G.hash!==window.location.hash||(z.preventDefault(),k&&(k=!1,Q(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",z=>{z.preventDefault(),k&&(k=!1,Q(!1));const G=e.querySelector("#deployment-content");G&&(G.scrollTop=0,G.focus())}),re(),V();const g=e.querySelector('[data-role="main-stage"]');g&&await Je(g)}const de=_=>{const T=_.target;$&&!T?.closest('[data-role="org-popover"]')&&!T?.closest('[data-role="org-menu-btn"]')&&($=!1,v="",re())},ne=_=>{if(q||Y)return;const T=(_.metaKey||_.ctrlKey)&&_.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){T&&_.preventDefault();return}if(T){_.preventDefault(),we?K():se();return}_.key==="Escape"&&(we?(_.preventDefault(),_.stopImmediatePropagation(),K()):$?(_.preventDefault(),_.stopImmediatePropagation(),$=!1,v="",re(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):k&&(_.preventDefault(),_.stopImmediatePropagation(),k=!1,Q(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},qe=()=>{if(q||Y)return;u(),f=no(),$=!1,k=!1,we=!1,Q(!0),W()},Ye=()=>{k=!1,ot(),Q(!1)};function De(){Y=!0,Pe++,Se(),u(),document.removeEventListener("click",de),document.removeEventListener("keydown",ne,!0),S.removeEventListener("change",Ye),window.removeEventListener("hashchange",qe),ln.get(e)===De&&ln.delete(e)}ln.set(e,De),document.addEventListener("click",de),document.addEventListener("keydown",ne,!0),S.addEventListener("change",Ye),window.addEventListener("hashchange",qe),await Q(!0),W()}const ki=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,ji='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Ei='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',ui='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Li='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Fi='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',js='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',mi='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',fi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Mi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Ci='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ai='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',gi=pe("x",16),vi=pe("check",14),ns="".trim(),bi="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",hi=bi.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function qi(e){return hi.find(([t])=>t===e)?.[1]??[]}const yi=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function $i(e){return Array.from(String(e??"")).length}function Za(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Es(e){const t=Za(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[s,o]=a;if(!s||!o||s.length>64||!o.includes("."))return!1;const d=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(s),r=o.split(".").every(u=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(u));return d&&r}function vo(e){const t=Za(e);if(!t)return"";if(t.includes("@"))return Es(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const s=yi.find(([o])=>a.startsWith(o));return s&&a.length-s[0].length!==s[1]?"bad":"phone"}function Di(e){const t=Za(e);if(!t)return"请输入有效的手机号码";const a=vo(t);if(a==="cn"||a==="phone")return"";const s=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(s)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function zi(e){const t=Za(e);if(!t)return"请输入电子邮箱或手机号码";const a=vo(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const s=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(s)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Bi(e){const t=Za(e);if(!t)return"";if(t.includes("@"))return Es(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),s=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return s?`${s[1]?"+86 ":""}${s[2].slice(0,3)} •••• ${s[2].slice(-4)}`:vo(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Ri(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Pi(e){const t=Za(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Ti=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],wi="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function _i(e){if(!e)return"请设置密码";const t=$i(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),s=/[A-Za-z]/.test(a),o=/[0-9]/.test(a),d=Array.from(e).some(r=>wi.includes(r));return!s||!o||!d?"密码需要包含字母、数字和英文符号":""}function Oi(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${ns?`<a href="${n(ns)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Ni(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${gi}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${mi}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${js}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${fi}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Ui(e,t,a){const s=a.length>1?a.map(o=>`<span class="au-info-l au-info-li">${n(o)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${ui}
      </button>
      <span id="${n(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="ws-info-text">${s}</span>
      </span>
    </span>
  `}function Vi(){let e=null,t=null,a=null,s=null;function o(){if(!e||!t||t.hidden)return;if(!document.contains(e)){r(!1);return}const b=e.getBoundingClientRect(),S=t.getBoundingClientRect(),k=12,$=4;let I="top",v=b.top-S.height-$;v<k&&(I="bottom",v=b.bottom+$);let c=b.left+b.width/2-S.width/2;c=Math.max(k,Math.min(c,window.innerWidth-S.width-k)),t.dataset.side=I,t.style.top=`${Math.round(v)}px`,t.style.left=`${Math.round(c)}px`}function d(){t&&(a&&document.contains(a)?s&&s.parentNode===a?a.insertBefore(t,s):a.appendChild(t):t.parentNode===document.body&&t.remove(),a=null,s=null)}function r(b=!1){const S=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,d()),e=null,t=null,b&&S&&document.contains(S)&&S.focus({preventScroll:!0})}function u(b){const S=b.dataset.infoTrigger;if(!S)return;const k=document.getElementById(S);if(k){if(e===b&&!k.hidden){r(!1);return}r(!1),e=b,t=k,a=k.parentNode,s=k.nextSibling,k.parentNode!==document.body&&document.body.appendChild(k),b.setAttribute("aria-expanded","true"),k.hidden=!1,o()}}function y(b){if(!t||t.hidden)return;const S=b.target;S&&(t.contains(S)||e?.contains(S))||r(!1)}function f(b){b.key==="Escape"&&t&&!t.hidden&&(b.preventDefault(),b.stopPropagation(),r(!0))}function m(){o()}return document.addEventListener("pointerdown",y,!0),document.addEventListener("keydown",f,!0),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),{bind(b){b.querySelectorAll("[data-info-trigger]").forEach(S=>{S.dataset.infoBound!=="1"&&(S.dataset.infoBound="1",S.addEventListener("click",k=>{k.preventDefault(),u(S)}))})},close:r,isOpen:()=>!!(t&&!t.hidden),destroy(){r(!1),document.removeEventListener("pointerdown",y,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}}}function Hi(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const s=t.dataset.spaceResize,o=s?document.getElementById(s):null;if(!(o instanceof HTMLTextAreaElement)||o.disabled)return;a.preventDefault();const d=a.clientY,r=o.getBoundingClientRect().height,u=parseFloat(getComputedStyle(o).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const y=m=>{o.style.height=`${Math.max(u,Math.round(r+m.clientY-d))}px`},f=()=>{t.removeEventListener("pointermove",y),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",y),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const s=t.dataset.spaceResize,o=s?document.getElementById(s):null;if(!(o instanceof HTMLTextAreaElement)||o.disabled)return;a.preventDefault();const d=parseFloat(getComputedStyle(o).minHeight)||72,r=Math.max(d,Math.round(o.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));o.style.height=`${r}px`}))})}function Wi(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const s=()=>{const r=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",r>6)};a.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s);const o=typeof ResizeObserver<"u"?new ResizeObserver(s):null;if(o){o.observe(a);const r=a.querySelector(".au-center");r&&o.observe(r)}s();const d=window.requestAnimationFrame(s);return()=>{window.cancelAnimationFrame(d),a.removeEventListener("scroll",s),window.removeEventListener("resize",s),o?.disconnect()}}function Zi(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let s=null;const o=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${vi}<span>已复制</span>`,s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${js}<span>复制</span>`)},1800)};return a.addEventListener("click",o),()=>{a.removeEventListener("click",o),s!==null&&(window.clearTimeout(s),s=null)}}function Gi(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=s=>{if(s.key!=="Tab")return;const o=Array.from(e.querySelectorAll(t)).filter(y=>!y.closest("[hidden]")&&y.offsetParent!==null);if(o.length===0){s.preventDefault(),e.focus();return}const d=o[0],r=o[o.length-1],u=document.activeElement;s.shiftKey?(!u||u===d||!e.contains(u))&&(s.preventDefault(),r.focus()):(!u||u===r||!e.contains(u))&&(s.preventDefault(),d.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}export{Li as A,Mi as B,gi as C,ns as D,ji as E,Si as F,Ii as G,pe as H,Fi as I,Ai as L,hi as O,ki as P,Oi as a,Wi as b,Vi as c,Zi as d,n as e,Ei as f,vo as g,_i as h,Di as i,Ni as j,Ui as k,Ti as l,Bi as m,Za as n,Ri as o,vi as p,js as q,Ns as r,Pi as s,Gi as t,Es as u,zi as v,$i as w,qi as x,Ci as y,Hi as z};
