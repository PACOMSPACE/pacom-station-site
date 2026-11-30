import{e as Io,R as wn,n as Ia,d as Oa,h as As,B as Ct,f as qs,M as nn,z as Ds,a as Qn}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const d of o)if(d.type==="childList")for(const r of d.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const d={};return o.integrity&&(d.integrity=o.integrity),o.referrerPolicy&&(d.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?d.credentials="include":o.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(o){if(o.ep)return;o.ep=!0;const d=a(o);fetch(o.href,d)}})();function Bs(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function oa(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",s=e instanceof Error?e.message:String(e),o=s.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||s;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:o}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(s)?"forbidden":"error",detail:o}}function xa(e,t,a){const s=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(o=>!(o.floorId!==t||s&&(!o.logicalZoneId||!s.has(o.logicalZoneId))))}function io(e,t,a,s,o){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const d=!!t.allowedZoneIds?.length,r=new Set(xa(a,e,t).map(f=>f.id)),u=s.filter(f=>f.floorId===e&&(!d||r.has(f.deviceId))),y=new Set(u.map(f=>f.id));return{alarms:u,orders:o.filter(f=>f.floorId===e&&(!d||(f.deviceId?r.has(f.deviceId):!!(f.alarmId&&y.has(f.alarmId)))))}}function Qt(e,t){const a=e.projects.filter(f=>t.allowedProjectIds.includes(f.id)),s=new Set(a.map(f=>f.id)),o=e.buildings.filter(f=>s.has(f.projectId)&&t.allowedBuildingIds.includes(f.id)),d=new Set(o.map(f=>f.id)),r=e.floors.filter(f=>d.has(f.buildingId)&&t.allowedFloorIds.includes(f.id)),u=new Set(r.map(f=>f.id)),y=e.zones.filter(f=>u.has(f.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(f.id)));return{projects:a,buildings:o,floors:r,zones:y}}const zs={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Rs(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function ce(e,t=16,a=""){const s=Rs(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${zs[e]}</svg>`}const ro="pacom.web.spaceScope.v1";function Ps(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(ro);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let sn=Ps();function ka(){return sn}function Na(e){sn=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(ro,JSON.stringify(e))}catch{}return sn}function ko(){sn={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(ro)}catch{}}function kt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function jo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return t.startsWith("B")?-Math.abs(s):s}function Ts(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function _s(e,t,a){return a==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:a==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function sa(e){const{session:t,isOpen:a,searchKeyword:s}=e,o=Qt(e.tree,t.scope),d=e.placement==="content",r=d?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(o.projects.length===0)return`${r}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const u=e.maxGranularity??"floor",y=new Set(e.alarmFloorIds),f=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,m=k=>t.scope.allowedFloorIds.includes(k),b=o.floors.filter(k=>m(k.id)),S=f||o.projects.length<=1&&o.buildings.length<=1&&b.length<=1?"floors-only":o.projects.length>1?"multi-project":o.buildings.length>1?"single-project-multi-building":"single-building",w=S==="multi-project"&&u!=="project",$=o.projects.length>0,I=S!=="floors-only"&&u!=="project",v=u==="project"&&o.projects.length<=1||S==="floors-only"&&b.length===0,c=_s(e.scope??sn,o,u),B=c.level==="all-projects"?null:o.projects.find(k=>k.id===c.projectId)??o.projects[0],ae=c.level==="building"||c.level==="floor"?o.buildings.find(k=>k.id===c.buildingId):null,te=c.level==="floor"?o.floors.find(k=>k.id===c.floorId):null,A=[];if(c.level==="all-projects")A.push(`全部项目（${o.projects.length}）`);else if(c.level==="project")A.push(kt(B?.name??"请选择项目"));else if(c.level==="building")B&&A.push(`<span class="pacom-path-muted">${kt(B.name)}</span>`),A.push(kt(ae?.name??"请选择楼宇"));else{B&&S!=="floors-only"&&A.push(`<span class="pacom-path-muted">${kt(B.name)}</span>`),ae&&I&&A.push(`<span class="pacom-path-muted">${kt(ae.name)}</span>`);const k=!I&&ae?`${ae.name} ${te?.name??"请选择楼层"}`:te?.name??"请选择楼层";A.push(kt(k))}const ee='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',Se=[B?.name,ae?.name,te?.name].filter(Boolean).join(" / ")||"全部项目",ye=v?`<span class="pacom-path-trigger is-static">${A.join(ee)}</span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${a}" aria-haspopup="dialog" aria-label="查看范围，${kt(Se)}" title="${kt(Se)}">
        <span>${A.join(ee)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ce("chevron-down",d?16:12)}</span>
      </button>`;if(!a||v)return`${r}<div class="pacom-path-wrap">${ye}</div>`;const O=s.trim().toLowerCase(),be=c.level==="all-projects"?o.projects[0]?.id??"":c.projectId,me=c.level==="building"||c.level==="floor"?c.buildingId:o.buildings.find(k=>k.projectId===be)?.id??"",we=k=>o.projects.find(W=>W.id===k)?.name??"",xe=k=>{const W=o.buildings.find(K=>K.id===k);return W?`${we(W.projectId)} / ${W.name}`:""},ze=o.projects.filter(k=>!O||k.name.toLowerCase().includes(O)),Te=o.buildings.filter(k=>O?xe(k.id).toLowerCase().includes(O):k.projectId===be),Ae=o.floors.filter(k=>O?`${xe(k.buildingId)} / ${k.name}`.toLowerCase().includes(O):k.buildingId===me).sort((k,W)=>jo(W.name)-jo(k.name)),Me=u==="project"||o.projects.length>1,de=u!=="project"&&$,E=u==="floor";return`
    ${r}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${ye}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${ce("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${kt(s)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${ce("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Me?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${w?`<button type="button" class="pacom-space-pop-item ${c.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${o.projects.length}）</span>
                        ${c.level==="all-projects"?ce("check",14):""}
                      </button>`:""}
                ${ze.map(k=>{const W=c.level==="project"&&c.projectId===k.id;return`<button type="button" class="pacom-space-pop-item ${W?"is-active":""}" data-global-space-pick="project:${kt(k.id)}">
                      <span>${kt(k.name)}</span>
                      ${W?ce("check",14):ce("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${de?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${kt(o.projects.find(k=>k.id===be)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${c.level==="project"?"is-active":""}" data-global-space-pick="project:${kt(be)}">
                  <span>整个项目</span>
                  ${c.level==="project"?ce("check",14):""}
                </button>
                ${Te.map(k=>{const W=c.level==="building"&&c.buildingId===k.id;return`<button type="button" class="pacom-space-pop-item ${W?"is-active":""}" data-global-space-pick="building:${kt(k.projectId)}:${kt(k.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${kt(O?xe(k.id):k.name)}</span>
                        ${b.some(K=>K.buildingId===k.id&&y.has(K.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${W?ce("check",14):ce("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${E?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${kt(o.buildings.find(k=>k.id===me)?.name??"楼宇")} ｜ 楼层</div>
                ${I&&me?`<button type="button" class="pacom-space-pop-item ${c.level==="building"&&c.buildingId===me?"is-active":""}" data-global-space-pick="building:${kt(be)}:${kt(me)}">
                        <span>整栋</span>
                        ${c.level==="building"&&c.buildingId===me?ce("check",14):""}
                      </button>`:""}
                ${Ae.map(k=>{const W=m(k.id),K=c.level==="floor"&&c.floorId===k.id,he=y.has(k.id);return`<button type="button" class="pacom-space-pop-item ${K?"is-active":""}" ${W?"":"disabled"} aria-current="${K}" data-global-space-pick="floor:${kt(o.buildings.find(De=>De.id===k.buildingId)?.projectId)}:${kt(k.buildingId)}:${kt(k.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${kt(O?`${xe(k.buildingId)} / ${k.name}`:k.name)}</span>
                        ${he?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${K?ce("check",14):W?k.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function Ua(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(o=>{o.addEventListener("click",d=>{d.stopPropagation(),t.onToggle()})});const a=e.querySelector("[data-global-space-search]"),s=e.querySelector('[data-role="global-space-pop"]');s?.addEventListener("keydown",o=>{if(o.key==="Escape"){o.preventDefault(),o.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(o.key)||o.target===a&&(o.key==="Home"||o.key==="End"))return;const d=Array.from(s.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!d.length)return;o.preventDefault();const r=d.indexOf(document.activeElement);let u=Math.min(r+1,d.length-1);o.key==="ArrowUp"&&(u=r<0?d.length-1:Math.max(0,r-1)),o.key==="Home"&&(u=0),o.key==="End"&&(u=d.length-1),d[u]?.focus()}),a?.addEventListener("input",o=>{t.onSearch(o.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(o=>{o.addEventListener("click",d=>{d.stopPropagation();const r=o.dataset.globalSpacePick;if(!r)return;const u=Na(Ts(r));t.onPick(u)})})}function Os(e){const t=new Map,a=2e3,s=()=>t.clear(),o=(r,u)=>{const y=t.get(r);if(y&&y.expiresAt>Date.now())return y.promise;const f={promise:u(),expiresAt:1/0};return t.set(r,f),f.promise.then(()=>{f.expiresAt=Date.now()+a},()=>{t.get(r)===f&&t.delete(r)}),f.promise};return{adapter:new Proxy(e,{get(r,u,y){if(u==="subscribeFloorEvents")return(m,b)=>r.subscribeFloorEvents(m,S=>((S.type==="telemetry.updated"||S.type==="device.connectivity")&&t.delete(`getFloorDevices:${m}`),S.type==="alarm.changed"&&(t.delete(`listAlarms:${m}`),t.delete(`listWorkOrders:${m}`)),b(S)));if(u==="getSpatialTree")return()=>o("getSpatialTree",()=>r.getSpatialTree());if(u==="getFloorDevices")return m=>o(`getFloorDevices:${m}`,()=>r.getFloorDevices(m));if(u==="listAlarms")return m=>o(`listAlarms:${m}`,()=>r.listAlarms(m));if(u==="listWorkOrders")return m=>o(`listWorkOrders:${m}`,()=>r.listWorkOrders(m));const f=Reflect.get(r,u,y);if(typeof f=="function"){const m=String(u),b=m.startsWith("get")||m.startsWith("list")||m.startsWith("subscribe")||m.startsWith("preview");return(...S)=>(b||s(),f.apply(r,S))}return f}}),clear:s}}const Wn=["org_admin","project_admin","operator","space_user"],Ns=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function Ke(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Zn(e){return e?e.slice(0,16).replace("T"," "):"—"}function xn(e){return e==="deployment"?"系统部署":"运行设置"}async function Us(e,t,a,s,o){const d=a.scope.canManageMembers,r=a.scope.canGrantOverride,u=a.scope.canViewAuditLogs,y=r||a.role==="operator",f=a.role!=="space_user";let m="profile";const b=t.mode==="live";let S=[],w=[],$=[],I={state:"loaded"},v={state:"loaded"},c={state:"loaded"};function B(V,z){const{status:N,detail:fe}=oa(V);return N==="forbidden"?{state:"forbidden",message:`无权查看${z}（403）`}:{state:"error",message:`${z}加载失败：${fe}`}}let ae="",te="all",A="all",ee="all",Se=!1,ye=!1,O="",be=a.displayName,me=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",we=b?"":"138-0013-8072",xe="",ze="";const Te={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Ae(V){const[z,N,fe,Be]=await Promise.allSettled([V?t.getSession():Promise.resolve(null),f?t.listOrgMembers():Promise.resolve([]),y?t.listOverrides():Promise.resolve([]),u?t.listAuditLogs():Promise.resolve([])]);N.status==="fulfilled"?(S=N.value,I={state:"loaded"}):(S=[],I=B(N.reason,"成员列表")),fe.status==="fulfilled"?(w=fe.value,v={state:"loaded"}):(w=[],v=B(fe.reason,"限时提权记录")),Be.status==="fulfilled"?($=Be.value,c={state:"loaded"}):($=[],c=B(Be.reason,"审计日志")),V&&z.status==="fulfilled"&&z.value&&(a=z.value,s(z.value))}async function Me(){await Ae(!0),Y()}await Ae(!1);function de(){const V=["profile"];return f&&V.push("members","roles"),y&&V.push("overrides"),u&&V.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${V.map(z=>{const N=Te[z],fe=z==="overrides"?w.filter(Be=>Be.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${m===z}" data-anav="${z}">
                  ${ce(N.icon,16)}
                  <span>${N.label}</span>
                  ${fe>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${fe}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function E(){return m==="members"&&d?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':m==="overrides"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':m==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function k(){const V=a.scope.activeOverrides.filter(N=>N.status==="active"),z=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${Ke(a.roleLabel)}</span>
        </div>
        ${b?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${Ke(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${Ke(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${Ke(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${Ke(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${Ke(be)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${Ke(me)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${Ke(we)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${Ke(z)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${Ke(Io[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${Ke(a.roleLabel)}</span>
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
          ${V.length>0?V.map(N=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${Ke(xn(N.module))}（${N.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${Ke(N.approvedBy)} ｜ 到期时间：${Ke(Zn(N.expiresAt))} ｜ 事由：${Ke(N.reason)}</span>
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
    `}function W(){if(I.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${Ke(I.message??"成员列表加载失败")}</div>`;const V=ae.trim().toLowerCase(),z=S.filter(N=>te!=="all"&&N.role!==te?!1:V?`${N.displayName} ${N.email} ${N.roleLabel} ${N.scopeSummary}`.toLowerCase().includes(V):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${Ke(ae)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${te==="all"?"selected":""}>全部角色（${S.length}）</option>
            ${Wn.map(N=>`<option value="${N}" ${te===N?"selected":""}>${Ke(wn[N])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${z.length} / ${S.length} 人</span>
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
              ${z.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':z.map(N=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${Ke(N.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${Ke(N.displayName)}</div>
                                ${d?`<div class="pacom-row-sub">${Ke(N.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${N.role==="org_admin"||N.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${Ke(N.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${Ke(N.scopeSummary)}</span></td>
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
    `}function K(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Wn.map(V=>{const z=S.filter(N=>N.role===V).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${Ke(wn[V])}</span>
                  <span class="pacom-setting-desc">${Ke(Io[V])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${z} 人</span>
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
                ${Ns.map(V=>`
                  <tr>
                    <td><strong style="font-weight:450;">${Ke(V.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${V.org_admin.tone}">${Ke(V.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.project_admin.tone}">${Ke(V.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.operator.tone}">${Ke(V.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${V.space_user.tone}">${Ke(V.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function he(){return v.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${Ke(v.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${w.filter(z=>z.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${w.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${w.length===0?`<tr><td colspan="${r?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${r?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:w.map(z=>`
                          <tr>
                            <td><strong style="font-weight:450;">${Ke(z.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${Ke(xn(z.module))}</span></td>
                            <td>
                              <div>${z.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${Ke(Zn(z.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${Ke(z.approvedBy)}</div>
                              <div class="pacom-row-sub">${Ke(z.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${z.status==="active"?"pacom-badge--online":z.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${z.status==="active"?"生效中":z.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${r?`<td style="text-align:right;">
                                    ${z.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${Ke(z.id)}">提前收回</button>`:`<span class="pacom-row-sub">${z.revokedBy?`${Ke(z.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function De(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${Ke(c.message??"审计日志加载失败")}</div>`;const V=$.filter(z=>{if(A==="success"&&z.result!=="success"||A==="denied"&&z.result==="success")return!1;if(ee!=="all"){const N=`${z.action} ${z.target}`.toLowerCase();if(ee==="control"&&!N.includes("control")&&!N.includes("scene")||ee==="alarm"&&!N.includes("alarm")&&!N.includes("work")||ee==="deploy"&&!N.includes("deploy")&&!N.includes("plan")&&!N.includes("hardware")&&!N.includes("project")&&!N.includes("building")&&!N.includes("floor")&&!N.includes("zone")||ee==="settings"&&!N.includes("settings")||ee==="override"&&!N.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${A==="all"}" data-audit-filter="all">全部（${$.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${A==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${A==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${V.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':V.map(z=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${Ke(z.action)}</div>
                            ${z.detail?`<div class="pacom-row-sub">${Ke(z.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${Ke(z.target)}</code></td>
                          <td>
                            <div>${Ke(z.actor)}</div>
                            <div class="pacom-row-sub">${Ke(wn[z.role]??z.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${Ke(Zn(z.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${z.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${z.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Ne(){const V=[];if(Se&&d){const z=a.role==="org_admin"?Wn:["project_admin","operator","space_user"];V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${O?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ke(O)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${z.map(N=>`<option value="${N}" ${N==="space_user"?"selected":""}>${Ke(wn[N])}</option>`).join("")}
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
        </div>`)}if(ye&&r){const z=S.filter(N=>N.role==="operator");V.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${O?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ke(O)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${z.length===0?'<option value="">暂无运营人员</option>':z.map(N=>`<option value="${Ke(N.userId)}">${Ke(N.displayName)}（${Ke(N.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${Ke(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${z.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return V.join("")}function Y(){const V=Te[m],z=E();e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${Ke(a.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${de()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${z?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${V.label}</h2>
                  <p class="pacom-unified-subtitle">${V.subtitle}</p>
                </div>
                ${z?`<div class="pacom-unified-head-actions">${z}</div>`:""}
              </div>
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${Ke(xe)}</span></div>`:""}
              ${ze?`<div class="pacom-alert-banner">${Ke(ze)}</div>`:""}
              ${m==="profile"?k():m==="members"?W():m==="roles"?K():m==="overrides"?he():De()}
            </div>
          </div>
        </div>
      </div>
      ${Ne()}
    `,se()}function se(){e.querySelectorAll("[data-anav]").forEach(z=>{z.addEventListener("click",()=>{m=z.dataset.anav??"profile",xe="",ze="",Y()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",z=>{z.preventDefault();const N=new FormData(z.currentTarget);be=String(N.get("displayName")??"").trim()||a.displayName,me=String(N.get("jobTitle")??"").trim()||me,we=String(N.get("phone")??"").trim()||we,xe=`已保存个人资料：${be}（${me}）｜ ${we}`,Y()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{o()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Se=!0,ye=!1,O="",Y()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{ye=!0,Se=!1,O="",Y()}),e.querySelectorAll("[data-close-modals]").forEach(z=>{z.addEventListener("click",()=>{Se=!1,ye=!1,O="",Y()})}),e.querySelectorAll("[data-modal-scrim]").forEach(z=>{z.addEventListener("click",N=>{N.target===z&&(Se=!1,ye=!1,O="",Y())})}),e.querySelector("[data-member-search]")?.addEventListener("input",z=>{const N=z.currentTarget,fe=N.selectionStart??N.value.length;ae=N.value,Y();const Be=e.querySelector("[data-member-search]");Be&&(Be.focus(),Be.setSelectionRange(fe,fe))}),e.querySelector("[data-role-filter]")?.addEventListener("change",z=>{te=z.currentTarget.value,Y()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async z=>{z.preventDefault(),O="",ze="";const N=z.currentTarget;if(N.inert)return;const fe=new FormData(N);N.inert=!0;try{const Be=await t.inviteOrgMember(String(fe.get("email")??""),String(fe.get("role")));Se=!1,O="",xe=`已向 ${Be.email} 发送「${Be.roleLabel}」邀请。`,await Me()}catch(Be){if(O=Be instanceof Error?Be.message:String(Be),N.isConnected){const lt=N.querySelector('[data-role="account-modal-error"]'),$e=lt??document.createElement("div");$e.className="pacom-alert-banner",$e.setAttribute("role","alert"),$e.setAttribute("data-role","account-modal-error"),$e.textContent=O,lt||N.querySelector(".dep-modal-body")?.prepend($e)}}finally{N.inert=!1,O&&N.isConnected&&N.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async z=>{z.preventDefault(),O="",ze="";const N=z.currentTarget;if(N.inert)return;const fe=new FormData(N);N.inert=!0;try{const Be=await t.grantOverride({targetUserId:String(fe.get("targetUserId")??""),module:String(fe.get("module")??"deployment"),durationHours:Number(fe.get("durationHours")??8),reason:String(fe.get("reason")??"")});ye=!1,O="",xe=`已为「${Be.targetUserName}」开启「${xn(Be.module)}」${Be.durationHours} 小时限时修改权，到期自动收回。`,await Me()}catch(Be){if(O=Be instanceof Error?Be.message:String(Be),N.isConnected){const lt=N.querySelector('[data-role="account-modal-error"]'),$e=lt??document.createElement("div");$e.className="pacom-alert-banner",$e.setAttribute("role","alert"),$e.setAttribute("data-role","account-modal-error"),$e.textContent=O,lt||N.querySelector(".dep-modal-body")?.prepend($e)}}finally{N.inert=!1,O&&N.isConnected&&N.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(z=>{z.addEventListener("click",async()=>{const N=z.dataset.revokeOverride;if(N){ze="";try{const fe=await t.revokeOverride(N);xe=`已提前收回「${fe.targetUserName}」的「${xn(fe.module)}」限时修改权。`,await Me()}catch(fe){ze=fe instanceof Error?fe.message:String(fe),Y()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(z=>{z.addEventListener("click",()=>{A=z.dataset.auditFilter??"all",Y()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",z=>{ee=z.currentTarget.value??"all",Y()})}Y()}function n(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const ya={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Vs={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Hs={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Ws(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Zs(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Gn(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Gs(e,t,a){const s=new URLSearchParams(window.location.hash.split("?")[1]??""),o=s.get("alarm"),d=s.get("wo"),r=a.scope.canManageAlarms;let u=Qt(await t.getSpatialTree(),a.scope);function y(V){return V.level==="floor"?u.floors.some(z=>z.id===V.floorId)?V:{level:"all-projects"}:V.level==="building"?u.buildings.some(z=>z.id===V.buildingId)?V:{level:"all-projects"}:V.level==="project"?u.projects.some(z=>z.id===V.projectId)?V:{level:"all-projects"}:{level:"all-projects"}}let f=y(ka()),m=!1,b="",S=[],w=[],$=[],I=d?"workorders":"alarms",v="all",c="all",B="all",ae="impact",te=!1,A="",ee=o,Se=d,ye=null,O=null,be="resolved";const me=new Set,we=new Map,xe=new Map,ze=new Map,Te=new Map;let Ae=0,Me="loaded",de="loaded",E=[],k="",W="";function K(V){if(V.level==="floor")return u.floors.some(z=>z.id===V.floorId)?[V.floorId]:[];if(V.level==="building")return u.buildings.some(z=>z.id===V.buildingId)?u.floors.filter(z=>z.buildingId===V.buildingId).map(z=>z.id):[];if(V.level==="project"){if(!u.projects.some(N=>N.id===V.projectId))return[];const z=new Set(u.buildings.filter(N=>N.projectId===V.projectId).map(N=>N.id));return u.floors.filter(N=>z.has(N.buildingId)).map(N=>N.id)}return u.floors.map(z=>z.id)}function he(V){const z=Te.get(V.id);if(z)return z;const N=V.id.match(/(\d+)$/),fe=`WO-2026-${N?N[1]:V.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Be={estCost:"¥ 450",actualCost:V.status==="closed"?"¥ 380":"--",cmmsNo:fe,assigneeGroup:"暖通运维组",tasks:[{id:`${V.id}-t1`,label:"核查设备供电与现场指示灯状态",done:V.status!=="open"},{id:`${V.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:V.status==="resolved"||V.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:V.createdAt?V.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${fe}）`}]};return Te.set(V.id,Be),Be}async function De(){const V=++Ae,z=K(f);if(Me="loaded",de="loaded",E=[],z.length===0){S=[],w=[],$=[],me.clear(),se();return}const N=[],fe=[],Be=[],lt=[];let $e=0,Qe=0,Le=0,re=0,ge=0,x=0;for(let X=0;X<z.length;X+=4){const ue=await Promise.all(z.slice(X,X+4).map(async Q=>{const[Fe,Xe,Ve]=await Promise.allSettled([t.listAlarms(Q),t.listWorkOrders(Q),t.getFloorDevices(Q)]);return{fid:Q,aRes:Fe,wRes:Xe,dRes:Ve}}));if(V!==Ae)return;for(const{fid:Q,aRes:Fe,wRes:Xe,dRes:Ve}of ue){const _=u.floors.find(Z=>Z.id===Q),g=[(_?u.buildings.find(Z=>Z.id===_.buildingId):void 0)?.name,_?.name].filter(Boolean).join(" ")||Q,D=io(Q,a.scope,Ve.status==="fulfilled"?Ve.value:[],Fe.status==="fulfilled"?Fe.value:[],Xe.status==="fulfilled"?Xe.value:[]);if(a.scope.allowedZoneIds?.length&&Ve.status==="rejected"){const Z=oa(Ve.reason);Z.status==="forbidden"?(Qe++,ge++):(Le++,x++),lt.push(`${g} 无法核实功能区的设备范围：${Z.detail}`);continue}if(Fe.status==="fulfilled")$e+=1,N.push(...D.alarms);else{const Z=oa(Fe.reason);Z.status==="forbidden"?Qe+=1:Le+=1,lt.push(`${g} 告警：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}if(Xe.status==="fulfilled")re+=1,fe.push(...D.orders);else{const Z=oa(Xe.reason);Z.status==="forbidden"?ge+=1:x+=1,lt.push(`${g} 工单：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}if(Ve.status==="fulfilled")Be.push(...xa(Ve.value,Q,a.scope));else{const Z=oa(Ve.reason);lt.push(`${g} 设备资料：${Z.status==="forbidden"?"无权查看（403）":Z.detail}`)}}}if(V!==Ae)return;S=N,w=fe,$=Be,E=lt,Me=Qe+Le===0?"loaded":$e>0?"partial":Le===0?"forbidden":"error",de=ge+x===0?"loaded":re>0?"partial":x===0?"forbidden":"error";const q=new Set(S.filter(X=>X.status==="active"&&!we.has(X.id)).map(X=>X.id));for(const X of Array.from(me))q.has(X)||me.delete(X);w.forEach(X=>he(X)),se()}function Ne(V){if(!V)return{name:"楼层通用",zone:"当前范围",dev:null};const z=$.find(Be=>Be.id===V)??null;if(!z)return{name:V,zone:"当前范围",dev:null};const N=z.logicalZoneId?u.zones.find(Be=>Be.id===z.logicalZoneId)?.name??Hs[z.logicalZoneId]:void 0,fe=u.floors.find(Be=>Be.id===z.floorId)?.name??"当前楼层";return{name:z.name,zone:N??fe,dev:z}}async function Y(V){const z=Ne(V.deviceId).dev;if(!z){ze.set(V.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${V.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ee=V.id,se();return}if(z.connectivity==="offline"){ze.set(V.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${z.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ee=V.id,se();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){ze.set(V.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ee=V.id,se();return}try{const N=await t.runDeploymentDiagnostic({requestId:`ftt-alm-${V.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:z.projectId,floorId:z.floorId,objectId:z.id,deviceIds:[z.id]}),fe=N.results.find(lt=>lt.targetId===z.id),Be=fe?.status==="confirmed";ze.set(V.id,{verdict:Be?"pass":"fail",summary:Be?`自检通过（PASS）：「${z.name}」已收到网关诊断确认回执（${N.requestId}）。`:`自检未通过（FAIL）：「${z.name}」诊断状态 ${fe?.status??"failed"}（${fe?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${N.requestId}（模式：${N.mode}）`,`2. 设备回执状态：${fe?.status??"failed"}${fe?.message?` ｜ ${fe.message}`:""}`]})}catch(N){ze.set(V.id,{verdict:"fail",summary:`单机自检请求失败：${N instanceof Error?N.message:String(N)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}ee=V.id,se()}function se(){const V=S.filter(x=>x.status==="active"&&!we.has(x.id)),z=w.filter(x=>!he(x).cancelled&&(x.status==="open"||x.status==="assigned"||x.status==="in_progress")),N=S.filter(x=>x.status!=="active").length+xe.size,fe=0,Be=we.size,lt=A.trim().toLowerCase(),$e=S.filter(x=>{const q=we.has(x.id);if(v==="snoozed"){if(!q)return!1}else if(v==="active"){if(x.status!=="active"||q)return!1}else if(v==="acknowledged"){if(x.status!=="acknowledged")return!1}else if(q)return!1;if(B!=="all"&&x.severity!==B)return!1;if(!lt)return!0;const X=Ne(x.deviceId);return`${x.title} ${x.message} ${X.name} ${X.zone} ${x.deviceId}`.toLowerCase().includes(lt)}),Qe=new Map;for(const x of $e){const q=Ne(x.deviceId),X=q.dev?.hardwareBinding?.gatewayId,ue=X?$.find(Ve=>Ve.id===X&&Ve.floorId===x.floorId):void 0,Q=te?X?`gw:${x.projectId}:${x.floorId}:${X}`:`dev:${x.projectId}:${x.floorId}:${x.deviceId}`:x.id,Fe=X?`根因网关：${ue?.name??X}`:`根因设备：${q.name}`,Xe=Qe.get(Q)??{rootLabel:Fe,items:[]};Xe.items.push(x),Qe.set(Q,Xe)}const Le=Array.from(Qe.values());ae==="impact"&&Le.sort((x,q)=>Gn(q.items[0]).costYuan-Gn(x.items[0]).costYuan);const re=w.filter(x=>{const q=he(x);if(c==="cancelled"){if(!q.cancelled)return!1}else if(q.cancelled||c==="open"&&(x.status==="resolved"||x.status==="closed")||c==="resolved"&&x.status!=="resolved"||c==="closed"&&x.status!=="closed")return!1;if(!lt)return!0;const X=Ne(x.deviceId);return`${x.title} ${x.description} ${x.id} ${q.cmmsNo} ${X.name}`.toLowerCase().includes(lt)});e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警工单</h1>
              ${sa({tree:u,session:a,scope:f,alarmFloorIds:V.map(x=>x.floorId),isOpen:m,searchKeyword:b})}
            </div>

            <div class="pacom-header-meta">
              ${I==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${te}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${ce("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="alarms"}" data-main-tab="alarms">实时告警${Me==="loaded"?`（${S.length-Be}）`:Me==="partial"?`（${S.length-Be}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${I==="workorders"}" data-main-tab="workorders">运维工单${de==="loaded"?`（${w.length}）`:de==="partial"?`（${w.length}·不完整）`:"（读取异常）"}</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&v==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Me==="forbidden"?"无权查看":Me==="error"?"加载失败":`${V.length}<span class="pacom-kpi-unit">条${Me==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${de==="forbidden"?"无权查看":de==="error"?"加载失败":`${z.length}<span class="pacom-kpi-unit">单${de==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${I==="alarms"&&v==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${Me==="loaded"||Me==="partial"?`${N}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${Me==="loaded"?`${fe}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${k?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(k)}</span></div>`:""}
          ${E.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Me==="partial"||de==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${n(E.slice(0,3).join("；"))}${E.length>3?` 等 ${E.length} 项`:""}</div>`:""}
          ${W?`<div class="pacom-alert-banner">${n(W)}</div>`:""}

          ${I==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${n(A)}" aria-label="搜索告警" />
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
                      <button class="pacom-tab" aria-selected="${v==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${v==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${v==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${v==="snoozed"}" data-status-pill="snoozed">已忽略（${Be}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${me.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${me.size}）</button>`:""}
                    <span class="pacom-row-sub">${Me==="forbidden"?"无权查看":Me==="error"?"加载失败":`共 ${Le.length} 项${Me==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Me==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Me==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':K(f).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Le.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Le.map(x=>{const q=x.items[0],X=Vs[q.severity]??{label:q.severity,cls:"pacom-badge--neutral"},ue=Ne(q.deviceId),Q=Zs(q),Fe=Gn(q),Xe=ee===q.id,Ve=we.get(q.id),_=!!Ve,R=me.has(q.id),g=ze.get(q.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${n(q.id)}" data-check-alarm="${n(q.id)}" ${R?"checked":""} ${!r||q.status!=="active"||_?"disabled":""} aria-label="选择 ${n(q.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${X.cls}">${n(X.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${n(q.title)}</span>
                                      ${te?`<span class="pacom-badge pacom-badge--accent">${n(x.rootLabel)}${x.items.length>1?` ｜ 影响 ${x.items.length} 项`:""}</span>`:""}
                                      ${g?`<span class="pacom-badge ${g.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${n(g.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${n(q.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(ue.name)}</div>
                                    <div class="pacom-row-sub">${n(ue.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${n(Fe.costLabel)}</div>
                                    <div class="pacom-row-sub">${n(Fe.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${n(Q.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${Q.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${n(Q.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${_?"pacom-badge--neutral":q.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${_?`忽略 ${n(Ve?.duration)}`:q.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${_?`<button class="pacom-btn" data-unsnooze="${n(q.id)}" ${r?"":"disabled"}>恢复监控</button>`:`
                                            ${q.status==="active"?`<button class="pacom-btn" data-mark-actioned="${n(q.id)}" ${r?"":"disabled"}>标记已处置</button>`:""}
                                            ${q.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${n(q.id)}" ${r?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${n(q.id)}">${Xe?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Xe?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${n(Ws(q))}
                                            </div>
                                            ${Ve?`<div class="pacom-info-banner">忽略周期：${n(Ve.duration)} ｜ 原因备注：${n(Ve.reason)}</div>`:""}
                                            ${g?`
                                                <div class="pacom-banner ${g.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${n(g.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${g.steps.map(D=>`<span>${n(D)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${n(q.id)}</code> ｜ 设备编号 <code>${n(q.deviceId)}</code> ｜ 关联工单 ${n(q.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${n(q.id)}">单机自检（FTT）</button>
                                              ${!_&&q.status==="active"?`<button class="pacom-btn" data-open-snooze="${n(q.id)}" ${r?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${n(q.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${n(q.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${ye===q.id?`
                                                <form data-snooze-form="${n(q.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const x=Se?w.find(q=>q.id===Se)??null:null;if(x){const q=Ne(x.deviceId),X=he(x),ue=!!(!r||X.cancelled||x.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${n(x.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${n(x.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${n(X.cmmsNo)}</span>
                        ${X.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${n(x.id)}" data-wo-status="${n(x.id)}" aria-label="更新工单状态" ${ue?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(Q=>`<option value="${Q}" ${x.status===Q?"selected":""}>${ya[Q]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${X.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${O===x.id?`
                        <form data-close-wo-form="${n(x.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${ya[be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(X.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(X.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(X.actualCost==="--"?"":X.actualCost)}" />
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
                          <div class="pacom-row-sub">${n(x.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${X.tasks.map(Q=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${n(Q.id)}" data-wo-task="${n(x.id)}" data-task-id="${n(Q.id)}" ${Q.done?"checked":""} ${ue?"disabled":""} />
                                    <span>${n(Q.label)}</span>
                                  </span>
                                  ${Q.unit?`<span class="pacom-row-sub">实测：${n(Q.reading??"--")} ${n(Q.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${X.history.map(Q=>`<span>• <span class="pacom-row-sub">${n(Q.at)}</span> — ${n(Q.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${n(x.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${n(X.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${n(q.name)}（${n(q.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${n(X.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${n(X.estCost)} / 实际 ${n(X.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${n(X.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${n(X.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${n(x.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${n(x.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${n(A)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${re.length} 条工单</span>
                  </div>
                  ${re.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${re.map(q=>{const X=Ne(q.deviceId),ue=he(q),Q=!!(!r||ue.cancelled||q.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${n(q.title)}</span>
                                        ${ue.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${n(q.description)} ｜ <code>${n(q.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${n(X.name)}</div>
                                      <div class="pacom-row-sub">${n(X.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${n(ue.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${n(ue.assigneeGroup)} ｜ 预估 ${n(ue.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${n(q.id)}" data-wo-status="${n(q.id)}" aria-label="更新工单状态" ${Q?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Fe=>`<option value="${Fe}" ${q.status===Fe?"selected":""}>${ya[Fe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${ue.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${n(q.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${O===q.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${n(q.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${ya[be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${n(ue.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${n(ue.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${n(ue.actualCost==="--"?"":ue.actualCost)}" />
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
    `,Ua(e,{onToggle:()=>{m=!m,se(),m&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:x=>{b=x,se();const q=e.querySelector("[data-global-space-search]");q&&(q.focus(),q.setSelectionRange(x.length,x.length))},onPick:x=>{f=x,m=!1,me.clear(),ee=null,Se=null,ye=null,O=null,k="",W="",De()}}),e.querySelectorAll("[data-main-tab]").forEach(x=>{x.addEventListener("click",()=>{I=x.dataset.mainTab??"alarms",k="",se()})}),e.querySelectorAll("[data-kpi-filter]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.kpiFilter;k="",q==="workorders"?(I="workorders",c=c==="open"?"all":"open"):(q==="active"||q==="acknowledged")&&(I="alarms",v=v===q?"all":q),se()})}),e.querySelectorAll("[data-status-pill]").forEach(x=>{x.addEventListener("click",()=>{v=x.dataset.statusPill??"all",se()})}),e.querySelectorAll("[data-wo-pill]").forEach(x=>{x.addEventListener("click",()=>{c=x.dataset.woPill??"all",se()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{k="",De()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{te=!te,se()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",x=>{B=x.currentTarget.value,se()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",x=>{ae=x.currentTarget.value??"impact",se()}),e.querySelector("[data-alarm-search]")?.addEventListener("input",x=>{const q=x.currentTarget,X=q.selectionStart??q.value.length;A=q.value,se();const ue=e.querySelector("[data-alarm-search]");ue&&(ue.focus(),ue.setSelectionRange(X,X))}),e.querySelectorAll("[data-check-alarm]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const q=x.dataset.checkAlarm;q&&(x.checked?me.add(q):me.delete(q),se())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!r)return;W="";const x=new Set(S.filter(X=>X.status==="active"&&!we.has(X.id)).map(X=>X.id)),q=Array.from(me).filter(X=>x.has(X));if(q.length===0){me.clear(),se();return}try{for(const X of q)await t.acknowledgeAlarm(X,"告警中心批量确认"),xe.set(X,"批量确认处置");me.clear(),k=`已批量确认 ${q.length} 条告警，未来 24 小时持续校验无复发。`,await De()}catch(X){W=X instanceof Error?X.message:String(X),se()}}),e.querySelectorAll("[data-expand-alarm]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.expandAlarm??null;ee=ee===q?null:q,ye=null,se()})}),e.querySelectorAll("[data-expand-wo]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.expandWo??null;Se=Se===q?null:q,se()})}),e.querySelectorAll("[data-run-ftt]").forEach(x=>{x.addEventListener("click",()=>{const q=S.find(X=>X.id===x.dataset.runFtt);q&&Y(q)})}),e.querySelectorAll("[data-open-snooze]").forEach(x=>{x.addEventListener("click",()=>{r&&(ye=x.dataset.openSnooze??null,se())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ye=null,se()}),e.querySelectorAll("[data-snooze-form]").forEach(x=>{x.addEventListener("submit",q=>{if(q.preventDefault(),!r)return;const X=x.dataset.snoozeForm;if(!X)return;const ue=new FormData(x),Q=String(ue.get("duration")??"24h"),Fe=String(ue.get("reason")??"").trim()||"现场核查中";we.set(X,{duration:Q,reason:Fe}),me.delete(X),ye=null,k=`已限时忽略该告警（${Q} ｜ ${Fe}），可在「已忽略」页签中随时恢复。`,se()})}),e.querySelectorAll("[data-unsnooze]").forEach(x=>{x.addEventListener("click",()=>{if(!r)return;const q=x.dataset.unsnooze;q&&(we.delete(q),k="已恢复该告警的实时监控。",se())})}),e.querySelectorAll("[data-go-ts]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(q)}`})}),e.querySelectorAll("[data-locate-home]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.locateHome??"";window.location.hash=q?`#home?device=${encodeURIComponent(q)}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;W="";const q=x.dataset.markActioned;try{await t.acknowledgeAlarm(q,"现场自处理完成（Mark Actioned）"),xe.set(q,"现场自处理完成"),me.delete(q),k="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await De()}catch(X){W=X instanceof Error?X.message:String(X),se()}})}),e.querySelectorAll("[data-to-wo]").forEach(x=>{x.addEventListener("click",async()=>{if(!r)return;W="";const q=S.find(X=>X.id===x.dataset.toWo);if(q)try{await t.createWorkOrder({floorId:q.floorId,deviceId:q.deviceId,alarmId:q.id,title:`处置告警：${q.title}`,description:q.message}),k=`已将「${q.title}」转为运维工单并同步 CMMS。`,await De()}catch(X){W=X instanceof Error?X.message:String(X),se()}})}),e.querySelectorAll("[data-wo-status]").forEach(x=>{x.addEventListener("change",async()=>{if(!r)return;const q=x.dataset.woStatus,X=x.value;if(W="",X==="cancelled"){if(t.mode!=="demo")return;const ue=w.find(Q=>Q.id===q);if(ue){const Q=he(ue);Q.cancelled=!0,Q.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),k="工单已移入「已取消」分类并锁定编辑。",se()}return}if(X==="resolved"||X==="closed"){O=q,be=X,se();return}try{await t.updateWorkOrderStatus(q,X);const ue=w.find(Q=>Q.id===q);ue&&he(ue).history.unshift({at:"刚刚",text:`状态变更为「${ya[X]}」`}),k="工单状态已更新并写入审计日志。",await De()}catch(ue){W=ue instanceof Error?ue.message:String(ue),await De()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{O=null,se()}),e.querySelectorAll("[data-close-wo-form]").forEach(x=>{x.addEventListener("submit",async q=>{if(q.preventDefault(),!r)return;const X=x.dataset.closeWoForm,ue=new FormData(x),Q=String(ue.get("cause")??"").trim(),Fe=String(ue.get("solution")??"").trim(),Xe=String(ue.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(X,be);const Ve=w.find(_=>_.id===X);if(Ve){const _=he(Ve);_.cause=Q,_.solution=Fe,Xe&&(_.actualCost=Xe),_.history.unshift({at:"刚刚",text:`流转至「${ya[be]}」｜ 根因：${Q}`})}O=null,Se=X,k=`工单已更新为「${ya[be]}」，根因与方案已沉淀归档。`,await De()}catch(Ve){W=Ve instanceof Error?Ve.message:String(Ve),se()}})}),e.querySelectorAll("[data-wo-task]").forEach(x=>{x.addEventListener("change",()=>{if(!r)return;const q=w.find(Q=>Q.id===x.dataset.woTask);if(!q)return;const ue=he(q).tasks.find(Q=>Q.id===x.dataset.taskId);ue&&(ue.done=x.checked),se()})})}await De()}const Ks=ce("chevron-down",12),Sn=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Ys={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},Xs=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],pa=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function Js(e,t){const a=Number(String(e).replaceAll(",","")),s=t??"";return Number.isFinite(a)?s==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:s,title:`${a.toLocaleString("en-US")} ${s}`.trim()}:{value:e,unit:s,title:`${e} ${s}`.trim()}}function Qs(e,t){const a=Math.max(...e.series.map(S=>Math.max(S.value,S.baseline??0)),1),s=46,o=34,d=36,r=Math.max(e.series.length*(s+o)+d*2,620),u=228,y=184,f=132,m=[0,.25,.5,.75,1].map(S=>{const w=Math.round(y-S*f);return`<line x1="${d-8}" y1="${w}" x2="${r-18}" y2="${w}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${S===0?"0":"3 3"}" />`}).join(""),b=e.series.map((S,w)=>{const $=d+w*(s+o),I=Math.max(0,Math.round(S.value/a*f)),v=y-I,c=typeof S.baseline=="number"&&S.value>S.baseline*1.08,B=c?`<rect x="${$-8}" y="34" width="${s+16}" height="${y-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",ae=typeof S.baseline=="number"?`<line x1="${$-5}" y1="${Math.round(y-S.baseline/a*f)}" x2="${$+s+5}" y2="${Math.round(y-S.baseline/a*f)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",te=t&&(c||w===1)?`<g><title>${c?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${$+s/2}" cy="18" r="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${$+s/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${c?"!":"S"}</text></g>`:"",A=S.value>=1e4?`${(S.value/1e3).toFixed(1)}k`:S.value.toLocaleString("en-US");return`
        ${B}
        ${ae}
        ${te}
        <g>
          <title>${n(S.label)}：实测 ${S.value.toLocaleString("en-US")} ${n(e.unit)}${S.baseline!==void 0?` / 基线 ${S.baseline.toLocaleString("en-US")} ${n(e.unit)}`:""}</title>
          <rect x="${$}" y="${v}" width="${s}" height="${I}" rx="7" fill="${c?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${$+s/2}" y="${v-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${A}</text>
        <text x="${$+s/2}" y="${y+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${n(S.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${r} ${u}" style="width:100%; height:232px; display:block;" role="img" aria-label="${n(e.category)} 趋势图">
      ${m}
      ${b}
    </svg>
  `}function el(e,t){const a=e.connectivity==="offline";if(e.category==="hvac"){const s=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:a?[23.8,24,24.1,null,null,null,null,null]:[s+.8,s+.6,s+.3,s,s-.2,s+.1,s+.2,s],offline:a,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:a?[24,24,24,null,null,null,null,null]:[s,s,s,s,s,s,s,s],offline:a,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:a?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:a,colorIdx:t+2}]}if(e.category==="lighting"){const s=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(s*.8),s,s,Math.round(s*.6),s,Math.round(s*.9)],offline:a,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:a,colorIdx:t+1}]}if(e.category==="sensor"){const s=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[s-.5,s-.3,s,s+.3,s+.5,s+.2,s+.1,s],offline:a,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:a,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:a,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:a,colorIdx:t}]}function tl(e){const t=e.points.filter(u=>typeof u=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),s=Math.max(...t),o=t.reduce((u,y)=>u+y,0)/t.length,d=e.points[e.points.length-1],r=u=>Math.abs(u)<100&&!Number.isInteger(u)?u.toFixed(1):Math.round(u).toString();return{min:r(a),avg:o.toFixed(Math.abs(o)<100?1:0),max:r(s),curr:typeof d=="number"?r(d):"离线"}}function al(e,t,a){const s=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const o=(r,u)=>{const v=[];for(const O of r)for(const be of O.points)typeof be=="number"&&v.push(be);const c=v.length?Math.min(...v)*.92:0,B=v.length?Math.max(...v)*1.08:100,ae=Math.max(B-c,1),te=[0,.5,1].map(O=>{const be=Math.round(26+106*(1-O)),me=(c+ae*O).toFixed(ae<15?1:0);return`
          <line x1="44" y1="${be}" x2="662" y2="${be}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${O===0?"0":"3 3"}" />
          <text x="38" y="${be+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${me}</text>
        `}).join(""),A=s.map((O,be)=>`<text x="${44+be/(s.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${O}</text>`).join(""),ee=r.map((O,be)=>{const me=pa[(O.colorIdx+be)%pa.length],we=O.points,xe=[];let ze=44,Te=26+106/2,Ae=!1;we.forEach((de,E)=>{const k=44+E/(we.length-1)*618;if(typeof de=="number"){const W=26+106*(1-(de-c)/ae);xe.push(`${k.toFixed(1)},${W.toFixed(1)}`),ze=k,Te=W}else Ae=!0});const Me=a?we.map((de,E)=>{if(typeof de!="number")return null;const k=44+E/(we.length-1)*618,K=26+106*(1-(de*.96-c)/ae);return`${k.toFixed(1)},${K.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Me?`<polyline fill="none" stroke="${me}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Me}" />`:""}
          ${xe.length?`<polyline fill="none" stroke="${me}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${xe.join(" ")}" />`:""}
          ${Ae?`<line x1="${ze.toFixed(1)}" y1="${Te.toFixed(1)}" x2="662" y2="${Te.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Te-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,ye=r.map((O,be)=>{const me=pa[(O.colorIdx+be)%pa.length],we=tl(O);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${me};"></span>${n(O.deviceName)} ｜ ${n(O.label)}</span></td>
            <td><strong>${n(we.curr)}</strong> <span class="pacom-row-sub">${n(O.unit)}</span></td>
            <td>${n(we.min)} <span class="pacom-row-sub">${n(O.unit)}</span></td>
            <td>${n(we.avg)} <span class="pacom-row-sub">${n(O.unit)}</span></td>
            <td>${n(we.max)} <span class="pacom-row-sub">${n(O.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${n(u)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${r.map((O,be)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${pa[(O.colorIdx+be)%pa.length]};"></span>${n(O.deviceName)}｜${n(O.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${te}
          ${A}
          ${Se}
          ${ee}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ye}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return o(e,"单图叠合对比（Shared）");const d=new Map;for(const r of e){const u=d.get(r.unit)??[];u.push(r),d.set(r.unit,u)}return Array.from(d.entries()).map(([r,u])=>o(u,`按单位分组泳道（${r}）`)).join("")}function nl(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(d=>[d.label,String(d.value),d.baseline!==void 0?String(d.baseline):""].join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(a),o=document.createElement("a");o.href=s,o.download=`pacom-${e.category}-${e.range}.csv`,o.click(),URL.revokeObjectURL(s)}function ol(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(u=>`${u.deviceName}｜${u.label}(${u.unit})`)].join(","),s=t.map((u,y)=>[u,...e.map(f=>String(f.points[y]??"No Data"))].join(",")),o=new Blob([`\uFEFF${[a,...s].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(o),r=document.createElement("a");r.href=d,r.download="pacom-timeseries-export.csv",r.click(),URL.revokeObjectURL(d)}async function sl(e,t,a){const s=new URLSearchParams(window.location.hash.split("?")[1]??""),o=s.get("tab"),d=s.get("cat"),r=s.get("device"),u=s.get("points"),y=s.get("mode"),f=s.get("interval");let m=o==="timeseries"?"timeseries":d&&Sn.some(Qe=>Qe.id===d)?d:"energy",b="7d",S="2026-11-16",w="2026-11-23";const $=await t.getSpatialTree(),I=Qt($,a.scope),v=!!a.scope.allowedZoneIds?.length,c=t.mode!=="demo";function B(Qe){if(I.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const Le=I.floors[0],re=Le?I.buildings.find(ue=>ue.id===Le.buildingId):I.buildings[0],ge=re?I.projects.find(ue=>ue.id===re.projectId):I.projects[0],x=()=>Le&&re&&ge?{scope:{level:"floor",projectId:ge.id,buildingId:re.id,floorId:Le.id},scopeId:Le.id,scopeLabel:`${ge.name} / ${re.name} / ${Le.name}`,floorIds:[Le.id]}:re&&ge?{scope:{level:"building",projectId:ge.id,buildingId:re.id},scopeId:re.id,scopeLabel:`${ge.name} / ${re.name}`,floorIds:[]}:{scope:{level:"project",projectId:ge.id},scopeId:ge.id,scopeLabel:ge.name,floorIds:[]};if(Qe.level==="floor"){const ue=I.floors.find(Q=>Q.id===Qe.floorId);if(ue){const Q=I.buildings.find(Xe=>Xe.id===ue.buildingId),Fe=Q?I.projects.find(Xe=>Xe.id===Q.projectId):void 0;return{scope:{level:"floor",projectId:Fe?.id??Qe.projectId,buildingId:Q?.id??Qe.buildingId,floorId:ue.id},scopeId:ue.id,scopeLabel:[Fe?.name,Q?.name,ue.name].filter(Boolean).join(" / "),floorIds:[ue.id]}}return x()}if(v)return x();if(Qe.level==="building"){const ue=I.buildings.find(Q=>Q.id===Qe.buildingId);if(ue){const Q=I.projects.find(Fe=>Fe.id===ue.projectId);return{scope:{level:"building",projectId:Q?.id??Qe.projectId,buildingId:ue.id},scopeId:ue.id,scopeLabel:[Q?.name,`${ue.name}（整栋）`].filter(Boolean).join(" / "),floorIds:I.floors.filter(Fe=>Fe.buildingId===ue.id).map(Fe=>Fe.id)}}return x()}if(Qe.level==="project"){const ue=I.projects.find(Q=>Q.id===Qe.projectId);if(ue){const Q=new Set(I.buildings.filter(Fe=>Fe.projectId===ue.id).map(Fe=>Fe.id));return{scope:{level:"project",projectId:ue.id},scopeId:ue.id,scopeLabel:`${ue.name}（全园区）`,floorIds:I.floors.filter(Fe=>Q.has(Fe.buildingId)).map(Fe=>Fe.id)}}return x()}const q=I.projects[0],X=new Set(I.buildings.filter(ue=>ue.projectId===q.id).map(ue=>ue.id));return{scope:{level:"project",projectId:q.id},scopeId:q.id,scopeLabel:`${q.name}（全园区）`,floorIds:I.floors.filter(ue=>X.has(ue.buildingId)).map(ue=>ue.id)}}const ae=B(ka());let te=ae.scope,A=!1,ee="",Se=ae.scopeId,ye=ae.scopeLabel,O=ae.floorIds,be="chart",me=!c,we="breakdown",xe=!1,ze=null,Te=null,Ae=0,Me=0,de=!1,E="",k=[];const W=new Map;let K=[];const he=new Set,De=new Set;let Ne=[];function Y(Qe){if(W.clear(),K=[],c){he.clear(),De.clear(),Ne=[];return}k.forEach((re,ge)=>{const x=el(re,ge);W.set(re.id,x),K.push(...x)}),he.clear(),De.clear();const Le=[];if(Qe&&u?u.split(",").forEach(re=>{K.some(ge=>ge.id===re)&&Le.push(re)}):Qe&&r&&W.has(r)&&(W.get(r)??[]).slice(0,2).forEach(re=>Le.push(re.id)),!Le.length){const re=k.find(q=>q.category==="hvac"),ge=k.find(q=>q.category==="sensor"),x=k.find(q=>q.category==="lighting");re&&(W.get(re.id)??[]).slice(0,2).forEach(q=>Le.push(q.id)),ge&&(W.get(ge.id)??[]).slice(0,1).forEach(q=>Le.push(q.id)),x&&(W.get(x.id)??[]).slice(0,1).forEach(q=>Le.push(q.id)),Le.length||K.slice(0,3).forEach(q=>Le.push(q.id))}Le.forEach(re=>he.add(re)),k.filter((re,ge)=>ge<2||(W.get(re.id)??[]).some(x=>he.has(x.id))).forEach(re=>De.add(re.id)),Ne=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:K.filter(re=>re.pointKey==="temp"||re.pointKey==="setpoint"||re.pointKey==="co2").slice(0,4).map(re=>re.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:K.filter(re=>re.pointKey==="dimming"||re.pointKey==="power").slice(0,4).map(re=>re.id),mode:"grouped",interval:"15m"}]}async function se(Qe){const Le=++Me,re=[...O],ge=await Promise.all(re.map(x=>t.getFloorDevices(x).catch(()=>[])));Le===Me&&(k=ge.flat(),Y(Qe))}await se(!0);let V=y==="shared"||y==="grouped"?y:"grouped",z=f==="15m"||f==="1h"||f==="1d"?f:"1h",N=!1,fe="";function Be(){return b==="custom"&&!c?"30d":b==="custom"?"7d":b}async function lt(){const Qe=++Ae,Le=Se,re=ye;if(!Le){ze=null,Te=null,de=!1,E="",$e();return}const ge=m==="timeseries"?"energy":m,x=Be();de=!0,E="",$e();try{const q=await t.getAnalysisReport(ge,x,Le);if(Qe!==Ae)return;if(q?.scopeId!==Le||q.category!==ge||q.range!==x)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");ze=q,Te={scopeId:Le,scopeLabel:re,category:ge,range:x},de=!1,$e()}catch(q){if(Qe!==Ae)return;ze=null,Te=null,de=!1,E=q instanceof Error?q.message:String(q),$e()}}function $e(){if(!Se){e.innerHTML=`
        <div class="pacom-shell">
          <header class="pacom-header">
            <div class="pacom-header-top">
              <div class="pacom-title-group">
                <h1 class="pacom-title">数据分析</h1>
                ${sa({tree:I,session:a,scope:te,isOpen:A,searchKeyword:ee})}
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
      `;return}const Qe=m==="timeseries",Le=m==="timeseries"?"energy":m,re=Be(),ge=!!(!de&&!E&&ze&&Te&&Te.scopeId===Se&&Te.category===Le&&Te.range===re),x=Sn.find(R=>R.id===Le)??Sn[0],q=ge?ze:null,X=te.level==="floor"?te.floorId:null,ue=X?I.floors.find(R=>R.id===X):I.floors.find(R=>O.includes(R.id)&&!!R.plan?.imageUrl),Q=q?q.zoneBreakdown.filter(R=>R.status==="warning"):[],Fe=Ys[Le],Xe=q?Math.max(...q.zoneBreakdown.map(R=>R.value),1):1,Ve=K.filter(R=>he.has(R.id)),_=Qe?!c&&!de&&Ve.length>0:ge;e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">数据分析</h1>
              ${sa({tree:I,session:a,scope:te,isOpen:A,searchKeyword:ee})}
            </div>
            <div class="pacom-header-meta" style="flex-wrap:nowrap; flex-shrink:0;">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${b==="today"?"selected":""}>今日</option>
                <option value="7d" ${b==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${b==="30d"?"selected":""}>近 30 天</option>
                ${c?"":`<option value="custom" ${b==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${_?"":"disabled"}>导出 CSV</button>
              ${Qe?"":`<button class="pacom-btn ${xe?"pacom-btn--primary":""}" data-toggle-canvas="1">${xe?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Sn.map(R=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m===R.id}" data-cat="${R.id}">${R.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${b==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${n(S)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${n(w)}" data-custom-end />
                </div>
              </div>`:""}
        </header>

        ${Qe?c?`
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
                    <span class="pacom-row-sub">已选 ${Ve.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ne.map(R=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${n(R.id)}">${ce("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${n(R.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${k.map(R=>{const g=W.get(R.id)??[],D=De.has(R.id),Z=g.filter(pe=>he.has(pe.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${n(R.id)}" style="cursor:pointer; justify-content:space-between;" title="${n(R.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${D?"0deg":"-90deg"}); opacity:0.65;">${Ks}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${n(R.name)}</div>
                                <div class="pacom-row-sub">${g.length} 个测点 ｜ ${R.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${D?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${g.map(pe=>{const et=he.has(pe.id),We=pa[pe.colorIdx%pa.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${et?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${n(pe.id)}" data-ts-point="${n(pe.id)}" ${et?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${We};"></span>
                                            <span style="color:var(--pacom-text-primary);">${n(pe.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${n(pe.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(fe)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${ce("clock",12)} 排程(S) ｜ ${ce("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${N}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${z==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${z==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${z==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${V==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${V==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${al(Ve,V,N)}
              </div>
            </div>`:E?`
              <div class="pacom-content-page" style="padding:24px 4px;">
                <div class="pacom-alert-banner">分析报表加载失败：${n(E)}</div>
              </div>`:q?`
            <div class="pacom-content-page" style="padding:6px 4px 28px;">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${q.kpis.map(R=>{const g=Js(R.value,R.unit);return`
                      <div class="pacom-kpi-cell" title="${n(g.title)}">
                        <span class="pacom-kpi-label">${n(R.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${n(g.value)}</span>
                          ${g.unit?`<span class="pacom-kpi-unit">${n(g.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${n(R.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${n(x?.label??"趋势")}趋势（${n(q.unit)}）</h2>
                    ${c?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${n(ye)} ｜ 更新于 ${n(q.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${c?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${me}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${be==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${be==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${Q.length>0?`关注：${Q.map(R=>n(R.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:c?"":`${n(x?.desc??"空间运行洞察")} ｜ ${n(Fe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${be==="chart"?q.series.length?Qs(q,me&&!c):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${n(q.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${q.series.map(R=>{const g=typeof R.baseline=="number"&&R.value>R.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${n(R.label)}</strong></td>
                                    <td>${R.value.toLocaleString("en-US")}</td>
                                    <td>${R.baseline!==void 0?R.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${R.baseline===void 0?"pacom-badge--neutral":g?"pacom-badge--warning":"pacom-badge--online"}">${R.baseline===void 0?"无基线":g?"超基线":"正常"}</span></td>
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
                          ${q.zoneBreakdown.map(R=>{const g=Math.max(0,Math.round(R.value/Xe*100));return`
                                <tr>
                                  <td style="font-weight:500;">${n(R.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${g}%; height:100%; border-radius:999px; background:${R.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${R.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${n(R.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${R.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${R.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${xe?`${n(ue?.name??"当前范围")} 空间对照预览`:c?"报表范围":Le==="energy"&&we==="load"?"峰谷负荷分布（Load Profile）":Fe.title}</h2>
                    ${!c&&!xe&&Le==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${we==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${we==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${xe?"与首页状态独立":c?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${xe?ue?.plan?.imageUrl?`<img class="pacom-plan-img" src="${n(ue.plan.imageUrl)}" alt="${n(ue.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':c?`<strong>${n(ye)}</strong><span class="pacom-row-sub">已返回 ${q.series.length} 个统计时段、${q.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Le==="environment"?`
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
                        ${(Le==="energy"&&we==="load"?Xs:Fe.items).map(R=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${R.name}</span>
                                <span class="pacom-row-sub">${R.detail} ｜ <strong style="color:var(--pacom-text-primary);">${R.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,R.pct)}%; height:100%; border-radius:999px; background:${R.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page" style="padding:24px 4px;">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${n(ye)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
      </div>
    `,Ua(e,{onToggle:()=>{A=!A,$e(),A&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:R=>{ee=R,$e();const g=e.querySelector("[data-global-space-search]");g&&(g.focus(),g.setSelectionRange(R.length,R.length))},onPick:R=>{const g=B(R);te=g.scope,Se=g.scopeId,ye=g.scopeLabel,O=g.floorIds,A=!1,Te=null,se(!1),lt()}}),e.querySelectorAll("[data-cat]").forEach(R=>{R.addEventListener("click",()=>{m=R.dataset.cat??"energy",fe="",m==="timeseries"?$e():lt()})}),e.querySelector("[data-range-select]")?.addEventListener("change",R=>{b=R.currentTarget.value??"7d",lt()}),e.querySelector("[data-custom-start]")?.addEventListener("change",R=>{S=R.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",R=>{w=R.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(R=>{R.addEventListener("click",()=>{be=R.dataset.chartMode??"chart",$e()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{me=!me,$e()}),e.querySelectorAll("[data-energy-right]").forEach(R=>{R.addEventListener("click",()=>{we=R.dataset.energyRight??"breakdown",$e()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Qe?!c&&!de&&Ve.length>0&&ol(Ve):ge&&q&&nl(q)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{xe=!xe,$e()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(R=>{R.addEventListener("click",()=>{const g=R.dataset.tsExpand;g&&(De.has(g)?De.delete(g):De.add(g),$e())})}),e.querySelectorAll("[data-ts-point]").forEach(R=>{R.addEventListener("change",()=>{const g=R.dataset.tsPoint;g&&(R.checked?he.add(g):he.delete(g),fe="",$e())})}),e.querySelectorAll("[data-ts-mode]").forEach(R=>{R.addEventListener("click",()=>{V=R.dataset.tsMode??"grouped",$e()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",R=>{z=R.currentTarget.value??"1h",$e()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{N=!N,$e()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const g=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(he).join(","))}&mode=${V}&interval=${z}`,D=`${window.location.origin}${window.location.pathname}${g}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(D).catch(()=>{}),window.history.replaceState(null,"",g),fe=`已复制分享链接（含 ${he.size} 个测点、${V==="grouped"?"按单位分组":"单图叠合"}、${z} 粒度）。`,$e()}),e.querySelectorAll("[data-load-fav]").forEach(R=>{R.addEventListener("click",()=>{const g=Ne.find(D=>D.id===R.dataset.loadFav);g&&(he.clear(),g.pointIds.forEach(D=>{he.add(D);const Z=D.split(":")[0];Z&&De.add(Z)}),V=g.mode,z=g.interval,fe=`已加载收藏视图「${g.name}」。`,$e())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(he.size===0)return;const R=`自定义对比 #${Ne.length+1}（${he.size} 测点）`;Ne.push({id:`fav-${Date.now()}`,name:R,pointIds:Array.from(he),mode:V,interval:z}),fe=`已保存当前时序配置为「${R}」。`,$e()})}await lt()}function Xo(e){return e.connectivity==="unknown"||!e.hardwareBinding&&e.connectivity!=="offline"}function Jo(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const s=e.listStatusFilter;if((s==="online"||s==="offline")&&a.connectivity!==s||s==="waiting"&&!Xo(a)||s==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const o=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),o?.protocol,o?.networkAddress,o?.portOrChannel].some(d=>d?.toLowerCase().includes(t))})}function ll(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const s=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(u=>[u.targetId,u])).size!==t.results.length||t.results.some(u=>!s.includes(u.targetId)||!Number.isFinite(Date.parse(u.recordedAt))||!["queued","confirmed","failed"].includes(u.status)))throw new Error("回执目标或时间无效");const d=t.results.filter(u=>u.status==="confirmed").length,r=t.results.filter(u=>u.status==="failed").length;return{confirmed:d,failed:r,waiting:s.length-d-r,total:s.length}}function Qo(e,t){const a=new Set(t.map(r=>r.id)),s=new Map;let o=0;for(const{matchedFloorId:r}of e)!r||!a.has(r)?o++:s.set(r,(s.get(r)??0)+1);const d=new Set([...s].filter(([,r])=>r>1).map(([r])=>r));return{ready:e.length>0&&!o&&!d.size&&e.every(r=>!r.file.type||r.file.type.startsWith("image/")),counts:s,duplicates:d,missing:o}}function Da(e,t,a){return e.filter(s=>!a.allowedProjectIds.includes(s.projectId)||s.buildingId&&!a.allowedBuildingIds.includes(s.buildingId)||s.floorId&&!a.allowedFloorIds.includes(s.floorId)?!1:t.level==="all-projects"?!0:s.projectId!==t.projectId?!1:t.level==="project"?!0:s.buildingId===t.buildingId&&(t.level==="building"||s.floorId===t.floorId))}function Bn(e){return e.status==="degraded"||e.status==="disconnected"}function il(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),s=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===s||a[0]?.toUpperCase().endsWith(s)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function ra(e,t,a=""){if(t?.level==="all-projects"&&e.projects.length>1)return t;const s=t&&t.level!=="all-projects"?t.projectId:a,o=e.projects.find(d=>d.id===s)??e.projects.find(d=>d.id===a)??e.projects[0];if(!o)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const d=e.buildings.find(r=>r.id===t.buildingId&&r.projectId===t.projectId&&r.projectId===o.id);if(d)return t.level==="floor"&&e.floors.some(r=>r.id===t.floorId&&r.buildingId===d.id)?t:{level:"building",projectId:o.id,buildingId:d.id}}return{level:"project",projectId:o.id}}function Rn(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function ua(e,t,a=!1){const s=e.floors.find(r=>r.id===t);if(!s)return"";const o=e.buildings.find(r=>r.id===s.buildingId),d=a&&e.projects.find(r=>r.id===o?.projectId);return[d&&d.name,o?.name,s.name].filter(Boolean).join(" / ")}function es(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(s=>s.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function rl(e,t){const a=t==="device"?"新增设备":"新建分组",s=Rn(e.tree,e.viewScope).map(o=>{const d=e.sortedBuildingFloors(o.id).reverse();return d.length?`<optgroup label="${n(es(e,o))}">
      ${d.map(r=>`<option value="${n(r.id)}">${n(o.name+" / "+r.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${ce("x",16)}</button>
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
  </dialog>`}function cl(e,t){const a=Rn(e.tree,e.viewScope),s=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function o(d){const r=e.buildingDevicesByFloor.get(d.id)??[];if(e.activeNav==="device_groups"){const u=t.get(d.id);return u===void 0?"分组信息未提供":`${u} 个分组`}if(e.activeNav==="device_network"){const u=r.filter(y=>y.category==="gateway").length;return r.length?`${u} 网关 · ${r.length-u} 末端`:"暂无设备"}return d.plan?r.length?`${r.filter(u=>u.planPoint).length} / ${r.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${s}</p>
    ${a.map(d=>{const r=e.sortedBuildingFloors(d.id).reverse();return`<section class="dep-directory-building"><header><h4>${n(es(e,d))}</h4><span>${r.length} 个楼层</span></header>
        ${r.length?`<div class="dep-directory-floors">${r.map(u=>{const y=o(u);return`<button type="button" data-deploy-floor="${n(u.id)}" aria-label="${n(ua(e.tree,u.id,!0))}，${n(y)}">
            <strong>${n(u.name)}</strong><small>${n(y)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const dl={};function ts(e,t,a){const s=(o,d)=>`<button type="button" data-rail-scroll="${o}" aria-label="${d}">${ce("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${s("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${e.map(o=>`<button type="button" data-${a}="${n(o.id)}" data-rail-pick aria-label="${n(o.name)}" aria-pressed="${o.id===t}" tabindex="${o.id===t?0:-1}">${n(o.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${s("down","向下滚动楼层")}</nav>`}function pl(e){const t=e.location;if(!t||!Number.isFinite(t.lng)||!Number.isFinite(t.lat)||Math.abs(t.lng)>180||Math.abs(t.lat)>90)return null;const a=t.crs==="GCJ02"?"GCJ02":"WGS84";return`${t.lng.toFixed(6)}, ${t.lat.toFixed(6)} (${a})`}function ul(e,t){const a=e.location;if(!a||!Number.isFinite(a.lng)||!Number.isFinite(a.lat)||Math.abs(a.lng)>180||Math.abs(a.lat)>90)return null;const s=(dl?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!s)return null;const o=a.crs==="GCJ02"?"GCJ02":"WGS84";if(s.includes("{lng}")||s.includes("{lat}"))return s.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(o));const d=s.includes("?")?"&":"?",r=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:o});return`${s}${d}${r}`}function Eo(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const s=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*s}px`,e.style.height="auto",e.dataset.fitReady="true"}function ml(e,t){const a=e.querySelector("[data-spatial-tree]"),s=a?.querySelector(".dep-tree-scene"),o=s?.querySelector("svg.dep-tree-edges"),d=e.querySelector(".dep-floor-workbench"),r=e.querySelector('[data-role="dep-stage"]'),u=e.querySelector(".dep-floor-rail"),y=u?.querySelector(".dep-rail-scroll"),f=Array.from(u?.querySelectorAll("[data-rail-pick]")??[]),m=f.find(ae=>ae.getAttribute("aria-pressed")==="true"),b=u?.querySelector(".dep-rail-slider");if(!s&&!d&&!r&&!u)return()=>{};b&&t.sliderY!==void 0&&(b.style.transition="none",b.style.transform=`translateY(${t.sliderY}px)`,b.getBoundingClientRect(),b.style.transition="");function S(){if(!s||!o)return;s.style.zoom=String(t.projectZoom);const ae=s.querySelector(".dep-tree-root");if(!ae)return;const te=s.getBoundingClientRect(),A=ae.getBoundingClientRect(),ee=t.projectZoom,Se=e.querySelector("[data-tree-zoom-label]");Se&&(Se.textContent=`${Math.round(100*ee)}%`);const ye=Array.from(s.querySelectorAll(".dep-project-building-card")).map(O=>{const be=O.getBoundingClientRect(),me=A.right<be.left,we=((me?A.right:A.left+A.width/2)-te.left)/ee,xe=((me?A.top+A.height/2:A.bottom)-te.top)/ee,ze=((me?be.left:be.left+be.width/2)-te.left)/ee,Te=((me?be.top+be.height/2:be.top)-te.top)/ee;return`<path d="${me?`M${we} ${xe} H${(we+ze)/2} V${Te} H${ze}`:`M${we} ${xe} V${(xe+Te)/2} H${ze} V${Te}`}" class="${O.querySelector("[data-drill-building]")?.dataset.drillBuilding===t.activeBuilding?"is-active":""}"/>`}).join("");o.innerHTML!==ye&&(o.innerHTML=ye)}function w(){if(S(),m&&b&&(t.sliderY=m.offsetTop+(m.offsetHeight-32)/2,b.style.transform=`translateY(${t.sliderY}px)`),d){d.classList.toggle("is-detail-closed",!t.detail);const te=d.querySelector(".dep-fit-area");te&&d.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(A=>Eo(A,te,t.floorZoom))}const ae=r?.querySelector(".pacom-plan-img");ae&&r&&Eo(ae,r)}function $(ae){if(!y)return;const te=y.getBoundingClientRect(),A=ae.getBoundingClientRect();A.top<te.top?y.scrollTop+=A.top-te.top:A.bottom>te.bottom&&(y.scrollTop+=A.bottom-te.bottom)}u?.addEventListener("keydown",ae=>{if(!(ae.target instanceof HTMLButtonElement))return;const te=f.indexOf(ae.target);if(te<0)return;const A={ArrowUp:te-1,ArrowDown:te+1,Home:0,End:f.length-1}[ae.key];if(A===void 0)return;ae.preventDefault();const ee=f[Math.max(0,Math.min(A,f.length-1))];f.forEach(Se=>{Se.tabIndex=Se===ee?0:-1}),ee.focus({preventScroll:!0}),$(ee)}),u?.querySelectorAll("[data-rail-scroll]").forEach(ae=>ae.onclick=()=>y?.scrollBy({top:(ae.dataset.railScroll==="up"?-1:1)*Math.max(44,(y?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(ae=>ae.onclick=()=>{const te=s?"projectZoom":"floorZoom";t[te]=ae.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t[te]+Number(ae.dataset.spatialZoom))*10)/10)),ae.dataset.spatialZoom==="reset"&&a&&a.scrollTo(0,0),w()});const I=d?.querySelector("[data-floor-inspector]"),v=()=>{I&&(I.textContent=t.detail?"收起详情":"展开详情",I.setAttribute("aria-expanded",String(t.detail)))};I&&(I.onclick=()=>{t.detail=!t.detail,v(),w()},v());const c=new ResizeObserver(w);[s,d,d?.querySelector(".dep-fit-area"),r,y].forEach(ae=>{ae&&c.observe(ae)});const B=new MutationObserver(()=>w());return d&&B.observe(d,{childList:!0,subtree:!0}),e.addEventListener("load",w,!0),a?.addEventListener("focusin",ae=>{const te=ae.target.closest(".dep-project-building-card");te&&(t.activeBuilding=te.querySelector("[data-drill-building]")?.dataset.drillBuilding),S()}),w(),m&&$(m),a?.scrollTo(t.scrollLeft??0,t.scrollTop??0),()=>{a&&(t.scrollLeft=a.scrollLeft,t.scrollTop=a.scrollTop),c.disconnect(),B.disconnect(),e.removeEventListener("load",w,!0)}}function as(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${ce("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${ce("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${ce("minus",16)}</button></div>`}function fl(e){return{spatial:!!(e.createProject&&e.upsertBuilding&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!e.saveDeviceParams,deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function Ot(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Qa={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},An={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},on={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ba={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},eo=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],ns=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],to=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],gl=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ma(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&gl.has(e.hardwareBinding.protocol))}function os(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ln(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"||!t?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function In(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(s):s}const Lo={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ao={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},vl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function bl(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function $a(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),s=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(s)||/屋面|屋顶|天面/.test(a))return"RF";const o=s.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(o)return`B${Number(o[1])}`;const d=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(d){const f=/^\d+$/.test(d[1])?Number(d[1]):Lo[d[1]];if(f)return`B${f}`}if(/首层|一层/.test(a))return"1F";const r=s.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const u=s.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(u)return`${Number(u[1])}F`;const y=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(y){const f=/^\d+$/.test(y[1])?Number(y[1]):Lo[y[1]];if(f)return`${f}F`}return null}function ss(e){return new Promise((t,a)=>{const s=new FileReader;s.onload=()=>typeof s.result=="string"?t(s.result):a(new Error("无法读取图片内容")),s.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),s.readAsDataURL(e)})}async function Kn(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const s=await ss(e);return typeof document>"u"?s:new Promise((o,d)=>{const r=new Image;r.onload=()=>{if(!r.naturalWidth||!r.naturalHeight){d(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){o(s);return}try{const u=Math.min(1,t/Math.max(r.naturalWidth||1,r.naturalHeight||1)),y=Math.max(1,Math.round(r.naturalWidth*u)),f=Math.max(1,Math.round(r.naturalHeight*u)),m=document.createElement("canvas");m.width=y,m.height=f;const b=m.getContext("2d");if(!b){o(s);return}b.drawImage(r,0,0,y,f);const S=m.toDataURL("image/webp",a);o(S.length>0&&S.length<s.length?S:s)}catch{o(s)}},r.onerror=()=>d(new Error("图片无法解码，请移除后重新选择文件")),r.src=s})}function Fo(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function ls(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!As(t.devices,e.deviceCount,a)}function hl(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(d=>d.floorId===t.floorId&&d.id!==t.id&&d.status!=="draft"&&d.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const s=e.deliverySnapshotMetaMap[t.id],o=e.floorCurrentSignatures[t.floorId];return!!(s&&s.snapshotSource!=="legacy_missing"&&o&&s.configSignature!==o)}function co(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const s of e.buildingDeliveries){if(s.floorId!==t||s.status==="draft")continue;const o=e.deliverySnapshotMetaMap[s.id];if(o&&o.snapshotSource!=="legacy_missing"&&o.devices.length>0&&o.configSignature===a&&(s.status==="delivered"||!ls(s,o,e.isDemoMode?"demo":"live")))return{batch:s,status:s.status==="delivered"?"delivered":"frozen"}}return null}function Ta(e,t,a){const s=a??e.deliverySnapshotMetaMap[t.id]??null,o=hl(e,t),d=!o&&ls(t,s,e.isDemoMode?"demo":"live"),r=t.status==="draft"&&!!(s?.rejectedAt||s?.rejectReason),u=co(e,t.floorId),y=u?.batch.versionTag??"—";return t.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y}:t.status==="draft"?{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:y}:o?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y}:d?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(s?.configSignature&&e.floorCurrentSignatures[t.floorId]===s.configSignature&&e.session.scope.canReceiveDelivery&&e.session.scope.allowedFloorIds.includes(t.floorId)&&!e.deferredFloorIds.has(t.floorId)),latestEffectiveVersion:y}}function is(e,t,a){const s=a??_a(e,t);if(s.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(s.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const o=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),d=s.deferred?null:co(e,t),r=s.deferred?"本期不纳入":d?.status==="delivered"?"已交付":d?.status==="frozen"?"待签收":s.readyForFormalFreeze?"可正式冻结":s.planAlert?"换图待核对":o.length>0?!s.fttRecord&&!s.syncDirty&&s.placedCount===o.length&&s.boundVerifiedCount===o.length&&s.onlineCount===o.length?"待执行自检":"实施中":"待配置",u=s.deferred?"pacom-badge--neutral":d?.status==="delivered"||s.readyForFormalFreeze?"pacom-badge--online":d?.status==="frozen"?"pacom-badge--accent":o.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:r,cls:u,currentVersionTag:d?.batch.versionTag??"",curDelivery:d}}function _a(e,t){const a=e.tree.floors.find(B=>B.id===t),s=e.floorDeviceLoadState?.[t],o=s?.state??"loaded",d=s?.message,r=o==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],u=e.deferredFloorIds.has(t),y=!!a?.plan,f=r.filter(B=>!!B.planPoint).length,m=r.filter(B=>B.physicalInstalled&&!!B.hardwareBinding).length,b=r.filter(B=>B.connectivity==="online").length,S=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),w=!S||S.dirty||!S.lastSyncedAt,$=e.planChangeAlerts[t]??null,I=Ia(a),v=!w&&!$&&!I?e.floorFttRecords[t]??null:null,c=[];return u||(o==="forbidden"?c.push(d||"无权查看本层设备（403）"):o==="error"?c.push(d||"设备列表加载失败"):(y||c.push("待上传平面底图"),r.length===0&&c.push("本层尚无登记设备"),r.length>0&&f<r.length&&c.push(`未标记 ${r.length-f} 台`),r.length>0&&m<r.length&&c.push(`待绑定或复核 ${r.length-m} 台`),r.length>0&&b<r.length&&c.push(`待入网或离线 ${r.length-b} 台`),w&&c.push("待同步边缘配置"),$&&c.push("换图后待核对点位"),I&&c.push("管理边界待复核"),a&&e.tree.zones.some(B=>B.floorId===t&&Oa(B,a))&&c.push("功能区轮廓待复核"),r.length>0&&!v&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:y,deviceLoadState:o,deviceLoadError:d,deviceCount:r.length,placedCount:f,boundVerifiedCount:m,onlineCount:b,syncDirty:w,planAlert:$,fttRecord:v,deferred:u,blockers:c,readyForFormalFreeze:!u&&o==="loaded"&&r.length>0&&c.length===0}}function yl(e,t){return(e.pointMappings??[]).map(a=>{const s=t.find(r=>r.id===a.deviceId&&r.projectId===e.projectId&&(!e.floorId||r.floorId===e.floorId)),o=s?.telemetry[a.pointKey],d=!!o&&o.value!=null&&Number.isFinite(Date.parse(o.collectedAt));return{deviceId:s?.id??"",deviceName:s?.name??"设备资料不可用",pointName:o?.label??a.pointKey,value:d?`${o.value}${o.unit?" "+o.unit:""}`:"暂无采样",interval:"",lastSeen:d?o.collectedAt:"",quality:d?o.stale?"delayed":"online":"unknown"}})}function Pn(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(o=>$a(o.name)??o.name.toUpperCase())),s=[];for(let o=1;o<=e.aboveFloors;o+=1){const d=`${o}F`;a.has(d)||s.push({kind:"above",level:o,name:d})}for(let o=1;o<=e.belowFloors;o+=1){const d=`B${o}`;a.has(d)||s.push({kind:"below",level:-o,name:d})}return e.hasRoof&&!a.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function Sa(e,t){return`<button type="button" class="dep-info-btn" data-dep-info="${n(t)}" aria-label="${n(e)}" aria-expanded="false">${ce("info",14)}</button>`}function ja(e,t,a="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${ce(a,20)}</div>
      <strong class="dep-empty-title">${e?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${e?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${e&&t?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function rs(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(d=>[d.id,d])),s=new Set(t.map(d=>d.category==="gateway"?d.id:d.hardwareBinding?.gatewayId??"")),o=d=>{const r=ln(d.connectivity,!!d.hardwareBinding),u=d.hardwareBinding,y=[e.tree.projects.find(f=>f.id===d.projectId)?.name,e.tree.buildings.find(f=>f.id===d.buildingId)?.name,e.tree.floors.find(f=>f.id===d.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${n(d.id)}"><strong>${n(d.name)}</strong>${d.category==="gateway"?`<small>${n(y)}</small>`:""}<span>${n(e.getZoneLabel(d.logicalZoneId))} · ${n(r.label)}</span><small>${n(u?[u.protocol.toUpperCase(),u.networkAddress,u.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...s].map(d=>{const r=a.get(d),u=t.filter(y=>y.category!=="gateway"&&(y.hardwareBinding?.gatewayId??"")===d);return`<div class="dep-graph-branch"><div class="dep-graph-root">${r?o(r):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${u.map(y=>`<li data-binding-to="${n(y.id)}" class="${y.connectivity==="offline"?"is-offline":""}">${o(y)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Tn(e,t,a,s){return`<div class="dep-review-switch" role="group" aria-label="${n(e)}">${a.map(([o,d])=>`<button type="button" data-${t}="${n(o)}" aria-pressed="${o===s}">${n(d)}</button>`).join("")}</div>`}function Mo(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function $l(e){const{tree:t,canEdit:a,caps:s,viewScope:o}=e;if(!t.projects.length)return ja(a,s.spatial,"plug");const d=Da(e.connections,o,e.session.scope),r=o.level==="all-projects"?t.projects.length:1,u=r-e.unreadConnectionProjects,y=e.unreadConnectionProjects>0,f=y?`<div class="pacom-alert-banner" role="status">已读取 ${u} / ${r} 个项目的通道。${u?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",m=O=>[t.projects.find(be=>be.id===O.projectId)?.name,t.buildings.find(be=>be.id===O.buildingId)?.name,t.floors.find(be=>be.id===O.floorId)?.name].filter(Boolean).join(" / "),b=O=>n(il(O,o.level==="floor"?t.floors.find(be=>be.id===O.floorId)?.name:void 0)),S=e.connSearch.trim().toLowerCase(),w=d.filter(O=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Bn(O):e.connStatusFilter===O.status))&&[O.name,O.protocol,O.endpoint,m(O)].some(be=>be.toLowerCase().includes(S))),$=d.filter(Bn),I=w.find(O=>O.id===e.expandedConnId),v=[...e.buildingDevicesByFloor.values()].flat(),c=Mo(a,s.manageConnections,"接入服务尚未提供编辑能力"),B=Mo(a,e.canDiagnose,"诊断服务尚未接通"),ae=O=>{const be=yl(O,v);return be.length?be.map(me=>`<div class="pacom-setting-row"><div><strong>${n(me.pointName)}</strong><div>${n(me.deviceName)} · ${n(me.value)} · ${n(me.lastSeen||"暂无采样时间")}${me.quality==="delayed"?" · 过期":""}</div></div>${me.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${n(me.deviceId)}" data-conn-jump-floor="${n(v.find(we=>we.id===me.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},te=O=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${n(O.id)}" ${B}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${n(O.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===O.id}">更多</button>${e.connMenuOpenId===O.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${n(O.id)}" data-endpoint-val="${n(O.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${n(O.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${n(O.id)}" ${c}>删除</button></div>`:""}</div>`,A=O=>`<span class="pacom-badge ${An[O.status]?.cls}">${An[O.status]?.label??"未知"}</span>`,ee=O=>d.reduce((be,me)=>be+me[O],0),Se=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${w.map(O=>`<tr><td><strong>${b(O)}</strong>${o.level!=="floor"?`<small>${n(m(O))}</small>`:""}</td><td>${n(O.protocol.toUpperCase())}</td><td>${n(O.endpoint)}</td><td>${O.collectedPoints} 采集 / ${O.calculatedPoints} 计算</td><td>${A(O)}</td><td><button class="pacom-btn" data-expand-conn="${n(O.id)}" aria-expanded="${I?.id===O.id}">点位</button>${te(O)}</td></tr>${I?.id===O.id?`<tr class="pacom-table-detail-row"><td colspan="6">${ae(O)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ye=`<div class="dep-review-split"><div class="dep-connection-graph">${w.map(O=>{const be=v.find(me=>me.id===O.gatewayId);return`<div class="dep-channel-path" data-channel="${n(O.id)}" data-state="${n(O.status)}"><span class="dep-graph-node ${be?"":"is-unknown"}">${n(be?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${n(O.id)}" aria-pressed="${I?.id===O.id}"><strong>${b(O)}</strong><small>${n(O.protocol.toUpperCase())} · ${n(O.endpoint)}</small>${A(O)}</button><i></i><span class="dep-graph-node ${O.pointMappings?.length?"":"is-unknown"}">${O.pointMappings?.length?`已映射 ${O.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${I?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${n(I.id)}" aria-label="关闭通道详情">×</button><h3>${b(I)}</h3><p>${n(m(I))}</p><p>端点　${n(I.endpoint)}</p><p>最近心跳　${n(I.lastHeartbeatAt||"暂无记录")}</p>${ae(I)}${te(I)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${f}<div class="dep-summary-strip"><span>通道连通 <b>${u?`${d.filter(O=>O.status==="connected").length} / ${d.length}`:"未知"}</b></span><span>登记采集点 <b>${u?ee("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${u?ee("calculatedPoints"):"未知"}</b></span></div>
    ${$.length?`<div class="dep-issue-line">${$.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${n($[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Tn("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${n(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(O=>`<option value="${O}" ${e.connStatusFilter===O?"selected":""}>${O==="attention"?"异常（降级或断开）":An[O]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${w.length?e.connViewMode==="list"?Se:ye:`<div class="pacom-empty-state">${u?y?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function za(e){const t=e.viewScope;return Rn(e.tree,t).flatMap(s=>e.sortedBuildingFloors(s.id).slice().reverse()).filter(s=>e.session.scope.allowedFloorIds.includes(s.id)&&(t.level!=="floor"||s.id===t.floorId))}function Co(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function wl(e){const{tree:t,canEdit:a,caps:s}=e;if(t.projects.length===0)return ja(a,s.spatial,"clipboard-check");const o=za(e),d=E=>ua(t,E,e.viewScope.level==="all-projects"),r=e.buildingDeliveries.filter(E=>o.some(k=>k.id===E.floorId)),u=new Map(o.map(E=>[E.id,_a(e,E.id)])),y=o.filter(E=>!u.get(E.id)?.deferred),f=o.length-y.length,m=y.filter(E=>!!E.plan).length,b=y.filter(E=>u.get(E.id)?.deviceLoadState==="loaded"),S=y.length-b.length,w=b.flatMap(E=>e.buildingDevicesByFloor.get(E.id)??[]),$=w.filter(E=>!!E.planPoint).length,I=w.filter(E=>E.connectivity==="online").length,v=w.filter(E=>E.physicalInstalled&&!!E.hardwareBinding).length,c=b.filter(E=>u.get(E.id)?.deviceCount),B=c.filter(E=>e.edgeSyncByFloor[E.id]?.lastSyncedAt&&!e.edgeSyncByFloor[E.id]?.dirty).length,ae=c.filter(E=>!!u.get(E.id)?.fttRecord).length,te=b.filter(E=>!u.get(E.id)?.deviceCount),A=`${c.length} 层已有登记设备 · ${te.length} 层待登记`,ee=S?[b.length?`已读 ${b.length} 层中，${A}`:"设备登记状态待核实",`${S} 层读取失败/无权`].join(" · "):A,Se=new Map(o.map(E=>[E.id,is(e,E.id,u.get(E.id))])),ye=y.filter(E=>Se.get(E.id)?.curDelivery?.status==="delivered").length,O=y.filter(E=>Se.get(E.id)?.curDelivery?.status==="frozen").length,be=y.filter(E=>u.get(E.id)?.readyForFormalFreeze&&!Se.get(E.id)?.curDelivery).length,me=[];be>0&&me.push(`待冻结 ${be} 层`),O>0&&me.push(`待签收 ${O} 层`),ye>0&&me.push(`已交付 ${ye} 层`);const we=e.acceptanceFilter,xe=we==="active"?c:we==="pending"?te:o,ze=[["底图",m,y.length,"层"],["设备标记",$,w.length,"台"],["现场核验",v,w.length,"台"],["设备在线",I,w.length,"台"],["边缘同步",B,c.length,"层"],["全层自检",ae,c.length,"层"],["签收交付",ye,y.length,"层"]],Te=c.flatMap(E=>(e.buildingDevicesByFloor.get(E.id)??[]).flatMap(k=>{const W=k.planPoint?!k.hardwareBinding||!k.physicalInstalled?"待绑定或复核":k.connectivity!=="online"?"待恢复连接":"":"待标记";return W?[{floor:E,device:k,problem:W}]:[]})),Ae=c.find(E=>!Se.get(E.id)?.curDelivery)??c.find(E=>Se.get(E.id)?.curDelivery?.status==="frozen")??y[0],Me=()=>{if(!Ae)return"";const E=n(Ae.id),k=(De,Ne)=>`<div class="dep-issue-line"><span>下一步 · ${n(d(Ae.id))}</span><button class="pacom-btn pacom-btn--primary" ${Ne}>${n(De)}</button></div>`,W=u.get(Ae.id),K=Se.get(Ae.id)?.curDelivery;if(W.deviceLoadState!=="loaded")return W.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':k("重新读取设备",'data-refresh-dep="1"');if(K?.status==="delivered")return"";if(K)return k("查看交付快照",`data-open-snapshot="${n(K.batch.id)}"`);if(!a)return"";if(!W.hasPlan||W.blockers.some(De=>De.includes("边界")||De.includes("轮廓")))return k("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${E}"`);if(W.planAlert)return k("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`);const he=Te.find(De=>De.floor.id===Ae.id);return he?k(`处理 ${he.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${E}" data-matrix-device="${n(he.device.id)}"`):W.deviceCount?W.syncDirty?k("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${E}"`):!W.fttRecord&&e.canDiagnose?k("执行全层自检",`data-floor-ftt="${E}"`):W.readyForFormalFreeze?k("冻结本层基线",`data-open-freeze-floor="${E}"`):"":k("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${E}"`)},de=e.batchFttResult&&o.some(E=>E.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(o.map(E=>E.buildingId)).size} 栋楼宇 · ${o.length} 个楼层</span>${Tn("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${y.length} 层 · 暂缓 ${f} 层 · ${ee}</p>
    <div class="dep-progress-steps">${ze.map(([E,k,W,K])=>{const he=S>0&&E!=="底图",De=he?b.length&&W&&E!=="签收交付"?`已读 ${k} / ${W} ${K} · 部分楼层未读取`:"数据未读全":W?`${k} / ${W} ${K}`:"不适用";return`<div><span>${E}</span><strong>${De}</strong>${W&&!he?`<progress aria-label="${E}" value="${k}" max="${W}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Me():""}
    ${Te.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Te.length} 台</span></h3>${Te.map(({floor:E,device:k,problem:W})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${n(E.id)}" data-matrix-device="${n(k.id)}"><strong>${n(k.name)}</strong><span>${n(d(E.id))} · ${W}</span>${ce("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${de?`<div class="pacom-banner ${de.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${n(de.floorName)} ｜ ${de.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${de.passed}/${de.total} 台${de.failedNames.length?` ｜ 异常：${n(de.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${ce("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${me.length>0?`当前验收进展：${me.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",o.length],["active","已登记设备",c.length],["pending","待登记设备",te.length]].map(([E,k,W])=>{const K=E==="all"||!S?W:b.length?`已读 ${W}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${we===E}" id="dep-accept-tab-${E}" aria-controls="dep-accept-floor-panel" data-acc-filter="${E}">${k} ${K}</button>`}).join("")}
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
                  ${xe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${S&&we!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:xe.map(E=>{const k=e.buildingDevicesByFloor.get(E.id)??[],W=t.zones.filter(fe=>fe.floorId===E.id),K=u.get(E.id),he=k.some(fe=>fe.connectivity!=="online"&&!ma(fe)),De=he?"device_list":"device_network",Ne=Se.get(E.id),Y=Ne.curDelivery,se=e.buildingDeliveries.find(fe=>fe.floorId===E.id&&fe.status!=="draft"),V=Ne.label,z=Ne.cls,N=s.deferredFloors&&!Y;return`
                              <tr style="${K.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${n(d(E.id))}</strong>
                                    <span class="pacom-row-sub">${E.areaSqm?`${E.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Ne.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${n(Ne.currentVersionTag)}</div>`:se?`<div class="pacom-row-sub dep-nowrap">历史 ${n(se.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${n(E.id)}">
                                    <span class="pacom-dot ${K.planAlert?"pacom-dot--warning":K.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${K.planAlert?"换图待核对":K.hasPlan?`已传图 ｜ ${W.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${K.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${n(E.id)}">
                                        <span class="pacom-dot ${k.length>0&&K.placedCount===k.length&&!K.planAlert?"pacom-dot--online":k.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${k.length>0?`${K.placedCount}/${k.length}`:a?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${k.length?"":"disabled"} data-matrix-nav="${De}" data-matrix-floor="${n(E.id)}" ${he?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${k.length>0&&K.onlineCount===k.length?"pacom-dot--online":k.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${k.length>0?`${K.onlineCount}/${k.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${k.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${n(E.id)}">
                                        <span class="pacom-dot ${k.length>0&&K.boundVerifiedCount===k.length?"pacom-dot--online":k.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${k.length>0?`${K.boundVerifiedCount}/${k.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${z}" title="${n(K.blockers.join("；"))}">${V}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${N?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${n(E.id)}" data-defer-next="${K.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${K.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!K.deferred&&k.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${n(E.id)}" ${!a||!e.canDiagnose||K.blockers.some(fe=>!fe.includes("FTT"))?`disabled title="${n(K.blockers.filter(fe=>!fe.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Y?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(Y.batch.id)}">查看交付</button>`:Y?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${n(Y.batch.id)}">${Ta(e,Y.batch).canSignOff&&s.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${n(E.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${K.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Sa("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${r.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':r.map(E=>{const k=d(E.floorId),W=Ta(e,E),K=e.deliverySnapshotMetaMap[E.id];return`
                          <tr style="${W.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${n(E.versionTag)}</div>

                            </td>
                            <td>${n(k)}</td>
                            <td><strong>${E.verifiedCount}</strong> / ${E.deviceCount} 台</td>
                            <td>
                              <div>${n(E.frozenBy)}${W.isRejected&&K?.rejectedBy?` → ${n(K.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${n(E.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${W.badgeCls}">${W.badgeLabel}</span><div class="pacom-row-sub">${W.actionLabel} · ${n(W.validityLabel)}</div>${E.status==="frozen"&&(W.missingEvidence||W.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${W.canSignOff&&s.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${n(E.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${n(E.id)}">${E.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ao(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(o=>o.name==="name"||o.name.startsWith("data-"))??[...t.attributes].find(o=>["id","aria-label","type"].includes(o.name));if(!a)return;const s=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:s,index:[...e.querySelectorAll(s)].indexOf(t)}}function Yn(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}const xl='button[role="tab"]:not(:disabled)';function Sl(e){for(const t of e.querySelectorAll('[role="tablist"]')){const a=[...t.querySelectorAll(xl)],s=d=>a.forEach(r=>{r.tabIndex=r===d?0:-1}),o=a.find(d=>d.getAttribute("aria-selected")==="true")??a[0];s(o),t.addEventListener("focusout",d=>{(!(d.relatedTarget instanceof Node)||!t.contains(d.relatedTarget))&&s(o)}),t.addEventListener("keydown",d=>{const r=a.indexOf(d.target);if(r<0||d.altKey||d.ctrlKey||d.metaKey)return;let u;switch(d.key){case"ArrowLeft":u=(r+a.length-1)%a.length;break;case"ArrowRight":u=(r+1)%a.length;break;case"Home":u=0;break;case"End":u=a.length-1;break;default:return}d.preventDefault(),s(a[u]),a[u]?.focus()})}}function Il(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],s=o=>o?.getAttribute("aria-label")??"";return function(){const d=a().filter(S=>S.open),r=d.at(-1),u=document.activeElement,y=Ao(r??e,u),f=u?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),m=u?.closest("[popover]")?.id,b=m?Ao(e,e.querySelector(`[popovertarget="${CSS.escape(m)}"]`)):void 0;return function(){if(!e.isConnected)return;const w=a(),$=w.at(-1),I=r&&!w.some(c=>s(c)===s(r)),v=I?t.get(s(r)):void 0;for(const c of d)w.some(B=>s(B)===s(c))||t.delete(s(c));$&&!d.some(c=>s(c)===s($))&&t.set(s($),b??y);for(const c of w)d.some(B=>s(B)===s(c))&&c.setAttribute("data-redrawn",""),c.showModal();if($){if(I&&Yn($,v)||s($)===s(r)&&Yn($,y))return;($.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??$.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else I?Yn(e,v)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):f&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(f)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function kl(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const s=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(r=>r.tabIndex>=0&&!r.matches(":disabled")&&r.getClientRects().length&&getComputedStyle(r).visibility==="visible"),o=s[0],d=s.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?o:d))&&(e.preventDefault(),(e.shiftKey?d:o)?.focus())}function Ra(e,t){return e==="roof"?{kind:e,level:Ct.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function qo(e){if(e==="RF")return Ra("roof",Ct.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),s=t??a;if(!s)return null;const o=Number(s[1]),d=t?"above":"below";return!Number.isSafeInteger(o)||o<1||o>Ct[d]?null:Ra(d,o)}function zn(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),s=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Ct.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Ct.above} 的整数；仅管理地下楼层时填 0。`};if(s&&(!/^\d+$/.test(s)||Number(s)>Ct.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Ct.below} 的整数，未填写表示无地下楼层。`};for(let o=1;o<=Number(a);o+=1)t.push(Ra("above",o));for(let o=1;o<=Number(s);o+=1)t.push(Ra("below",o));if(e.hasRoof&&t.push(Ra("roof",Ct.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const o=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(o.length>Ct.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ct.total} 个楼层。`};const d=new Set;for(const r of o){const u=r.split("-"),y=qo(u[0]??""),f=u.length===2?qo(u[1]??""):null;if(!y||u.length>2||u.length===2&&(!f||y.kind!==f.kind||y.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${r}”不是有效楼层。支持 1F–${Ct.above}F、B1–B${Ct.below}、RF；范围请使用同类楼层，如 7F-9F。`};const m=[];if(f){const b=Math.min(Math.abs(y.level),Math.abs(f.level)),S=Math.max(Math.abs(y.level),Math.abs(f.level));for(let w=b;w<=S;w+=1)m.push(Ra(y.kind,w))}else m.push(y);for(const b of m){if(d.has(b.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${b.name} 重复，请删除重复项或重叠范围。`};d.add(b.name),t.push(b)}if(t.length>Ct.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Ct.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,s)=>a.level-s.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function ca(e){return e?`<div class="dep-modal-error" role="alert">${n(e)}</div>`:""}function kn(e,t,a,s){const o=e==="project",d=o?"项目封面图":"楼宇外观 / 白模图",r=o?"项目封面预览":"楼宇外观预览",u=o?t?"projCoverUpload":"newProjCover":t?"bldImgUpload":"newBldImg",y=t?o?"更换封面":"替换图片":a?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${e}" data-object-preview>
      ${a?`<img src="${n(a)}" alt="${r}" />`:ce(o?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${d}${t?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${y}</span>
      <input name="${u}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${e}" aria-label="${y}，${d}" ${s?"":"disabled"} />
    </label>
  </div>`}function Do(e=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${e?"checked":""} /><span></span></label>`}function no(e,t){if(!e.canEdit||!e.caps.spatial)return"当前账户没有删除权限。";if(e.session.scope.allowedZoneIds?.length)return"仅有部分功能区权限，无法删除整个对象。";const a=t.flatMap(o=>e.buildingDevicesByFloor.get(o)??[]);return t.some(o=>e.floorDeviceLoadState?.[o]?.state!=="loaded"||!e.buildingDevicesByFloor.has(o))?"楼层设备清单不完整，暂时无法核实删除条件。":Bs(a)}function Bo(e,t,a){const s=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub">${n(a||"删除后将同时移除所属空间配置，无法撤销。")}</p></div>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${n(t)}" aria-describedby="dep-delete-reason-${e}" ${a?"disabled":""}>删除${s}</button>
  </section>`}function cs(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=zn(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${n(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${n(t.error)}</span>`}const zo=new WeakSet;function jl(e){if(!e.matches("[data-create-bld]")||zo.has(e))return;zo.add(e);const t=o=>e.querySelector(`[name="${o}"]`)?.value??"",a=()=>{const o=e.querySelector('[name="bFloorMode"]:checked')?.value,d=o==="whole"||o==="selected"?o:"",r=e.dataset.floorPlanReadonly==="true",u={floorMode:d,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(b=>{const S=b.dataset.projectFloorPanel===d;b.hidden=!S,b.querySelectorAll("input").forEach(w=>{w.disabled=r||!S,w.required=S&&(w.name==="bAbove"||w.name==="bSelectedFloors"),w.removeAttribute("aria-invalid")})});const y=zn(u);if(!y.ok&&d){const b={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[y.field];e.querySelector(`[name="${b}"]`)?.setAttribute("aria-invalid","true")}const f=e.querySelector("[data-project-floor-preview]"),m=cs(u);f&&f.innerHTML!==m&&(f.innerHTML=m)},s=o=>{o.target instanceof HTMLInputElement&&o.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",s),e.addEventListener("change",s),a()}function El(e){const{tree:t,canEdit:a,caps:s}=e,o=[];let d="";const r=t.projects.find(f=>f.id===e.activeProjectId)??t.projects[0]??null,u=t.buildings.find(f=>f.id===e.activeBuildingId)??(r?t.buildings.find(f=>f.projectId===r.id):null)??null;if(e.showNewProjectModal){const f=e.projFormDraft;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card dep-object-form" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${kn("project",!1,f?.imageUrl,a&&s.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${n(f?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${n(f?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${n(f?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" placeholder="如：113.3824" value="${n(f?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" placeholder="如：23.0652" value="${n(f?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
            ${Do(f?.confirmed)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showEditProjectModal&&r){const f=e.projFormDraft,m=t.buildings.filter(S=>S.projectId===r.id),b=no(e,m.flatMap(S=>e.sortedBuildingFloors(S.id).map(w=>w.id)));o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${n(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${n(r.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${kn("project",!0,f?.imageUrl??r.imageUrl,a&&s.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${n(f?.name??r.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${n(f?.city??r.city??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${n(f?.address??r.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${n(f?f.lng:r.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${n(f?f.lat:r.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
            ${Do(f?.confirmed)}
            ${Bo("proj",r.id,b)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewBuildingModal&&r){const f=e.bldFormDraft,m={floorMode:f?.floorMode??"",above:f?.above??"",below:f?.below??"",hasRoof:f?.hasRoof??!1,selectedFloors:f?.selectedFloors??""},b=a&&s.createBuilding,S=b?"":"disabled",w=b&&m.floorMode==="whole"?"":"disabled",$=b&&m.floorMode==="selected"?"":"disabled";o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${n(r.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${n(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${kn("building",!1,f?.imageUrl,b)}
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
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ct.above}" step="1" placeholder="填写实际层数" value="${n(m.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${m.floorMode==="whole"?"required":""} ${w} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ct.below}" step="1" placeholder="留空表示无地下楼层" value="${n(m.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${w} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${m.hasRoof?"checked":""} ${w} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${m.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${n(m.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${m.floorMode==="selected"?"required":""} ${$} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${cs(m)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${n(f?.stdFloorArea??"")}" ${S} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const y=e.editingBuildingId?t.buildings.find(f=>f.id===e.editingBuildingId)??null:null;if(y){const f=e.bldFormDraft,m=e.sortedBuildingFloors(y.id),b=y.managedFloorMode==="selected",S=no(e,m.map($=>$.id)),w=Pn(y,m);o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${n(y.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${n(y.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${n(e.modalError)}</div>
            ${kn("building",!0,f?.imageUrl??y.imageUrl,a&&s.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${n(f?.name??y.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${n(f?.area??y.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${b?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Ct.above}" value="${n(f?.above??y.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Ct.below}" value="${n(f?.below??y.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${b?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${f?.hasRoof??y.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<span class="pacom-row-sub">已建 ${m.length} 个楼层，待补齐 ${w.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${m.length} 个楼层</span>`}
            </div>
            ${Bo("building",y.id,S)}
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
      </dialog>`)}if(e.showBatchModal&&u){const f=e.sortedBuildingFloors(u.id),{counts:m,duplicates:b,missing:S,ready:w}=Qo(e.pendingBatchUploads,f),$=m.size,I=b.size>0,v=Array.from(m.keys()).filter(c=>!!f.find(B=>B.id===c)?.plan).length;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${n(e.tree.projects.find(c=>c.id===u.projectId)?.name??"")} / ${n(u.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                      ${e.pendingBatchUploads.map(c=>{const B=!!(c.matchedFloorId&&b.has(c.matchedFloorId)),ae=c.matchedFloorId?!!f.find(te=>te.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${B?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${n(c.file.name)}">${n(c.file.name)}</div>
                              ${B?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':ae?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${n(c.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${n(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${f.map(te=>`<option value="${n(te.id)}" ${c.matchedFloorId===te.id?"selected":""}>${n(te.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!w||e.batchBusy||!a||!s.spatial?"disabled":""}>确认导入（${$} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&u){const f=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(u.id).filter(b=>b.id!==e.copyZoneSourceFloorId);f&&m.length>0&&o.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${n(f.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                ${m.map(b=>{const S=e.copyTargetFloorIds.has(b.id),w=t.zones.filter($=>$.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${S?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${n(b.id)}" data-copy-target-floor="${n(b.id)}" ${S?"checked":""} style="margin:0;" />
                        <span>${n(b.name)}${w>0?` (${w}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                <select class="pacom-select" name="devPreset">${eo.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const f=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(B=>B.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,b=ao[m],S=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],w=new Set(e.groupModal.draftMemberIds),$=m==="mesh_auto"?e.floorDevices.filter(B=>B.category==="gateway"):[],I=new Set($.map(B=>B.id));m==="mesh_auto"&&I.forEach(B=>w.add(B));const v=m==="mesh_auto"?e.floorDevices.filter(B=>ma(B)&&B.category!=="gateway"):e.floorDevices,c=m==="mesh_auto"&&S.includes("灯")&&!v.some(B=>B.category==="lighting"&&w.has(B.id));o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                  ${b.map(B=>`<option value="${B}" ${S===B?"selected":""}>${B}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${$.length>0?n($.map(B=>B.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${$.map(B=>`<input type="hidden" name="gMemberIds" value="${n(B.id)}" />`).join("")}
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
                  ${Sa("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&v.some(B=>B.category==="lighting"||B.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${v.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':v.map(B=>{const ae=w.has(B.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${n(B.id)}" ${ae?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${n(B.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${on[B.category]}</span>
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
      </dialog>`)}if(e.connModal){const f=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(c=>c.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,b=f?.projectId??m?.projectId??"",S=t.buildings.filter(c=>c.projectId===b),w=m?.buildingId??f?.buildingId??"",$=w?e.sortedBuildingFloors(w):[],I=m?.floorId??f?.floorId??"",v=m?.protocol??f?.protocol??"bacnet_ip";o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${f?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${n(f?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${f?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                  ${S.map(c=>`<option value="${n(c.id)}" ${w===c.id?"selected":""}>${n(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${w?"":"disabled"}>
                  <option value="">${w?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${$.map(c=>`<option value="${n(c.id)}" ${I===c.id?"selected":""}>${n(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,B])=>`<option value="${c}" ${v===c?"selected":""}>${B}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(B=>B.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(B.id))?.id??"",b=t.floors.find(B=>B.id===m),S=m?_a(e,m):null,w=m&&!S?.deferred?co(e,m):null,$=!S||S.deviceCount===0,I=!!S?.deferred,v=!!w,c=!!S?.readyForFormalFreeze&&!v;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${n(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Sa("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                     </div>`:v&&w?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${w.status==="delivered"?`当前基线已完成签收交付（${n(w.batch.versionTag)}）`:`当前基线已正式冻结待签收（${n(w.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${w.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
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
              ${v&&w?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${n(w.batch.id)}">${w.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!$&&!I&&!c&&s.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${n(m)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!a||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal){const{batch:f,meta:m}=e.snapshotDetailModal,b=Ta(e,f,m),S=m.snapshotSource==="legacy_missing";d=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${n(f.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(w=>{const $=ln(w.connectivity,w.bound),I=w.placed&&w.planX!==void 0&&w.planY!==void 0?`${Math.round(w.planX*100)}% / ${Math.round(w.planY*100)}%`:w.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${n(w.name)}</strong>
                                          <div class="pacom-row-sub">${n(w.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${I}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${w.bound?`${n((w.protocol??"").toUpperCase())} ${n(w.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${n(w.gatewayName??"—")}${w.portOrChannel?` ｜ ${n(w.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${n(w.paramsSummary??"未记录参数")}</span><div>${w.diagnostic?`${w.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${n(w.diagnostic.recordedAt)} · ${n(w.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${w.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${w.physicalInstalled?"已复核":"待复核"}</span>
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
      </aside>`}if(e.planSwapReviewFloorId){const f=t.floors.find($=>$.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],S=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter($=>!!$.planPoint),w=e.lightMarkers.filter($=>$.floorId===e.planSwapReviewFloorId);if(f&&m){const $=Ia(f),I=a&&e.session.scope.allowedFloorIds.includes(f.id)&&!e.session.scope.allowedZoneIds?.length,v=$?"先回到该层配置，复核管理边界后再确认点位。":I?"":"确认全层点位需要该楼层的完整部署权限。",c=[...S.map(B=>({name:B.name,point:B.planPoint})),...w.map(B=>({name:B.label,point:B}))];o.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${n(f.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${S.length} 台 ｜ 关联回路灯点 ${w.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:B,point:ae})=>`<div class="dep-check-item">
                  <span>${n(B)}</span>
                  <span class="pacom-row-sub">${Math.round(ae.x*100)}%, ${Math.round(ae.y*100)}%</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ce("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${ce("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${n(e.lightboxPlan.imageUrl)}" alt="${n(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:o.join(""),evidenceDock:d}}function Ll(){let e=null,t=null;function a(){e&&(e.hasAttribute("data-dep-info")&&e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-describedby"),e=null),t&&(t.remove(),t=null)}function s(y,f){const m=y.getBoundingClientRect(),b=f.getBoundingClientRect(),S=16,w=8;let $=m.left+m.width/2-b.width/2;$=Math.max(S,Math.min(window.innerWidth-b.width-S,$));let I=m.bottom+w;I+b.height+S>window.innerHeight&&(I=m.top-b.height-w),I=Math.max(S,Math.min(window.innerHeight-b.height-S,I)),y.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&m.right+w+b.width<=window.innerWidth-S&&($=m.right+w,I=Math.max(S,Math.min(window.innerHeight-b.height-S,m.top+(m.height-b.height)/2))),f.style.left=`${Math.round($)}px`,f.style.top=`${Math.round(I)}px`}function o(y){const f=y.hasAttribute("data-dep-hint"),m=(y.dataset.depHint??y.dataset.depInfo)?.trim();if(!m)return;if(e===y){f||a();return}a(),e=y,f||y.setAttribute("aria-expanded","true");const b=document.createElement("div");b.className="pacom-info-popover",f&&(b.dataset.passive=""),b.setAttribute("role","tooltip"),b.textContent=m,b.id="dep-active-info",y.setAttribute("aria-describedby",b.id),(y.closest("dialog:modal")??document.body).appendChild(b),t=b,s(y,b)}const d=y=>{const f=y.target;t&&(t.contains(f)||e?.contains(f))||a()},r=y=>{y.key==="Escape"&&t&&(y.preventDefault(),y.stopImmediatePropagation(),e?.hasAttribute("data-dep-info")&&e.focus({preventScroll:!0}),a())},u=()=>{e&&t&&(document.body.contains(e)?s(e,t):a())};return document.addEventListener("click",d),document.addEventListener("keydown",r),window.addEventListener("resize",u),window.addEventListener("scroll",u,!0),{bind(y){e&&!document.body.contains(e)&&a(),y.querySelectorAll("[data-dep-hint]").forEach(f=>{f.addEventListener("pointerenter",m=>{m.pointerType!=="touch"&&o(f)}),f.addEventListener("focus",()=>{f.matches(":focus-visible")&&o(f)}),f.addEventListener("pointerleave",()=>{e===f&&!f.matches(":focus-visible")&&a()}),f.addEventListener("blur",()=>{e===f&&a()})}),y.querySelectorAll("[data-dep-info]").forEach(f=>{f.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),o(f)})})},close:a,destroy(){a(),document.removeEventListener("click",d),document.removeEventListener("keydown",r),window.removeEventListener("resize",u),window.removeEventListener("scroll",u,!0)}}}function oo(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function po(e,t,a={}){const s=e.managementBoundary,o=[],d=[];s?.mode==="partial"&&o.push(`<polygon class="plan-management-line${Ia(e)?" needs-review":""}" points="${oo(s.vertices)}"><title>${n(s.areaName)}</title></polygon>`);for(const r of t){if(r.floorId!==e.id||!r.outline||r.id===a.omitId)continue;const u=a.selectedId===r.id,y=Oa(r,e),f=a.action==="filter-zone"&&u?"all":r.id,m=a.action?` data-${a.action}="${n(f)}"`:"",b=a.detail?.(r),S=n(r.name+(y?" · 待复核":"")+(b?` · ${b}`:""));if(o.push(`<polygon class="plan-zone-shape${u?" is-selected":""}${y?" needs-review":""}" data-zone-shape="${n(r.id)}" points="${oo(r.outline.vertices)}"${m}><title>${S}</title></polygon>`),a.labels===!1)continue;const w=qs(r.outline.vertices);if(!w)continue;const $=`left:${w.x*100}%;top:${w.y*100}%`;d.push(m?`<button type="button" class="plan-zone-label" style="${$}"${m} aria-pressed="${u}">${S}</button>`:`<span class="plan-zone-label" style="${$}">${S}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${o.join("")}</svg>${d.join("")}`}function Pa(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ds(e,t,a){const s=n(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${s}" data-object-actions="${s}" aria-label="${n(t)}的更多操作">${ce("more-horizontal",16)}</button>
    <div popover="auto" id="${s}" class="dep-action-popover" role="group" aria-label="${n(t)}的操作">${a}</div>`}function ps(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(v=>v.id===e.selectedId)??null;if(!a)return"";const{canEdit:s,caps:o}=e,d=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:os(e.activeFloorId)},r=e.lightMarkers.filter(v=>v.deviceId===a.id),u=e.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},y=ln(a.connectivity,!!a.hardwareBinding),f=Pa(s,o.lightMarkers,"待后端回路灯点接口对接"),m=Pa(s,o.meshRoles,"待后端蓝牙 Mesh 接口对接"),b=Pa(s,o.deviceParams,"待后端自治参数下发接口对接"),S=Pa(s,o.manageDevice,"待后端设备管理接口对接"),w=e.tree.zones.filter(v=>v.floorId===e.activeFloorId),$=e.floorDevices.filter(v=>v.category==="gateway"),I=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:$[0]?.id??""),protocol:a.hardwareBinding?.protocol??to[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${n(a.name)}</h3>
            <span class="pacom-badge ${y.cls}">${y.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${n(e.getZoneLabel(a.logicalZoneId))} ｜ ${n(on[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${S}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${ce("x",16)}</button>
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
                ${w.map(v=>`<option value="${n(v.id)}" ${a.logicalZoneId===v.id?"selected":""}>${n(v.name)}</option>`).join("")}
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
                    ${Sa("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                  ${to.map(v=>`<option value="${v}" ${I.protocol===v?"selected":""}>${v.toUpperCase()}</option>`).join("")}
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
  `}function Fl(e){const{tree:t,canEdit:a,caps:s}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${ja(a,s.spatial,"map-pin")}</div>
        </main>
      </div>`;const o=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],d=o.find(c=>c.id===e.activeFloorId)??o[0],r=e.floorDevices,u=t.zones.filter(c=>c.floorId===e.activeFloorId),y=e.drawerOpen?r.find(c=>c.id===e.selectedId)??null:null,f=e.canvasSearch.trim().toLowerCase(),m=r.filter(c=>!(e.deviceFilter==="unverified"&&c.physicalInstalled||e.deviceFilter==="unplaced"&&c.planPoint||f&&!`${c.name} ${e.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(f))),b=r.filter(c=>!c.planPoint).length,S=e.planChangeAlerts[e.activeFloorId]??null,w=r.find(c=>c.category==="lighting")??null,$=e.canvasBrush==="light_marker"&&y?.category==="lighting"&&a&&s.lightMarkers,I=!!d?.plan,v=Pa(a,s.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${I?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${ce("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${ce("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${n(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${r.length}${b>0?` ｜ 未标记 ${b}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${n(d?.name??"当前楼层")} 设备池（${m.length}）</strong>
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${ce("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&y?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${n(y.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${n(y.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${w?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${n(w.id)}">选中 ${n(Fo(w))}</button>`:""}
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
                  ${po(d,u,{labels:e.canvasBrush==="zone"})}
                  ${r.filter(c=>c.planPoint).map(c=>{const B=a&&e.canvasBrush==="device"&&!e.placingMode,ae=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${B?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${n(c.id)}" ${B?`data-drag-pin="${n(c.id)}"`:""}
                          title="${n(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${B?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${ae}"></span>
                          <span>${n(Fo(c))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(c=>r.some(B=>B.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${n(c.label)}（${n(c.channel)}）">
                              ${ce("sparkles",12)}<span>${n(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${n(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${ce("upload",20)}</div>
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

        ${ts(o,e.activeFloorId,"scrubber-floor")}

        ${I?`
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
      ${ps(e,!1)}
    </div>
  `}function Ml(e){if(e.tree.projects.length===0)return ja(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,s=Jo(e),o=a.filter(I=>I.connectivity==="online").length,d=a.filter(I=>I.connectivity==="offline").length,r=a.filter(Xo).length,u=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),y=e.floorDeviceLoadState??{},f=t?Object.entries(y).filter(([,I])=>I.state!=="loaded"):e.activeFloorId&&y[e.activeFloorId]&&y[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,y[e.activeFloorId]]]:[],m=f.length>0,b=I=>m?"":`（${I}）`,S=t?Object.values(y).filter(I=>I.state==="loaded").length:m?0:1,w=m&&f.every(([,I])=>I.state==="forbidden"),$=m?S===0?w?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${s.length} 台 · 已读取 ${a.length} 台（已读 ${S} 层，另有 ${f.length} 个楼层读取失败或无权查看）`:`筛选结果 ${s.length} 台 · 当前范围 ${a.length} 台（${o} 在线、${d} 离线${r?`、${r} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Tn("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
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
              ${Object.keys(on).map(I=>`<option value="${I}" ${e.listCategoryFilter===I?"selected":""}>${on[I]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${ce("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${n($)}</span>
        </div>

        ${e.inventoryView==="topology"?rs(e,s):`<div class="pacom-table-card">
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
                ${s.length===0?a.length===0?m?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${w?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${n(f.map(([,I])=>I.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${u?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:s.map(I=>`
                          <tr style="${t?"":"cursor:pointer;"} ${I.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${n(I.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${n(I.name)}</div>
                              <div class="pacom-row-sub">${t?n(ua(e.tree,I.floorId,e.viewScope.level==="all-projects"))+" · ":""}${n(e.getZoneLabel(I.logicalZoneId))} ｜ ${n(on[I.category])} ｜ v${I.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${I.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${I.hardwareBinding?I.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span>
                                ${I.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${I.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${I.planPoint?`${Math.round(I.planPoint.x*100)}%, ${Math.round(I.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${I.hardwareBinding?`<strong>${n(I.hardwareBinding.protocol.toUpperCase())} · ${n(I.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${n(I.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${I.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${I.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const v=ln(I.connectivity,!!I.hardwareBinding);return`<span class="pacom-badge ${v.cls}">${v.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${n(I.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${n(I.id)}">查看绑定</button>
                                ${ds("dep-device-"+I.id,I.name,`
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
      ${ps(e,!0)}
    </div>
  `}function Cl(e){if(e.tree.projects.length===0)return ja(e.canEdit,e.caps.spatial,"folder-kanban");const t=Pa(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(m=>[m.id,m])),s=e.groupSearch.trim().toLowerCase(),o=e.groups.filter(m=>[m.name,...m.deviceIds.map(b=>a.get(b)?.name??"")].some(b=>b.toLowerCase().includes(s))),d=o.filter(m=>m.track==="mesh_auto"),r=o.filter(m=>m.track==="cloud_biz"),u=o.find(m=>m.id===e.selectedGroupId)??o[0],y=m=>{const b=m.map(S=>a.get(S)?.name??S).slice(0,3);return b.length===0?"暂未编排成员设备":`${b.join("、")}${m.length>3?` 等 ${m.length} 台`:""}`},f=m=>{const b=m.deviceIds.map(w=>a.get(w)),S=m.track==="mesh_auto"&&m.groupType.includes("灯")&&!b.some(w=>w?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${m.id===u?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${n(m.id)}" aria-expanded="${m.id===u?.id}">${n(m.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${n(m.groupType)}</span>
          ${S?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${m.deviceIds.length} 台成员 · ${b.filter(w=>!w||w.connectivity!=="online").length} 台待检查 ｜ ${n(y(m.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${n(m.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${ds("dep-group-"+m.id,m.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${n(m.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${n(m.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${n(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${d.length}）</span>
            ${Sa("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${Sa("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${s?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:r.map(f).join("")}
        </div>
      </section>
    </div>
    ${u?`<section class="dep-section-card"><h3>${n(u.name)} · 成员</h3>${u.deviceIds.map(m=>{const b=a.get(m);return b?`<div class="pacom-setting-row"><span>${n(b.name)} <small>${n(ln(b.connectivity,!!b.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${n(m)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Al(e){if(e.tree.projects.length===0)return ja(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(o=>o.category==="gateway"),s=t.filter(o=>o.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(o=>o.category!=="gateway"&&o.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(o=>o.category!=="gateway"&&o.hardwareBinding&&ma(o)).length}</b> · 有线末端 <b>${t.filter(o=>o.category!=="gateway"&&o.hardwareBinding&&!ma(o)).length}</b></span><span>在线 <b>${s.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${n(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Tn("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(o=>`<p>${n(o.title)} ${o.deviceId?`<button class="pacom-btn" data-topo-jump="${n(o.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?rs(e):`<div class="dep-binding-graph">${e.groups.map(o=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${n(o.name)}<small>${n(o.groupType)}</small></strong><ul class="dep-graph-targets">${o.deviceIds.map(d=>{const r=t.find(u=>u.id===d);return r?`<li><button class="dep-graph-node" data-topo-jump="${n(d)}">${n(r.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function wa(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function ql(e,t,a){const{tree:s,canEdit:o,caps:d}=e;if(s.projects.length===0)return ja(o,d.spatial,"layers");const r=s.projects.find(y=>y.id===e.activeProjectId)??s.projects[0],u=s.buildings.filter(y=>y.projectId===r.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const y=u.find(f=>f.id===e.activeBuildingId)??u[0]??null;if(!y)return Ro(e,r,u);if(e.projectDrill==="floor"){const f=e.sortedBuildingFloors(y.id),m=f.find(b=>b.id===e.activeFloorId)??f[0]??null;if(m)return Bl(e,r,y,f,m,t,a)}return Dl(e,r,u,y)}return Ro(e,r,u)}function us(e,t){return e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建 ${t.length} 个楼层 · 管理范围待确认`}function ms(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${n(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${n(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${n(t)}</span>`}
  </nav>`}function Ro(e,t,a){const{canEdit:s,caps:o}=e,d=wa(s,o.spatial,"待后端空间建档接口对接"),r=wa(s,o.createBuilding,"暂不支持创建楼宇与楼层"),u=a.flatMap(S=>e.sortedBuildingFloors(S.id)),y=ul(t),f=pl(t),m=u.filter(S=>!!S.plan).length,b=[t.city,t.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${t.imageUrl?`<img src="${n(t.imageUrl)}" alt="" />`:ce("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${n(t.name)}</strong>
            <span class="pacom-row-sub">${n(b)}</span>
            <span class="pacom-row-sub">${a.length} 栋楼宇 · ${u.length} 个已建楼层${u.length?` · 底图 ${m}/${u.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>编辑项目</button>
      </div>
      ${a.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${ce("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${y?`<a class="pacom-btn" href="${n(y)}" target="_blank" rel="noopener noreferrer">项目地图 ${ce("map-pin",14)}</a>`:f?`<span class="pacom-row-sub" data-project-coords="${n(f)}">${ce("map-pin",14)} 坐标：${n(f)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${r}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${as()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${n(t.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${ce("building-2",16)} ${n(t.name)}</div><ul class="dep-spatial-children">
              ${a.map(S=>{const w=e.sortedBuildingFloors(S.id),$=w.filter(v=>!!v.plan).length,I=S.managedFloorMode==="whole"?Pn(S,w):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${n(S.id)}" aria-label="进入 ${n(S.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${S.imageUrl?`<img src="${n(S.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${ce("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${n(S.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${n(us(S,w))}</span>
                        <span class="pacom-row-sub">${w.length?`底图 ${$}/${w.length}${$===w.length?" · 已齐全":` · 待上传 ${w.length-$} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${ce("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${I.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${n(S.id)}" ${d}>补齐 ${I.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${n(S.id)}" ${d}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${y?`<a class="pacom-btn" href="${n(y)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${ce("map-pin",14)}</a>`:f?`<span class="pacom-row-sub" data-project-coords="${n(f)}">${ce("map-pin",14)} 坐标：${n(f)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function Dl(e,t,a,s){const{canEdit:o,caps:d}=e,r=wa(o,d.spatial,"待后端空间建档接口对接"),u=e.sortedBuildingFloors(s.id),y=u.filter(c=>!c.plan),f=y.length,m=f===1?y[0]:null,b=u.filter(c=>e.tree.zones.filter(B=>B.floorId===c.id).length===0).length,S=s.managedFloorMode==="whole"?Pn(s,u):[],w=u.filter(c=>!c.areaSqm),$=w.filter(c=>c.kind==="above"?!0:c.kind==="below"?e.batchAreaIncludeBelow:c.kind==="roof"?e.batchAreaIncludeRoof:!1),I=e.floorListSearch.trim().toLowerCase(),v=u.filter(c=>{if(e.floorListFilter==="missing_plan"&&c.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(B=>B.floorId===c.id).length>0)return!1;if(I){const B=e.tree.zones.filter(ae=>ae.floorId===c.id).map(ae=>ae.name).join(" ");if(!`${c.name} ${B}`.toLowerCase().includes(I))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${ms(t.name,s.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(c=>`<option value="${n(c.id)}" ${c.id===s.id?"selected":""}>${n(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${n(us(s,u))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${ce("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${n(s.id)}" ${r}>楼宇参数</button>
                   ${w.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${n(s.id)}" ${r}>批量填面积</button>`:""}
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
          <div class="dep-empty-icon">${ce("layers",20)}</div>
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
                ${v.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':v.map(c=>{const B=e.tree.zones.filter(ae=>ae.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${n(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${n(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${n(c.managementBoundary.areaName)}</span>${Ia(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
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
                                ${B.length>0?`<span>${B.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${n(B.slice(0,2).map(ae=>ae.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${B.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
  `}function Bl(e,t,a,s,o,d,r){const{canEdit:u,caps:y}=e,f=wa(u,y.spatial,"待后端空间建档接口对接"),m=wa(u,y.floorDocs,"待后端工程资料接口对接"),b=e.tree.zones.filter(v=>v.floorId===o.id),S=e.floorDocs.filter(v=>v.floorId===o.id),w=e.floorDevices.filter(v=>v.floorId===o.id),$=s.filter(v=>v.id!==o.id),I=u&&y.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${ms(t.name,a.name,o.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${o.plan?`底图 v${o.plan.planVersion}`:"待上传底图"} · ${b.length} 个功能区</span>
        </div>
      </div>
      ${o.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${n(o.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${ts(s,o.id,"drill-floor-btn")}${o.plan?as():""}</div>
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
               <div class="dep-empty-icon">${ce("upload",20)}</div>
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
        <span class="pacom-row-sub">已关联 ${w.length} 台设备 ｜ ${b.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${n(o.id)}" ${!u||!y.spatial||w.length>0?`disabled title="${w.length>0?`已关联 ${w.length} 台设备，请先解绑后再删除`:u?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${b.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${S.length}）</button>
            </div>
            ${Sa("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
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
                      ${ns.map(v=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${n(v.key)}" data-tpl-floor="${n(o.id)}" ${f}>+ ${n(v.label)}</button>`).join("")}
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
                                  ${Object.keys(Ba).map(c=>`<option value="${c}" ${v.category===c?"selected":""}>${Ba[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${f}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${n(v.name)} <span class="pacom-badge pacom-badge--neutral">${n(Ba[v.category]??v.category)}</span></span><span class="pacom-row-sub">${v.outline?Oa(v,o)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${o.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${n(v.id)}" ${Ia(o)?'disabled title="请先复核管理边界"':f}>${v.outline?Oa(v,o)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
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
                    ${Object.keys(Ba).map(v=>`<option value="${v}">${Ba[v]}</option>`).join("")}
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
                        <select class="pacom-select" name="docCat_${n(v.id)}" data-doc-category="${n(v.id)}" aria-label="资料分类" style="width:108px;" ${wa(u,y.manageDocs,"待后端资料分类接口对接")}>
                          ${vl.map(c=>`<option value="${c}" ${v.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${n(v.id)}">${v.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${n(v.id)}" ${wa(u,y.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function jn(e,t,a){const s=e.projects.find(r=>r.id===t?.projectId);if(!s)return{level:"overview",projectId:(e.projects.find(u=>u.id===a)??e.projects[0])?.id??""};const o=e.buildings.find(r=>r.id===t?.buildingId&&r.projectId===s.id);if(!o||t?.level==="overview")return{level:"overview",projectId:s.id};const d=e.floors.find(r=>r.id===t?.floorId&&r.buildingId===o.id);return!d||t?.level!=="floor"?{level:"building",projectId:s.id,buildingId:o.id}:{level:"floor",projectId:s.id,buildingId:o.id,floorId:d.id}}function Xt(e,t){return e.querySelector(`input[name="${t}"]`)?.value??""}function zl(e,t){return{name:Xt(e,"pName"),city:Xt(e,"pCity"),address:Xt(e,"pAddr"),lng:Xt(e,"pLng"),lat:Xt(e,"pLat"),imageUrl:t,confirmed:e.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function Rl(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Xt(e,"bName"),area:Xt(e,"bArea"),stdFloorArea:Xt(e,"bStdFloorArea"),above:Xt(e,"bAbove"),below:Xt(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Xt(e,"bSelectedFloors"),imageUrl:t}}function fs(e,t){const a=e.lng.trim(),s=e.lat.trim();if(!a&&!s)return{valid:!0,changed:!!t,point:null};const o={lng:Number(a),lat:Number(s)};return{valid:!!a&&!!s&&Number.isFinite(o.lng)&&Number.isFinite(o.lat)&&Math.abs(o.lng)<=180&&Math.abs(o.lat)<=90,changed:!t||o.lng!==t.lng||o.lat!==t.lat,point:o}}function Po(e,t,a){const s=e.name.trim(),o=fs(e,t?.location);if(!s||!o.valid||o.changed&&!e.confirmed)return null;const d={};s!==t?.name.trim()&&(d.name=s);for(const r of["city","address"]){const u=e[r].trim();u!==(t?.[r]??"").trim()&&(d[r]=u)}return e.imageUrl&&e.imageUrl!==t?.imageUrl&&(d.imageUrl=e.imageUrl),o.changed&&(d.location=o.point?{...o.point,crs:t?.location?.crs??"GCJ02",confirmed:!0,confirmedAt:a}:null),d}function To(e,t){const a=e.name.trim(),s=e.area.trim()?Number(e.area):null;if(!a||s!==null&&(!Number.isFinite(s)||s<0))return null;const o={};if(a!==t.name.trim()&&(o.name=a),s!==(t.areaSqm??null)&&(o.areaSqm=s),e.imageUrl&&e.imageUrl!==t.imageUrl&&(o.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const d=Number(e.above),r=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(d)||d<0||d>Ct.above||!Number.isInteger(r)||r<0||r>Ct.below||!(d||r||e.hasRoof))return null;d!==t.aboveFloors&&(o.aboveFloors=d),r!==t.belowFloors&&(o.belowFloors=r),e.hasRoof!==t.hasRoof&&(o.hasRoof=e.hasRoof)}return o}function en(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Pl(e,{floor:t,zones:a}){const s=a.find(o=>o.id===e.id);return(!e.id||!!s)&&e.revision===(s?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const qa=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Tl={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},En=e=>`left:${e.x*100}%;top:${e.y*100}%`;function _l(){const e=new Map,t=new Map;function a(d,r){if(!d.plan)return;const u=structuredClone(r?.outline?.vertices??[]);e.set(d.id,{id:r?.id,name:r?.name??"",category:r?.category??"office",revision:r?.revision??0,planVersion:d.plan.planVersion,boundaryRevision:d.managementBoundary?.revision??0,vertices:u,history:[],selected:-1,cursor:u.at(-1)??{x:.5,y:.5},saving:!1,error:""}),r&&t.set(d.id,r.id)}function s(d){const{floor:r,zones:u,devices:y,canWrite:f}=d;if(!r.plan)return"";const m=e.get(r.id),b=m&&f(m.id)?m:void 0,S=u.find(B=>B.id===t.get(r.id)),w=Ia(r),$=!!(b&&(b.conflict||!Pl(b,d))),I=!!b&&!$,v=u.filter(B=>B.outline).length,c=b?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${n(r.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${b?`<strong>${b.id?"编辑功能区":"绘制功能区"}</strong>`:`${u.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${u.length}）</option>
            ${u.map(B=>`<option value="${n(B.id)}"${B.id===S?.id?" selected":""}>${n(B.name)}${B.outline?Oa(B,r)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${S&&f(S.id)?`<button type="button" class="pacom-btn" data-zone-edit${w?" disabled":""}>${S.outline?Oa(S,r)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${f()?`<button type="button" class="pacom-btn" data-zone-new${w?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${I?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${n(b.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(Ba).map(([B,ae])=>`<option value="${B}"${b.category===B?" selected":""}>${ae}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${n(r.plan.imageUrl)}" alt="${n(r.name)} 平面底图" draggable="false">
        ${po(r,u,{selectedId:S?.id,omitId:I?b.id:void 0,action:b?void 0:"pick-zone",labels:!b})}
        ${y.filter(B=>B.floorId===r.id&&B.planPoint).map(B=>`<span class="dep-zone-device" data-zone-device="${n(B.id)}" style="${En(B.planPoint)}" title="${n(B.name)}"></span>`).join("")}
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
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${b.saving?"保存中…":"保存功能区"}</button></div>`:!$&&(w||v<u.length)?`<p class="pacom-row-sub">${w?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${u.length-v} 个功能区待绘制。`}</p>`:""}
    </section>`}function o(d,r,u){const{floor:y,zones:f}=r,m=d.querySelector("[data-zone-workspace]");if(!m||m.dataset.zoneWorkspace!==y.id)return;const b=k=>m.querySelector(k),S=k=>{m.isConnected&&(m.outerHTML=s(r),o(d,r,u),d.querySelector(k)?.focus())},w=k=>{t.set(y.id,k),S("[data-zone-choice]")};b("[data-zone-search]")?.addEventListener("input",k=>{const W=k.currentTarget.value.trim().toLowerCase();m.querySelectorAll("[data-zone-choice] option").forEach(K=>{K.hidden=!!K.value&&!K.text.toLowerCase().includes(W)})}),b("[data-zone-choice]")?.addEventListener("change",k=>w(k.currentTarget.value)),m.querySelectorAll("[data-pick-zone]").forEach(k=>k.addEventListener("click",()=>w(k.dataset.pickZone)));const $=f.find(k=>k.id===t.get(y.id));b("[data-zone-new]")?.addEventListener("click",()=>{a(y),S("[data-zone-name]")}),b("[data-zone-edit]")?.addEventListener("click",()=>{a(y,$),S("[data-zone-name]")}),b("[data-zone-remove]")?.addEventListener("click",()=>{$&&u.remove($)}),b("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(y.id),S("[data-zone-choice]")}),b("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(y.id),await u.reload()});const I=e.get(y.id),v=b("[data-zone-canvas]");if(!I||!v)return;const c=I,B=b("[data-zone-vertex]"),ae=b("[data-zone-save]"),te=b("[data-zone-name]"),A=b("[data-zone-type]"),ee=b("[data-zone-drop-vertex]"),Se=b("[data-zone-insert]"),ye=b("[data-zone-undo]"),O=b("[data-zone-handles]"),be=b("[data-zone-line]"),me=b("[data-zone-cursor]"),we=b("[data-zone-error]"),xe=b("[data-zone-count]");function ze(k){be.setAttribute("points",oo(k)),O.innerHTML=k.map((W,K)=>`<i class="dep-zone-handle${K===c.selected?" is-selected":""}" style="${En(W)}"></i>`).join(""),me.style.cssText=En(c.cursor)}function Te(){ze(c.vertices);const k=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;B.innerHTML=`<option value="-1">${k}</option>`+c.vertices.map((K,he)=>`<option value="${he}">顶点 ${he+1}</option>`).join(""),B.value=String(c.selected),ee.disabled=c.saving||c.selected<0,Se.disabled=ee.disabled||c.vertices.length>=nn,ye.disabled=c.saving||!c.history.length,xe.textContent=`${c.vertices.length} 个顶点`;const W=Ds(y,f,c.vertices,c.id);we.textContent=c.error||(c.vertices.length>=3?W:""),we.hidden=!we.textContent,ae.disabled=c.saving||!c.name.trim()||!!W}function Ae(k,W){c.history.push(c.vertices),c.vertices=k,en(c,W),c.error="",Te()}function Me(k){if(!c.saving)if(c.cursor=k,c.selected>=0){const W=c.vertices[c.selected];(W.x!==k.x||W.y!==k.y)&&Ae(c.vertices.map((K,he)=>he===c.selected?k:K),c.selected)}else if(c.vertices.length<nn){const W=[...c.vertices];W.splice(c.insertAfter===void 0?W.length:c.insertAfter+1,0,k),Ae(W,-1)}else c.error=`最多可绘制 ${nn} 个顶点。`,Te()}const de=k=>{const W=v.getBoundingClientRect();return{x:qa((k.clientX-W.left)/W.width),y:qa((k.clientY-W.top)/W.height)}};let E;v.addEventListener("pointerdown",k=>{if(k.button!==0||c.saving||E)return;k.preventDefault(),v.focus({preventScroll:!0});const W=de(k),K=v.getBoundingClientRect();let he=-1,De=k.pointerType==="touch"?13:8;c.vertices.forEach((Ne,Y)=>{const se=Math.hypot((W.x-Ne.x)*K.width,(W.y-Ne.y)*K.height);se<De&&(he=Y,De=se)}),he>=0&&en(c,he),E={id:k.pointerId,vertex:he,x:k.clientX,y:k.clientY},v.setPointerCapture(k.pointerId),Te()}),v.addEventListener("pointermove",k=>{if(E?.id!==k.pointerId||E.vertex<0)return;const W=de(k);ze(c.vertices.map((K,he)=>he===E.vertex?W:K))}),v.addEventListener("pointerup",k=>{if(E?.id!==k.pointerId)return;const W=Math.hypot(k.clientX-E.x,k.clientY-E.y)>2;E.vertex<0||W?Me(de(k)):Te(),E=void 0}),v.addEventListener("pointercancel",()=>{E=void 0,Te()}),v.addEventListener("keydown",k=>{if(c.saving)return;const W=Tl[k.key];if(W){k.preventDefault();const K=k.shiftKey?.05:.01;c.cursor={x:qa(c.cursor.x+W[0]*K),y:qa(c.cursor.y+W[1]*K)},me.style.cssText=En(c.cursor)}else(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),Me({...c.cursor}))}),B.addEventListener("change",()=>{en(c,Number(B.value)),Te(),v.focus()}),te.addEventListener("input",()=>{c.name=te.value,Te()}),A.addEventListener("change",()=>{c.category=A.value}),Se.addEventListener("click",()=>{const k=c.selected,W=c.vertices[k],K=c.vertices[(k+1)%c.vertices.length];en(c,-1),c.insertAfter=k,c.cursor={x:qa((W.x+K.x)/2),y:qa((W.y+K.y)/2)},Te(),v.focus()}),ee.addEventListener("click",()=>{Ae(c.vertices.filter((k,W)=>W!==c.selected),-1),v.focus()}),ye.addEventListener("click",()=>{c.vertices=c.history.pop(),en(c,-1),c.error="",Te(),v.focus()}),ae.addEventListener("click",async()=>{if(!(ae.disabled||c.saving)){c.saving=!0;for(const k of m.querySelectorAll("input,select,button"))k.disabled=!0;ae.textContent="保存中…";try{const k=await u.save({id:c.id,name:c.name.trim(),category:c.category,floorId:y.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});e.get(y.id)===c&&e.delete(y.id),t.set(y.id,k.id),u.saved(k)}catch(k){c.saving=!1,c.conflict=[404,409,412].includes(Number(k?.status))||/^(404|409|412) /.test(String(k instanceof Error?k.message:k)),c.error=(k instanceof Error?k.message:String(k)).replace(/^\d{3} [A-Z_]+: /,""),m.isConnected?S(c.conflict?"[data-zone-reload]":"[data-zone-name]"):d.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===y.id&&await u.reload()}}}),Te()}return{render:s,bind:o,open(d,r){e.has(d.id)||a(d,r)},removed(d,r){e.get(d)?.id===r&&e.delete(d),t.get(d)===r&&t.delete(d)}}}const Ln=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function gs(e,t){const a=e.map(({x:r,y:u})=>`${r*1e3},${u*1e3}`).join(" "),s=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,o=e.map(({x:r,y:u})=>`<circle class="dep-boundary-vertex" cx="${r*1e3}" cy="${u*1e3}" r="7" />`).join(""),d=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return s+o+d}function qn(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Qn(e.vertices))}function _o(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function vs(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Ol(e,t){if(!vs(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${gs(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${qn(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Nl(){const e=new Map;function t(s,o){const d=s.managementBoundary,r=o?e.get(s.id):void 0,u=Ia(s),y=d?.mode==="partial"?`${d.areaName} · 部分区域${u?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${n(s.id)}" data-boundary-plan-version="${s.plan?.planVersion??0}" data-boundary-revision="${d?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${n(y)}</p>
        </div>
        ${!r&&o&&s.plan?`<button type="button" class="pacom-btn" data-boundary-open>${u?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${s.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${u&&!r?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${r?Ol(s,r):""}
    </section>`}function a(s,o,d,r){const u=s.querySelector("[data-floor-management-boundary]");if(!u||u.dataset.floorManagementBoundary!==o.id||!d)return;function y(te){u?.isConnected&&(u.outerHTML=t(o,d),a(s,o,d,r),te&&s.querySelector(te)?.focus())}u.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(o.id,_o(o)),y("[data-boundary-mode]")}),u.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(o.id,_o(o)),y("[data-boundary-mode]")}),u.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(o.id),y("[data-boundary-open]")});const f=e.get(o.id);if(!f||!vs(o,f))return;const m=f,b=u.querySelector("[data-boundary-canvas]"),S=u.querySelector("[data-boundary-save]"),w=u.querySelector("[data-boundary-undo]"),$=u.querySelector("[data-boundary-count]"),I=u.querySelector("[data-boundary-error]");let v=m.vertices.at(-1)??{x:.5,y:.5},c=!1;function B(){b&&(b.innerHTML=gs(m.vertices,c?v:void 0)),S&&(S.disabled=!qn(m)),w&&(w.disabled=!m.vertices.length||m.saving),$&&($.textContent=`${m.vertices.length} 个顶点`),I&&(I.textContent=m.error,I.hidden=!m.error)}function ae(te){m.saving||(m.vertices.length>=nn?m.error=`边界最多可添加 ${nn} 个顶点。`:(m.vertices.push(te),m.error=m.vertices.length>=3&&!Qn(m.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),B())}u.querySelector("[data-boundary-mode]")?.addEventListener("change",te=>{m.mode=te.currentTarget.value==="whole"?"whole":"partial",m.error="",y("[data-boundary-mode]")}),u.querySelector("[data-boundary-name]")?.addEventListener("input",te=>{m.areaName=te.currentTarget.value,S&&(S.disabled=!qn(m))}),u.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{m.vertices=[],m.error="",B(),b?.focus()}),w?.addEventListener("click",()=>{m.vertices.pop(),m.error=m.vertices.length>=3&&!Qn(m.vertices)?"请继续调整边界顶点。":"",B(),w.disabled&&b?.focus()}),b?.addEventListener("click",te=>{const A=b.getBoundingClientRect();!A.width||!A.height||(v={x:Ln((te.clientX-A.left)/A.width),y:Ln((te.clientY-A.top)/A.height)},ae(v))}),b?.addEventListener("focus",()=>{c=!0,B()}),b?.addEventListener("blur",()=>{c=!1,B()}),b?.addEventListener("keydown",te=>{if(m.saving)return;if(te.key==="Enter"||te.key===" "){te.preventDefault(),ae({...v});return}const ee={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[te.key];if(!ee)return;te.preventDefault();const Se=te.shiftKey?.05:.01;v={x:Ln(v.x+ee[0]*Se),y:Ln(v.y+ee[1]*Se)},B()}),S?.addEventListener("click",async()=>{if(!qn(m))return;m.saving=!0,y();let te;try{te=await r({floorId:o.id,expectedPlanVersion:m.expectedPlanVersion,expectedBoundaryRevision:m.expectedBoundaryRevision,boundary:m.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:m.areaName.trim(),vertices:structuredClone(m.vertices)}}),e.get(o.id)===m&&e.delete(o.id)}catch(O){m.error=(O instanceof Error?O.message:String(O)).replace(/^\d{3} [A-Z_]+: /,""),m.saving=!1}const A=s.querySelector("[data-floor-management-boundary]");if(!A||A.dataset.floorManagementBoundary!==o.id)return;const ee=Number(A.dataset.boundaryPlanVersion),Se=Number(A.dataset.boundaryRevision);if(ee!==m.expectedPlanVersion||Se!==m.expectedBoundaryRevision&&Se!==te?.managementBoundary?.revision)return;const ye=te??o;A.outerHTML=t(ye,d),a(s,ye,d,r),s.querySelector(te?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function Oo(e,t){const a=t?`${t}：`:"",{status:s,detail:o}=oa(e);return s==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${o}`}}function na(e,t,a){return e?t?"":`disabled title="${n(a)}"`:'disabled title="当前角色为只读权限"'}function Xn(){return{imageSequence:0,readingImage:!1,saving:!1}}const Ul="pacom.web.deployState.v2";function Vl(e){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Hl(e,t,a,s){let o=a;const d=fl(t),r=Ll(),u=Nl(),y=_l(),f=[Ul,t.mode,t.getActiveOrganizationId?.()??"",o.userId].map(encodeURIComponent).join(":"),m=Vl(f),b=new URLSearchParams(window.location.hash.split("?")[1]??""),S=b.get("sec"),w=b.get("floor");let $=S?S==="floorplan"||S==="devices"?"device_marking":S==="inventory"?"device_list":S==="groups"?"device_groups":S==="network"||S==="network_topo"?"device_network":S==="connections"?"connections":S==="overview"||S==="acceptance"?"acceptance":"project_config":m.activeNav??"project_config",I=S==="floors"?"floor":!S&&m.projectDrill?m.projectDrill:"overview",v=ka(),c=!1,B=!0,ae=$,te="",A=Qt(await t.getSpatialTree(),o.scope),ee=[];const Se=new Map;let ye={};const O=new Map;let be=[],me={};const we=()=>({version:0,dirty:!0,lastSyncedAt:null});let xe=we(),ze={};const Te=new Map;let Ae=[],Me=[],de=[],E=new Set,k=[],W={},K={},he={},De={},Ne=new Set;const Y=new Map;let se=0,V=!1;const z=v.level==="all-projects"?m.activeProjectId:v.projectId;let N=ra(A,m.reviewScope,z);v=ra(A,m.workScope,z),($==="connections"||$==="acceptance")&&(v=N);const fe=v.level!=="all-projects"?v.projectId:"",Be=v.level==="building"||v.level==="floor"?v.buildingId:"",lt=v.level==="floor"?v.floorId:"",$e=w?A.floors.find(j=>j.id===w):null,Qe=$e?A.buildings.find(j=>j.id===$e.buildingId):null,Le=!!(w&&(!Qe||!A.projects.some(j=>j.id===Qe.projectId)));Le&&($="project_config",I="overview");let re=(Le?void 0:Qe?.projectId)??(fe&&A.projects.some(j=>j.id===fe)?fe:m.activeProjectId&&A.projects.some(j=>j.id===m.activeProjectId)?m.activeProjectId:A.projects[0]?.id??""),ge=(Le?void 0:Qe?.id)??(Be&&A.buildings.some(j=>j.id===Be&&j.projectId===re)?Be:m.activeBuildingId&&A.buildings.some(j=>j.id===m.activeBuildingId&&j.projectId===re)?m.activeBuildingId:A.buildings.find(j=>j.projectId===re)?.id??""),x=(Le?void 0:$e?.id)??(lt&&A.floors.some(j=>j.id===lt&&j.buildingId===ge)?lt:m.activeFloorId&&A.floors.some(j=>j.id===m.activeFloorId&&j.buildingId===ge)&&I==="floor"&&$==="project_config"?m.activeFloorId:"");$e&&Qe&&!Le&&(v={level:"floor",projectId:Qe.projectId,buildingId:Qe.id,floorId:$e.id},($==="connections"||$==="acceptance")&&(N=v));let q="all",X="",ue=m.projectLocation;const Q=new Map;let Fe,Xe=!1,Ve=!1,_=!1,R=!1,g=b.get("tab")==="docs"?"docs":"zones",D=null,Z="device",pe="",et="",We="all",ot=!1,Je=!1,Ee="binding",He=null,Re=null;const ut=new Map;let Ft=!1,$t=!1,zt=1,Nt=0,Dt=0,Tt="list",Jt="",fa=null,xt="",Ut="all",Ha="all",rn="mesh",Wa=[],cn="list",Vt="",ea="all",it=null,Bt=null,Za=null,Rt=!1,T="checks",J="all",P=null,L="",F=null,H=b.get("new")==="project"&&o.scope.canEditDeployment&&d.spatial;H&&($="project_config",I="overview");let oe=null,le=Xn(),qe=!1,Ie=!1,Pe=null,Ze=null,at=!1,ht=null,_e=!1,ct=!1,gt=[],St=!1,ga=[];const Ga=m.markingOrigin;if($==="device_marking"&&(!S||w===m.activeFloorId)&&Ga?.userId===o.userId&&Ga.orgId===t.getActiveOrganizationId?.()&&Ga.level==="floor"&&Ga.projectId===re){const j=jn(A,Ga,re),C=A.floors.find(Ce=>Ce.id===j.floorId&&o.scope.allowedFloorIds.includes(Ce.id));C&&(F={nav:"project_config",label:`${C.name} 配置`,projectOrigin:j})}let Ka=null,ta=new Set,Ea=null,dn=!1,jt=null,Ya=null,La=null,pn=!1,un="",Mt=null,Fa=!1,Xa="",mn=null,At=null,aa=null,rt="",qt="",la=null;function Et(j){qt="",la=null,$==="device_marking"?(et=j,rt=""):(rt=j,et="")}function dt(j,C=null){rt="",et="",qt=Ot(j),la=C}function ws(){if($==="project_config"&&(ue=jn(A,{level:I,projectId:re,buildingId:ge,floorId:x},re)),!Le&&w&&window.location.hash.startsWith("#deployment?")){const j=$==="device_marking"?"floorplan":$==="project_config"&&I==="floor"?"floors":"",C=j&&x?`#deployment?sec=${j}&floor=${encodeURIComponent(x)}${j==="floors"&&g==="docs"?"&tab=docs":""}`:"#deployment";C!==window.location.hash&&history.replaceState(history.state,"",C)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(f,JSON.stringify({activeNav:$,projectDrill:I,activeProjectId:re,activeBuildingId:ge,activeFloorId:x,projectLocation:ue,workScope:v,reviewScope:N,markingOrigin:$==="device_marking"&&F?.projectOrigin?{...F.projectOrigin,userId:o.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function _t(j){if(!j){Re=null;return}const C=ut.get(j.id);if(C){Re={...C.draft};return}const Ce=ee.filter(G=>G.category==="gateway");Re={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:Ce[0]?.id??""),protocol:j.hardwareBinding?.protocol??to[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",modbusUnitId:String(j.hardwareBinding?.modbusUnitId??""),physicalInstalled:j.physicalInstalled}}function Zt(j){return[...A.floors.filter(C=>C.buildingId===j)].sort((C,Ce)=>In(Ce.name)-In(C.name))}function _n(j){if(!j)return"未分配功能区";const C=A.zones.find(G=>G.id===j);if(!C)return j;const Ce=A.floors.find(G=>G.id===C.floorId);return Ce?C.name.replace(new RegExp(`^${Ce.name}\\s*`,"i"),""):C.name}function mo(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function fn(){At&&(qe||Ze)?At=null:tt()}function tt(){if(!(St||le.saving)){if(Mt){const j=Mt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(j)}"]`)?.focus({preventScroll:!0}))}_e&&(gt=[],ga=[],queueMicrotask(mo)),L="",H=!1,oe=null,le=Xn(),qe=!1,Ie=!1,Pe=null,Ze=null,at=!1,ht=null,_e=!1,Ka=null,Ea=null,dn=!1,jt=null,Ya=null,La=null,pn=!1,Mt=null,Fa=!1,Xa="",mn=null,At=null}}function xs(){return!!(H||qe||Ie||Ze||at||_e||Ka||Ea||dn||jt||Ya||pn||Mt||mn||At)}function Ja(){if($==="connections"||$==="acceptance"){v=N=ra(A,N,re);return}if($==="project_config"){const j=jn(A,{level:I,projectId:re,buildingId:ge,floorId:x},re);j.level==="floor"?v={level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:j.floorId}:j.level==="building"?v={level:"building",projectId:j.projectId,buildingId:j.buildingId}:v=ra(A,void 0,j.projectId)}else v=ra(A,v,re)}function Gt(j){const C=A.floors.find(je=>je.id===j);if(!C)return;x&&x!==C.id&&(He?Y.set(x,{selectedId:He,drawerOpen:Je,drawerTab:Ee}):Y.delete(x)),x=C.id,ge=C.buildingId;const Ce=A.buildings.find(je=>je.id===C.buildingId);Ce&&(re=Ce.projectId,v={level:"floor",projectId:Ce.projectId,buildingId:Ce.id,floorId:C.id});const G=Y.get(C.id);G?(He=G.selectedId,Je=G.drawerOpen,Ee=G.drawerTab):(He=null,Je=!1),$t=!1,D=null,zt=1,Nt=0,Dt=0}function Ma(){if($!=="project_config")return;const j=I==="building"?ge:I==="overview"?re:"",C=e.querySelector("#deployment-content");j&&C&&Q.set(j,C.scrollTop)}function fo(j){const C=jn(A,j,re);re=C.projectId,ge=C.buildingId??"",x=C.floorId??"",I=C.level,Fe=C.level==="floor"?{selector:"[data-jump-floor-marking]"}:C.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:Q.get(ge)}:{selector:"[data-project-config-heading]",scrollTop:Q.get(re)}}async function pt(){const j=++se,C=x;if(!C){ee=[],be=[],me={},xe=we(),Ae=[],Me=[];return}let Ce=null;const G=[],je=(l,i)=>{const{status:p,detail:h}=oa(i);G.push(p==="forbidden"?`无权查看${l}（403）`:`${l}加载失败：${h}`)},[st,mt,nt,Ge,Oe,Ue,ke,Ye]=await Promise.all([t.getFloorDevices(C).catch(l=>(Ce=l,null)),t.listLightMarkers?t.listLightMarkers(C).catch(l=>(je("照明灯点",l),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(C).catch(l=>(je("Mesh 角色",l),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(C).catch(we):Promise.resolve(we()),t.listDeviceGroups?t.listDeviceGroups(C).catch(l=>(je("设备分组",l),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(C).catch(l=>(je("工程资料",l),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(C).catch(()=>null):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(C).catch(()=>""):Promise.resolve("")]);if(j!==se||C!==x)return;if(Ce!==null){const l=Oo(Ce,ua(A,C,!0));ee=[],Se.delete(C),ye[C]=l,dt(l.message??"设备列表加载失败")}else ee=st??[],Se.set(C,ee),ye[C]={state:"loaded"},G.length>0&&dt(G.join("；"));if(be=mt,me=nt,xe=Ge,ze[C]=Ge,Ae=Oe,Me=Ue,Ye?K[C]=Ye:delete K[C],ke?De[C]=ke:delete De[C],t.getDeviceParams&&ee.length>0&&await Promise.all(ee.map(async l=>{const i=await t.getDeviceParams(l.id).catch(()=>null);i&&j===se&&Te.set(l.id,i)})),j!==se||C!==x)return;He&&!ee.some(l=>l.id===He)&&(He=null,Je=!1,Ft=!1,Re=null);const vt=ee.find(l=>l.id===He);(!Re||Re.deviceId!==vt?.id)&&_t(vt)}let gn=0,On=0;async function va(){const j=++On,C=v.level==="all-projects"?A.projects.map(G=>G.id):[v.projectId].filter(Boolean),Ce=await Promise.allSettled(C.map(G=>t.listConnections(G)));j===On&&(de=[],E=new Set,Ce.forEach((G,je)=>{const st=C[je];G.status==="fulfilled"?de.push(...G.value.filter(mt=>mt.projectId===st)):E.add(st)}))}async function Kt(){const j=++gn,C=v,Ce=Rn(A,C),G=Ce.flatMap(ke=>Zt(ke.id)).filter(ke=>C.level!=="floor"||ke.id===C.floorId),je=$==="acceptance"||C.level==="floor",st=$==="device_groups"&&C.level!=="floor",mt=await Promise.all(Ce.map(async ke=>{const[Ye,vt,l]=await Promise.all([t.listPlanChangeAlerts?.(ke.id),je?t.listDeferredFloorIds?.(ke.id):void 0,je?t.listDeliverySnapshotMeta?.(ke.id):void 0]);return{alerts:Ye,deferred:vt??[],evidence:l}})),nt=async ke=>{let Ye=null;const[vt,l,i,p,h,U]=await Promise.all([t.getFloorDevices(ke.id).catch(ne=>(Ye=ne,null)),je?t.getEdgeSyncState?.(ke.id):void 0,je?t.getFloorFttRecord?.(ke.id):void 0,je?t.listDeliveryBatches(ke.id):void 0,je?t.getFloorCurrentSignature?.(ke.id):void 0,st?t.listDeviceGroups?.(ke.id):void 0]);return{id:ke.id,devices:vt,deviceError:Ye,sync:l,ftt:i,deliveries:p??[],signature:h,floorGroups:U}},Ge=[];for(let ke=0;ke<G.length;ke+=4){if(j!==gn)return;Ge.push(...await Promise.all(G.slice(ke,ke+4).map(nt)))}if(j!==gn)return;O.clear(),Se.clear(),ye={},ze={},De={},he={},Ne=new Set,W={},K={};const Oe=new Map;for(const ke of mt){Object.assign(he,ke.alerts),Object.assign(W,ke.evidence);for(const Ye of ke.deferred)Ne.add(Ye)}const Ue=[];for(const ke of Ge){if(ke.deviceError!==null||ke.devices===null){const Ye=Oo(ke.deviceError,ua(A,ke.id,!0));ye[ke.id]=Ye,Ue.push(Ye.message??"设备列表加载失败")}else Se.set(ke.id,ke.devices),ye[ke.id]={state:"loaded"};ke.floorGroups&&O.set(ke.id,ke.floorGroups.length),ke.sync&&(ze[ke.id]=ke.sync),ke.ftt&&(De[ke.id]=ke.ftt),ke.signature&&(K[ke.id]=ke.signature);for(const Ye of ke.deliveries)Ye.floorId===ke.id&&Oe.set(Ye.id,Ye)}Ue.length>0&&dt(Ue.join("；")),k=[...Oe.values()].sort((ke,Ye)=>Ye.frozenAt.localeCompare(ke.frozenAt))}async function Lt(){qt="",la=null;const j=await t.getSession().catch(()=>null);if(j&&(o=j),A=Qt(await t.getSpatialTree(),o.scope),A.projects.length===0)re="",ge="",x="",I="overview";else{A.projects.some(G=>G.id===re)||(re=A.projects[0].id,I="overview");const C=A.buildings.filter(G=>G.projectId===re);C.some(G=>G.id===ge)||(ge=C[0]?.id??"",I!=="overview"&&(I="overview"),x=""),(ge?Zt(ge):[]).some(G=>G.id===x)||(x="",I==="floor"&&(I=ge?"building":"overview"))}Ja(),await Promise.all([va(),Kt()]),await pt(),M()}const Nn=j=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Nn),document.removeEventListener("click",vn),yn?.(),r.destroy();return}if(j.key==="Escape"){const C=e.querySelector(".dep-action-popover:popover-open");if(C){j.preventDefault(),C.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(C.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&j.preventDefault(),le.saving)return;aa?(aa=null,M()):xs()?(fn(),M()):Rt||Bt||Xe?(Rt=!1,Bt=null,Xe=!1,M()):c?(c=!1,M(),e.querySelector(".pacom-path-trigger")?.focus()):$t?($t=!1,M()):Je&&xo();return}kl(j,e)},vn=j=>{if(!document.body.contains(e)){document.removeEventListener("click",vn);return}const C=j.target;Rt&&!C?.closest(".dep-more-wrap")&&(Rt=!1,M()),Bt&&!C?.closest(".dep-conn-ops")&&(Bt=null,M()),Xe&&!C?.closest(".dep-l2-more-wrap")&&(Xe=!1,M()),c&&!C?.closest('[data-role="global-space-wrap"]')&&(c=!1,M())};document.addEventListener("keydown",Nn),document.addEventListener("click",vn);function bn(){const j=e.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${Nt}px, ${Dt}px) scale(${zt})`);const C=e.querySelector('[data-role="dep-zoom-label"]');C&&(C.textContent=`${Math.round(zt*100)}%`)}let ba,Un=!1;function hn(j){return j.kind==="connection_probe"?$==="connections"&&Da(de,v,o.scope).some(C=>C.id===j.objectId&&C.projectId===j.projectId):j.kind==="floor_test"&&$==="acceptance"?za(Yt()).some(C=>C.id===j.floorId):re===j.projectId&&x===j.floorId}async function Ca(j,C,Ce,G,je=!1){if(Un||!o.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const st=j==="connection_probe"?Da(de,v,o.scope).find(Ge=>Ge.id===C):void 0;if(j==="connection_probe"&&!st)return;const mt=st?.projectId??A.buildings.find(Ge=>Ge.id===A.floors.find(Oe=>Oe.id===G)?.buildingId)?.projectId;if(!mt||!o.scope.allowedProjectIds.includes(mt)||G&&!o.scope.allowedFloorIds.includes(G))return;const nt=je?ba?.request:{requestId:crypto.randomUUID(),kind:j,objectId:C,projectId:mt,floorId:G,deviceIds:Ce};if(!(!nt||!hn(nt))){Un=!0,je||(ba=void 0),qt="",rt="",M();try{const Ge=j==="floor_test"&&G?K[G]:void 0,Oe=je&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(nt.requestId,nt):await t.runDeploymentDiagnostic(nt),Ue=ll(nt,Oe,t.mode);if(hn(nt)){ba={request:nt,receipt:Oe};const Ye=`${t.mode==="demo"?"演示回执":"设备回执"}：${Ue.confirmed} 已确认、${Ue.waiting} 待回读、${Ue.failed} 失败。`;Ue.failed?dt(Ye):Et(Ye)}if(j==="floor_test"&&G&&Ue.total&&Ue.confirmed===Ue.total&&t.recordFloorFttPass){if(!Ge||!t.getFloorCurrentSignature||await t.getFloorCurrentSignature(G)!==Ge)throw new Error("楼层配置已变化，请重新发起全层自检");const ke=await t.recordFloorFttPass(G,Ue.total,{requestId:nt.requestId,configSignature:Ge});(za(Yt()).some(Ye=>Ye.id===G)||x===G)&&(De[G]=ke)}}catch(Ge){hn(nt)&&dt(`未取得有效设备回执。${Ot(Ge)}`)}finally{Un=!1,M()}}}function go(j){Ca("device_test",j.id,[j.id],j.floorId)}async function vo(j){const C=Se.get(j)??[],Ce=_a(Yt(),j);if(Ce.deferred||Ce.blockers.some(G=>!G.includes("FTT"))||!C.length||ze[j]?.dirty||C.some(G=>!G.planPoint||!G.physicalInstalled||!G.hardwareBinding||G.connectivity!=="online")){dt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),M();return}await Ca("floor_test",j,C.map(G=>G.id),j)}function Ss(){const j=ee.filter(ma),C=[],Ce=j.filter(Ue=>Ue.connectivity==="offline"),G=j.filter(Ue=>Ue.connectivity==="unknown"||!Ue.hardwareBinding&&Ue.connectivity!=="offline"),je=j.filter(Ue=>Ue.connectivity==="online"),st=j.filter(Ue=>!Ue.planPoint),mt=j.filter(Ue=>me[Ue.id]?.proxy).length,nt=j.filter(Ue=>me[Ue.id]?.relay).length,Ge=j.length?nt/j.length:0;j.length===0?C.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Ce.length>0&&Ce.forEach(Ue=>C.push({level:"fail",title:`无线节点不可达：${Ue.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Ue.id})),G.length>0&&C.push({level:"warn",title:`尚有 ${G.length} 台无线节点待绑定入网`,detail:`${G.map(Ue=>Ue.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:G[0]?.id}),Ce.length===0&&G.length===0&&je.length>0&&C.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${je.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&mt<1?C.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&C.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ge>.25&&j.length>=4&&C.push({level:"warn",title:`中继比例偏高（${Math.round(Ge*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),st.length>0&&C.push({level:"warn",title:`尚有 ${st.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Wa=C;const Oe=C.filter(Ue=>Ue.level!=="ok").length;Et(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${je.length} 台，待处理 ${Oe} 项）。`),M()}function Is(){const j=Oe=>`"${String(Oe).replaceAll('"','""')}"`,C=Yt(),Ce=Oe=>ua(A,Oe,!0);if($==="acceptance"){const Oe=za(C).filter(i=>!C.deferredFloorIds.has(i.id)),Ue=Oe.filter(i=>ye[i.id]&&ye[i.id].state!=="loaded");if(Ue.length>0){const i=Ue.map(p=>ye[p.id]?.message??`${Ce(p.id)}：设备读取失败`).join("；");dt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${i}）。`),M();return}const ke=[`[楼层部署汇总 - ${Co(C)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Oe.map(i=>{const p=_a(C,i.id),h=is(C,i.id,p);return[Ce(i.id),p.deferred?"本期不纳入（暂缓）":"纳入本期",p.planAlert?"换图待核对":p.hasPlan?`已就绪(v${i.plan?.planVersion??1})`:"待传底图",`${p.placedCount}/${p.deviceCount}`,`${p.boundVerifiedCount}/${p.deviceCount}`,`${p.onlineCount}/${p.deviceCount}`,p.deferred?"本期不纳入":p.deviceCount===0?"未部署":p.syncDirty?"待同步":"已同步",p.deferred?"不适用":p.deviceCount===0?"未部署":p.fttRecord?"已通过":"未自检",h.label,h.currentVersionTag||"—",p.blockers.join(" / ")||"无"].map(j).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Oe.flatMap(i=>(Se.get(i.id)??[]).map(p=>[Ce(i.id),p.name,p.category,_n(p.logicalZoneId),p.planPoint?`${Math.round(p.planPoint.x*100)}%/${Math.round(p.planPoint.y*100)}%`:"未标记",p.hardwareBinding?`${p.hardwareBinding.protocol} ${p.hardwareBinding.networkAddress}`:"未绑定",p.physicalInstalled?"已复核":"待复核",p.connectivity==="online"?"在线":p.connectivity==="unknown"?"待入网":"离线"].map(j).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...k.filter(i=>Oe.some(p=>p.id===i.floorId)).map(i=>{const p=Ta(C,i),h=W[i.id],U=h?.signedOffBy?`签收:${h.signedOffBy}`:h?.rejectedBy?`退回:${h.rejectedBy}`:"—";return[i.versionTag,Ce(i.floorId),`${i.verifiedCount}/${i.deviceCount}`,p.actionLabel,p.validityLabel,p.latestEffectiveVersion,i.frozenBy,U,i.frozenAt,i.note??""].map(j).join(",")})],Ye=new Blob([`\uFEFF${ke.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),vt=URL.createObjectURL(Ye),l=document.createElement("a");l.href=vt,l.download=`pacom-deployment-checklist-${Co(C).replaceAll(" / ","-")}.csv`,l.click(),URL.revokeObjectURL(vt);return}const G=$==="device_list"?Jo(C):ee,je=($==="device_list"&&v.level!=="floor"?Object.entries(ye):x&&ye[x]?[[x,ye[x]]]:[]).filter(([,Oe])=>Oe.state!=="loaded");if(je.length>0&&G.length===0){dt(`当前范围设备列表读取失败或无权查看，无法导出：${je.map(([,Oe])=>Oe.message).filter(Boolean).join("；")}`),M();return}const st=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...G.map(Oe=>[ua(A,Oe.floorId,!0),Oe.name,Oe.category,_n(Oe.logicalZoneId),Oe.planPoint?`${Math.round(Oe.planPoint.x*100)}%/${Math.round(Oe.planPoint.y*100)}%`:"未标记",Oe.hardwareBinding?`${Oe.hardwareBinding.protocol} ${Oe.hardwareBinding.networkAddress}`:"未绑定",Oe.physicalInstalled?"已复核":"待复核",Oe.connectivity==="online"?"在线":Oe.connectivity==="unknown"?"待入网":"离线"].map(j).join(",")),...je.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...je.map(([Oe,Ue])=>[Ce(Oe),Ue.state==="forbidden"?"无权查看（403）":"读取失败",Ue.message??""].map(j).join(","))]:[]],mt=new Blob([`\uFEFF${st.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),nt=URL.createObjectURL(mt),Ge=document.createElement("a");Ge.href=nt,Ge.download="pacom-device-list.csv",Ge.click(),URL.revokeObjectURL(nt),je.length>0&&(dt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${je.map(([Oe])=>Ce(Oe)).join("、")}`),M())}async function ks(j){const C=A.buildings.find(G=>G.id===j);if(!C||!t.upsertFloor)return 0;const Ce=Pn(C,Zt(C.id));for(const G of Ce)await t.upsertFloor({buildingId:C.id,kind:G.kind,level:G.level,name:G.name});return Ce.length}function js(j,C){const Ce=Ge=>`"${String(Ge).replaceAll('"','""')}"`,G=Ta(Yt(),j,C),je=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,G.actionLabel,G.validityLabel,G.latestEffectiveVersion,C.floorName,C.planVersion>0?`v${C.planVersion}`:"无底图",`v${C.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,C.signedOffBy??"—",C.signedOffAt??"—",C.rejectedBy??"—",C.rejectReason??"—",C.signOffNote??j.note??""].map(Ce).join(","),"","[逐设备核验快照]",...C.snapshotSource==="legacy_missing"?[Ce("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...C.devices.map(Ge=>[Ge.name,Ge.category,Ge.zoneLabel,Ge.placed&&Ge.planX!==void 0&&Ge.planY!==void 0?`${Math.round(Ge.planX*100)}%/${Math.round(Ge.planY*100)}%`:Ge.placed?"已标记":"未标记",Ge.gatewayName??"—",Ge.bound?`${(Ge.protocol??"").toUpperCase()} ${Ge.address??""}`:"未绑定",Ge.portOrChannel??"—",Ge.paramsSummary??"默认参数",Ge.physicalInstalled?"已复核":"待复核",Ge.connectivity==="online"?"在线":Ge.connectivity==="unknown"?"待入网":"离线"].map(Ce).join(","))]],st=new Blob([`\uFEFF${je.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(st),nt=document.createElement("a");nt.href=mt,nt.download=`pacom-snapshot-${j.versionTag}.csv`,nt.click(),URL.revokeObjectURL(mt)}function bo(){return v.level==="all-projects"?E.size:Number(E.has(v.projectId))}function Es(){const j=Da(de,v,o.scope).filter(Bn).length,C=bo(),G=(j?`当前范围有 ${j} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(C?`${C} 个项目的通道未能读取。`:""),je=(st,mt,nt,Ge)=>`
      <button type="button" class="pacom-unified-item" aria-current="${$===st}" data-dep-nav="${st}" ${Ge&&nt?`data-dep-hint="${n(Ge)}"`:""}>
        ${mt?ce(mt,16):""}
        <span>${Qa[st].title}</span>
        ${nt?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${nt}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单">
        ${je("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${$.startsWith("device_")&&!B}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${B}" aria-controls="dep-device-children" aria-label="${B?"收起":"展开"}设备部署子菜单">${ce("network",16)}${ce("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${B?"":"hidden"}>
            ${je("device_marking")}
            ${je("device_list")}
            ${je("device_groups")}
            ${je("device_network",void 0,x&&v.level==="floor"&&xe.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${je("connections","plug",j?"crit":C?"warn":void 0,G)}
        ${je("acceptance","clipboard-check")}
      </nav>
    `}function ho(j){if(A.projects.length===0)return"";if($==="project_config"){if(I!=="overview")return"";const C=na(j,d.spatial,"待后端空间建档接口对接"),Ce=A.buildings.some(G=>G.projectId===re);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${C}>+ 新建项目</button>
        ${Ce?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${na(j,d.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if($.startsWith("device_")&&v.level!=="floor"){const C=$==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if($==="device_network")return"";const Ce=$==="device_groups",G=za(Yt()).length?na(j,Ce?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return C+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Ce?"group":"device")+'" '+G+">"+(Ce?"+ 新建分组":"+ 新增设备")+"</button>"}if($==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${na(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if($==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||ee.length===0?`disabled title="${j?ye[x]?.state!=="loaded"?n(ye[x]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${na(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if($==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${na(j,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if($==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${na(j,d.edgeSync,"待后端边缘同步接口对接")}>${xe.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if($==="connections"){const C=na(j,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Rt}" aria-label="更多操作" title="更多操作">${ce("more-horizontal",16)}</button>
          ${Rt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${C}>
                     ${ce("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${na(j,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Vn(j){return{floor:j,zones:A.zones.filter(C=>C.floorId===j.id),devices:ee.filter(C=>C.floorId===j.id),canWrite:C=>!!t.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(j.id)&&(!o.scope.allowedZoneIds?.length||!!(C&&o.scope.allowedZoneIds.includes(C)))}}function yo(j){tt(),At={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},M()}function $o(j){return!!t.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(j)}function Yt(){return{session:o,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:A,activeNav:$,projectDrill:I,activeProjectId:re,activeBuildingId:ge,activeFloorId:x,floorDevices:$==="device_list"&&v.level!=="floor"?[...Se.values()].flat():ee,buildingDevicesByFloor:Se,floorDeviceLoadState:ye,lightMarkers:be,meshRoles:me,edgeSync:xe,edgeSyncByFloor:ze,deviceParams:Te,groups:Ae,floorDocs:Me,connections:de,unreadConnectionProjects:bo(),buildingDeliveries:k,deliverySnapshotMetaMap:W,floorCurrentSignatures:K,planChangeAlerts:he,floorFttRecords:De,deferredFloorIds:Ne,floorListFilter:q,floorListSearch:X,l2MoreOpen:Xe,batchAreaOpen:Ve,batchAreaIncludeBelow:_,batchAreaIncludeRoof:R,floorDetailTab:g,editingZoneId:D,canvasBrush:Z,canvasSearch:pe,canvasNotice:et,deviceFilter:We,hudPoolOpen:ot,drawerOpen:Je,drawerTab:Ee,selectedId:He,bindingDraft:Re,bindingDraftVersion:He?ut.get(He)?.version:void 0,editingDeviceMeta:Ft,placingMode:$t,zoom:zt,panX:Nt,panY:Dt,listSearch:xt,inventoryView:Tt,groupSearch:Jt,selectedGroupId:fa,listStatusFilter:Ut,listCategoryFilter:Ha,topoMode:rn,meshFindings:Wa,connViewMode:cn,connSearch:Vt,connStatusFilter:ea,expandedConnId:it,selectedTopoConnId:it,viewScope:v,connMenuOpenId:Bt,copiedEndpointId:Za,connMoreOpen:Rt,acceptanceFilter:J,progressView:T,batchFttResult:P,modalError:L,returnTrail:F,showNewProjectModal:H,projFormDraft:oe,showEditProjectModal:qe,showNewBuildingModal:Ie,bldFormDraft:Pe,editingBuildingId:Ze,showNewFloorModal:at,floorFormDraft:ht,showBatchModal:_e,batchDropActive:ct,pendingBatchUploads:gt,batchBusy:St,batchCompleted:ga,copyZoneSourceFloorId:Ka,copyTargetFloorIds:ta,showNewDevModal:dn,groupModal:jt,connModal:Ya,connFormDraft:La,showFreezeModal:pn,freezeTargetFloorId:un,snapshotDetailModal:Mt,snapshotRejectOpen:Fa,snapshotRejectReason:Xa,planSwapReviewFloorId:mn,confirmDialog:At,lightboxPlan:aa,sortedBuildingFloors:Zt,getZoneLabel:_n}}const wo=new Map;let yn;const Ls=Il(e);function Fs(j){const C=le,Ce=j.matches("[data-create-project], [data-save-project]"),G=j.matches("[data-create-project], [data-create-bld]"),je=C.project,st=C.building,mt=()=>o.scope.canEditDeployment&&(Ce?G?!!t.createProject:!!t.updateProject&&!!je&&o.scope.allowedProjectIds.includes(je.id):G?!!t.createBuildingWithFloors&&o.scope.allowedProjectIds.includes(j.dataset.createBld??""):!!t.updateBuilding&&!!st&&o.scope.allowedBuildingIds.includes(st.id));!Ce&&G&&jl(j);const nt=Ue=>{const ke=j.querySelector('button[type="submit"]');let Ye=!1;if(Ce){const vt=j.querySelector('[name="pConfirmLocation"]'),l=zl(j,oe?.imageUrl);Ue instanceof HTMLInputElement&&["pLng","pLat"].includes(Ue.name)&&(l.lng!==oe?.lng||l.lat!==oe?.lat)&&(vt.checked=l.confirmed=!1);const i=fs(l,je?.location),p=vt.closest("label");p.hidden=!(i.changed&&i.valid),p.hidden&&(vt.checked=l.confirmed=!1),p.querySelector("span").textContent=i.point?`确认${G?"使用":"更新"}以上坐标（${je?.location?.crs??"GCJ02"}）`:"确认清除项目坐标",j.querySelector("[data-coordinate-error]").hidden=i.valid,oe=l;const h=Po(l,je);Ye=!!h&&Object.keys(h).length>0}else{const vt=Rl(j,Pe?.imageUrl);if(Pe=vt,G)Ye=!!vt.name.trim()&&zn(vt).ok;else if(st){const l=To(vt,st);Ye=!!l&&Object.keys(l).length>0}}ke.disabled=!mt()||C.saving||C.readingImage||!Ye||j.matches(":invalid")};j.addEventListener("input",Ue=>nt(Ue.target)),j.addEventListener("change",Ue=>nt(Ue.target)),nt(),C.saving&&Ge();function Ge(){j.setAttribute("aria-busy","true"),j.querySelectorAll("input,button").forEach(Ue=>{Ue.disabled=!0})}const Oe=j.querySelector("[data-object-image]");Oe.addEventListener("cancel",()=>Oe.focus({preventScroll:!0})),Oe.addEventListener("change",async()=>{const Ue=Oe.files?.[0];if(!Ue||!mt()||C.saving)return;const ke=++C.imageSequence;C.readingImage=!0,Oe.value="",Oe.focus({preventScroll:!0}),L="",j.querySelector("[data-object-error]").textContent="",nt();try{const Ye=await Kn(Ue,Ce?1400:1200,Ce?.82:.84);if(C!==le||ke!==C.imageSequence||!e.isConnected)return;Ce&&oe&&(oe.imageUrl=Ye),!Ce&&Pe&&(Pe.imageUrl=Ye)}catch(Ye){if(C!==le||ke!==C.imageSequence)return;L=Ot(Ye)}finally{C===le&&ke===C.imageSequence&&e.isConnected&&(C.readingImage=!1,M())}}),j.addEventListener("submit",async Ue=>{if(Ue.preventDefault(),C!==le||C.saving||C.readingImage||!mt()||(nt(),j.querySelector('button[type="submit"]').disabled||!j.reportValidity()))return;const ke=oe,Ye=Pe;C.saving=!0,Ge();let vt,l;try{if(Ce&&ke){const i=Po(ke,je,new Date().toISOString());if(G){const p=await t.createProject({...i,name:ke.name.trim(),location:i.location??void 0});if(C!==le||!e.isConnected)return;$="project_config",I="overview",re=p.id,ge=x="",v=N=Na({level:"project",projectId:p.id}),vt={selector:"[data-open-new-bld]"},l=`已创建项目「${p.name}」。`}else await t.updateProject(je.id,i),l=`已保存项目「${ke.name.trim()}」信息。`}else if(Ye&&G){const i=zn(Ye);if(!i.ok||!Ye.floorMode)throw new Error("请检查楼层范围。");const p={projectId:j.dataset.createBld,name:Ye.name.trim(),managedFloorMode:Ye.floorMode,aboveFloors:i.aboveFloors,belowFloors:i.belowFloors,hasRoof:i.hasRoof,areaSqm:Ye.area?Number(Ye.area):null,imageUrl:Ye.imageUrl,floors:i.floors.map(ve=>({...ve,areaSqm:ve.kind==="above"&&Ye.stdFloorArea?Number(Ye.stdFloorArea):null}))},h=JSON.stringify(p);C.createRequest?.key!==h&&(C.createRequest={key:h,id:crypto.randomUUID()});const U=await t.createBuildingWithFloors({...p,requestId:C.createRequest.id});if(C!==le||!e.isConnected)return;Ma(),ge=U.building.id;const ne=U.floors.length===1?U.floors[0]:void 0;x=ne?.id??"",I=ne?"floor":"building",g="zones",q="all",X="",vt={selector:"[data-project-location-current]"},l=ne?`已创建「${U.building.name}」，请上传 ${ne.name} 底图。`:`已创建「${U.building.name}」及 ${U.floors.length} 个楼层。`}else{const i=To(Ye,st);await t.updateBuilding(st.id,i),l=`已保存楼宇「${Ye.name.trim()}」参数。`}}catch(i){C===le&&e.isConnected&&(C.saving=!1,L=Ot(i),M());return}if(!(C!==le||!e.isConnected)){C.saving=!1,tt(),rt=l,vt&&(Fe=vt);try{await Lt()}catch{qt="已保存。页面加载失败，请刷新后继续。",M()}}})}function M(){const j=Ls();yn?.(),$!==ae&&$.startsWith("device_")&&(B=!0),ae=$,ws(),r.close();const C=Yt(),{canEdit:Ce}=C,G=o.scope.activeOverrides.find(h=>h.module==="deployment"&&h.status==="active"),je=G?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${G.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${n(G.approvedBy)} ｜ 到期自动收回：${n(G.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(G.reason)}</span>
          </div>
        </div>`:"",st=Qa[$],mt=!!A.projects.length&&v.level!=="floor"&&["device_marking","device_groups","device_network"].includes($),nt=$==="device_marking"&&!mt,Ge=$==="project_config"&&I!=="overview",Oe=A.projects.length&&!Ge?sa({tree:A,session:o,scope:v,maxGranularity:st.granularity,isOpen:c,searchKeyword:te,placement:"content"}):"",Ue=ba?.request,ke=Ue&&hn(Ue)?ba:void 0,Ye=ke?.request.kind==="connection_probe"?[ke.request.objectId]:ke?.request.deviceIds??[],vt=ke?`<details class="dep-receipts"><summary>逐对象回执（${ke.receipt.results.length} / ${Ye.length}）</summary>
      ${Ye.map(h=>{const U=ke.receipt.results.find(ve=>ve.targetId===h),ne=ee.find(ve=>ve.id===h)?.name??de.find(ve=>ve.id===h)?.name??h;return`<p>${n(ne)} · ${U?{queued:"已排队",confirmed:"已确认",failed:"失败"}[U.status]:"待回读"} ${U?`<time>${n(U.recordedAt)}</time> ${n(U.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",l=(qt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${n(qt)}</span>
           ${la?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${la.nav}">${n(la.label)}</button>`:""}
         </div>`:"")+vt,i=Ea?{dialogs:rl(C,Ea),evidenceDock:""}:El(C);e.innerHTML=`
      <div class="pacom-shell dep-workspace-shell">
        <div class="pacom-unified-sheet">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
            </div>
            <div class="pacom-header-meta">
              ${Ce?G?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>
          ${Es()}
          <div class="dep-content-bounds">
            <main id="deployment-content" tabindex="-1" aria-label="部署正文">
          ${nt?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${st.title}</h2>
                        ${F?`<button type="button" class="dep-return-pill" data-return-trail="1">${ce("arrow-left",14)}<span>返回${n(F.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${st.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${ho(Ce)}
                    </div>
                  </div>
                  ${Oe}
                  ${je}
                  ${l}
                  ${Fl(C)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ge?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${$==="project_config"?'tabindex="-1" data-project-config-heading':""}>${st.title}</h2>
                              ${F?`<button type="button" class="dep-return-pill" data-return-trail="1">${ce("arrow-left",14)}<span>返回${n(F.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${st.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${ho(Ce)}
                          </div>
                        </div>`}
                  ${Ge&&F?`<button type="button" class="dep-return-pill" data-return-trail>${ce("arrow-left",14)} 返回${n(F.label)}</button>`:""}
                  ${Oe}
                  ${je}
                  ${rt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(rt)}</span></div>`:""}
                  ${l}
                  ${mt?cl(C,O):$==="project_config"?ql(C,h=>u.render(h,$o(h.id)),h=>y.render(Vn(h))):$==="device_list"?Ml(C):$==="device_groups"?Cl(C):$==="device_network"?Al(C):$==="connections"?$l(C):wl(C)}
                </div>
              </div>`}
            </main>
          </div>
          ${i.evidenceDock}
        </div>
      </div>
      ${i.dialogs}
    `;const p=e.querySelector(".pacom-header-meta");if(p&&s?.(p),Cs(),Sl(e),r.bind(e),j(),Fe){const{selector:h,scrollTop:U}=Fe;Fe=void 0;const ne=e.querySelector("#deployment-content");ne&&U!==void 0&&(ne.scrollTop=U),(e.querySelector(h)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:U!==void 0})}}function $n(j,C){const Ce=A.buildings.filter(je=>j==="project"?je.projectId===C:je.id===C),G=A.floors.filter(je=>Ce.some(st=>st.id===je.buildingId));return no(Yt(),G.map(je=>je.id))}async function Ms(j){if(le.saving)return;const C=le,Ce=j.kind==="delete_project"||j.kind==="delete_building";if(Ce){C.saving=!0;const G=e.querySelector("[data-confirm-dialog-ok]");G&&(G.disabled=!0)}try{if(j.kind==="delete_project"){const G=A.projects.find(st=>st.id===j.projectId);if(!G||!t.deleteProject)throw new Error("当前对象不可删除。");const je=$n("project",G.id);if(je)throw new Error(je);if(await t.deleteProject(G.id),C!==le||!e.isConnected)return;C.saving=!1,tt(),I="overview",rt=`已删除项目「${G?.name??j.projectId}」。`,await Lt()}else if(j.kind==="delete_building"){const G=A.buildings.find(st=>st.id===j.buildingId);if(!G||!t.deleteBuilding)throw new Error("当前对象不可删除。");const je=$n("building",G.id);if(je)throw new Error(je);if(await t.deleteBuilding(G.id),C!==le||!e.isConnected)return;C.saving=!1,tt(),I="overview",rt=`已删除楼宇「${G?.name??j.buildingId}」。`,await Lt()}else if(j.kind==="delete_floor"){const G=A.floors.find(je=>je.id===j.floorId);await t.deleteFloor?.(j.floorId),tt(),I="building",rt=`已删除楼层「${G?.name??j.floorId}」。`,await Lt()}else if(j.kind==="clear_floor_plan"){const G=A.floors.find(je=>je.id===j.floorId);G&&await t.upsertFloor?.({id:G.id,buildingId:G.buildingId,kind:G.kind,level:G.level,name:G.name,areaSqm:G.areaSqm,expectedPlanVersion:G.plan?.planVersion??0,planImageUrl:null}),tt(),rt=`已清空「${G?.name??""}」平面底图。`,await Lt()}else if(j.kind==="delete_zone"){const G=A.zones.find(je=>je.id===j.zoneId);await t.deleteZone?.(j.zoneId,j.revision),G&&y.removed(G.floorId,G.id),D===j.zoneId&&(D=null),Fe={selector:"[data-zone-choice]"},tt(),rt=`已删除功能区「${G?.name??""}」。`,await Lt()}else if(j.kind==="delete_doc"){const G=Me.find(je=>je.id===j.docId);await t.deleteFloorDoc?.(j.docId),tt(),rt=`已移除工程资料「${G?.name??""}」。`,await pt(),M()}else if(j.kind==="delete_device"){const G=ee.find(je=>je.id===j.deviceId);await t.deleteDeploymentDevice?.(j.deviceId),He===j.deviceId&&(He=null,Je=!1,Ft=!1,Re=null),tt(),rt=`已删除设备「${G?.name??""}」（关联分组与灯点已同步清理）。`,await Kt(),await pt(),M()}else if(j.kind==="delete_group"){const G=Ae.find(je=>je.id===j.groupId);await t.deleteDeviceGroup?.(j.groupId),tt(),rt=`已删除设备分组「${G?.name??""}」。`,await pt(),M()}else if(j.kind==="delete_connection"){const G=de.find(je=>je.id===j.connectionId);await t.deleteConnection?.(j.connectionId),tt(),rt=`已删除接入通道「${G?.name??""}」。`,await va(),M()}else j.kind==="restart_edge"&&(await t.restartEdgeService?.(j.projectId),tt(),rt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",M())}catch(G){if(Ce&&C===le&&e.isConnected){C.saving=!1,At=null,L=Ot(G),M();return}if(Ce)return;tt(),dt(G),M()}}let Hn="binding";function xo(){if(Je=!1,$t=!1,Ft=!1,M(),!He)return;const j=CSS.escape(He);($==="device_list"?e.querySelector(Hn==="binding"?`[data-view-binding="${j}"]`:`[data-object-actions="dep-device-${j}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${j}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Cs(){e.querySelectorAll(".dep-action-popover").forEach(l=>{l.addEventListener("toggle",()=>{if(!l.matches(":popover-open"))return;const i=e.querySelector(`[popovertarget="${CSS.escape(l.id)}"]`);if(i){if(!CSS.supports("position-area","bottom span-left")){const p=i.getBoundingClientRect();l.style.left=Math.max(8,Math.min(p.right-l.offsetWidth,innerWidth-l.offsetWidth-8))+"px",l.style.top=(p.bottom+l.offsetHeight+8<innerHeight?p.bottom+4:Math.max(8,p.top-l.offsetHeight-4))+"px"}l.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const j=I==="overview"&&$==="project_config"?re:ge,C=wo.get(j)??{projectZoom:1,floorZoom:1,detail:!0};if(wo.set(j,C),yn=ml(e,C),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(ba){const l=ba.request;Ca(l.kind,l.objectId,l.deviceIds,l.floorId,!0)}}),$==="project_config"&&I==="floor"){const l=A.floors.find(i=>i.id===x&&i.buildingId===ge);l&&u.bind(e,l,$o(l.id),async i=>{if(!t.saveFloorManagementBoundary||i.floorId!==x||$!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const p=await t.saveFloorManagementBoundary(i);return A={...A,floors:A.floors.map(h=>h.id===p.id?p:h)},$==="project_config"&&I==="floor"&&x===p.id&&M(),p}),l&&y.bind(e,Vn(l),{save:i=>{if(!t.upsertZone||$!=="project_config"||I!=="floor"||x!==i.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(i)},saved:i=>{A={...A,zones:A.zones.some(p=>p.id===i.id)?A.zones.map(p=>p.id===i.id?i:p):[...A.zones,i]},$==="project_config"&&I==="floor"&&x===i.floorId&&(Et(`已保存「${i.name}」的功能区轮廓。`),M(),e.querySelector("[data-zone-choice]")?.focus())},remove:yo,reload:Lt})}Ua(e,{onToggle:()=>{c=!c,M(),e.querySelector(c?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:l=>{te=l,M();const i=e.querySelector("[data-global-space-search]");i&&(i.focus(),i.setSelectionRange(l.length,l.length))},onPick:async l=>{const i=ra(A,l,re);c=!1,te="",rt="",qt="",$==="project_config"&&Ma(),($==="connections"||$==="acceptance"||i.level==="project")&&(N=i),$==="connections"&&(ea="all",Vt="",it=null,Bt=null),v=i,re=i.level==="all-projects"?A.projects[0]?.id??"":i.projectId,i.level==="floor"?Gt(i.floorId):(ge=i.level==="building"?i.buildingId:"",x="",He=null,Je=!1,$t=!1),$==="project_config"&&(I="overview",Fe={selector:"[data-project-config-heading]",scrollTop:Q.get(re)}),F=null,await Promise.all([Kt(),va(),pt()]),M(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const Ce=e.querySelector("[data-device-disclosure]");function G(l){B=l,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String($.startsWith("device_")&&!l));const i=e.querySelector("#dep-device-children");i&&(i.hidden=!l),Ce?.setAttribute("aria-expanded",String(l)),Ce?.setAttribute("aria-label",l?"收起设备部署子菜单":"展开设备部署子菜单")}Ce?.addEventListener("click",()=>G(!B)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{G(!0);const l=$.startsWith("device_")?$:"device_marking",i=e.querySelector(`.pacom-unified-rail [data-dep-nav="${l}"]`);l===$?i?.focus():i?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",l=>{tt(),Ea=l.currentTarget.dataset.pickTarget==="group"?"group":"device",M()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async l=>{l.preventDefault();const i=Ea,p=String(new FormData(l.currentTarget).get("target")??"");if(!i||!o.scope.canEditDeployment||!za(Yt()).some(U=>U.id===p))return;const h=v;tt(),Gt(p),F={nav:$,label:Qa[$].title,scope:h,floorId:p},await pt(),M(),e.querySelector(i==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(l=>{l.onclick=async()=>{const i=l.dataset.deployFloor,p=v;A.floors.some(h=>h.id===i)&&(Gt(i),F={nav:$,label:"楼层列表",scope:p,floorId:i},await pt(),M(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.depNav??"project_config",p=!!l.closest(".pacom-unified-rail"),h=i==="connections"&&p;if(!($===i&&p&&!h)){if(h&&(N=v,ea=Da(de,v,o.scope).some(Bn)?"attention":"all",Vt="",it=null),i.startsWith("device_")&&(B=!0),Ma(),$=i,Je=!1,$t=!1,Rt=!1,Bt=null,Xe=!1,F=null,rt="",et="",qt="",la=null,i==="project_config"){fo(ue),await Lt();return}if((i==="acceptance"||i==="connections")&&(N.level!=="all-projects"&&N.projectId!==re&&(N=ra(A,void 0,re)),v=N),v.level==="floor"?Gt(v.floorId):(x="",ge=v.level==="building"?v.buildingId:"",He=null),Ja(),await Promise.all([Kt(),va()]),await pt(),M(),p){const U=h&&ea==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${i}"]`;e.querySelector(U)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!F)return;const{nav:l,projectOrigin:i,scope:p,deviceId:h,floorId:U}=F;if(p&&(v=ra(A,p,re),(l==="connections"||l==="acceptance")&&(N=v),x=v.level==="floor"?v.floorId:"",ge=v.level==="floor"||v.level==="building"?v.buildingId:"",v.level!=="all-projects"&&(re=v.projectId),Je=!1,He=null),F=null,$=l,rt="",et="",qt="",l==="project_config"){fo(i),await Lt();return}await Kt(),l==="connections"&&await va(),await pt(),M(),U&&e.querySelector(`[data-deploy-floor="${CSS.escape(U)}"], [data-matrix-floor="${CSS.escape(U)}"]`)?.focus(),h&&e.querySelector(`[data-open-scoped-device="${CSS.escape(h)}"], [data-topo-jump="${CSS.escape(h)}"], [data-matrix-device="${CSS.escape(h)}"]`)?.focus(),He&&e.querySelector(`[data-topo-jump="${CSS.escape(He)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{et="",M()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",l=>{l.stopPropagation(),Xe=!Xe,M()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Xe=!1,Ve=!Ve,M()}),e.querySelectorAll("[data-batch-area-opt]").forEach(l=>{l.addEventListener("change",()=>{l.dataset.batchAreaOpt==="below"&&(_=l.checked),l.dataset.batchAreaOpt==="roof"&&(R=l.checked),M()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Ve=!1,M()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.applyBatchArea,h=Number(new FormData(i).get("batchStdArea")??0);if(!Number.isFinite(h)||h<=0)return;const U=Zt(p).filter(ne=>ne.areaSqm?!1:ne.kind==="above"?!0:ne.kind==="below"?_:ne.kind==="roof"?R:!1);if(U.length===0){dt("当前勾选范围内没有空缺面积的楼层。"),M();return}try{for(const ne of U)await t.upsertFloor?.({id:ne.id,buildingId:ne.buildingId,kind:ne.kind,level:ne.level,name:ne.name,areaSqm:h});Ve=!1,Et(`已为 ${U.length} 个楼层（${U.map(ne=>ne.name).slice(0,4).join("、")}${U.length>4?" 等":""}）批量填入面积 ${h} m²。`),await Lt()}catch(ne){dt(ne),M()}}),e.querySelectorAll("[data-drill-building]").forEach(l=>{const i=async()=>{const p=l.dataset.drillBuilding;if(!p)return;const h=A.buildings.find(U=>U.id===p);h&&(Ma(),re=h.projectId,ge=h.id,x="",He=null,Je=!1,$t=!1,Xe=!1,q="all",X="",I="building",Fe={selector:"[data-project-location-current]",scrollTop:Q.get(h.id)},Ja(),await Kt(),await pt(),M())};l.addEventListener("click",p=>{const h=p.target?.closest("button, label, input");h&&h!==l||i()}),l.addEventListener("keydown",p=>{!(l instanceof HTMLButtonElement)&&(p.key==="Enter"||p.key===" ")&&p.target===l&&(p.preventDefault(),i())})}),e.querySelectorAll("[data-proj-drill]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.projDrill??"overview";Fe=i==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(x)}"]`,scrollTop:Q.get(ge)}:{selector:`[data-drill-building="${CSS.escape(ge)}"]`,scrollTop:Q.get(re)},I=i,Ja(),D=null,Xe=!1,rt="",qt="",la=null,M()})}),e.querySelector("[data-switch-drill-building]")?.addEventListener("change",async l=>{const i=l.currentTarget.value,p=A.buildings.find(h=>h.id===i);!i||!p||(Ma(),re=p.projectId,ge=p.id,x="",He=null,Je=!1,$t=!1,Xe=!1,q="all",X="",Fe={selector:"[data-switch-drill-building]",scrollTop:Q.get(p.id)},Ja(),await Kt(),await pt(),M())});const je=async l=>{A.floors.some(i=>i.id===l&&i.buildingId===ge)&&(Ma(),Gt(l),I="floor",Fe={selector:"[data-rail-pick][aria-pressed=true]"},await pt(),M())};e.querySelectorAll("[data-drill-floor]").forEach(l=>{l.addEventListener("click",i=>{if(i.target?.closest("button, label, input, [data-stop-row]"))return;const p=l.dataset.drillFloor;p&&je(p)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=l.dataset.drillFloorBtn;p&&je(p).then(()=>{l.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(l=>{l.addEventListener("click",()=>{q=l.dataset.floorListFilter??"all",M()})}),e.querySelector("[data-floor-list-search]")?.addEventListener("input",l=>{X=l.currentTarget.value,M();const i=e.querySelector("[data-floor-list-search]");i&&(i.focus(),i.setSelectionRange(X.length,X.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(l=>{l.addEventListener("click",()=>{g=l.dataset.floorDetailTab??"zones",M()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(l=>{l.addEventListener("click",async i=>{i.stopPropagation();const p=l.dataset.jumpFloorMarking,h=A.floors.find(U=>U.id===p&&U.buildingId===ge);h&&(F={nav:"project_config",label:`${h.name} 配置`,projectOrigin:{level:"floor",projectId:re,buildingId:ge,floorId:h.id}},Gt(h.id),$="device_marking",await pt(),M())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async l=>{const i=l.currentTarget.dataset.jumpFloorConfig;i&&Gt(i),$="project_config",I=i?"floor":"overview",F=null,await pt(),M()}),e.querySelectorAll("dialog").forEach(l=>{l.addEventListener("cancel",i=>{i.target===l&&(i.preventDefault(),!le.saving&&(aa?aa=null:fn(),M()))})}),e.querySelectorAll("[data-close-modals]").forEach(l=>{l.addEventListener("click",()=>{le.saving||(fn(),M())})}),e.querySelectorAll("[data-modal-scrim]").forEach(l=>{l.addEventListener("click",i=>{i.target===l&&!le.saving&&(fn(),M())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{At&&Ms(At.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(l=>{l.addEventListener("click",()=>{tt(),H=!0,l.focus({preventScroll:!0}),M()})}),e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{tt(),le.project=A.projects.find(l=>l.id===re),qe=!0,M()}),e.querySelectorAll("[data-open-new-bld]").forEach(l=>{l.addEventListener("click",()=>{tt(),Ie=!0,M()})}),e.querySelectorAll("[data-edit-building]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation(),Xe=!1,tt(),Ze=l.dataset.editBuilding??null,le.building=A.buildings.find(p=>p.id===Ze),M()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{tt(),at=!0,M()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{tt(),Xe=!1,_e=!0,M()}),e.querySelectorAll("[data-open-new-dev]").forEach(l=>{l.addEventListener("click",()=>{tt(),dn=!0,M()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{tt(),jt={mode:"create",track:"mesh_auto",draftName:"",draftType:ao.mesh_auto[0],draftMemberIds:[]},M()}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const i=Ae.find(p=>p.id===l.dataset.editGroup);i&&(tt(),jt={mode:"edit",groupId:i.id,track:i.track,draftName:i.name,draftType:i.groupType,draftMemberIds:[...i.deviceIds]},M())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",l=>{jt&&(jt.draftName=l.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",l=>{jt&&(jt.draftType=l.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(l=>{l.addEventListener("change",()=>{if(!jt)return;const i=new Set(jt.draftMemberIds);l.checked?i.add(l.value):i.delete(l.value),jt.draftMemberIds=Array.from(i),L="",M()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",l=>{if(!jt)return;const i=l.currentTarget.value??"mesh_auto",p=ao[i],h=p.includes(jt.draftType)?jt.draftType:p[0],U=new Set((i==="mesh_auto"?ee.filter(ma):ee).map(ne=>ne.id));jt={...jt,track:i,draftType:h,draftMemberIds:jt.draftMemberIds.filter(ne=>U.has(ne))},M()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{tt(),Rt=!1,Bt=null,Ya={mode:"create"};const l=v;La={projectId:l.level==="all-projects"?"":l.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:l.level==="building"||l.level==="floor"?l.buildingId:"",floorId:l.level==="floor"?l.floorId:""},M()}),e.querySelectorAll("[data-edit-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.editConn;i&&(tt(),Bt=null,Ya={mode:"edit",connectionId:i},M())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.openFreezeFloor??"";tt(),un=i||x,pn=!0,M()})});const st=e.querySelector("form.dep-object-form");st&&Fs(st),e.querySelector("[data-delete-proj]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.deleteProj,p=A.projects.find(h=>h.id===i);!i||!p||$n("project",i)||(At={title:`删除项目「${p.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:i}},M())}),e.querySelector("[data-delete-building]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.deleteBuilding,p=A.buildings.find(h=>h.id===i);!i||!p||$n("building",i)||(At={title:`删除楼宇「${p.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:i}},M())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(l=>{l.addEventListener("click",async i=>{i.stopPropagation(),Xe=!1;const p=l.dataset.fillMissingFloors;if(p)try{const h=await ks(p);Et(h>0?`已自动补齐 ${h} 个楼层。`:"当前楼宇楼层已完整。"),await Lt()}catch(h){dt(h),M()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.createFloor,h=new FormData(i),U=String(h.get("fName")??"").trim().toUpperCase(),ne=String(h.get("fArea")??"").trim();if(ht={name:U,area:ne},!U)return;const ve=$a(U)??U;if(Zt(p).some(Pt=>($a(Pt.name)??Pt.name.toUpperCase())===ve)){L=`楼层「${U}」已存在，请使用其他名称。`,M(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const It=In(U),bt=It>=999?"roof":It<0?"below":"above",ft=It>=999?99:It||1;try{const Pt=await t.upsertFloor?.({buildingId:p,kind:bt,level:ft,name:U,areaSqm:ne?Number(ne):null});tt(),Pt&&(x=Pt.id),rt=`已新增楼层「${U}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Lt()}catch(Pt){L=Ot(Pt),M()}}),e.querySelector("[data-save-floor]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.saveFloor,h=A.floors.find(Ht=>Ht.id===p);if(!h)return;const U=new FormData(i),ne=String(U.get("fName")??"").trim()||h.name,ve=String(U.get("fArea")??"").trim(),wt=$a(ne)??ne.toUpperCase();if(Zt(h.buildingId).some(Ht=>Ht.id!==h.id&&($a(Ht.name)??Ht.name.toUpperCase())===wt)){qt=`楼层「${ne}」已存在，请避免重复命名。`,M();return}const bt=In(ne),ft=bt>=999?"roof":bt<0?"below":"above",Pt=bt>=999?99:bt||h.level;try{await t.upsertFloor?.({id:h.id,buildingId:h.buildingId,kind:ft,level:Pt,name:ne,areaSqm:ve?Number(ve):null}),rt=`已保存楼层「${ne}」属性。`,await Lt()}catch(Ht){dt(Ht),M()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.deleteFloor,p=A.floors.find(h=>h.id===i);!i||!p||(tt(),At={title:`删除楼层「${p.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:i}},M())});async function mt(l,i){const p=A.floors.find(h=>h.id===l);if(p)try{const h=await Kn(i,1800,.84);await t.upsertFloor?.({id:p.id,buildingId:p.buildingId,kind:p.kind,level:p.level,name:p.name,areaSqm:p.areaSqm,expectedPlanVersion:p.plan?.planVersion??0,planImageUrl:h}),P?.floorId===p.id&&(P=null),Et(`已更新「${p.name}」平面底图（${i.name}）。`),await Lt()}catch(h){dt(h),M()}}e.querySelectorAll("[data-upload-floor]").forEach(l=>{l.addEventListener("change",()=>{const i=l.dataset.uploadFloor,p=l.files?.[0];i&&p&&mt(i,p)})});const nt=e.querySelector("[data-single-floor-drop]");nt&&o.scope.canEditDeployment&&d.spatial&&(nt.addEventListener("dragover",l=>{l.preventDefault(),nt.classList.add("is-drop-active")}),nt.addEventListener("dragleave",()=>{nt.classList.remove("is-drop-active")}),nt.addEventListener("drop",l=>{l.preventDefault(),nt.classList.remove("is-drop-active");const i=nt.dataset.singleFloorDrop,p=Array.from(l.dataTransfer?.files??[]).find(h=>h.type.startsWith("image/"));i&&p&&mt(i,p)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.clearFloorPlan,p=A.floors.find(h=>h.id===i);!i||!p||(tt(),At={title:`清空「${p.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:i}},M())}),e.querySelectorAll("[data-open-lightbox]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=l.dataset.lbTitle??"平面底图预览",h=l.dataset.lbSrc??"";h&&(aa={title:p,imageUrl:h},M())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{aa=null,M()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",l=>{l.target===l.currentTarget&&(aa=null,M())});function Ge(l,i){if(!l||i.length===0)return;const p=Zt(l),h=new Map;p.forEach(U=>{const ne=$a(U.name)??U.name.toUpperCase();h.set(ne,h.has(ne)?null:U)}),!St&&(gt.push(...i.map(U=>{const ne=$a(U.name),ve=ne?h.get(ne):void 0;return{id:crypto.randomUUID(),file:U,matchedFloorId:ve?.id??null,error:U.type&&!U.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),L="",_e=!0,M())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",l=>{const i=l.currentTarget;Ge(i.dataset.batchUploadFloors??"",Array.from(i.files??[]))});const Oe=e.querySelector("[data-batch-dropzone]");Oe&&o.scope.canEditDeployment&&d.spatial&&(Oe.addEventListener("dragover",l=>{l.preventDefault(),ct||(ct=!0,Oe.style.borderColor="var(--pacom-accent-solid)",Oe.style.background="var(--pacom-accent-soft)")}),Oe.addEventListener("dragleave",()=>{ct=!1,Oe.style.borderColor="",Oe.style.background=""}),Oe.addEventListener("drop",l=>{l.preventDefault(),ct=!1;const i=Array.from(l.dataTransfer?.files??[]);Ge(Oe.dataset.batchDropzone??"",i)})),e.querySelectorAll("[data-batch-override-floor]").forEach(l=>{l.addEventListener("change",()=>{const i=gt.find(p=>p.id===l.dataset.batchOverrideFloor);i&&(i.matchedFloorId=l.value||null,M())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{gt=[],M()}),e.querySelectorAll("[data-remove-batch-file]").forEach(l=>{l.onclick=()=>{St||(gt=gt.filter(i=>i.id!==l.dataset.removeBatchFile),M())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(St||!o.scope.canEditDeployment||!t.upsertFloor)return;const l=Zt(ge);if(!Qo(gt,l).ready){L="请逐张选择不同的目标楼层，或移除不需要的文件。",M();return}const i=[...gt];St=!0,L="",M();for(const p of i){const h=l.find(U=>U.id===p.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(h.id))throw new Error("当前账号无法更换该楼层图纸");const U=await Kn(p.file,1800,.84);await t.upsertFloor({id:h.id,buildingId:h.buildingId,kind:h.kind,level:h.level,name:h.name,areaSqm:h.areaSqm,expectedPlanVersion:h.plan?.planVersion??0,planImageUrl:U}),gt=gt.filter(ne=>ne.id!==p.id),ga.push(`${p.file.name} → ${h.name}`),P?.floorId===h.id&&(P=null)}catch(U){p.error=Ot(U)}}St=!1,gt.length?L="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(rt=`已导入 ${ga.length} 张底图：${ga.join("、")}。`,tt()),await Lt(),_e||mo()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(l=>{l.addEventListener("click",async()=>{const i=ns.find(h=>h.key===l.dataset.applyZoneTpl),p=A.floors.find(h=>h.id===l.dataset.tplFloor);if(!(!i||!p))try{for(const h of i.items)await t.upsertZone?.({floorId:p.id,name:`${p.name} ${h.suffix}`,category:h.category});rt=`已按「${i.label}」模板为 ${p.name} 创建 ${i.items.length} 个功能区。`,await Lt()}catch(h){dt(h),M()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async l=>{const i=l.currentTarget,p=i.dataset.attachDoc,h=i.files?.[0],U=A.floors.find(ve=>ve.id===p);if(!p||!h||!U||!t.attachFloorDoc)return;const ne=h.size>=1024*1024?`${(h.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(h.size/1024))} KB`;try{if(!h.size||h.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const ve=await ss(h);await t.attachFloorDoc({floorId:p,name:h.name,category:bl(h.name),boundScope:`${U.name} ｜ 工程资料`,planVersion:U.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:ne,fileUrl:ve,mimeType:h.type||void 0}),rt=`已为 ${U.name} 关联文档「${h.name}」。`,await pt(),M()}catch(ve){dt(ve),M()}}),e.querySelectorAll("[data-doc-category]").forEach(l=>{l.addEventListener("change",async()=>{const i=l.dataset.docCategory;if(!(!i||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(i,l.value),rt=`已更新资料分类为「${l.value}」。`,await pt(),M()}catch(p){dt(p),M()}})}),e.querySelectorAll("[data-del-doc]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delDoc,p=Me.find(h=>h.id===i);!i||!p||(tt(),At={title:`移除工程资料「${p.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:i}},M())})}),e.querySelectorAll("[data-preview-doc]").forEach(l=>{l.addEventListener("click",async()=>{const i=Me.find(h=>h.id===l.dataset.previewDoc);if(!i)return;let p=i.fileUrl;if(t.getFloorDocContent)try{if(p=(await t.getFloorDocContent(i.id)).fileUrl,!p||!/^data:[\w.+/-]*;base64,/i.test(p))throw new Error("附件内容不可用，请重新打开资料。");if(x!==i.floorId||!Me.some(h=>h.id===i.id))return}catch(h){dt(h),M();return}if(p&&(i.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(i.name))){aa={title:i.name,imageUrl:p},M();return}if(p){const h=document.createElement("a");h.href=p,h.download=i.name,h.target="_blank",h.rel="noopener noreferrer",h.click(),rt=`已打开 / 下载工程附件「${i.name}」。`,M();return}rt=`「${i.name}」（${i.category} ｜ ${i.size} ｜ 更新于 ${i.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,M()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget.dataset.addZone,p=new FormData(l.currentTarget),h=String(p.get("zoneName")??"").trim(),U=String(p.get("zoneCat")??"office");if(h)try{await t.upsertZone?.({floorId:i,name:h,category:U}),rt=`已添加功能区「${h}」。`,await Lt()}catch(ne){dt(ne),M()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(l=>{l.addEventListener("click",()=>{const i=A.floors.find(h=>h.id===x),p=A.zones.find(h=>h.id===l.dataset.zoneListDraw&&h.floorId===x);!i||!p||!Vn(i).canWrite(p.id)||(y.open(i,p),M(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(l=>{l.addEventListener("click",()=>{D=l.dataset.editZone??null,M()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{D=null,M()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=new FormData(i),h=String(p.get("zName")??"").trim(),U=String(p.get("zCat")??"office");if(h)try{await t.upsertZone?.({id:i.dataset.saveEditZone,floorId:i.dataset.zoneFloor,name:h,category:U,expectedRevision:A.zones.find(ne=>ne.id===i.dataset.saveEditZone)?.revision??0}),D=null,rt=`已更新功能区「${h}」。`,await Lt()}catch(ne){dt(ne),M()}}),e.querySelectorAll("[data-del-zone]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delZone,p=A.zones.find(h=>h.id===i);p&&yo(p)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.openCopyZones??null;tt(),Ka=i,ta=new Set,M()})}),e.querySelectorAll("[data-copy-preset]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.copyPreset,p=Zt(ge).filter(h=>h.id!==Ka);i==="empty"?ta=new Set(p.filter(h=>h.kind==="above"&&A.zones.filter(U=>U.floorId===h.id).length===0).map(h=>h.id)):i==="above"?ta=new Set(p.filter(h=>h.kind==="above").map(h=>h.id)):ta.clear(),M()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(l=>{l.addEventListener("change",()=>{const i=l.dataset.copyTargetFloor;i&&(l.checked?ta.add(i):ta.delete(i),M())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async l=>{const i=l.currentTarget.dataset.confirmCopyZones,p=Array.from(ta);if(!(!i||p.length===0))try{const h=await t.copyZonesToFloors?.(i,p)??0;tt(),ta.clear(),rt=`已将当前层功能区复用至 ${p.length} 个目标楼层（共新增 ${h} 个功能区）。`,await Lt()}catch(h){dt(h),M()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.scrubberFloor;i&&(Gt(i),await pt(),M(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ot=!0,M(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ue=e.querySelector("[data-dep-canvas-search]");Ue?.addEventListener("focus",()=>{ot||(ot=!0,M(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Ue?.addEventListener("input",l=>{pe=l.currentTarget.value,ot=!0,M();const i=e.querySelector("[data-dep-canvas-search]");i&&(i.focus(),i.setSelectionRange(pe.length,pe.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ot=!ot,M()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ot=!1,M();const l=e.querySelector("[data-compact-search]");(l?.getClientRects().length?l:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(l=>{l.addEventListener("click",()=>{We=l.dataset.devFilter??"all",M()})}),e.querySelectorAll("[data-brush]").forEach(l=>{l.addEventListener("click",()=>{Z=l.dataset.brush??"device",M()})}),e.querySelectorAll("[data-dep-zoom]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.depZoom;i==="in"?zt=Math.min(2.6,Number((zt+.2).toFixed(2))):i==="out"?zt=Math.max(.6,Number((zt-.2).toFixed(2))):(zt=1,Nt=0,Dt=0),bn()})});const ke=e.querySelector('[data-role="dep-stage"]');if(ke&&!$t){let l=!1,i=0,p=0,h=0,U=0;ke.addEventListener("pointerdown",ve=>{ve.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(l=!0,i=ve.clientX,p=ve.clientY,h=Nt,U=Dt,ke.classList.add("is-panning"),ke.setPointerCapture?.(ve.pointerId))}),ke.addEventListener("pointermove",ve=>{l&&(Nt=h+(ve.clientX-i),Dt=U+(ve.clientY-p),bn())});const ne=()=>{l&&(l=!1,ke.classList.remove("is-panning"))};ke.addEventListener("pointerup",ne),ke.addEventListener("pointercancel",ne),ke.addEventListener("wheel",ve=>{ve.preventDefault();const wt=ve.deltaY<0?.12:-.12;zt=Math.max(.6,Math.min(2.6,Number((zt+wt).toFixed(2)))),bn()},{passive:!1}),ke.addEventListener("dblclick",ve=>{ve.target?.closest("button")||(zt=1,Nt=0,Dt=0,bn())})}e.querySelectorAll("[data-drag-pin]").forEach(l=>{l.addEventListener("pointerdown",i=>{if(i.button!==0||$t||Z!=="device"||!o.scope.canEditDeployment)return;const p=e.querySelector('[data-role="deploy-plan"]');if(!p)return;const h=l.dataset.dragPin,U=l.style.left,ne=l.style.top,ve=i.clientX,wt=i.clientY;let It=!1,bt=.5,ft=.5;const Pt=Wt=>{const ha=Math.hypot(Wt.clientX-ve,Wt.clientY-wt);if(!It&&ha<5)return;It=!0,l.classList.add("is-dragging");const Aa=p.getBoundingClientRect();bt=Math.max(.02,Math.min(.98,(Wt.clientX-Aa.left)/Aa.width)),ft=Math.max(.02,Math.min(.98,(Wt.clientY-Aa.top)/Aa.height)),l.style.left=`${(bt*100).toFixed(2)}%`,l.style.top=`${(ft*100).toFixed(2)}%`},Ht=()=>{window.removeEventListener("pointermove",Pt),window.removeEventListener("pointerup",So),window.removeEventListener("pointercancel",ia),l.classList.remove("is-dragging")},ia=()=>{Ht(),l.style.left=U,l.style.top=ne},So=async()=>{if(Ht(),!It)return;V=!0,window.setTimeout(()=>{V=!1},120);const Wt=ee.find(ha=>ha.id===h);if(Wt){if(Wt.planPoint&&Math.abs(Wt.planPoint.x-bt)<.001&&Math.abs(Wt.planPoint.y-ft)<.001){l.style.left=U,l.style.top=ne;return}try{const ha=A.floors.find(Aa=>Aa.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Wt.id,floorId:x,planVersion:ha,x:bt,y:ft,expectedVersion:Wt.version}),Et(`已拖拽微调「${Wt.name}」坐标（硬件绑定与物理复核保持不变）。`),await pt(),M()}catch(ha){l.style.left=U,l.style.top=ne,dt(ha),M()}}};window.addEventListener("pointermove",Pt),window.addEventListener("pointerup",So),window.addEventListener("pointercancel",ia)})}),e.querySelector("[data-list-search]")?.addEventListener("input",l=>{xt=l.currentTarget.value,M();const i=e.querySelector("[data-list-search]");i&&(i.focus(),i.setSelectionRange(xt.length,xt.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",l=>{Ut=l.currentTarget.value??"all",M()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",l=>{Ha=l.currentTarget.value??"all",M()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{xt="",Ut="all",Ha="all",M()}),e.querySelectorAll("[data-refresh-dep]").forEach(l=>{l.addEventListener("click",async()=>{await Lt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.createDeploymentDevice)return;const i=new FormData(l.currentTarget),p=String(i.get("devName")??"").trim(),h=String(i.get("devPreset")??"sensor"),U=String(i.get("devZone")??"")||null,ne=eo.find(ve=>ve.key===h)??eo[0];if(!(!p||!x))try{const ve=await t.createDeploymentDevice({projectId:re,buildingId:ge,floorId:x,logicalZoneId:U,name:p,category:ne.category,defaultProxy:ne.defaultProxy,defaultRelay:ne.defaultRelay});tt(),He=ve.id,Je=!0,Ee="binding",Ft=!1;const wt=!!A.floors.find(It=>It.id===x)?.plan;$t=$==="device_marking"&&wt,!wt&&$==="device_marking"&&(ot=!0),Et($t?`已新增「${p}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${p}」（待入网 ｜ 未标记，${ne.hint}）。`),await pt(),_t(ee.find(It=>It.id===ve.id)),M()}catch(ve){L=Ot(ve),M()}}),e.querySelectorAll("[data-pick-dev]").forEach(l=>{l.addEventListener("click",i=>{if(i.stopPropagation(),V)return;He=l.dataset.pickDev??null,Je=!0,Ee="binding",Ft=!1;const p=ee.find(h=>h.id===He);_t(p),M()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(l=>{l.addEventListener("click",i=>{if(i.target?.closest("button"))return;He=l.dataset.openDevDrawer??null,Je=!0,Ee="binding",Ft=!1;const p=ee.find(h=>h.id===He);_t(p),M()})}),e.querySelectorAll("[data-open-dev-params]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation(),Hn="more",He=l.dataset.openDevParams??null,Je=!0,Ee="params",Ft=!1;const p=ee.find(h=>h.id===He);_t(p),M()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(l=>{l.addEventListener("click",async i=>{i.stopPropagation();const p=ee.find(h=>h.id===l.dataset.quickVerifyDev);if(!(!p||!p.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:p.id,gatewayId:p.hardwareBinding.gatewayId,protocol:p.hardwareBinding.protocol,networkAddress:p.hardwareBinding.networkAddress,portOrChannel:p.hardwareBinding.portOrChannel,modbusUnitId:p.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:p.version}),rt=`已完成「${p.name}」现场物理安装一键复核。`,await pt(),He===p.id&&_t(ee.find(h=>h.id===p.id)),M()}catch(h){dt(h),M()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(l=>{l.addEventListener("click",()=>{Ft=!Ft,M()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.updateDeploymentDevice)return;const i=l.currentTarget,p=i.dataset.saveDevMeta,h=new FormData(i),U=String(h.get("editDevName")??"").trim(),ne=String(h.get("editDevZone")??"")||null;if(U)try{await t.updateDeploymentDevice(p,{name:U,logicalZoneId:ne}),Ft=!1,rt=`已更新设备基础信息「${U}」。`,await pt(),M()}catch(ve){dt(ve),M()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.delDev,p=ee.find(h=>h.id===i);!i||!p||(tt(),At={title:`删除设备「${p.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:i}},M())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",l=>{const i=l.currentTarget.dataset.openPlanSwapReview??x;tt(),mn=i,M()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async l=>{const i=l.currentTarget.dataset.clearPlanAlert;if(!(!i||!t.clearPlanChangeAlert))try{const p=he[i];if(!p||i!==x)return;await t.clearPlanChangeAlert(i,{expectedPlanVersion:p.currentVersion,devices:ee.filter(h=>h.floorId===i&&h.planPoint).map(h=>({deviceId:h.id,version:h.version})),lightMarkers:be.filter(h=>h.floorId===i).map(({id:h,x:U,y:ne})=>({id:h,x:U,y:ne}))}),await pt(),delete he[i],tt(),Et("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),M()}catch(p){dt(p),M()}}),e.querySelectorAll("[data-drawer-tab]").forEach(l=>{l.addEventListener("click",()=>{Ee=l.dataset.drawerTab??"binding",M()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",xo),e.querySelectorAll("[data-toggle-place]").forEach(l=>{l.addEventListener("click",()=>{$!=="device_marking"?($="device_marking",$t=!0):$t=!$t,M()})}),e.querySelectorAll("[data-binding-field]").forEach(l=>{const i=()=>{const p=ee.find(U=>U.id===He);if(!p||((!Re||Re.deviceId!==p.id)&&_t(p),!Re))return;const h=l.dataset.bindingField;if(h==="protocol"?Re.protocol=l.value:h==="gatewayId"?Re.gatewayId=l.value:h==="networkAddress"?Re.networkAddress=l.value:h==="portOrChannel"?Re.portOrChannel=l.value:h==="modbusUnitId"&&(Re.modbusUnitId=l.value),h==="protocol"){const U=e.querySelector("[data-modbus-unit]");U&&(U.hidden=!l.value.startsWith("modbus_"))}ut.set(p.id,{draft:{...Re},version:ut.get(p.id)?.version??p.version})};l.addEventListener("input",i),l.addEventListener("change",i)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const l=ee.find(i=>i.id===He);l&&((!Re||Re.deviceId!==l.id)&&_t(l),Re&&(Re.physicalInstalled=!Re.physicalInstalled,ut.set(l.id,{draft:{...Re},version:ut.get(l.id)?.version??l.version})),M())}),e.querySelectorAll("[data-ping-dev]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=ee.find(h=>h.id===l.dataset.pingDev);p&&Ca("identify",p.id,[p.id],p.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async l=>{if(!t.addLightMarker)return;const i=l.currentTarget.dataset.addLightMarker,p=be.filter(h=>h.deviceId===i).length+1;try{await t.addLightMarker({deviceId:i,floorId:x,channel:`回路 ${p}`,label:`照明点位 ${p}`,x:Math.min(.86,.35+p*.1),y:.42}),Z="light_marker",Et(`已新增「回路 ${p}」可视化灯点。`),await pt(),M()}catch(h){dt(h),M()}}),e.querySelectorAll("[data-del-light-marker]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const i=l.dataset.delLightMarker;if(i)try{await t.deleteLightMarker(i),await pt(),M()}catch(p){dt(p),M()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(l=>{l.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const i=l.dataset.meshDev,p=l.dataset.toggleMeshRole,h=me[i]??{proxy:!1,relay:!1,meshUuid:os(x)};try{await t.updateMeshRole(i,x,{[p]:!h[p]}),P?.floorId===x&&(P=null),Et(`已更新节点 ${p.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await pt(),M()}catch(U){dt(U),M()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async l=>{if(V)return;const i=ee.find(ne=>ne.id===He),p=l.currentTarget.getBoundingClientRect(),h=Math.max(.02,Math.min(.98,(l.clientX-p.left)/p.width)),U=Math.max(.02,Math.min(.98,(l.clientY-p.top)/p.height));if($t&&i){try{const ne=A.floors.find(ve=>ve.id===x)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:i.id,floorId:x,planVersion:ne,x:h,y:U,expectedVersion:i.version}),$t=!1,Et(`已更新「${i.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await pt(),M()}catch(ne){dt(ne),M()}return}if(Z==="light_marker"&&i?.category==="lighting"&&o.scope.canEditDeployment&&t.addLightMarker){const ne=be.filter(ve=>ve.deviceId===i.id).length+1;try{await t.addLightMarker({deviceId:i.id,floorId:x,channel:`回路 ${ne}`,label:`灯点 ${ne}`,x:Number(h.toFixed(4)),y:Number(U.toFixed(4))}),Et(`已为「${i.name}」布置「回路 ${ne}」可视化灯点。`),await pt(),M()}catch(ve){dt(ve),M()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const l=He;l&&(ut.delete(l),await pt(),_t(ee.find(i=>i.id===l)),M(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async l=>{l.preventDefault();const i=ee.find(ve=>ve.id===He);if(!i)return;const p=new FormData(l.currentTarget),h=String(p.get("gatewayId")??"").trim(),U=String(p.get("networkAddress")??"").trim(),ne=String(p.get("portOrChannel")??"").trim();if(i.category!=="gateway"&&!h){qt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",M();return}if(!U){qt="请填写设备网络地址或通信主题后再保存硬件绑定。",M();return}try{await t.updateDeviceHardwareBinding({deviceId:i.id,gatewayId:i.category==="gateway"?i.id:h,protocol:String(p.get("protocol")),networkAddress:U,portOrChannel:ne,modbusUnitId:String(p.get("protocol")).startsWith("modbus_")&&p.get("modbusUnitId")?Number(p.get("modbusUnitId")):void 0,physicalInstalled:Re?.deviceId===i.id?Re.physicalInstalled:i.physicalInstalled,expectedVersion:ut.get(i.id)?.version??i.version}),ut.delete(i.id),qt="",P?.floorId===x&&(P=null),Et(`已保存「${i.name}」硬件绑定与物理复核状态。`),await pt(),He===i.id&&_t(ee.find(ve=>ve.id===i.id)),M()}catch(ve){dt(ve),M()}}),e.querySelector("[data-save-dev-params]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.saveDeviceParams)return;const i=l.currentTarget,p=i.dataset.saveDevParams,h=i.dataset.devCat??"sensor",U=new FormData(i),ne=Te.get(p)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},ve={...ne};h==="hvac"?(ve.coolMinC=Number(U.get("coolMinC")??ne.coolMinC??22),ve.heatMaxC=Number(U.get("heatMaxC")??ne.heatMaxC??26),ve.unoccupiedDelayMin=Number(U.get("unoccupiedDelayMin")??ne.unoccupiedDelayMin??20),ve.minCycleMin=Number(U.get("minCycleMin")??ne.minCycleMin??5)):h==="gateway"?(ve.heartbeatSec=Number(U.get("heartbeatSec")??ne.heartbeatSec??30),ve.offlineHoldMin=Number(U.get("offlineHoldMin")??ne.offlineHoldMin??120),ve.cacheFlushSec=Number(U.get("cacheFlushSec")??ne.cacheFlushSec??60)):h==="meter"?(ve.pollSec=Number(U.get("pollSec")??ne.pollSec??15),ve.ctRatio=Number(U.get("ctRatio")??ne.ctRatio??1),ve.demandWindowMin=Number(U.get("demandWindowMin")??ne.demandWindowMin??15)):(ve.offDelayMin=Number(U.get("offDelayMin")??ne.offDelayMin),ve.restoreMin=Number(U.get("restoreMin")??ne.restoreMin),ve.luxOn=Number(U.get("luxOn")??ne.luxOn),ve.luxOff=Number(U.get("luxOff")??ne.luxOff));try{await t.saveDeviceParams(p,x,ve),P?.floorId===x&&(P=null),Et("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await pt(),M()}catch(wt){dt(wt),M()}}),e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const l=ee.find(i=>i.id===He);l&&go(l)}),e.querySelectorAll("[data-ftt-dev]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=ee.find(h=>h.id===l.dataset.fttDev);p&&go(p)})}),e.querySelectorAll("[data-batch-ftt]").forEach(l=>{l.addEventListener("click",()=>void vo(x))}),e.querySelectorAll("[data-floor-ftt]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.floorFtt;i&&vo(i)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{P=null,M()}),e.querySelectorAll("[data-export-inv]").forEach(l=>{l.addEventListener("click",()=>Is())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!jt)return;const l=ee.filter(p=>ma(p)&&(p.category==="lighting"||p.category==="sensor")).map(p=>p.id),i=new Set([...jt.draftMemberIds,...l]);jt.draftMemberIds=Array.from(i),L="",M()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertDeviceGroup)return;const i=l.currentTarget,p=i.dataset.saveGroup||void 0,h=new FormData(i),U=String(h.get("gName")??"").trim(),ne=h.get("gTrack")??"mesh_auto",ve=String(h.get("gType")??"灯光联动组"),wt=Array.from(new Set(h.getAll("gMemberIds").map(bt=>String(bt)).filter(Boolean)));if(!U)return;const It=wt.map(bt=>ee.find(ft=>ft.id===bt)).filter(bt=>!!(bt&&bt.category!=="gateway"));if(ne==="mesh_auto"&&ve.includes("灯")&&!It.some(bt=>bt.category==="lighting")){L="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",M();return}if(It.length===0){L="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",M();return}try{await t.upsertDeviceGroup({id:p,track:ne,groupType:ve,name:U,floorId:x,includesAdapter:ne==="mesh_auto",deviceIds:wt}),tt(),Et(`${p?"已更新":"已新建"}${ne==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${U}」（${wt.length} 台成员）。`),await pt(),M()}catch(bt){L=Ot(bt),M()}}),e.querySelectorAll("[data-del-group]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delGroup,p=Ae.find(h=>h.id===i);!i||!p||(tt(),At={title:`删除设备分组「${p.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:i}},M())})}),e.querySelectorAll("[data-test-group]").forEach(l=>{l.addEventListener("click",()=>{const i=Ae.find(h=>h.id===l.dataset.testGroup);if(!i)return;const p=ee.filter(h=>i.deviceIds.includes(h.id)&&h.category!=="gateway");p.length&&Ca("group_test",i.id,p.map(h=>h.id),x)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Ss()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Wa=[],M()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!x){dt("当前未选中可同步的楼层或后端同步接口未就绪。"),M();return}const l=xe.version,i=xe.dirty;try{const p=await t.syncEdgeGateway(x);xe=p,ze[x]=p,!i&&p.version===l?Et(`本层已是最新边缘基线 v${p.version}（无新增配置变更），已重新校验网关连通。`):(delete De[x],P?.floorId===x&&(P=null),Et(`已将本层配置下发至边缘网关（基线 v${p.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),M()}catch(p){dt(p,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),M()}}),e.querySelectorAll("[data-topo-mode]").forEach(l=>{l.addEventListener("click",()=>{rn=l.dataset.topoMode??"mesh",M()})}),e.querySelectorAll("[data-inventory-view]").forEach(l=>{l.onclick=()=>{Tt=l.dataset.inventoryView==="topology"?"topology":"list",M(),e.querySelector(`[data-inventory-view="${Tt}"]`)?.focus()}});const Ye=e.querySelector("[data-group-search]");Ye?.addEventListener("input",()=>{Jt=Ye.value,M(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(l=>{l.onclick=()=>{fa=l.dataset.selectGroup??null,M(),e.querySelector(`[data-select-group="${CSS.escape(fa??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(l=>{l.onclick=()=>{Hn="binding",He=l.dataset.viewBinding??null,Je=!0,Ee="binding",_t(ee.find(i=>i.id===He)),M()}});async function vt(l,i){const p=[...Se.values()].flat().find(ne=>ne.id===l);if(!p||!o.scope.allowedFloorIds.includes(p.floorId))return;const h=v,U=$;$=i,Gt(p.floorId),await pt(),!(x!==p.floorId||!ee.some(ne=>ne.id===l))&&(He=l,Je=!0,Ee="binding",F={nav:U,label:Qa[U].title,scope:h,deviceId:l},_t(p),M(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(l=>{l.onclick=()=>{vt(l.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(l=>{l.addEventListener("click",()=>{if(v.level!=="floor"){vt(l.dataset.topoJump,"device_marking");return}He=l.dataset.topoJump??null,Je=!0,Ee="binding",Ft=!1,F={nav:$,label:Qa[$].title},$="device_marking";const i=ee.find(p=>p.id===He);_t(i),M()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async l=>{l.currentTarget.disabled=!0,await va(),M(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",l=>{it=l.currentTarget.dataset.inspectConnection??null,ea="attention",Vt="",M(),it&&e.querySelector(`[data-select-topo-conn="${CSS.escape(it)}"],[data-expand-conn="${CSS.escape(it)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",l=>{l.stopPropagation(),Rt=!Rt,Bt=null,M()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(l=>{l.addEventListener("click",i=>{i.stopPropagation();const p=l.dataset.toggleConnRowMenu??null;Bt=Bt===p?null:p,Rt=!1,M()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(l=>{l.addEventListener("click",()=>{it=l.dataset.selectTopoConn??null,M()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.connJumpDev??null,p=l.dataset.connJumpFloor??"",h=v;p&&Gt(p),He=i,Je=!0,Ee="binding",F={nav:"connections",label:"系统接入",scope:h},$="device_list",await pt(),_t(ee.find(U=>U.id===i)),M()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Rt=!1,tt(),At={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:re}},M()}),e.querySelectorAll("[data-conn-view]").forEach(l=>{l.addEventListener("click",()=>{cn=l.dataset.connView??"list",M()})}),e.querySelector("[data-conn-search]")?.addEventListener("input",l=>{Vt=l.currentTarget.value,M();const i=e.querySelector("[data-conn-search]");i&&(i.focus(),i.setSelectionRange(Vt.length,Vt.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",l=>{ea=l.currentTarget.value??"all",M()}),e.querySelector("[data-conn-project]")?.addEventListener("change",l=>{const i=l.currentTarget.value,p=e.querySelector("[data-save-conn]"),h=new FormData(p);La={projectId:i,buildingId:"",floorId:"",name:String(h.get("cName")??""),protocol:String(h.get("cProto")??"bacnet_ip"),endpoint:String(h.get("cEndpoint")??"")},M(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",l=>{const i=l.currentTarget.value,p=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!p)return;if(!i){p.disabled=!0,p.innerHTML='<option value="">全项目不限楼层</option>';return}p.disabled=!1;const h=Zt(i);p.innerHTML=`<option value="">整栋 / 不限楼层</option>${h.map(U=>`<option value="${n(U.id)}">${n(U.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.upsertConnection)return;const i=l.currentTarget,p=i.dataset.saveConn||void 0,h=new FormData(i),U=String(h.get("cName")??"").trim(),ne=String(h.get("cProto")??"bacnet_ip"),ve=String(h.get("cEndpoint")??"").trim(),wt=String(h.get("cBuilding")??"").trim(),It=String(h.get("cFloor")??"").trim(),bt=de.find(ft=>ft.id===p)?.projectId??String(h.get("cProject")??La?.projectId??"");if(La={projectId:bt,name:U,buildingId:wt,floorId:It,protocol:ne,endpoint:ve},!U||!ve||!A.projects.some(ft=>ft.id===bt)||wt&&!A.buildings.some(ft=>ft.id===wt&&ft.projectId===bt)||It&&!A.floors.some(ft=>ft.id===It&&ft.buildingId===wt)){L="请选择有效的项目和服务范围。",M();return}try{const ft=await t.upsertConnection({id:p,projectId:bt,buildingId:wt,floorId:It,name:U,protocol:ne,endpoint:ve});tt(),qt="";const Pt=Da([ft],v,o.scope).length>0;if(rt=`已保存通道「${U}」。${An[ft.status]?.label??""}`,Pt)Vt="",ea="all",it=ft.id;else{const Ht=[A.projects.find(ia=>ia.id===ft.projectId)?.name,A.buildings.find(ia=>ia.id===ft.buildingId)?.name,A.floors.find(ia=>ia.id===ft.floorId)?.name].filter(Boolean).join(" / ");rt+=` · 归属 ${Ht}，超出当前查看范围。`}await va(),M(),Pt&&e.querySelector(`[data-expand-conn="${CSS.escape(ft.id)}"],[data-select-topo-conn="${CSS.escape(ft.id)}"]`)?.focus()}catch(ft){L=Ot(ft),M(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.delConn,p=de.find(h=>h.id===i);!i||!p||(tt(),Bt=null,At={title:`删除接入通道「${p.name}」`,body:`删除后将停止对端点 ${p.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:i}},M())})}),e.querySelectorAll("[data-expand-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.expandConn??null;it=it===i?null:i,M()})}),e.querySelectorAll("[data-ping-conn]").forEach(l=>{l.addEventListener("click",()=>{const i=de.find(p=>p.id===l.dataset.pingConn);i&&Ca("connection_probe",i.id,[],i.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.endpointVal??"",p=l.dataset.copyEndpoint??null;Bt=null;try{await navigator.clipboard.writeText(i),Za=p,rt=`已复制接入端点：${i}`,M(),window.setTimeout(()=>{Za=null,M()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(l=>{l.addEventListener("click",()=>{J=l.dataset.accFilter??"all",M()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.toggleDeferFloor,p=l.dataset.deferNext==="1";if(!(!i||!t.toggleFloorDeferred))try{const h=await t.toggleFloorDeferred(i,p);Ne=new Set(h);const U=A.floors.find(ne=>ne.id===i)?.name??i;rt=p?`已将「${U}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${U}」恢复纳入本期交付范围。`,M()}catch(h){dt(h),M()}})}),e.querySelectorAll("[data-open-snapshot]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.openSnapshot,p=k.find(U=>U.id===i);if(!i||!p)return;tt();const h=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(i).catch(()=>null):null;if(h)Mt={batch:p,meta:h};else{const U=A.floors.find(ne=>ne.id===p.floorId)?.name??p.floorId;Mt={batch:p,meta:{batchId:p.id,floorId:p.floorId,floorName:U,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}M()})}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=l.currentTarget,p=i.dataset.signOffDelivery,h=new FormData(i),U=String(h.get("signRecipient")??"").trim(),ne=String(h.get("signNote")??"").trim();if(!U){L="请填写接收方签收人姓名与部门后再确认签收。",M();return}try{const ve=Mt?.meta;if(!ve||ve.batchId!==p||!ve.configSignature||!Mt||!Ta(Yt(),Mt.batch,ve).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const wt=await t.signOffDeliveryBatch(p,U,ne,ve.configSignature);await Kt();const It=t.getDeliverySnapshotMeta?await t.getDeliverySnapshotMeta(p).catch(()=>null):null;It&&(Mt={batch:wt,meta:It}),L="",Et(`交付基线 ${wt.versionTag} 已由「${U}」正式签收交付（状态：已交付）。`),M()}catch(ve){L=Ot(ve),M()}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Fa=!Fa,L="",M(),Fa&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Fa=!1,Xa="",L="",M()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",l=>{Xa=l.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async l=>{if(l.preventDefault(),!t.rejectDeliveryBatch||!o.scope.canReceiveDelivery)return;const i=l.currentTarget,p=i.dataset.confirmRejectDelivery,h=String(new FormData(i).get("rejectReason")??"").trim();if(Xa=h,!h){L="请填写具体退回整改原因后再确认退回。",M(),e.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!Mt||Mt.batch.id!==p||Mt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(i.inert)return;i.inert=!0;const U=Mt.batch,ne=Mt.meta?.configSignature;if(!ne)throw new Error("缺少冻结版本，请刷新交付记录。");const ve=await t.rejectDeliveryBatch(p,h,ne);if(ve.id!==U.id||ve.floorId!==U.floorId||ve.projectId!==U.projectId||ve.versionTag!==U.versionTag||ve.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(Mt?.batch.id!==p||!i.isConnected)return;await Kt(),tt(),Et(`基线 ${ve.versionTag} 已退回整改（原因：${h}）。`),M()}catch(U){L=Ot(U),M()}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Mt&&js(Mt.batch,Mt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(l=>l.onclick=()=>{T=l.dataset.progressView==="history"?"history":"checks",M(),e.querySelector(`[data-progress-view="${T}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(l=>{l.addEventListener("click",async()=>{const i=l.dataset.matrixFloor,p=l.dataset.matrixNav??"device_marking",h=l.dataset.matrixOffline==="1",U=v;$=p,i&&Gt(i),F={nav:"acceptance",label:"配置进度",scope:U,deviceId:l.dataset.matrixDevice,floorId:i},He=l.dataset.matrixDevice||null,Je=!!He,He&&(Ee="binding"),p==="project_config"&&(I=i?"floor":"overview"),p==="device_list"&&h&&(Ut="offline"),await pt(),M()})}),e.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async l=>{if(!t.saveDeliveryStageSnapshot)return;const i=l.currentTarget.dataset.submitStageSnapshot||un;if(!i)return;const p=e.querySelector("[data-confirm-freeze]"),h=p?String(new FormData(p).get("freezeNote")??"").trim():"";try{const U=await t.saveDeliveryStageSnapshot(i,h||"阶段性施工留档");tt(),qt="",rt=`已保存阶段留档 ${U.versionTag}（已核验 ${U.verifiedCount}/${U.deviceCount} 台，状态：阶段留档）。`,await Kt(),await pt(),M()}catch(U){L=Ot(U),M()}}),e.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async l=>{l.preventDefault();const i=l.currentTarget,p=i.dataset.confirmFreeze||un||x;if(!p)return;const h=new FormData(i),U=String(h.get("freezeNote")??"").trim();try{const ne=K[p];if(!ne||!_a(Yt(),p).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const ve=await t.freezeDeliveryBatch(p,U||"全层自检通过，正式交付冻结",ne);tt(),Et(`已生成正式交付冻结基线 ${ve.versionTag}（核验 ${ve.verifiedCount}/${ve.deviceCount}），可在下方记录中执行「去签收」。`),await Kt(),await pt(),M()}catch(ne){L=Ot(ne),M()}})}return await Lt(),Le&&(qt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",M()),()=>{se+=1,gn+=1,On+=1,document.removeEventListener("keydown",Nn),document.removeEventListener("click",vn),le=Xn(),yn?.(),r.destroy()}}function Wl(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Dn(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function da(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,s]=t.split(".");return e.category===a&&!!(s&&e.telemetry[s]?.writable)}function No(e){const t=Wl(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",s=Dn(e,a);return s!==null?`${t} ${s}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const Uo={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Zl={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Gl=ce("chevron-down",12);function ie(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Vo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return t.startsWith("B")?-Math.abs(s):s}async function Kl(e,t,a){const s=Qt(await t.getSpatialTree(),a.scope),o=a.scope.canControlDevices,d=a.scope.canManageAlarms,r=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,u=T=>a.scope.allowedFloorIds.includes(T),y=s.floors.filter(T=>u(T.id)),f=r||s.projects.length<=1&&s.buildings.length<=1&&y.length<=1?"floors-only":s.projects.length>1?"multi-project":s.buildings.length>1?"single-project-multi-building":"single-building",m=f==="multi-project",b=f==="multi-project"||f==="single-project-multi-building",S=f!=="floors-only",w=f==="floors-only"&&y.length<=1;let $=ka(),I="devices",v=!1,c=!1,B="",ae="",te="all",A="all";const ee=new URLSearchParams(window.location.hash.split("?")[1]??""),Se=y.find(T=>T.id===ee.get("floor")),ye=s.buildings.find(T=>T.id===(Se?.buildingId??ee.get("building"))),O=s.projects.find(T=>T.id===ee.get("project"));O&&($={level:"project",projectId:O.id}),ye&&($={level:"building",projectId:ye.projectId,buildingId:ye.id}),Se&&ye&&($={level:"floor",projectId:ye.projectId,buildingId:ye.id,floorId:Se.id});const be=ee.get("device"),me=ee.get("zone");let we=be,xe=!!be,ze="control",Te="",Ae=!1,Me="today",de="devices";const E=t.mode==="demo",k=new Set,W=new Set;let K=[],he=[],De=[],Ne=[],Y=null,se=null,V=null,z=null,N=[],fe=0,Be="",lt=!1,$e="",Qe="",Le=!1,re=0;const ge=new Map,x=new Map;let q=[],X=[];function ue(T){const J=Xe(T,K,q,X);he=J.alarms,De=J.orders}const Q={devices:new Set,alarms:new Set,orders:new Set};function Fe(T,J){const P=Q[T].size;if(!P)return String(J);const L=Je($).length;return P>=L?"暂无数据":`${J}（已读 ${L-P}/${L} 层）`}function Xe(T,J,P,L){return io(T,a.scope,J,P,L)}let Ve=1,_=0,R=0,g=null,D=!1;function Z(T,J){const P=oa(T);return P.status==="forbidden"?`当前账号无权查看${J}（403）`:`${J}加载失败：${P.detail}`}function pe(T,J){if(J<=1)return{left:50,top:48};if(J===2)return T===0?{left:56,top:44}:{left:34,top:60};const P=Math.min(3,Math.ceil(Math.sqrt(J))),L=Math.ceil(J/P),F=T%P,H=Math.floor(T/P),oe=P===1?50:20+60/(P-1)*F,le=L===1?48:24+52/(L-1)*H;return{left:Math.round(oe),top:Math.round(le)}}function et(){return s.zones.filter(T=>!($.level==="floor"&&T.floorId!==$.floorId||r&&!r.includes(T.id)))}function We(T){return[...s.floors.filter(P=>P.buildingId!==T?!1:f==="floors-only"?a.scope.allowedFloorIds.includes(P.id):!0)].sort((P,L)=>Vo(L.name)-Vo(P.name))}function ot(T){const J=We(T),P=J.filter(H=>H.kind==="above").sort((H,oe)=>H.level-oe.level),L=P.find(H=>!!H.plan),F=P.find(H=>H.level===1)??P[0];return L??F??J.find(H=>!!H.plan)??J[0]??null}function Je(T){if(T.level==="floor")return y.filter(J=>J.id===T.floorId);if(T.level==="building")return We(T.buildingId).filter(J=>u(J.id));if(T.level==="project"){const J=new Set(s.buildings.filter(P=>P.projectId===T.projectId).map(P=>P.id));return y.filter(P=>J.has(P.buildingId))}return y}function Ee(T){if(T.level==="all-projects")return"全部项目";const J=s.projects.find(F=>F.id===T.projectId);if(T.level==="project")return J?.name??"当前项目";const P=s.buildings.find(F=>F.id===T.buildingId);if(T.level==="building")return[J?.name,P?.name].filter(Boolean).join(" ")||"当前楼宇";const L=s.floors.find(F=>F.id===T.floorId);return[J?.name,P?.name,L?.name].filter(Boolean).join(" ")||"当前楼层"}function He(T){const J=new Set(We(T).map(P=>P.id));return he.some(P=>J.has(P.floorId)&&P.status==="active")}function Re(T){return he.some(J=>J.floorId===T&&J.status==="active")}function ut(T){const J=s.projects[0];if(!J)return{level:"all-projects"};let P=T;if(P.level==="floor"){const L=P.floorId,F=s.floors.find(oe=>oe.id===L&&u(oe.id)),H=F?s.buildings.find(oe=>oe.id===F.buildingId):null;F&&H?P={level:"floor",projectId:H.projectId,buildingId:H.id,floorId:F.id}:P={level:"all-projects"}}else if(P.level==="building"){const L=P.buildingId,F=s.buildings.find(H=>H.id===L);F?P={level:"building",projectId:F.projectId,buildingId:F.id}:P={level:"all-projects"}}else if(P.level==="project"){const L=P.projectId;s.projects.find(H=>H.id===L)||(P={level:"all-projects"})}if(P.level==="all-projects"&&!m&&(P={level:"project",projectId:J.id}),P.level==="project"&&!b){const L=P.projectId,F=s.buildings.find(H=>H.projectId===L)??s.buildings[0];F&&(P={level:"building",projectId:F.projectId,buildingId:F.id})}if(P.level==="building"&&!S){const L=ot(P.buildingId)??y[0];L&&(P={level:"floor",projectId:s.buildings.find(H=>H.id===L.buildingId)?.projectId??P.projectId,buildingId:L.buildingId,floorId:L.id})}return P}async function Ft(T,J=!1){const P=++fe;if(s.projects.length===0){$={level:"all-projects"},Na($),K=[],he=[],De=[],Ne=[],se=null,V=null,z=null,N=[],it();return}const L=ut(T);if(Be="",Le=!1,Y=null,ge.clear(),q=[],X=[],$e="",Qe="",Object.values(Q).forEach(F=>F.clear()),K=[],he=[],De=[],we=J?be:null,xe=!1,lt=!0,$=L,Na(L),se=null,V=null,z=null,N=[],Ne=[],Te="",A=J&&me?me:"all",Ae=!1,c=!1,v=!1,W.clear(),Ve=1,_=0,R=0,g&&(g(),g=null),it(),$.level==="floor"){const F=$.floorId,[H,oe,le,qe]=await Promise.allSettled([t.getFloorDevices(F),t.listAlarms(F),t.listWorkOrders(F),t.listFloorDocs?t.listFloorDocs(F):Promise.resolve([])]);if(D||P!==fe||$.level!=="floor"||$.floorId!==F)return;H.status==="fulfilled"?(K=xa(H.value,F,a.scope),Be=F):(K=[],we=null,xe=!1,Q.devices.add(F),se=Z(H.reason,"该楼层设备")),oe.status==="fulfilled"?q=oe.value:(he=[],Q.alarms.add(F),V=Z(oe.reason,"该楼层告警")),le.status==="fulfilled"?X=le.value:(De=[],Q.orders.add(F),z=Z(le.reason,"该楼层工单")),ue(F),r&&H.status==="rejected"&&(Q.alarms.add(F),Q.orders.add(F)),Ne=qe.status==="fulfilled"?qe.value:[],Qe=qe.status==="rejected"?Z(qe.reason,"楼层文档"):"",se||(K.some(Ze=>Ze.id===we)?J&&be&&(xe=!0):(we=K[1]?.id??K[0]?.id??null,xe=!1));const Ie=()=>!D&&P===fe,Pe={device:0,alarm:0,receipt:0};g=t.subscribeFloorEvents(F,async Ze=>{if(!Ie())return;const at=Ze.type==="control.receipt.updated"?"receipt":Ze.type==="alarm.changed"?"alarm":Ze.type==="telemetry.updated"||Ze.type==="device.connectivity"?"device":null;if(!at)return;const ht=Ze.type==="control.receipt.updated"?ge.get(Ze.batchId):void 0;if(at==="receipt"&&!ht)return;const _e=ht?++ht.revision:++Pe[at],ct=()=>Ie()&&(ht?ht.revision:Pe[at])===_e;try{if(Ze.type==="control.receipt.updated"){const gt=await t.getControlBatch(Ze.batchId);ct()&&ht&&gt.batchId===Ze.batchId&&Nt(gt,ht)}else if(at==="device"){const gt=await t.getFloorDevices(F);if(!ct())return;K=xa(gt,F,a.scope),Be=F,Q.devices.delete(F),se=null,r&&(V||Q.alarms.delete(F),z||Q.orders.delete(F)),ue(F)}else{const gt=await t.listAlarms(F);if(!ct())return;q=gt,ue(F),Q.alarms.delete(F),V=null}}catch(gt){if(!ct())return;at==="device"?(K=[],Be="",xe=!1,r&&(he=[],De=[],Q.alarms.add(F),Q.orders.add(F)),Q.devices.add(F),se=Z(gt,"该楼层设备")):at==="alarm"?(q=[],ue(F),Q.alarms.add(F),V=Z(gt,"该楼层告警")):$e=Z(gt,"控制回执")}ct()&&Tt()})}else{xe=!1;const F=Je($);if(F.length===0)K=[],he=[],De=[];else{const H=[],oe=[],le=[],qe=[];for(let Ie=0;Ie<F.length;Ie+=4){const Pe=await Promise.all(F.slice(Ie,Ie+4).map(async Ze=>{const[at,ht,_e]=await Promise.allSettled([t.getFloorDevices(Ze.id),t.listAlarms(Ze.id),t.listWorkOrders(Ze.id)]);return{fl:Ze,dRes:at,aRes:ht,wRes:_e}}));if(P!==fe)return;for(const{fl:Ze,dRes:at,aRes:ht,wRes:_e}of Pe){const gt=[s.buildings.find(ga=>ga.id===Ze.buildingId)?.name??"",Ze.name].filter(Boolean).join(" ")||Ze.id,St=Xe(Ze.id,at.status==="fulfilled"?at.value:[],ht.status==="fulfilled"?ht.value:[],_e.status==="fulfilled"?_e.value:[]);r&&at.status==="rejected"&&(Q.alarms.add(Ze.id),Q.orders.add(Ze.id)),at.status==="fulfilled"?H.push(...xa(at.value,Ze.id,a.scope)):(Q.devices.add(Ze.id),qe.push(`${gt} 设备：${Z(at.reason,"设备")}`)),ht.status==="fulfilled"?oe.push(...St.alarms):(Q.alarms.add(Ze.id),qe.push(`${gt} 告警：${Z(ht.reason,"告警")}`)),_e.status==="fulfilled"?le.push(...St.orders):(Q.orders.add(Ze.id),qe.push(`${gt} 工单：${Z(_e.reason,"工单")}`))}}if(P!==fe)return;K=H,he=oe,De=le,N=qe}}lt=!1,it()}function $t(T){return T?s.zones.find(J=>J.id===T)?.name??T:"未分配逻辑区"}function zt(){const T=ae.trim().toLowerCase();return K.filter(J=>A!=="all"&&J.logicalZoneId!==A||te!=="all"&&J.category!==te?!1:T?J.name.toLowerCase().includes(T)||J.id.toLowerCase().includes(T)||$t(J.logicalZoneId).toLowerCase().includes(T):!0)}function Nt(T,J){if($.level!=="floor"||T.floorId!==$.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(T.receipts.map(L=>L.deviceId)).size!==T.receipts.length||T.receipts.some(L=>!J.ids.has(L.deviceId)||L.command!==J.command||L.targetValue!==J.value))throw new Error("控制回执与下发对象不一致。");(!Y||(ge.get(Y.batchId)?.sequence??0)<=J.sequence)&&(Y=T);for(const L of T.receipts)L.status!=="verified_success"||!K.some(F=>F.id===L.deviceId)||(x.get(L.deviceId)??0)>J.sequence||(x.set(L.deviceId,J.sequence),L.command==="device.restore_auto"?k.delete(L.deviceId):k.add(L.deviceId))}async function Dt(T,J,P){if(D||Le||$.level!=="floor"||Be!==$.floorId||!o||!T.length)return;const L=[...new Set(T)];if(L.map(le=>K.find(qe=>qe.floorId===Be&&qe.id===le)).some(le=>!le||!da(le,J))){$e="所选设备未全部开放此控制项。",Tt();return}const H=fe,oe={sequence:++re,ids:new Set(L),command:J,value:P,revision:0};Le=!0,$e="正在提交设备控制…",Tt();try{const le=await t.dispatchControlBatch({floorId:Be,idempotencyKey:crypto.randomUUID(),targets:L.map(qe=>({deviceId:qe,command:J,targetValue:P}))});if(D||H!==fe)return;if(!le.batchId)throw new Error("缺少控制批次号。");Nt(le,oe),ge.set(le.batchId,oe),$e=le.receipts.length?"":"已提交，等待逐设备回执。"}catch(le){if(D||H!==fe)return;$e=le instanceof Error?`控制未确认：${le.message}`:"控制未确认，请核对设备状态。"}finally{!D&&H===fe&&(Le=!1,Tt())}}function Tt(){const T=document.activeElement,J=T?.dataset?.role,P=T&&"selectionStart"in T?T.selectionStart:null,L=T&&"selectionEnd"in T?T.selectionEnd:null,F=e.querySelector(".pacom-list")?.scrollTop??0;it();const H=e.querySelector(".pacom-list");if(H&&(H.scrollTop=F),J==="search"||J==="space-search"){const oe=e.querySelector(`[data-role="${J}"]`);oe&&(oe.focus(),P!==null&&L!==null&&oe.setSelectionRange(P,L))}}function Jt(){const T=e.querySelector('[data-role="canvas-viewport"]');T&&(T.style.transform=`translate(${_}px, ${R}px) scale(${Ve})`);const J=e.querySelector('[data-role="zoom-label"]');J&&(J.textContent=`${Math.round(Ve*100)}%`)}function fa(T){if(T==="all")return{level:"all-projects"};const J=T.split(":");return J[0]==="project"&&J[1]?{level:"project",projectId:J[1]}:J[0]==="building"&&J[1]&&J[2]?{level:"building",projectId:J[1],buildingId:J[2]}:J[0]==="floor"&&J[1]&&J[2]&&J[3]?{level:"floor",projectId:J[1],buildingId:J[2],floorId:J[3]}:{level:"all-projects"}}function xt(T){const J=$;if(J.level==="all-projects"){const P=ae.trim().toLowerCase(),L=s.projects.filter(F=>!P||F.name.toLowerCase().includes(P));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">授权园区（${L.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${L.map(F=>{const H=s.buildings.filter(oe=>oe.projectId===F.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ie(F.id)}">
                  <div>
                    <div class="pacom-row-title">${ie(F.name)}</div>
                    <div class="pacom-row-sub">${ie(F.city??"")} ｜ ${H} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
        </div>
      `}if(J.level==="project"){const P=ae.trim().toLowerCase(),L=s.buildings.filter(F=>F.projectId===J.projectId&&(!P||F.name.toLowerCase().includes(P)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">园区楼宇（${L.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${L.map(F=>{const H=new Set(We(F.id).map(Pe=>Pe.id)),oe=K.filter(Pe=>H.has(Pe.floorId)),le=oe.filter(Pe=>Pe.connectivity==="online").length,qe=He(F.id),Ie=oe.length?Math.round(le/oe.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ie(F.projectId)}:${ie(F.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${qe?"pacom-dot--warning":le>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ie(F.name)}</div>
                      <div class="pacom-row-sub">地上 ${F.aboveFloors} 层 ｜ ${F.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Ie!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Ie!==null?`在线 ${Ie}%`:"暂无设备"}</span>
                </button>`}).join("")}
        </div>
      `}if(J.level==="building"){const P=ae.trim().toLowerCase(),L=We(J.buildingId).filter(H=>!P||H.name.toLowerCase().includes(P)),F=s.buildings.find(H=>H.id===J.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${ie(F?.name??"楼宇")} 楼层导览（${L.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${L.map(H=>{const oe=u(H.id),le=he.filter(qe=>qe.floorId===H.id&&qe.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${oe?"":"opacity:0.6;"}" data-nav-scope="floor:${ie(J.projectId)}:${ie(J.buildingId)}:${ie(H.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${le>0?"pacom-dot--warning":H.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ie(F?.name??"")} ${ie(H.name)}</div>
                      <div class="pacom-row-sub">${H.plan?"2D 平面控图就绪":"暂未上传平面图"}${le>0?` ｜ ${le} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${oe&&H.plan?"pacom-badge--online":"pacom-badge--neutral"}">${oe?H.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
        </div>
      `}if(I==="devices"){const P=zt(),L=et(),F=Array.from(W);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${P.length} 台${o&&F.length?` ｜ 已选 ${F.length}`:""}</span>
            <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
          </div>
          ${L.length>0&&!se?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${A==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${L.map(H=>`<button type="button" class="pacom-zone-pill ${A===H.id?"is-active":""}" data-filter-zone="${ie(H.id)}">${ie(H.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${se?`<div class="pacom-alert-banner">${ie(se)}</div>`:P.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">没有匹配的设备</div>':P.map(H=>{const oe=H.id===we&&xe,le=W.has(H.id),qe=H.connectivity==="offline",Ie=qe?"pacom-dot--critical":"pacom-dot--online",Pe=qe?"离线":H.category==="lighting"?`${H.telemetry.dimming?.value??"--"}%`:H.category==="hvac"?`${H.telemetry.setpoint?.value??"--"}°C`:H.category==="sensor"?`${H.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row ${oe?"is-selected":""}" data-select-device="${ie(H.id)}" style="padding:8px;">
                          <div class="pacom-row-main">
                            ${o?`<input type="checkbox" name="devCheck-${ie(H.id)}" data-check-device="${ie(H.id)}" ${le?"checked":""} style="margin-top:3px;" aria-label="勾选 ${ie(H.name)}" />`:""}
                            <div style="min-width:0;">
                              <div class="pacom-row-title" style="font-size:13px;">${ie(H.name)}</div>
                              <div class="pacom-row-sub">${ie($t(H.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ie(Uo[H.category])}</div>
                            </div>
                          </div>
                          <span class="pacom-badge ${qe?"pacom-badge--critical":"pacom-badge--online"}">
                            <span class="pacom-dot ${Ie}"></span>${ie(Pe)}
                          </span>
                        </div>`}).join("")}
        </div>
        ${o&&F.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${F.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}if(I==="zones"){const P=et(),L={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${P.length}）</strong>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${P.map(F=>{const H=K.filter(Pe=>Pe.logicalZoneId===F.id),oe=H.filter(Pe=>Pe.connectivity==="online").length,le=H.filter(Pe=>Pe.category==="lighting"||Pe.category==="hvac").length,qe=A===F.id,Ie=L[F.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${qe?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${qe?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ie(qe?"all":F.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${ie(F.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${oe}/${H.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Ie.temp} ｜ ${Ie.occ}</div>
                  ${le>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ie(F.id)}" data-zone-val="true" ${o?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ie(F.id)}" data-zone-val="false" ${o?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
        </div>
      `}return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${he.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
          <button type="button" class="pacom-drawer-close" data-close-hud="1" aria-label="收起列表">${ce("x",14)}</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${V?`<div class="pacom-alert-banner">${ie(V)}</div>`:he.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">当前楼层无活跃告警</div>':he.map(P=>`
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
    `}function Ut(T){const J=$,P=et().length,L=J.level==="floor"?"搜索设备或区域…":J.level==="building"?"搜索楼层…":J.level==="project"?"搜索楼宇…":"搜索园区…",F=J.level==="floor"?`
          <button type="button" class="pacom-hud-pill ${v&&I==="devices"?"is-active":""}" data-hud-tab="devices">设备 ${Fe("devices",K.length)}</button>
          <button type="button" class="pacom-hud-pill ${v&&I==="zones"?"is-active":""}" data-hud-tab="zones">区域 ${P}</button>
          <button type="button" class="pacom-hud-pill ${T>0?"pacom-hud-pill--alert":""} ${v&&I==="alarms"?"is-active":""}" data-hud-tab="alarms">告警 ${Fe("alarms",T)}</button>
        `:J.level==="building"?`
            <button type="button" class="pacom-hud-pill ${v?"is-active":""}" data-toggle-hud="1">楼层 ${We(J.buildingId).length}</button>
            ${T>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${Fe("alarms",T)}</button>`:""}
          `:J.level==="project"?`
              <button type="button" class="pacom-hud-pill ${v?"is-active":""}" data-toggle-hud="1">楼宇 ${s.buildings.filter(H=>H.projectId===J.projectId).length}</button>
              ${T>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms="1">告警 ${Fe("alarms",T)}</button>`:""}
            `:`<button type="button" class="pacom-hud-pill ${v?"is-active":""}" data-toggle-hud="1">园区 ${s.projects.length}</button>`;return`
      <div class="pacom-hud-search-wrap" data-role="hud-wrap">
        <div class="pacom-hud-bar" style="padding:0 8px 0 12px;">
          ${ce("search",14)}
          <input class="pacom-hud-input" name="spatialSearch" data-role="search" placeholder="${L}" value="${ie(ae)}" aria-label="${L}" />
          ${F}
        </div>
        ${v?`<div class="pacom-hud-sheet" data-role="hud-sheet">${xt()}</div>`:""}
      </div>
    `}function Ha(T){if(w||$.level!=="building"&&$.level!=="floor")return"";const J=$.buildingId,P=$.projectId,L=We(J);return!S&&L.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${S?`<button type="button" class="pacom-elev-item ${$.level==="building"?"is-active":""}" data-nav-scope="building:${ie(P)}:${ie(J)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${L.map(F=>{const H=u(F.id),oe=$.level==="floor"&&$.floorId===F.id,le=he.filter(Ie=>Ie.floorId===F.id&&Ie.status==="active").length,qe=le>0;return`
              <button type="button" class="pacom-elev-item ${oe?"is-active":""} ${H?"":"is-locked"}"
                data-nav-scope="floor:${ie(P)}:${ie(J)}:${ie(F.id)}"
                title="${ie(F.name)}${H?qe?` ｜ ${le} 条告警`:"":"（无权限）"}">
                ${qe?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ie(F.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function rn(T,J){const P=$;if(P.level==="floor")return se?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${de==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${de==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${de==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${ce("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(Ve*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${ce("plus",14)}</button>
        </div>
      `;const L=K.length>0?Math.round(T/K.length*100):null,F=E?P.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",H=E?"96.2%":"暂无数据",oe=E?String(Math.round(96.2*.45+93.6*.35+(L??100)*.2)):L!==null?`${L}%`:"暂无数据",le=E?"健康":"在线率",qe=P.level==="building"?ot(P.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${L!==null&&L>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${le} <strong>${oe}</strong></span>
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
          <span class="pacom-dot ${J>0||Q.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${Fe("alarms",J)}</strong></span>
        </button>
        ${P.level==="building"&&qe?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ie(P.projectId)}:${ie(P.buildingId)}:${ie(qe.id)}">进入 ${ie(qe.name)} 平面图 →</button>`:""}
      </div>
    `}function Wa(T,J){const P=$;if(P.level==="all-projects")return`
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
            ${s.projects.map((oe,le)=>{const qe=new Set(s.buildings.filter(ct=>ct.projectId===oe.id).map(ct=>ct.id)),Ie=new Set(s.floors.filter(ct=>qe.has(ct.buildingId)).map(ct=>ct.id)),Pe=K.filter(ct=>Ie.has(ct.floorId)),Ze=Pe.filter(ct=>ct.connectivity==="online").length,at=he.filter(ct=>Ie.has(ct.floorId)&&ct.status==="active").length,ht=[...Ie].some(ct=>Q.devices.has(ct))?"设备数据不完整":Pe.length>0?`在线 ${Math.round(Ze/Pe.length*100)}%${at>0?` ｜ 告警 ${at}`:""}`:"暂无设备",_e=pe(le,s.projects.length);return`
                <button type="button" class="pacom-pin ${le===0?"is-selected":""}" style="left:${_e.left}%; top:${_e.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ie(oe.id)}">
                  <span class="pacom-dot ${at>0||[...Ie].some(ct=>Q.alarms.has(ct)||Q.devices.has(ct))?"pacom-dot--warning":Ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ie(oe.name)} ｜ ${ht}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(P.level==="project"){const oe=s.projects.find(Ie=>Ie.id===P.projectId)??s.projects[0],le=s.buildings.filter(Ie=>!oe||Ie.projectId===oe.id),qe=le.map((Ie,Pe)=>{const Ze=new Set(We(Ie.id).map(St=>St.id)),at=K.filter(St=>Ze.has(St.floorId)),ht=at.filter(St=>St.connectivity==="online").length,_e=he.filter(St=>Ze.has(St.floorId)&&St.status==="active").length,ct=[...Ze].some(St=>Q.devices.has(St))?"设备数据不完整":at.length>0?`在线 ${Math.round(ht/at.length*100)}%${_e>0?` ｜ 告警 ${_e}`:""}`:"暂无设备",gt=pe(Pe,le.length);return`
            <button type="button" class="pacom-pin ${Pe===0?"is-selected":""}" style="left:${gt.left}%; top:${gt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ie(Ie.projectId)}:${ie(Ie.id)}">
              <span class="pacom-dot ${_e>0||[...Ze].some(St=>Q.alarms.has(St)||Q.devices.has(St))?"pacom-dot--warning":ht>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ie(Ie.name)} ｜ ${ct}</span>
            </button>`}).join("");return oe?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${ie(oe.imageUrl)}" alt="${ie(oe.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${qe}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ce("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${ie(oe?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${le.map(Ie=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ie(Ie.projectId)}:${ie(Ie.id)}">${ie(Ie.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(P.level==="building"){const oe=s.buildings.find(at=>at.id===P.buildingId),le=ot(P.buildingId),qe=We(P.buildingId);if(!oe?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ce("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${ie(oe?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${qe.slice(0,6).map(at=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ie(P.projectId)}:${ie(P.buildingId)}:${ie(at.id)}">${ie(at.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const Ie=le?K.filter(at=>at.floorId===le.id):[],Pe=Ie.filter(at=>at.connectivity==="online").length,Ze=le&&Q.devices.has(le.id)?"设备数据不完整":Ie.length>0?`在线 ${Pe}/${Ie.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ie(oe.imageUrl)}" alt="${ie(oe.name)} 整栋实景图" style="max-height:74vh;" />
            ${le?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ie(P.projectId)}:${ie(P.buildingId)}:${ie(le.id)}">
                    <span class="pacom-dot ${Re(le.id)||Q.devices.has(le.id)||Q.alarms.has(le.id)?"pacom-dot--warning":Pe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ie(oe.name)} ${ie(le.name)} ｜ ${Ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const L=s.floors.find(oe=>oe.id===P.floorId),F=s.buildings.find(oe=>oe.id===P.buildingId),H=et();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${se?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ie(se)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:L?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${_}px, ${R}px) scale(${Ve});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ie(L.plan.imageUrl)}" alt="${ie(F?.name??"楼宇")} ${ie(L.name)} 平面图" />
                  ${po(L,H,{selectedId:A,action:"filter-zone",detail:oe=>{if(de==="devices")return"";const le=K.filter(Ie=>Ie.floorId===L.id&&Ie.logicalZoneId===oe.id).map(Ie=>Ie.telemetry[de]).filter(Ie=>Ie&&!Ie.stale);if(de==="temp"){const Ie=le.flatMap(Pe=>typeof Pe.value=="number"&&Pe.unit==="°C"?[Pe.value]:[]);return Ie.length?`${(Ie.reduce((Pe,Ze)=>Pe+Ze,0)/Ie.length).toFixed(1)} °C`:"暂无温度数据"}const qe=le.flatMap(Ie=>typeof Ie.value=="boolean"?[Ie.value]:[]);return qe.length?qe.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${K.filter(oe=>oe.planPoint).map(oe=>{const le=he.some(at=>at.deviceId===oe.id&&at.status==="active"),qe=v&&I==="alarms",Ie=A!=="all"&&oe.logicalZoneId!==A||qe&&!le,Pe=qe&&le?"background:var(--pacom-status-critical);":"",Ze=oe.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${oe.id===we&&xe?"is-selected":""} ${oe.connectivity==="offline"?"pacom-pin--offline":""} ${Ie?"pacom-pin--dimmed":""}"
                          style="left:${(oe.planPoint.x*100).toFixed(2)}%; top:${Ze.toFixed(2)}%; ${Pe}"
                          data-pin-device="${ie(oe.id)}" title="${ie(oe.name)}">
                          <span class="pacom-dot ${le?"pacom-dot--critical":oe.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${ie(No(oe))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${ce("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${ie(F?.name??"")} ${ie(L?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(L?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function cn(){if($.level!=="floor"||!xe)return"";const T=K.find(_e=>_e.id===we);if(!T)return"";const J=T.category==="lighting",P=T.category==="hvac",L=Dn(T,"dimming"),F=typeof L=="number"?L:50,H=Dn(T,"setpoint"),oe=typeof H=="number"?H:24,le=k.has(T.id),qe=he.filter(_e=>_e.deviceId===T.id&&_e.status==="active"),Ie=De.filter(_e=>_e.deviceId===T.id&&_e.status!=="closed"),Pe=T.hardwareBinding?.gatewayId,Ze=Pe?K.find(_e=>_e.id===Pe)?.name??`已绑定网关（${Pe}，详情不可见）`:"未绑定上游网关",at=Ne,ht=E?J?[{label:"当前开关",value:F>0?"开启":"关闭"},{label:"当前亮度",value:`${F}%`},{label:"实时功率",value:F>0?`${Math.round(F*1.4)} W`:"0 W"},{label:"运行模式",value:le?"人工覆盖":"自动策略"}]:P?[{label:"室内温度",value:`${T.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${oe.toFixed(1)}°C`},{label:"运行工况",value:T.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:le?"人工覆盖":"自动策略"}]:T.category==="sensor"?[{label:"实时温度",value:`${T.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${T.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${T.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:T.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:T.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:T.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:T.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:T.connectivity==="online"?"18 ms":"--"}]:Object.values(T.telemetry).map(_e=>({label:_e.label||_e.key,value:Dn(T,_e.key)===null?"暂无数据":`${_e.value}${_e.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ie(T.name)}</h2>
            <div class="pacom-row-sub">${ie($t(T.logicalZoneId))} ｜ ${ie(Uo[T.category])}</div>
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
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="trend"}" data-drawer-tab="trend">趋势与告警${qe.length>0?` (${qe.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ze==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ze==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ht.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ht.map(_e=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${ie(_e.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${ie(_e.value)}</strong>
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
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ie(T.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${T.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${T.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${T.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${T.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${oe.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${J||P?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${le&&o?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ie(T.id)}">恢复自动策略</button>`:o?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${T.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${J?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${o&&da(T,"lighting.power")&&!Le?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${o&&da(T,"lighting.power")&&!Le?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${L===null&&!E?"待选择":`${F}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${F}" data-ctrl-slider="lighting.dimming" ${o&&da(T,"lighting.dimming")&&!Le?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${o&&da(T,"hvac.power")&&!Le?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${o&&da(T,"hvac.power")&&!Le?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${oe-.5}" ${o&&da(T,"hvac.setpoint")&&typeof H=="number"&&!Le?"":"disabled"}>-0.5°C</button>
                        <strong>${oe.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${oe+.5}" ${o&&da(T,"hvac.setpoint")&&typeof H=="number"&&!Le?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Y?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ie(Y.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Y.receipts.map(_e=>{const ct=Zl[_e.status]??{text:_e.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ie(_e.deviceId)}</strong> ｜ ${ie(_e.command)} → ${ie(_e.targetValue)}</div>
                              ${_e.errorMessage?`<div style="color:var(--pacom-status-critical);">${ie(_e.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${ct.badge}">${ct.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ze==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${J?"亮度 %":P?"温度 °C":T.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ie(T.id)}">查看完整时序 →</button>
                </div>
                ${E?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${T.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${J?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":P?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${qe.length===0&&Ie.length===0?`<div class="pacom-row-sub">${V||z?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${qe.map(_e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ie(_e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ie(_e.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${Ie.map(_e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ie(_e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ie(_e.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ie(Ze)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ie(No(T))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ie($t(T.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Te?`<div class="pacom-info-banner">${ie(Te)}</div>`:""}
                ${at.length===0?`<div class="pacom-row-sub">${Qe?ie(Qe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:at.map(_e=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ie(_e.name)}">${ie(_e.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ie(_e.id)}" data-drawer-doc-name="${ie(_e.name)}" data-drawer-doc-url="${ie(_e.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${ce("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ie(T.id)}</code> ｜ v${T.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${T.planPoint?`x=${T.planPoint.x.toFixed(2)}, y=${T.planPoint.y.toFixed(2)} (图 v${T.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${T.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${T.hardwareBinding?`${T.hardwareBinding.protocol.toUpperCase()} ｜ ${T.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Vt(T,J){const P=Me==="week",L=K.flatMap(H=>{const oe=H.telemetry.temp;return H.connectivity==="online"&&oe&&!oe.stale&&(!oe.unit||["°C","℃","C"].includes(oe.unit))&&typeof oe.value=="number"&&Number.isFinite(oe.value)?[oe.value]:[]}),F=L.length?`${Number((L.reduce((H,oe)=>H+oe,0)/L.length).toFixed(1))}°C`:"暂无数据";return{isWeek:P,periodTitle:P?"本周运行汇总简报":"今日值班晨报",filename:P?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:E?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:P?"本周累计节能":"昨日能耗偏差",energyValue:E?P?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:F,onlineDisplay:Fe("devices",`${T}/${K.length}`),alarmDisplay:Fe("alarms",J),offlineCount:Fe("devices",K.filter(H=>H.connectivity==="offline").length),overrideCount:K.filter(H=>k.has(H.id)).length,openWorkOrderCount:Fe("orders",De.filter(H=>H.status!=="closed").length)}}function ea(T,J){if(!Ae)return"";const P=Vt(T,J),L=he.filter(F=>F.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${ie(Ee($))} ${P.periodTitle}</strong>
            <div class="pacom-row-sub">${ie(P.weatherLine)}</div>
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
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${P.energyLabel}</span><strong style="color:${E?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ie(P.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${ie(P.tempDisplay)} ｜ ${P.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${P.alarmDisplay} 告警 ｜ ${P.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${P.overrideCount} 覆盖 ｜ ${P.openWorkOrderCount} 工单</strong></div>
        </div>
        ${L.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${L.map(F=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ie(F.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ie(F.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function it(){if(lt){e.innerHTML=`<div class="pacom-shell"><header class="pacom-header"><h1 class="pacom-title">首页</h1>${sa({tree:s,session:a,scope:$,isOpen:c,searchKeyword:B})}</header><p class="pacom-empty" role="status">正在读取当前空间…</p></div>`,Bt();return}if(s.projects.length===0){const H=a.scope.canEditDeployment;e.innerHTML=`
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
              <div class="dep-empty-icon">${ce("building-2",20)}</div>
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
      `,e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const T=he.filter(H=>H.status==="active").length,J=K.filter(H=>H.connectivity==="online").length,P=Vt(J,T),L=[];V&&L.push(V),z&&L.push(z),N.length>0&&L.push(...N);const F=P.tempDisplay!=="暂无数据"?`${P.onlineDisplay} 在线 ｜ ${P.tempDisplay} ｜ 简报`:`${P.onlineDisplay} 在线 ｜ 简报`;e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">首页</h1>
              ${sa({tree:s,session:a,scope:$,alarmFloorIds:Array.from(new Set(he.filter(H=>H.status==="active").map(H=>H.floorId))),isOpen:c,searchKeyword:B})}
            </div>

            <div class="pacom-header-meta" style="flex-shrink:0;">
              ${se?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Ae}" title="点击查看运行简报">
                      <span class="pacom-dot ${L.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ie(F)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Gl}</span>
                    </button>`}
            </div>
          </div>
        </header>

        ${$e?`<p class="pacom-info-banner" role="status">${ie($e)}</p>`:""}
        ${ea(J,T)}

        <main class="pacom-spatial-stage">
          ${L.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ie(L.slice(0,3).join("；"))}${L.length>3?` 等 ${L.length} 项`:""}
                </div>`:""}
          ${Ut(T)}
          ${Wa()}
          ${Ha()}
          ${rn(J,T)}
          ${cn()}
        </main>
      </div>
    `,Za()}function Bt(){Ua(e,{onToggle:()=>{c=!c,c&&(Ae=!1,v=!1),it(),c&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:T=>{B=T,it();const J=e.querySelector("[data-global-space-search]");J&&(J.focus(),J.setSelectionRange(T.length,T.length))},onPick:T=>{c=!1,Ft(T)}})}function Za(){Bt(),e.querySelectorAll("[data-nav-scope]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation(),L.dataset.navScope&&Ft(fa(L.dataset.navScope))})}),e.querySelectorAll("[data-hud-tab]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation();const H=L.dataset.hudTab;v&&I===H?v=!1:(I=H,v=!0,c=!1,Ae=!1),it()})}),e.querySelectorAll("[data-toggle-hud]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation(),v=!v,v&&(c=!1,Ae=!1),it()})}),e.querySelectorAll("[data-close-hud]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation(),v=!1,it()})});const T=e.querySelector('[data-role="search"]');T?.addEventListener("focus",()=>{v||(v=!0,c=!1,Ae=!1,Tt())}),T?.addEventListener("input",L=>{ae=L.currentTarget.value,v=!0,Tt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",L=>{te=L.currentTarget.value,it()}),e.querySelectorAll("[data-filter-zone]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation(),A=L.dataset.filterZone??"all",it()})}),e.querySelectorAll("[data-select-device]").forEach(L=>{L.addEventListener("click",F=>{F.target.tagName!=="INPUT"&&(we=L.dataset.selectDevice??null,xe=!0,it())})}),e.querySelectorAll("[data-check-device]").forEach(L=>{L.addEventListener("change",()=>{const F=L.dataset.checkDevice;F&&(L.checked?W.add(F):W.delete(F),it())})}),e.querySelectorAll("[data-pin-device]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation(),we=L.dataset.pinDevice??null,xe=!0,c=!1,Ae=!1,it()})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",()=>{xe=!1,it()}),e.querySelectorAll("[data-drawer-tab]").forEach(L=>{L.addEventListener("click",()=>{ze=L.dataset.drawerTab??"control",Te="",it()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(L=>{L.addEventListener("click",async()=>{const F=L.dataset.drawerDocId??"",H=L.dataset.drawerDocName??"未命名文档";let oe=L.dataset.drawerDocUrl??"";try{if(F&&t.getFloorDocContent){const le=await t.getFloorDocContent(F);le?.fileUrl&&(oe=le.fileUrl)}oe?(typeof window.open=="function"&&window.open(oe,"_blank","noopener,noreferrer"),Te=`已打开「${H}」。`):Te=`文档「${H}」暂未关联可访问文件。`}catch(le){Te=`文档「${H}」读取失败：${le instanceof Error?le.message:String(le)}`}it()})}),e.querySelectorAll("[data-briefing-period]").forEach(L=>{L.addEventListener("click",()=>{Me=L.dataset.briefingPeriod??"today",it()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.goAlarmId??"";window.location.hash=F?`#alarms?alarm=${encodeURIComponent(F)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.goWoId??"";window.location.hash=F?`#alarms?wo=${encodeURIComponent(F)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",L=>{const F=L.currentTarget.dataset.releaseOverride;F&&Dt([F],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation();const H=L.dataset.zonePower,oe=L.dataset.zoneVal==="true";if(!H)return;const le=K.filter(Ie=>Ie.logicalZoneId===H&&Ie.category==="lighting").map(Ie=>Ie.id),qe=K.filter(Ie=>Ie.logicalZoneId===H&&Ie.category==="hvac").map(Ie=>Ie.id);le.length?Dt(le,"lighting.power",oe):qe.length&&Dt(qe,"hvac.power",oe)})}),e.querySelectorAll("[data-locate-device]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.locateDevice;F&&(we=F,xe=!0,v=!1,it())})}),e.querySelectorAll("[data-go-alarms]").forEach(L=>{L.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(F)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(F)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(L=>{L.addEventListener("click",F=>{F.stopPropagation(),Ae=!Ae,Ae&&(c=!1,v=!1),it()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const L=K.filter(Pe=>Pe.connectivity==="online").length,F=he.filter(Pe=>Pe.status==="active").length,H=Vt(L,F),oe=[`PACOM Station ${H.periodTitle}（${Ee($)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,H.weatherLine,`${H.energyLabel}：${H.energyValue}`,`当前有效测点均温：${H.tempDisplay}`,`设备在线：${H.onlineDisplay}（离线 ${H.offlineCount} 台）`,`待处理告警：${H.alarmDisplay}`,`本次确认人工覆盖：${H.overrideCount} 台 ｜ 未结工单：${H.openWorkOrderCount} 项`].join(`
`),le=new Blob([oe],{type:"text/plain;charset=utf-8;"}),qe=URL.createObjectURL(le),Ie=document.createElement("a");Ie.href=qe,Ie.download=H.filename,Ie.click(),URL.revokeObjectURL(qe)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(L=>{L.addEventListener("click",()=>{if(!we||!L.dataset.ctrlCmd)return;const F=L.dataset.ctrlVal??"",H=F==="true"?!0:F==="false"?!1:Number(F);Dt([we],L.dataset.ctrlCmd,H)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",L=>{const F=L.currentTarget;!we||!F.dataset.ctrlSlider||Dt([we],F.dataset.ctrlSlider,Number(F.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(L=>{L.addEventListener("click",()=>{const F=Array.from(W),H=L.dataset.batchVal??"",oe=H==="true"?!0:H==="false"?!1:H;Dt(F,L.dataset.batchCmd,oe)})}),e.querySelectorAll("[data-ack-alarm]").forEach(L=>{L.addEventListener("click",async()=>{if(!L.dataset.ackAlarm||$.level!=="floor"||!d||!he.some(le=>le.id===L.dataset.ackAlarm)||L.disabled)return;L.disabled=!0;const F=$.floorId,H=fe;let oe=!1;try{await t.acknowledgeAlarm(L.dataset.ackAlarm,"首页快速确认"),oe=!0;const le=await t.listAlarms(F);if(D||H!==fe||$.level!=="floor"||$.floorId!==F)return;q=le,ue(F),$e="",Q.alarms.delete(F),V=null,it()}catch(le){if(D||H!==fe)return;oe&&(V=Z(le,"告警列表"),Q.alarms.add(F)),$e=oe?"已确认，告警列表刷新失败。":Z(le,"告警确认"),it()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.canvasLayer;F&&(de=F,it())})}),e.querySelectorAll("[data-zoom]").forEach(L=>{L.addEventListener("click",()=>{const F=L.dataset.zoom;F==="in"?Ve=Math.min(2.6,Number((Ve+.2).toFixed(2))):F==="out"?Ve=Math.max(.6,Number((Ve-.2).toFixed(2))):(Ve=1,_=0,R=0),Jt()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",L=>{L.preventDefault();const F=$;if(F.level!=="building"&&F.level!=="floor")return;const H=We(F.buildingId),oe=[...S?[{level:"building",projectId:F.projectId,buildingId:F.buildingId}]:[],...H.map(Ie=>({level:"floor",projectId:F.projectId,buildingId:F.buildingId,floorId:Ie.id}))],le=oe.findIndex(Ie=>Ie.level==="building"?F.level==="building":Ie.level==="floor"&&F.level==="floor"&&Ie.floorId===F.floorId);if(le<0)return;const qe=Math.max(0,Math.min(oe.length-1,le+(L.deltaY>0?1:-1)));qe!==le&&oe[qe]&&Ft(oe[qe])},{passive:!1});const P=e.querySelector('[data-role="canvas-stage"]');if(P&&!se){let L=!1,F=!1,H=0,oe=0,le=0,qe=0;P.addEventListener("pointerdown",Pe=>{Pe.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer, .pacom-hud-search-wrap")||(L=!0,F=!1,H=Pe.clientX,oe=Pe.clientY,le=_,qe=R,P.classList.add("is-panning"),P.setPointerCapture?.(Pe.pointerId))}),P.addEventListener("pointermove",Pe=>{if(!L)return;const Ze=Pe.clientX-H,at=Pe.clientY-oe;(Math.abs(Ze)>3||Math.abs(at)>3)&&(F=!0),_=le+Ze,R=qe+at,Jt()});const Ie=()=>{L&&(L=!1,P.classList.remove("is-panning"),!F&&(v||c||Ae)&&(v=!1,c=!1,Ae=!1,it()))};P.addEventListener("pointerup",Ie),P.addEventListener("pointercancel",Ie),P.addEventListener("wheel",Pe=>{Pe.preventDefault();const Ze=Pe.deltaY<0?.12:-.12;Ve=Math.max(.6,Math.min(2.6,Number((Ve+Ze).toFixed(2)))),Jt()},{passive:!1}),P.addEventListener("dblclick",Pe=>{Pe.target?.closest("button")||(Ve=1,_=0,R=0,Jt())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",L=>{L.target?.closest("button, [data-filter-zone], input, select, .pacom-hud-search-wrap, .pacom-space-popover, .pacom-briefing-pop")||(v||c||Ae)&&(v=!1,c=!1,Ae=!1,it())})}const Rt=T=>{T.key==="Escape"&&(c||Ae||v||xe)&&(c=!1,Ae=!1,v=!1,xe=!1,it())};return e.addEventListener("keydown",Rt),await Ft($,!0),()=>{D=!0,fe+=1,g&&(g(),g=null),e.removeEventListener("keydown",Rt)}}const Yl=new Set(["lighting","hvac","alarm_rules"]),Ho={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Fn=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Xl(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Jl(e,t,a){const s=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Wo(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function bs(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Mn(e){const a=bs(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function Ql(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function ei(e,t){const a=t.trim();if(e==="lighting.power"){const o=a.toLowerCase();return o==="true"?{ok:!0,value:!0}:o==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const o=Number(a);return Number.isFinite(o)?o<0||o>100?{ok:!1,error:`照明调光目标值 ${o} 超出允许范围（0–100%）。`}:{ok:!0,value:o}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const o=Number(a);return Number.isFinite(o)?o<16||o>32?{ok:!1,error:`空调设定温度 ${o}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:o}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const s=Number(a);return Number.isFinite(s)?{ok:!0,value:s}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function ti(e,t){const a=e.floors.find(d=>d.id===t);if(!a)return t;const s=e.buildings.find(d=>d.id===a.buildingId);return[(s?e.projects.find(d=>d.id===s.projectId):void 0)?.name,s?.name,a.name].filter(Boolean).join(" / ")}function hs(e,t){const a=e.floors.find(o=>o.id===t);return a?e.buildings.find(o=>o.id===a.buildingId)?.projectId??"":""}function Zo(e,t){if(t.level==="floor"&&e.floors.some(d=>d.id===t.floorId)){const d=e.floors.find(y=>y.id===t.floorId),r=e.buildings.find(y=>y.id===d.buildingId);return{projectId:r?.projectId??"",scopeFloorIds:[d.id],defaultCreateFloorId:d.id,scopeLabel:[r?.name,d.name].filter(Boolean).join(" ")||d.name}}if(t.level==="building"&&e.buildings.some(d=>d.id===t.buildingId)){const d=e.buildings.find(u=>u.id===t.buildingId),r=e.floors.filter(u=>u.buildingId===d.id).map(u=>u.id);return{projectId:d.projectId,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:d.name}}if(t.level==="project"&&e.projects.some(d=>d.id===t.projectId)){const d=e.projects.find(y=>y.id===t.projectId),r=new Set(e.buildings.filter(y=>y.projectId===d.id).map(y=>y.id)),u=e.floors.filter(y=>r.has(y.buildingId)).map(y=>y.id);return{projectId:d.id,scopeFloorIds:u,defaultCreateFloorId:u[0]??"",scopeLabel:d.name}}const a=e.floors.map(d=>d.id),s=a[0]??"";return{projectId:s?hs(e,s):e.projects[0]?.id??"",scopeFloorIds:a,defaultCreateFloorId:s,scopeLabel:e.projects.length>1?`全部项目（${e.projects.length}）`:e.projects[0]?.name??"当前范围"}}const Cn={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function ai(e,t,a){let s=ka(),o=!1,d="";const r=await t.getSpatialTree(),u=Qt(r,a.scope);let y=Zo(u,s),f=y.projectId,m=y.scopeFloorIds,b=y.defaultCreateFloorId,S=y.scopeLabel,w=[],$=Cn,I=[];const v=new Map;let c=[],B=0,ae=!1,te=!1,A="",ee="manual",Se="balanced",ye="all",O=null,be="",me=!1,we="",xe="",ze=!1,Te=!1,Ae="all",Me=null,de="",E="";const k=t.mode==="demo",W=new Set,K=new Map;let he=0,De="",Ne=k?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Y=k?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],se=k?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let V=[];function z(){return b?v.get(b)??[]:[]}function N(){return k?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${$.calendar.workdayStart} – ${$.calendar.workdayEnd}（节假日跳过）`,scope:`${S} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${S} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${$.calendar.nightGuardStart} – 次日 ${$.calendar.nightGuardEnd}`,scope:`${S} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let fe=[];function Be(Le,re){if(!Le.batchId||Le.floorId!==re.floorId)throw new Error("场景回执范围不一致。");const ge=[...re.actions];for(const q of Le.receipts){const X=ge.findIndex(ue=>ue.deviceId===q.deviceId&&ue.command===q.command&&ue.targetValue===q.targetValue);if(X<0)throw new Error("场景回执的设备、指令或目标值不一致。");ge.splice(X,1)}const x=Ql(Le);return ge.length&&x==="verified"?"pending":x}async function lt(){const Le=++B,re=[...m],ge=f;te=!0,c.forEach(_=>_()),c=[];let x=!1;const[q,X,ue]=await Promise.all([Promise.allSettled(re.map(_=>t.listScenes(_))),ge?t.getRuntimeSettings(ge).catch(()=>(x=!0,Cn)):Promise.resolve(Cn),Promise.allSettled(re.map(_=>t.getFloorDevices(_)))]);if(ae||Le!==B)return;W.clear();const Q=[];ge&&(X.projectId!==ge||X.rules.some(_=>_.projectId!==ge))&&(x=!0),he=q.filter(_=>_.status==="rejected").length,x&&Q.push("项目策略读取失败");const Fe=new Map;q.forEach((_,R)=>{const g=re[R];_.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ue[R]?.status==="rejected"&&he++,_.status==="rejected"&&Q.push(`${u.floors.find(pe=>pe.id===g)?.name??g} 场景读取失败`);const D=ue[R],Z=new Set(xa(D?.status==="fulfilled"?D.value:[],g,a.scope).map(pe=>pe.id));if(_.status==="fulfilled")for(const pe of _.value)pe.floorId!==g||a.scope.allowedZoneIds?.length&&!pe.actions.every(et=>Z.has(et.deviceId))||Fe.has(pe.id)||Fe.set(pe.id,pe)}),w=Array.from(Fe.values()),$=x?Cn:X,A=x?"":ge,v.clear();const Xe=[];re.forEach((_,R)=>{const g=ue[R];g?.status!=="fulfilled"&&(W.add(_),Q.push(`${u.floors.find(Z=>Z.id===_)?.name??_} 设备读取失败`));const D=g?.status==="fulfilled"?xa(g.value,_,a.scope):[];v.set(_,D),Xe.push(...D)}),I=Xe,De=Q.join("；"),(!b||!re.includes(b))&&(b=re[0]??"");const Ve=z();V=[Mn(Ve[0])],fe=N(),te=!1;for(const _ of re){const R=t.subscribeFloorEvents(_,async g=>{if(ae||Le!==B||g.type!=="control.receipt.updated")return;const D=K.get(g.batchId);if(!D||D.scene.floorId!==_)return;const Z=++D.revision;try{const pe=await t.getControlBatch(g.batchId);if(ae||Le!==B||Z!==D.revision)return;if(pe.batchId!==g.batchId)throw new Error("返回的回执批次不一致。");const et=Be(pe,D.scene),We=Y.find(ot=>ot.batchId===g.batchId);We&&(We.status=et),O?.batchId===g.batchId&&(O=pe)}catch(pe){if(ae||Le!==B||Z!==D.revision)return;E=pe instanceof Error?pe.message:"回执读取失败。"}$e()});c.push(R)}}await lt();function $e(){const Le=be.trim().toLowerCase(),re=Le?w.filter(g=>`${g.name} ${g.description}`.toLowerCase().includes(Le)):w,ge=$.rules.filter(g=>Yl.has(g.category)),x=ye==="all"?ge:ye==="cbm"?[]:ge.filter(g=>g.category===ye),q=ye==="all"||ye==="cbm",X=Ae==="issues"?Y.filter(g=>g.status!=="verified"):Y,ue=Fn.find(g=>g.id===Se)??Fn[1],Q=a.scope.canControlDevices,Fe=a.scope.canEditScenes,Xe=a.scope.canEditSettings,Ve=a.scope.activeOverrides.find(g=>g.module==="settings"&&g.status==="active");e.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">场景</h1>
              ${sa({tree:u,session:a,scope:s,isOpen:o,searchKeyword:d})}
            </div>

            <div class="pacom-header-meta">
              ${ee==="rules"?Xe?Ve?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${k?`<button type="button" class="pacom-badge ${Ne.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${Ne.length>0?`人工覆盖中：${Ne.length} 台 ${ce("chevron-down",12)}`:`全部自动托管 ${ce("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Te?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Y.length}）</button>
              ${ee==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${Fe?"":"disabled"}>${me?"收起表单":"+ 新建场景"}</button>`:ee==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="manual"}" data-scene-tab="manual">快捷场景${he===0?`（${w.length}）`:he<m.length?`（已读 ${w.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ee==="rules"}" data-scene-tab="rules">条件联动（${ge.length+se.length}）</button>
          </nav>
        </header>

        ${ze?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${Ne.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${ce("x",16)}</button>
              </div>
              ${Ne.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':Ne.map(g=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${n(g.name)}</div>
                            <div class="pacom-row-sub">${n(g.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${n(g.id)}" ${Q?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${Ne.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${Q?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${Te?`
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
                  <button class="pacom-tab" aria-selected="${Ae==="all"}" data-log-filter="all">全部（${Y.length}）</button>
                  <button class="pacom-tab" aria-selected="${Ae==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${X.length} 条</span>
              </div>
              ${!k&&!X.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${X.map(g=>`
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
          ${de?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(de)}</span></div>`:""}
          ${De?`<div class="pacom-alert-banner" role="status">${n(De)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${E?`<div class="pacom-alert-banner">${n(E)}</div>`:""}

          ${ee==="manual"?`
              ${O?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${n(O.batchId)}</span>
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
                            ${O.receipts.map(g=>`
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

              ${me?(()=>{const g=z();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${te?"disabled":""}>
                                ${m.map(D=>`<option value="${n(D)}" ${D===b?"selected":""}>${n(ti(u,D))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${n(we)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${n(xe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${V.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${te||g.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${g.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':V.map((D,Z)=>{const pe=g.find(We=>We.id===D.deviceId)??g[0],et=bs(pe);return`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${Z}" data-draft-dev="${Z}" aria-label="目标设备" ${te?"disabled":""}>
                                ${g.map(We=>`<option value="${n(We.id)}" ${We.id===D.deviceId?"selected":""}>${n(We.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${Z}" data-draft-cmd="${Z}" aria-label="执行指令" ${te?"disabled":""}>
                                ${et.map(We=>`<option value="${We.value}" ${D.command===We.value?"selected":""}>${n(We.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${Z}" data-draft-val="${Z}" value="${n(D.targetValue)}" placeholder="目标值" aria-label="目标值" ${te?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${Z}" ${V.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!Fe||te||!b||g.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${n(be)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${he?"已读取的场景":`共 ${re.length} 个一键场景`}</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${re.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${he?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:re.map(g=>{const D=Xl(g),Z=g.actions.slice(0,3).map(pe=>{const et=I.find(ot=>ot.id===pe.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??pe.deviceId,We=pe.command==="lighting.dimming"?`亮度 ${pe.targetValue}%`:pe.command==="hvac.setpoint"?`设温 ${pe.targetValue}°C`:pe.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${n(et)} → ${n(We)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${n(g.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${D.map(pe=>`<span class="pacom-badge pacom-badge--accent">${n(pe)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${g.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${n(g.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${Z}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${n(g.lastExecutedAt?g.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${n(g.id)}" ${Q?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ee==="schedule_oss"?k?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ue.title}</div>
                    <span class="pacom-kpi-delta">${ue.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ue.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ue.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${Ne.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Fn.map(g=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${Se===g.id}" data-oss-mode="${g.id}" ${Q?"":"disabled"}>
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
                          ${fe.map(g=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${n(g.name)}</span>
                                    ${g.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${n(g.windowLabel)}</div>
                                </td>
                                <td>${Jl(g.startHour,g.endHour,g.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(g=>{const D=g==="all"?"全部":Ho[g]??g,Z=g==="all"?ge.length+se.length:g==="cbm"?se.length:ge.filter(pe=>pe.category===g).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${ye===g}" data-rule-cat="${g}">
                              <span>${D}</span><span class="pacom-count-num">${Z}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${x.map(g=>{const D=Me===g.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${n(Ho[g.category]??g.category)}</span>
                                  <span>${n(g.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${g.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${n(g.summary)} ｜ 范围：${n(g.scopeLabel)} ｜ 回执：${n(g.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${n(g.id)}">${D?"收起逻辑":"查看逻辑"}</button>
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
                                  ${Xe?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${D?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${k?`<div><strong>IF 触发条件：</strong>${g.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":g.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${n(g.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${n(g.scopeLabel)} ｜ 当前版本：v${g.version} ｜ 最近同步：${n(g.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${q?se.map(g=>{const D=Math.min(100,Math.round(g.runtimeHours/g.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${n(g.name)}</span>
                                      <span class="pacom-badge ${D>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${g.runtimeHours} / ${g.thresholdHours} h（${D}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${D}%; background:${D>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${n(g.equipment)} ｜ 上次重置：${n(g.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${g.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${g.enabled}" data-toggle-cbm="${n(g.id)}" aria-label="切换 ${n(g.name)}" ${Xe?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,Ua(e,{onToggle:()=>{o=!o,$e(),o&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:g=>{d=g,$e();const D=e.querySelector("[data-global-space-search]");D&&(D.focus(),D.setSelectionRange(g.length,g.length))},onPick:g=>{s=g,o=!1,y=Zo(u,g),f=y.projectId,m=y.scopeFloorIds,b=y.defaultCreateFloorId,S=y.scopeLabel,O=null,k||(Y.length=0),K.clear(),De="",de="",E="",te=!0,$e(),lt().then(()=>$e())}}),e.querySelectorAll("[data-scene-tab]").forEach(g=>{g.addEventListener("click",()=>{ee=g.dataset.sceneTab??"manual",de="",$e()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(g=>{g.addEventListener("click",()=>{ze=!ze,$e()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{Q&&(Ne=[],de="已释放全部人工覆盖设备，自动节能策略已恢复托管。",$e())}),e.querySelectorAll("[data-release-one]").forEach(g=>{g.addEventListener("click",()=>{if(!Q)return;const D=g.dataset.releaseOne;Ne=Ne.filter(Z=>Z.id!==D),de="已恢复该设备的自动策略托管。",$e()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(g=>{g.addEventListener("click",()=>{Te=!Te,$e()})}),e.querySelectorAll("[data-log-filter]").forEach(g=>{g.addEventListener("click",()=>{Ae=g.dataset.logFilter??"all",$e()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{O=null,$e()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(g=>{g.addEventListener("click",()=>{if(!Q)return;const D=g.dataset.ossMode;if(!D)return;Se=D;const Z=Fn.find(pe=>pe.id===D);de=`已切换至「${Z?.title??D}」模式（明日预测启动 ${Z?.predictedStart??""}）。`,$e()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(g=>{g.addEventListener("click",()=>{if(!Q)return;const D=g.dataset.toggleSchedule,Z=fe.find(pe=>pe.id===D);Z&&(Z.enabled=!Z.enabled,de=`排程「${Z.name}」已${Z.enabled?"恢复启用":"临时暂停"}。`,$e())})}),e.querySelectorAll("[data-rule-cat]").forEach(g=>{g.addEventListener("click",()=>{ye=g.dataset.ruleCat??"all",$e()})}),e.querySelectorAll("[data-expand-rule]").forEach(g=>{g.addEventListener("click",()=>{const D=g.dataset.expandRule??null;Me=Me===D?null:D,$e()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(g=>{g.addEventListener("click",()=>{if(!Xe)return;const D=se.find(Z=>Z.id===g.dataset.toggleCbm);D&&(D.enabled=!D.enabled,de=`工时维保规则「${D.name}」已${D.enabled?"启用":"停用"}。`,$e())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(g=>{g.addEventListener("click",async()=>{const D=f,Z=B,pe=g.dataset.toggleStrategyRule,et=$.rules.find(We=>We.id===pe&&We.projectId===D);if(!(!Xe||!et||te||A!==D||s.level==="all-projects"&&u.projects.length!==1)){E="";try{if(await t.toggleRuntimeRule(et.id,g.dataset.ruleNext==="true",et.version),ae||Z!==B)return;const We=await t.getRuntimeSettings(D);if(ae||Z!==B)return;if(We.projectId!==D||We.rules.some(ot=>ot.projectId!==D))throw new Error("返回的规则范围与当前项目不一致。");$=We,de="条件联动规则已更新。"}catch(We){if(ae||Z!==B)return;E=We instanceof Error?We.message:String(We)}$e()}})}),e.querySelectorAll("[data-toggle-create]").forEach(g=>{g.addEventListener("click",()=>{!Fe&&!me||(me=!me,$e())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",g=>{const D=g.currentTarget.value;if(m.includes(D)){b=D;const Z=z();V=[Mn(Z[0])],E="",$e()}});const _=e.querySelector('[data-role="new-scene-form"]');_?.querySelector('input[name="name"]')?.addEventListener("input",g=>{we=g.currentTarget.value}),_?.querySelector('input[name="description"]')?.addEventListener("input",g=>{xe=g.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!Fe||te)return;const g=z();V.push(Mn(g[0])),$e()}),e.querySelectorAll("[data-del-draft-action]").forEach(g=>{g.addEventListener("click",()=>{if(!Fe)return;const D=Number(g.dataset.delDraftAction);V.length>1&&(V.splice(D,1),$e())})}),e.querySelectorAll("[data-draft-dev]").forEach(g=>{g.addEventListener("change",()=>{if(!Fe)return;const D=V[Number(g.dataset.draftDev)];if(!D)return;D.deviceId=g.value;const Z=z().find(pe=>pe.id===g.value);if(Z&&!Wo(Z,D.command).ok){const pe=Mn(Z);D.command=pe.command,D.targetValue=pe.targetValue}$e()})}),e.querySelectorAll("[data-draft-cmd]").forEach(g=>{g.addEventListener("change",()=>{if(!Fe)return;const D=V[Number(g.dataset.draftCmd)];D&&(D.command=g.value)})}),e.querySelectorAll("[data-draft-val]").forEach(g=>{g.addEventListener("change",()=>{if(!Fe)return;const D=V[Number(g.dataset.draftVal)];D&&(D.targetValue=g.value)})}),e.querySelector("[data-scene-search]")?.addEventListener("input",g=>{const D=g.currentTarget,Z=D.selectionStart??D.value.length;be=D.value,$e();const pe=e.querySelector("[data-scene-search]");pe&&(pe.focus(),pe.setSelectionRange(Z,Z))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void lt().then($e)),e.querySelectorAll("[data-exec-scene]").forEach(g=>{g.addEventListener("click",async()=>{if(!Q)return;E="";const D=w.find(pe=>pe.id===g.dataset.execScene),Z=B;try{if(!D||te||W.has(D.floorId)||g.disabled)return;g.disabled=!0;const pe=await t.executeScene(D.id);if(ae||Z!==B)return;const et=Be(pe,D);K.set(pe.batchId,{scene:D,revision:0}),O=pe,D.lastExecutedAt=pe.createdAt,Y.unshift({id:`cmd-${Date.now()}`,batchId:O.batchId,at:"刚刚",source:"快捷场景",device:D?.name??"快捷场景",action:`${O.receipts.length} 台设备联动下发`,status:et}),$e()}catch(pe){if(ae||Z!==B)return;E=pe instanceof Error?pe.message:String(pe),$e()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async g=>{if(g.preventDefault(),!Fe||te)return;const D=new FormData(g.currentTarget);we=String(D.get("name")??we),xe=String(D.get("description")??xe),E="";const Z=b,pe=Z?hs(u,Z):"";if(!pe||!Z||!m.includes(Z)){E="当前无可用的已授权项目或楼层，无法创建场景。",$e();return}const et=z(),We=[];for(let ot=0;ot<V.length;ot++){const Je=V[ot];if(!Je.deviceId){E=`第 ${ot+1} 条动作未选择有效目标设备。`,$e();return}const Ee=et.find(ut=>ut.id===Je.deviceId);if(!Ee||Ee.floorId&&Ee.floorId!==Z){E=`第 ${ot+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,$e();return}const He=Wo(Ee,Je.command);if(!He.ok){E=`第 ${ot+1} 条动作指令与设备能力不匹配：${He.error}`,$e();return}const Re=ei(Je.command,Je.targetValue);if(!Re.ok){E=`第 ${ot+1} 条动作参数无效：${Re.error}`,$e();return}We.push({deviceId:Je.deviceId,command:Je.command,targetValue:Re.value})}try{await t.createScene({projectId:pe,floorId:Z,name:we,description:xe,actions:We}),we="",xe="",await lt(),me=!1,de=`快捷场景已保存（共绑定 ${We.length} 条联动动作）。`,$e()}catch(ot){E=ot instanceof Error?ot.message:String(ot),$e()}})}$e();const Qe=()=>{ae||(ae=!0,B+=1,c.forEach(Le=>Le()),c=[])};return window.addEventListener("hashchange",Qe,{once:!0}),Qe}const Go={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function tn(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function ni(e,t,a){let s="calendar",o=ka(),d=!1,r="";const u=Qt(await t.getSpatialTree(),a.scope);function y(de){return de.level!=="all-projects"&&u.projects.some(E=>E.id===de.projectId)?de.projectId:u.projects[0]?.id??""}function f(de=""){return{projectId:de,calendar:{projectId:de,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function m(de){const E=u.projects.find(Ne=>Ne.id===de)?.name??"当前项目",W=u.buildings.filter(Ne=>Ne.projectId===de)[0],K=W?u.floors.find(Ne=>Ne.buildingId===W.id):void 0,he=W?`${E} / ${W.name}`:E,De=W&&K?`${W.name} ${K.name}`:he;return[{id:"nr-1",groupName:"暖通运维组",scope:he,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:De,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${E}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let b=y(o),S="",w=0,$=!1,I="",v=f(""),c=v.calendar.workdayStart,B=v.calendar.workdayEnd,ae=!0,te=[];const A=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let ee="flat";const Se=t.mode!=="demo",ye={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},O={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},be={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},me={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let we=m(b),xe="",ze="";async function Te(de,E=!0){const k=++w;if(b=de,S="",$=!!de,I="",te=[],xe="",ze="",we=m(de),!de){v=f(""),c=v.calendar.workdayStart,B=v.calendar.workdayEnd,$=!1,Me();return}E&&Me();try{const W=await t.getRuntimeSettings(de);if(k!==w||b!==de)return;v={...W,projectId:de,calendar:{...W.calendar,projectId:de}},S=de,c=v.calendar.workdayStart,B=v.calendar.workdayEnd,$=!1,Me()}catch(W){if(k!==w||b!==de)return;const K=oa(W);S="",v=f(""),$=!1,I=K.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${K.detail}`,Me()}}function Ae(){return`
      <aside class="pacom-unified-rail" aria-label="运行设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(E=>{const k=Go[E];return`
                <button type="button" class="pacom-unified-item" aria-current="${s===E}" data-stab="${E}">
                  ${ce(k.icon,16)}
                  <span>${k.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function Me(){const de=!!b&&!$&&!I&&S===b&&v.projectId===b,E=a.scope.canEditSettings&&de,k=a.scope.activeOverrides.find(Y=>Y.module==="settings"&&Y.status==="active"),W=u.projects.find(Y=>Y.id===b)?.name??"当前项目",K=de?v.rules.filter(Y=>Y.category==="weather_area"):[],he=de?v.rules.filter(Y=>Y.category==="metering_carbon"):[],De=de?v.rules.filter(Y=>Y.category==="templates"):[],Ne=Go[s];e.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">运行设置</h1>
              ${sa({tree:u,session:a,scope:o,maxGranularity:"project",isOpen:d,searchKeyword:r})}
            </div>
            <div class="pacom-header-meta">
              ${$?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?k?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Ae()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ne.label}</h2>
                <p class="pacom-unified-subtitle">${Ne.subtitle}</p>
              </div>
              ${k?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${k.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${n(k.approvedBy)} ｜ 到期自动收回：${n(k.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${n(k.reason)}</span>
                      </div>
                    </div>`:""}
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${n(xe)}</span></div>`:""}
              ${I?`<div class="pacom-alert-banner">${n(I)}</div>`:""}
              ${ze?`<div class="pacom-alert-banner">${n(ze)}</div>`:""}

              ${s==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${de?`版本 v${v.calendar.version}`:$?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${n(c)}" aria-label="工作日上班时间" ${E?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${n(B)}" aria-label="工作日下班时间" ${E?"":"disabled"} />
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
                        <button class="pacom-btn" data-preview-impact="1" ${de?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${E?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Se?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${A.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${A.map(Y=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${n(Y.date)}</span><span class="pacom-badge pacom-badge--accent">${n(Y.mode)}</span></span>
                              <span class="pacom-setting-desc">${n(Y.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${n(Y.id)}" ${E?"":"disabled"}>移除</button>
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
                                        <div style="font-weight:450;">${n(Y.ruleName)}</div>
                                        ${Y.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${n(Y.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${n(Y.beforeWindow)}</td>
                                      <td><strong>${n(Y.afterWindow)}</strong></td>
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
                      </section>`:""}`:Se?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${s==="energy_weather"?"计费、气象基准参数尚未接入。":s==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${s==="energy_weather"?tn([...K,...he],E):s==="guardrails"?tn(De,E):""}</section>`:s==="energy_weather"?`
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
                              <option value="regional_station" ${ye.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ye.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${n(W)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${n(ye.billingArea)}" aria-label="计费面积" ${E?"":"disabled"} />
                          </div>
                        </div>
                        ${tn(K,E)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${n(ye.tariffYuan)}" aria-label="综合电价" ${E?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${n(ye.tariffPeak)}" aria-label="峰段电价" ${E?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${n(ye.tariffFlat)}" aria-label="平段电价" ${E?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${n(ye.tariffValley)}" aria-label="谷段电价" ${E?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${E?"":"disabled"}>
                              <option value="0.5271" ${ye.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ye.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${tn(he,E)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Se?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!E||Se?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${n(O.minTemp)}" aria-label="最低设定温度" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${n(O.maxTemp)}" aria-label="最高设定温度" ${E?"":"disabled"} />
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
                                <option value="2h" ${O.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${O.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${O.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${O.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${n(O.readbackTimeoutSec)}" aria-label="回读超时阈值" ${E?"":"disabled"} />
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
                          ${tn(De,E)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${n(me.dailyDigestTime)}" aria-label="每日简报发送时间" ${E?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${me.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${E?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${me.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${E?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${n(be.delayMin)}" aria-label="自动派单延迟分钟数" ${E?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${be.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${E?"":"disabled"}>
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
                                <option value="暖通运维组" ${be.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${be.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${be.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${be.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${E?"":"disabled"}>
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
                                      <td><strong>${n(Y.groupName)}</strong></td>
                                      <td>${n(Y.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${n(Y.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${n(Y.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Y.enabled}" data-toggle-nr="${n(Y.id)}" aria-label="切换 ${n(Y.groupName)} 通知规则" ${E?"":"disabled"}>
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
    `,Ua(e,{onToggle:()=>{d=!d,Me(),d&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:Y=>{r=Y,Me();const se=e.querySelector("[data-global-space-search]");se&&(se.focus(),se.setSelectionRange(Y.length,Y.length))},onPick:Y=>{o=Y,d=!1;const se=y(Y);if(se!==b||!de){Te(se,!0);return}Me()}}),e.querySelectorAll("[data-stab]").forEach(Y=>{Y.addEventListener("click",()=>{s=Y.dataset.stab??"calendar",xe="",ze="",Me()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!E||Se||(ae=!ae,xe=`法定节假日自动跳过已${ae?"开启":"关闭"}。`,Me())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",Y=>{if(Y.preventDefault(),!E||Se)return;const se=new FormData(Y.currentTarget);A.push({id:`sd-${Date.now()}`,date:String(se.get("date")??""),label:String(se.get("label")??""),mode:String(se.get("mode")??"保持工作日工况")}),xe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Me()}),e.querySelectorAll("[data-del-sd]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E||Se)return;const se=A.findIndex(V=>V.id===Y.dataset.delSd);se>=0&&A.splice(se,1),Me()})}),e.querySelectorAll("[data-tariff-mode]").forEach(Y=>{Y.addEventListener("click",()=>{ee=Y.dataset.tariffMode??"flat",Me()})}),e.querySelectorAll("[data-energy-field]").forEach(Y=>{Y.addEventListener("change",()=>{if(!E||Se)return;const se=Y.dataset.energyField;se&&(ye[se]=Y.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!E||Se||(xe=ee==="flat"?`能耗计费与气象口径已保存（面积 ${ye.billingArea} m² ｜ 综合电价 ¥${ye.tariffYuan}/kWh ｜ 因子 ${ye.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ye.tariffPeak} / 平 ¥${ye.tariffFlat} / 谷 ¥${ye.tariffValley}）。`,Me())}),e.querySelectorAll("[data-guard-field]").forEach(Y=>{Y.addEventListener("change",()=>{if(!E||Se)return;const se=Y.dataset.guardField;se&&(O[se]=Y.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!E||Se||(xe=`控制保护参数已保存（温区 ${O.minTemp}–${O.maxTemp}°C ｜ 超时 ${O.readbackTimeoutSec}s）。`,Me())}),e.querySelectorAll("[data-auto-wo]").forEach(Y=>{Y.addEventListener("change",()=>{if(!E)return;const se=Y.dataset.autoWo;se&&(be[se]=Y.value),xe="超时自动派单配置已更新。",Me()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E)return;const se=Y.dataset.toggleAutowo;se&&(be[se]=!be[se],xe="自动派单保护策略已更新。",Me())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",Y=>{E&&(me.dailyDigestTime=Y.currentTarget.value,xe=`每日晨间简报发送时刻已更新为 ${me.dailyDigestTime}。`,Me())}),e.querySelectorAll("[data-notify-key]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E)return;const se=Y.dataset.notifyKey;se&&(me[se]=!me[se],xe="消息通知偏好已更新。",Me())})}),e.querySelectorAll("[data-toggle-nr]").forEach(Y=>{Y.addEventListener("click",()=>{if(!E)return;const se=we.find(V=>V.id===Y.dataset.toggleNr);se&&(se.enabled=!se.enabled,xe=`工作组「${se.groupName}」的分流推送规则已${se.enabled?"启用":"停用"}。`,Me())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",Y=>{E&&(c=Y.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",Y=>{E&&(B=Y.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!de||!b)return;const Y=w,se=b;ze="";try{const V=await t.previewCalendarImpact(se,c,B);if(Y!==w||b!==se)return;te=V,Me()}catch(V){if(Y!==w||b!==se)return;ze=V instanceof Error?V.message:String(V),Me()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!E||!b||S!==b||v.projectId!==b)return;const Y=w,se=b,V=v.calendar.version;ze="";try{const z=await t.saveWorkCalendar(se,c,B,V);if(Y!==w||b!==se)return;v={...v,calendar:{...z,projectId:se}},c=z.workdayStart,B=z.workdayEnd,xe=`工作时间配置已保存至 v${z.version}（工作日 ${z.workdayStart}–${z.workdayEnd}）`,te=[],Me()}catch(z){if(Y!==w||b!==se)return;ze=z instanceof Error?z.message:String(z),Me()}}),e.querySelectorAll("[data-toggle-rule]").forEach(Y=>{Y.addEventListener("click",async()=>{if(!E||!b||S!==b||v.projectId!==b)return;const se=Y.dataset.toggleRule,V=v.rules.find(fe=>fe.id===se);if(!V)return;const z=w,N=b;ze="";try{if(await t.toggleRuntimeRule(se,Y.dataset.ruleNext==="true",V.version),z!==w||b!==N)return;const fe=await t.getRuntimeSettings(N);if(z!==w||b!==N)return;v={...fe,projectId:N,calendar:{...fe.calendar,projectId:N}},S=N,xe="策略状态与版本回执已更新。",Me()}catch(fe){if(z!==w||b!==N)return;ze=fe instanceof Error?fe.message:String(fe),Me()}})})}await Te(b,!1)}const Ko="pacom.web.sidebar.collapsed",oi=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,so=[{id:"home",label:"首页",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警工单",icon:"triangle-alert"},{id:"scenes",label:"场景",icon:"sparkles"},{id:"settings",label:"运行设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],lo=Object.fromEntries([...so.map(e=>[e.id,e.label]),["account","机构与账户"]]);function Jn(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return e in lo?e:"home"}function yt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const an=new WeakMap;function vi(e){an.get(e)?.()}async function bi(e,t,a,s,o,d){an.get(e)?.(),e.classList.remove("bare-login");const{adapter:r,clear:u}=Os(t);let y=a,f=Jn(),m=localStorage.getItem(Ko)==="1";const b=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",S=window.matchMedia("(max-width: 850px)");let w=!1,$=!1,I=!1,v="",c=!1,B=!1,ae=!1;function te(_){return y.orgId||y.orgName?[{id:y.orgId??"org-current",name:y.orgName??"当前机构",projectCount:_}]:_===0&&y.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:_}]}let A=r.listOrganizations?await r.listOrganizations().catch(()=>te(y.scope.allowedProjectIds.length)):te(y.scope.allowedProjectIds.length),ee=r.getActiveOrganizationId?.()||A[0]?.id||"",Se="",ye=!1,O=null,be=0,me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function we(_){return y.scope.visibleModules.includes(_)}we(f)||(f="home",window.location.hash="#home");function xe(){return A.find(_=>_.id===ee)??A[0]??{id:y.orgId??"",name:y.orgName??"暂无机构信息",projectCount:0}}function ze(_){if(r.mode==="demo"&&_.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const R=_.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${yt(R)}</span>`}async function Te(_,R=Ae){if(r.listOrganizations){const g=await r.listOrganizations().catch(()=>te(_??y.scope.allowedProjectIds.length));if(R!==Ae||B||ae)return;A=g,ee=r.getActiveOrganizationId?.()||A[0]?.id||""}else A=te(_??y.scope.allowedProjectIds.length),ee=A[0]?.id??""}let Ae=0,Me="loading",de=[],E=[],k=new Map;async function W(){if(B||ae)return;const _=++Ae;Me="loading";let R=!1;const g=D=>D.catch(()=>(R=!0,[]));de=[],E=[],k=new Map,me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const D=Qt(await r.getSpatialTree(),y.scope);if(_!==Ae)return;const Z=new Map(D.projects.map(Re=>[Re.id,Re.name])),pe=new Map(D.buildings.map(Re=>[Re.id,[Z.get(Re.projectId),Re.name].join(" / ")]));E=[...D.projects.map(Re=>({id:Re.id,title:Re.name,category:"项目",hash:"#home?project="+encodeURIComponent(Re.id)})),...D.buildings.map(Re=>({id:Re.id,title:pe.get(Re.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Re.id)})),...D.floors.map(Re=>({id:Re.id,title:[pe.get(Re.buildingId),Re.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Re.id)}))],De(),await Te(D.projects.length,_);const et=[],We=[],ot=[],Je=[],Ee=new Map,He=[];for(let Re=0;Re<D.floors.length;Re+=6){if(_!==Ae)return;await Promise.all(D.floors.slice(Re,Re+6).map(async ut=>{const[Ft,$t,zt,Nt]=await Promise.all([g(r.getFloorDevices(ut.id)),we("alarms")?g(r.listAlarms(ut.id)):[],we("alarms")?g(r.listWorkOrders(ut.id)):[],we("scenes")?g(r.listScenes(ut.id)):[]]),Dt=D.buildings.find(xt=>xt.id===ut.buildingId),Tt=[D.projects.find(xt=>xt.id===Dt?.projectId)?.name,Dt?.name,ut.name].filter(Boolean).join(" / ");if(we("deployment")){const xt="#deployment?sec=floors&floor="+encodeURIComponent(ut.id);ut.plan&&He.push({id:ut.id,title:Tt+" · 楼层图",category:"图纸",hash:xt});for(const Ut of r.listFloorDocs?await g(r.listFloorDocs(ut.id)):[])He.push({id:Ut.id,title:Tt+" · "+Ut.name,category:Ut.category,hash:xt+"&tab=docs"})}for(const xt of Ft)xt.floorId===ut.id&&(!y.scope.allowedZoneIds?.length||y.scope.allowedZoneIds.includes(xt.logicalZoneId??""))&&(et.push(xt),Ee.set(xt.id,Tt));const Jt=io(ut.id,y.scope,Ft,$t,zt);We.push(...Jt.alarms),ot.push(...Jt.orders);const fa=new Set(et.map(xt=>xt.id));Je.push(...Nt.filter(xt=>xt.floorId===ut.id&&(!y.scope.allowedZoneIds?.length||xt.actions.every(Ut=>fa.has(Ut.deviceId)))))}))}if(_!==Ae)return;de=He.sort((Re,ut)=>Re.title.localeCompare(ut.title,"zh-CN",{numeric:!0})),k=Ee,me={devices:et,zones:D.zones,alarms:We,workOrders:ot,scenes:Je},be=We.filter(Re=>Re.status==="active").length,re()}catch{R=!0}finally{_===Ae&&(Me=R?"partial":"ready",De())}}function K(){const _=so.filter(g=>we(g.id));let R=!1;return _.map(g=>`
        ${(g.id==="settings"||g.id==="deployment")&&!R?(R=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${g.id}" data-route="${g.id}" aria-current="${f===g.id?"page":"false"}" aria-label="${g.label}" title="${g.label}">
          ${ce(g.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${g.label}</span>
          ${g.id==="alarms"&&be>0?`<span class="pacom-nav-count" title="待处理告警 ${be} 条">${be}</span>`:""}
        </a>`).join("")}function he(){const _=Se.trim().toLowerCase(),R=so.filter(Ee=>we(Ee.id)),g=_?R.filter(Ee=>Ee.label.toLowerCase().includes(_)).slice(0,4):R,D=_?me.devices.filter(Ee=>`${Ee.name} ${Ee.id} ${Ee.category} ${k.get(Ee.id)??""}`.toLowerCase().includes(_)).slice(0,5):me.devices.slice(0,3),Z=_?me.zones.filter(Ee=>Ee.name.toLowerCase().includes(_)).slice(0,3):[],pe=we("alarms")?_?me.alarms.filter(Ee=>`${Ee.title} ${Ee.message} ${Ee.id}`.toLowerCase().includes(_)).slice(0,4):me.alarms.filter(Ee=>Ee.status==="active").slice(0,2):[],et=we("alarms")?_?me.workOrders.filter(Ee=>`${Ee.title} ${Ee.id}`.toLowerCase().includes(_)).slice(0,3):[]:[],We=we("scenes")?_?me.scenes.filter(Ee=>`${Ee.name} ${Ee.description}`.toLowerCase().includes(_)).slice(0,3):[]:[],ot=we("deployment")?_?de.filter(Ee=>`${Ee.title} ${Ee.category}`.toLowerCase().includes(_)).slice(0,4):de.slice(0,2):[],Je=[];if(_){const Ee=_.split(/\s+/),He=E.filter(Re=>Ee.every(ut=>Re.title.toLowerCase().includes(ut))).slice(0,6);He.length&&Je.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+He.map(Re=>`<button type="button" class="pacom-search-hit" data-search-hash="${yt(Re.hash)}"><span>${yt(Re.title)}</span><span class="pacom-badge pacom-badge--neutral">${Re.category}</span></button>`).join(""))}return D.length&&Je.push(`<div class="pacom-search-group">${_?"设备（首页）":"常用设备直达"}</div>`+D.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ee.floorId)}&amp;device=${encodeURIComponent(Ee.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${yt(Ee.name)}<small class="pacom-row-sub" style="display:block">${yt(k.get(Ee.id)??"")}</small></span><span class="pacom-badge ${Ee.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ee.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Z.length&&Je.push('<div class="pacom-search-group">功能区</div>'+Z.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ee.floorId)}&amp;zone=${encodeURIComponent(Ee.id)}"><span>${yt(Ee.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),pe.length&&Je.push(`<div class="pacom-search-group">${_?"告警":"待处理告警"}</div>`+pe.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ee.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${yt(Ee.title)}</span><span class="pacom-badge pacom-badge--warning">${Ee.status==="active"?"待处理":"已确认"}</span></button>`).join("")),et.length&&Je.push('<div class="pacom-search-group">运维工单</div>'+et.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ee.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${yt(Ee.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),We.length&&Je.push('<div class="pacom-search-group">场景</div>'+We.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${yt(Ee.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ot.length&&Je.push('<div class="pacom-search-group">图纸与工程文档</div>'+ot.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ee.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${yt(Ee.title)}</span><span class="pacom-badge pacom-badge--neutral">${yt(Ee.category)}</span></button>`).join("")),g.length&&Je.push('<div class="pacom-search-group">工作区</div>'+g.map(Ee=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ee.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${ce(Ee.icon,14)}${yt(Ee.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Me!=="ready"&&Je.push(`<div class="pacom-nav-empty" role="status">${Me==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Je.length?Je.join(""):`<div class="pacom-nav-empty">未找到与「${yt(Se)}」匹配的设备、区域、告警、工单或图纸</div>`}function De(){const _=e.querySelector('[data-role="cmd-body"]');if(!ye||!_)return;const R=document.activeElement,g=R&&_.contains(R)?R.dataset.searchHash:void 0;_.innerHTML=he(),Ne(_),g&&(_.querySelector(`[data-search-hash="${CSS.escape(g)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ne(_){_.querySelectorAll("[data-search-hash]").forEach(R=>{R.addEventListener("click",()=>{const g=R.dataset.searchHash||"#home";ye=!1,Se="",V(),w=!1,window.location.hash===g?(f=Jn(),X(!0)):window.location.hash=g})})}function Y(){ye=!1,V();const _=S.matches&&!w?"mobile-menu-btn":"open-cmd";(O?.isConnected?O:e.querySelector(`[data-role="${_}"]`))?.focus(),O=null}function se(){const _=document.activeElement;O=_ instanceof HTMLElement&&_!==document.body?_:null,$=!1,ge(),ye=!0,V()}function V(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!ye)return;const _=document.createElement("div");_.className="pacom-cmd-scrim",_.dataset.role="cmd-scrim",_.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${ce("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${yt(Se)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${he()}
        </div>
      </div>
    `,e.appendChild(_),_.addEventListener("click",D=>{D.target===_&&Y()});const R=_.querySelector('[data-role="cmd-input"]'),g=_.querySelector('[data-role="cmd-body"]');g&&Ne(g),_.addEventListener("keydown",D=>{const Z=Array.from(_.querySelectorAll("[data-search-hash]")),pe=Z.indexOf(document.activeElement);if(Z.length&&(D.key==="ArrowDown"||D.key==="ArrowUp"))D.preventDefault(),Z[D.key==="ArrowDown"?(pe+1)%Z.length:pe<=0?Z.length-1:pe-1]?.focus();else if(D.key==="Tab"){const et=Z.at(-1)??R;D.shiftKey&&document.activeElement===R?(D.preventDefault(),et?.focus()):!D.shiftKey&&document.activeElement===et&&(D.preventDefault(),R?.focus())}}),R?.focus(),R?.addEventListener("input",D=>{Se=D.currentTarget.value,De()})}function z(){if(!$)return"";const _=y.displayName.slice(0,1)||"U",R=!!(r.createOrganization&&y.role==="org_admin");return`
      <div class="pacom-org-popover ${m?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${v?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${yt(v)}</div>`:""}
        ${A.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':A.map(g=>{const D=g.id===ee;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${D}" data-pop-org="${yt(g.id)}" ${c?"disabled":""}>
                    ${ze(g)}
                    <span class="pacom-pop-text">
                      <b>${yt(g.name)}</b>
                      <small>${g.projectCount>0?`${g.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${D?ce("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${R?I?`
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
          <span class="pacom-pop-avatar" aria-hidden="true">${yt(_)}</span>
          <span class="pacom-pop-text">
            <b>${yt(y.displayName)}</b>
            <small>${yt(y.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${ce("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let N=null,fe=0,Be=null;function lt(){const _=e.querySelector(".pacom-skip-to-content");_&&(_.hidden=!Be);const R=S.matches&&Be?e.querySelector(".pacom-mobile-bar"):Be;d?.(R)}function $e(){fe++,Be=null,lt(),N?.(),N=null}async function Qe(_){$e();const R=fe,g=new Proxy(r,{get(Z,pe){const et=Reflect.get(Z,pe);if(typeof et!="function")return et;const We=()=>{if(R!==fe)throw new DOMException("工作区已关闭","AbortError")};return(...ot)=>{We();const Je=et.apply(Z,ot);return Je instanceof Promise?Je.then(Ee=>(We(),Ee)):Je}}}),D=Z=>{R===fe?N=Z??null:Z?.()};we(f)||(f="home",window.location.hash="#home"),document.title=`${lo[f]} ｜ PACOM Station`;try{switch(f){case"home":D(await Kl(_,g,y));return;case"analysis":await sl(_,g,y);return;case"alarms":await Gs(_,g,y);return;case"scenes":D(await ai(_,g,y));return;case"settings":await ni(_,g,y);return;case"deployment":D(await Hl(_,g,y,Z=>{fe===R&&(Be=Z,lt())}));return;case"account":await Us(_,g,y,Z=>{R===fe&&(y=Z,o?.(Z),re(),ge())},Le);return}}catch(Z){if(R===fe)throw Z}}async function Le(){$=!1,w=!1,ye=!1,ko(),Ve();try{await r.logout()}finally{window.location.hash="#login",s()}}function re(){const _=e.querySelector('[data-role="nav-list"]');if(!_)return;const R=document.activeElement,g=R instanceof HTMLElement&&_.contains(R)?R.dataset.route:void 0;_.innerHTML=K(),g&&_.querySelector(`[data-route="${CSS.escape(g)}"]`)?.focus({preventScroll:!0})}function ge(){e.querySelector('[data-role="org-popover"]')?.remove();const _=e.querySelector('[data-role="org-menu-btn"]');if(_&&_.setAttribute("aria-expanded",String($)),!$)return;const R=document.createElement("div");R.innerHTML=z().trim();const g=R.firstElementChild;g&&(e.appendChild(g),q())}async function x(_){if(!r.switchOrganization||c)return;c=!0,v="";const R=ka();let g=!1;B=!0,Ae++,$e(),u(),$=!1,ye=!1,be=0,de=[],E=[],k.clear(),me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},ko();const D=(pe,et=!1)=>{ae||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${yt(pe)}</p>${et?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Z()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Le()))},Z=async()=>{D("正在确认机构和访问范围…");try{const pe=await r.getSession();if(ae)return;if(!pe){Ve(),window.location.hash="#login",s();return}if(g&&(pe.orgId??(r.mode==="demo"?r.getActiveOrganizationId?.():""))!==_)throw new Error("会话尚未确认目标机构，请重新读取。");const[et,We]=await Promise.all([r.getSpatialTree(),r.listOrganizations?.()]);if(ae)return;y=pe,o?.(pe),A=We??te(et.projects.length),ee=pe.orgId??r.getActiveOrganizationId?.()??"";const ot=Qt(et,pe.scope).projects;Na(ot.length===1?{level:"project",projectId:ot[0].id}:{level:"all-projects"}),B=!1,c=!1,w=!1,I=!1,f="home",history.replaceState(null,"","#home"),await X(!0),W()}catch(pe){D(pe instanceof Error?pe.message:"机构权限加载失败。",!0)}};D("正在切换机构…");try{await r.switchOrganization(_),g=!0,ae||await Z()}catch(pe){if(ae)return;typeof pe=="object"&&pe!==null&&"status"in pe&&pe.status===403?(B=!1,c=!1,$=!0,v=pe instanceof Error?pe.message:"无权切换机构",Na(R),await X(!0),W()):D(pe instanceof Error?pe.message:"未能确认机构切换结果。",!0)}}function q(){e.querySelectorAll("[data-pop-org]").forEach(_=>{_.addEventListener("click",()=>{const R=_.dataset.popOrg;if(R){if(R===ee){$=!1,v="",ge();return}x(R)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",_=>{_.stopPropagation(),v="",I=!I,ge(),I&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async _=>{if(_.preventDefault(),!r.createOrganization||c)return;const R=new FormData(_.currentTarget),g=String(R.get("orgName")??"").trim();if(!g)return;c=!0,v="",ge();let D;try{D=await r.createOrganization(g)}catch(Z){c=!1,v=Z instanceof Error&&Z.message.trim()?Z.message.trim():"新建机构失败，请稍后重试。",ge();return}c=!1,await x(D.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(_=>{_.addEventListener("click",()=>{$=!1,I=!1,w=!1,f="account",window.location.hash==="#account"?X(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Le()})}async function X(_){if(B||ae)return;const R=e.querySelector('[data-role="main-stage"]');if(!_&&R){const D=e.querySelector(".pacom-nav-rail");D&&(D.classList.toggle("is-collapsed",m&&!S.matches),D.classList.toggle("is-mobile-open",w),D.inert=S.matches&&!w);const Z=e.querySelector('[data-role="mobile-scrim"]');Z&&Z.classList.toggle("is-open",w),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(w)),ge();return}e.innerHTML=`
      <div class="pacom-app-frame">
        ${f==="deployment"?'<a class="pacom-skip-to-content" href="#deployment-content" hidden>跳至部署正文</a>':""}
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${w}" aria-label="打开导航菜单">
            ${ce("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${lo[f]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${yt(y.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${w?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${m&&!S.matches?"is-collapsed":""} ${w?"is-mobile-open":""}" aria-label="主导航" ${S.matches&&!w?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${oi}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${m?"展开侧栏":"收起侧栏"}" aria-label="${m?"展开侧栏":"收起侧栏"}">
              ${ce("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${b}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${ce("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${b}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${K()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${f==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${$}" aria-label="${yt(xe().name)}，机构与账户" title="${yt(xe().name)} ｜ ${yt(y.displayName)}">
              ${ze(xe())}
              <span class="pacom-org-name">${yt(xe().name)}</span>
              ${ce("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{m=!m,$=!1,localStorage.setItem(Ko,m?"1":"0");const D=e.querySelector(".pacom-nav-rail"),Z=e.querySelector('[data-role="toggle-sidebar"]');D&&D.classList.toggle("is-collapsed",m),Z&&(Z.title=m?"展开侧栏":"收起侧栏",Z.setAttribute("aria-label",Z.title),Z.innerHTML=ce("panel-left",16)),ge()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",se),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{w=!w,X(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{w=!1,$=!1,X(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",D=>{D.stopPropagation(),$=!$,$||(v=""),ge()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",D=>{if(D.button!==0||D.ctrlKey||D.metaKey||D.shiftKey||D.altKey)return;const Z=D.target instanceof Element?D.target.closest("a[data-route]"):null;Z?.dataset.route===f&&(w&&Z.hash!==window.location.hash||(D.preventDefault(),w&&(w=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",D=>{D.preventDefault(),w&&(w=!1,X(!1));const Z=e.querySelector("#deployment-content");Z&&(Z.scrollTop=0,Z.focus())}),ge(),V();const g=e.querySelector('[data-role="main-stage"]');g&&await Qe(g)}const ue=_=>{const R=_.target;$&&!R?.closest('[data-role="org-popover"]')&&!R?.closest('[data-role="org-menu-btn"]')&&($=!1,v="",ge())},Q=_=>{if(B||ae)return;const R=(_.metaKey||_.ctrlKey)&&_.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){R&&_.preventDefault();return}if(R){_.preventDefault(),ye?Y():se();return}_.key==="Escape"&&(ye?(_.preventDefault(),_.stopImmediatePropagation(),Y()):$?(_.preventDefault(),_.stopImmediatePropagation(),$=!1,v="",ge(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):w&&(_.preventDefault(),_.stopImmediatePropagation(),w=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Fe=()=>{if(B||ae)return;u(),f=Jn(),$=!1,w=!1,ye=!1,X(!0),W()},Xe=()=>{w=!1,lt(),X(!1)};function Ve(){ae=!0,Ae++,$e(),u(),document.removeEventListener("click",ue),document.removeEventListener("keydown",Q,!0),S.removeEventListener("change",Xe),window.removeEventListener("hashchange",Fe),an.get(e)===Ve&&an.delete(e)}an.set(e,Ve),document.addEventListener("click",ue),document.addEventListener("keydown",Q,!0),S.addEventListener("change",Xe),window.addEventListener("hashchange",Fe),await X(!0),W()}const hi=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,yi='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',$i='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',si='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',wi='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',xi='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',ys='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',li='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',ii='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Si='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Ii='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',ki='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',ri=ce("x",16),ci=ce("check",14),Yo="".trim(),di="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",pi=di.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function ji(e){return pi.find(([t])=>t===e)?.[1]??[]}const ui=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function mi(e){return Array.from(String(e??"")).length}function Va(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function $s(e){const t=Va(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[s,o]=a;if(!s||!o||s.length>64||!o.includes("."))return!1;const d=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(s),r=o.split(".").every(u=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(u));return d&&r}function uo(e){const t=Va(e);if(!t)return"";if(t.includes("@"))return $s(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const s=ui.find(([o])=>a.startsWith(o));return s&&a.length-s[0].length!==s[1]?"bad":"phone"}function Ei(e){const t=Va(e);if(!t)return"请输入有效的手机号码";const a=uo(t);if(a==="cn"||a==="phone")return"";const s=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(s)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Li(e){const t=Va(e);if(!t)return"请输入电子邮箱或手机号码";const a=uo(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const s=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(s)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Fi(e){const t=Va(e);if(!t)return"";if(t.includes("@"))return $s(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),s=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return s?`${s[1]?"+86 ":""}${s[2].slice(0,3)} •••• ${s[2].slice(-4)}`:uo(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Mi(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Ci(e){const t=Va(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Ai=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],fi="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function qi(e){if(!e)return"请设置密码";const t=mi(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),s=/[A-Za-z]/.test(a),o=/[0-9]/.test(a),d=Array.from(e).some(r=>fi.includes(r));return!s||!o||!d?"密码需要包含字母、数字和英文符号":""}function Di(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${Yo?`<a href="${n(Yo)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Bi(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ri}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${li}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${ys}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${ii}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function zi(e,t,a){const s=a.length>1?a.map(o=>`<span class="au-info-l au-info-li">${n(o)}</span>`).join(""):n(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${n(e)}" aria-label="${n(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${n(e)}">
        ${si}
      </button>
      <span id="${n(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${n(t)}" hidden>
        <span class="ws-info-text">${s}</span>
      </span>
    </span>
  `}function Ri(){let e=null,t=null,a=null,s=null;function o(){if(!e||!t||t.hidden)return;if(!document.contains(e)){r(!1);return}const b=e.getBoundingClientRect(),S=t.getBoundingClientRect(),w=12,$=4;let I="top",v=b.top-S.height-$;v<w&&(I="bottom",v=b.bottom+$);let c=b.left+b.width/2-S.width/2;c=Math.max(w,Math.min(c,window.innerWidth-S.width-w)),t.dataset.side=I,t.style.top=`${Math.round(v)}px`,t.style.left=`${Math.round(c)}px`}function d(){t&&(a&&document.contains(a)?s&&s.parentNode===a?a.insertBefore(t,s):a.appendChild(t):t.parentNode===document.body&&t.remove(),a=null,s=null)}function r(b=!1){const S=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,d()),e=null,t=null,b&&S&&document.contains(S)&&S.focus({preventScroll:!0})}function u(b){const S=b.dataset.infoTrigger;if(!S)return;const w=document.getElementById(S);if(w){if(e===b&&!w.hidden){r(!1);return}r(!1),e=b,t=w,a=w.parentNode,s=w.nextSibling,w.parentNode!==document.body&&document.body.appendChild(w),b.setAttribute("aria-expanded","true"),w.hidden=!1,o()}}function y(b){if(!t||t.hidden)return;const S=b.target;S&&(t.contains(S)||e?.contains(S))||r(!1)}function f(b){b.key==="Escape"&&t&&!t.hidden&&(b.preventDefault(),b.stopPropagation(),r(!0))}function m(){o()}return document.addEventListener("pointerdown",y,!0),document.addEventListener("keydown",f,!0),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),{bind(b){b.querySelectorAll("[data-info-trigger]").forEach(S=>{S.dataset.infoBound!=="1"&&(S.dataset.infoBound="1",S.addEventListener("click",w=>{w.preventDefault(),u(S)}))})},close:r,isOpen:()=>!!(t&&!t.hidden),destroy(){r(!1),document.removeEventListener("pointerdown",y,!0),document.removeEventListener("keydown",f,!0),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}}}function Pi(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const s=t.dataset.spaceResize,o=s?document.getElementById(s):null;if(!(o instanceof HTMLTextAreaElement)||o.disabled)return;a.preventDefault();const d=a.clientY,r=o.getBoundingClientRect().height,u=parseFloat(getComputedStyle(o).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const y=m=>{o.style.height=`${Math.max(u,Math.round(r+m.clientY-d))}px`},f=()=>{t.removeEventListener("pointermove",y),t.removeEventListener("pointerup",f),t.removeEventListener("pointercancel",f)};t.addEventListener("pointermove",y),t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const s=t.dataset.spaceResize,o=s?document.getElementById(s):null;if(!(o instanceof HTMLTextAreaElement)||o.disabled)return;a.preventDefault();const d=parseFloat(getComputedStyle(o).minHeight)||72,r=Math.max(d,Math.round(o.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));o.style.height=`${r}px`}))})}function Ti(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const s=()=>{const r=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",r>6)};a.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s);const o=typeof ResizeObserver<"u"?new ResizeObserver(s):null;if(o){o.observe(a);const r=a.querySelector(".au-center");r&&o.observe(r)}s();const d=window.requestAnimationFrame(s);return()=>{window.cancelAnimationFrame(d),a.removeEventListener("scroll",s),window.removeEventListener("resize",s),o?.disconnect()}}function _i(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let s=null;const o=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${ci}<span>已复制</span>`,s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{s=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${ys}<span>复制</span>`)},1800)};return a.addEventListener("click",o),()=>{a.removeEventListener("click",o),s!==null&&(window.clearTimeout(s),s=null)}}function Oi(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=s=>{if(s.key!=="Tab")return;const o=Array.from(e.querySelectorAll(t)).filter(y=>!y.closest("[hidden]")&&y.offsetParent!==null);if(o.length===0){s.preventDefault(),e.focus();return}const d=o[0],r=o[o.length-1],u=document.activeElement;s.shiftKey?(!u||u===d||!e.contains(u))&&(s.preventDefault(),r.focus()):(!u||u===r||!e.contains(u))&&(s.preventDefault(),d.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}export{wi as A,Si as B,ri as C,Yo as D,yi as E,vi as F,bi as G,ce as H,xi as I,ki as L,pi as O,hi as P,Di as a,Ti as b,Ri as c,_i as d,n as e,$i as f,uo as g,qi as h,Ei as i,Bi as j,zi as k,Ai as l,Fi as m,Va as n,Mi as o,ci as p,ys as q,Bs as r,Ci as s,Oi as t,$s as u,Li as v,mi as w,ji as x,Ii as y,Pi as z};
