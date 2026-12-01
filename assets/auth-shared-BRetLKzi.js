import{n as Ut,d as Wt,f as _t}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const v of l)if(v.type==="childList")for(const f of v.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function o(l){const v={};return l.integrity&&(v.integrity=l.integrity),l.referrerPolicy&&(v.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?v.credentials="include":l.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function a(l){if(l.ep)return;l.ep=!0;const v=o(l);fetch(l.href,v)}})();function Ma(e){const t=e.filter(o=>o.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Zt(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,o=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",a=e instanceof Error?e.message:String(e),l=a.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||a;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:l}:{status:o.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(a)?"forbidden":"error",detail:l}}function at(e,t,o){const a=o.allowedZoneIds?.length?new Set(o.allowedZoneIds):null;return e.filter(l=>!(l.floorId!==t||a&&(!l.logicalZoneId||!a.has(l.logicalZoneId))))}function Kt(e,t,o,a,l){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const v=!!t.allowedZoneIds?.length,f=new Set(at(o,e,t).map($=>$.id)),h=a.filter($=>$.floorId===e&&(!v||f.has($.deviceId))),S=new Set(h.map($=>$.id));return{alarms:h,orders:l.filter($=>$.floorId===e&&(!v||($.deviceId?f.has($.deviceId):!!($.alarmId&&S.has($.alarmId)))))}}function ct(e,t){const o=e.projects.filter($=>t.allowedProjectIds.includes($.id)),a=new Set(o.map($=>$.id)),l=e.buildings.filter($=>a.has($.projectId)&&t.allowedBuildingIds.includes($.id)),v=new Set(l.map($=>$.id)),f=e.floors.filter($=>v.has($.buildingId)&&t.allowedFloorIds.includes($.id)),h=new Set(f.map($=>$.id)),S=e.zones.filter($=>h.has($.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes($.id)));return{projects:o,buildings:l,floors:f,zones:S}}const Gt={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Yt(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function ee(e,t=16,o=""){const a=Yt(t);return`<svg${o?` class="${o}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Gt[e]}</svg>`}const rt="pacom.web.spaceScope.v1";function Xt(){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(rt);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Ke=Xt();function St(){return Ke}function it(e){Ke=e;try{typeof sessionStorage<"u"&&sessionStorage.setItem(rt,JSON.stringify(e))}catch{}return Ke}function Aa(){Ke={level:"all-projects"};try{typeof sessionStorage<"u"&&sessionStorage.removeItem(rt)}catch{}}function ie(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ht(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const o=t.match(/(-?\d+)/);if(!o)return 0;const a=Number(o[1]);return t.startsWith("B")?-Math.abs(a):a}function Jt(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function Qt(e,t,o){return o==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:o==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function _e(e){const{session:t,isOpen:o,searchKeyword:a}=e,l=ct(e.tree,t.scope),v=e.placement==="content",f=v?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(l.projects.length===0)return`${f}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const h=e.maxGranularity??"floor",S=new Set(e.alarmFloorIds),$=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,P=x=>t.scope.allowedFloorIds.includes(x),w=l.floors.filter(x=>P(x.id)),L=$||l.projects.length<=1&&l.buildings.length<=1&&w.length<=1?"floors-only":l.projects.length>1?"multi-project":l.buildings.length>1?"single-project-multi-building":"single-building",U=L==="multi-project"&&h!=="project",I=l.projects.length>0,T=L!=="floors-only"&&h!=="project",fe=h==="project"&&l.projects.length<=1||L==="floors-only"&&w.length===0,y=Qt(e.scope??Ke,l,h),ye=y.level==="all-projects"?null:l.projects.find(x=>x.id===y.projectId)??l.projects[0],G=y.level==="building"||y.level==="floor"?l.buildings.find(x=>x.id===y.buildingId):null,le=y.level==="floor"?l.floors.find(x=>x.id===y.floorId):null,W=[];if(y.level==="all-projects")W.push(`全部项目（${l.projects.length}）`);else if(y.level==="project")W.push(ie(ye?.name??"请选择项目"));else if(y.level==="building")ye&&W.push(`<span class="pacom-path-muted">${ie(ye.name)}</span>`),W.push(ie(G?.name??"请选择楼宇"));else{ye&&L!=="floors-only"&&W.push(`<span class="pacom-path-muted">${ie(ye.name)}</span>`),G&&T&&W.push(`<span class="pacom-path-muted">${ie(G.name)}</span>`);const x=!T&&G?`${G.name} ${le?.name??"请选择楼层"}`:le?.name??"请选择楼层";W.push(ie(x))}const Ce='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',Se=[ye?.name,G?.name,le?.name].filter(Boolean).join(" / ")||"全部项目",$e=fe?`<span class="pacom-path-trigger is-static" tabindex="-1" title="${ie(Se)}"><span>${W.join(Ce)}</span></span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${o}" aria-haspopup="dialog" aria-label="查看范围，${ie(Se)}" title="${ie(Se)}">
        <span>${W.join(Ce)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ee("chevron-down",v?16:12)}</span>
      </button>`;if(!o||fe)return`${f}<div class="pacom-path-wrap">${$e}</div>`;const V=a.trim().toLowerCase(),_=y.level==="all-projects"?l.projects[0]?.id??"":y.projectId,ce=y.level==="building"||y.level==="floor"?y.buildingId:l.buildings.find(x=>x.projectId===_)?.id??"",Z=x=>l.projects.find(D=>D.id===x)?.name??"",Y=x=>{const D=l.buildings.find(re=>re.id===x);return D?`${Z(D.projectId)} / ${D.name}`:""},ge=l.projects.filter(x=>!V||x.name.toLowerCase().includes(V)),ne=l.buildings.filter(x=>V?Y(x.id).toLowerCase().includes(V):x.projectId===_),je=l.floors.filter(x=>V?`${Y(x.buildingId)} / ${x.name}`.toLowerCase().includes(V):x.buildingId===ce).sort((x,D)=>ht(D.name)-ht(x.name)),Le=h==="project"||l.projects.length>1,X=h!=="project"&&I,Ee=h==="floor";return`
    ${f}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${$e}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${ee("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${ie(a)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${ee("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Le?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${U?`<button type="button" class="pacom-space-pop-item ${y.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${l.projects.length}）</span>
                        ${y.level==="all-projects"?ee("check",14):""}
                      </button>`:""}
                ${ge.map(x=>{const D=y.level==="project"&&y.projectId===x.id;return`<button type="button" class="pacom-space-pop-item ${D?"is-active":""}" data-global-space-pick="project:${ie(x.id)}">
                      <span>${ie(x.name)}</span>
                      ${D?ee("check",14):ee("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${X?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${ie(l.projects.find(x=>x.id===_)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${y.level==="project"?"is-active":""}" data-global-space-pick="project:${ie(_)}">
                  <span>整个项目</span>
                  ${y.level==="project"?ee("check",14):""}
                </button>
                ${ne.map(x=>{const D=y.level==="building"&&y.buildingId===x.id;return`<button type="button" class="pacom-space-pop-item ${D?"is-active":""}" data-global-space-pick="building:${ie(x.projectId)}:${ie(x.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${ie(V?Y(x.id):x.name)}</span>
                        ${w.some(re=>re.buildingId===x.id&&S.has(re.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${D?ee("check",14):ee("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${Ee?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${ie(l.buildings.find(x=>x.id===ce)?.name??"楼宇")} ｜ 楼层</div>
                ${T&&ce?`<button type="button" class="pacom-space-pop-item ${y.level==="building"&&y.buildingId===ce?"is-active":""}" data-global-space-pick="building:${ie(_)}:${ie(ce)}">
                        <span>整栋</span>
                        ${y.level==="building"&&y.buildingId===ce?ee("check",14):""}
                      </button>`:""}
                ${je.map(x=>{const D=P(x.id),re=y.level==="floor"&&y.floorId===x.id,oe=S.has(x.id);return`<button type="button" class="pacom-space-pop-item ${re?"is-active":""}" ${D?"":"disabled"} aria-current="${re}" data-global-space-pick="floor:${ie(l.buildings.find(q=>q.id===x.buildingId)?.projectId)}:${ie(x.buildingId)}:${ie(x.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${ie(V?`${Y(x.buildingId)} / ${x.name}`:x.name)}</span>
                        ${oe?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${re?ee("check",14):D?x.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function jt(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(l=>{l.addEventListener("click",v=>{v.stopPropagation(),t.onToggle()})});const o=e.querySelector("[data-global-space-search]"),a=e.querySelector('[data-role="global-space-pop"]');a?.addEventListener("keydown",l=>{if(l.key==="Escape"){l.preventDefault(),l.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key)||l.target===o&&(l.key==="Home"||l.key==="End"))return;const v=Array.from(a.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!v.length)return;l.preventDefault();const f=v.indexOf(document.activeElement);let h=Math.min(f+1,v.length-1);l.key==="ArrowUp"&&(h=f<0?v.length-1:Math.max(0,f-1)),l.key==="Home"&&(h=0),l.key==="End"&&(h=v.length-1),v[h]?.focus()}),o?.addEventListener("input",l=>{t.onSearch(l.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(l=>{l.addEventListener("click",v=>{v.stopPropagation();const f=l.dataset.globalSpacePick;if(!f)return;const h=it(Jt(f));t.onPick(h)})})}const ea={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ze(e,t,o){const a=ea[t],l=document.activeElement,v=l?.closest('[role="tablist"]'),f=v&&e.contains(v)?{label:v.getAttribute("aria-label"),index:[...v.querySelectorAll(Lt)].indexOf(l)}:void 0,h=l?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(l),S=t==="deployment"?"部署正文":a+"正文";e.innerHTML=`
    <div class="pacom-shell pacom-workspace${t==="deployment"?" dep-workspace-shell":""}">
      <div class="pacom-unified-sheet ${o.menu?"pacom-sheet-with-menu":"pacom-sheet-page"}">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <h1 class="pacom-title">${a}</h1>
            <div class="pacom-header-meta">${o.status??""}</div>
          </div>
        </header>
        ${o.menu??""}
        <div class="pacom-workspace-bounds">
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${S}">
            ${o.menu?o.body:`<div class="pacom-page-layout">${o.body}</div>`}
          </main>
        </div>
        ${o.dock??""}
      </div>
    </div>
    ${o.dialogs??""}`,ta(e,f);const $=e.querySelector(".pacom-unified-rail"),P=$?.querySelector('[aria-current="true"]');$&&P&&(h&&P.focus({preventScroll:!0}),lt($,P)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function lt(e,t){if(e.scrollWidth<=e.clientWidth)return;const o=e.getBoundingClientRect(),a=t.getBoundingClientRect();a.left<o.left?e.scrollLeft+=a.left-o.left:a.right>o.right&&(e.scrollLeft+=a.right-o.right)}const Lt='button[role="tab"]:not(:disabled)';function ta(e,t){for(const o of e.querySelectorAll('[role="tablist"]')){const a=[...o.querySelectorAll(Lt)],l=S=>a.forEach($=>{$.tabIndex=$===S?0:-1}),v=a.find(S=>S.getAttribute("aria-selected")==="true")??a[0],f=t&&t.index>=0&&t.label===o.getAttribute("aria-label"),h=f&&a[t.index]||v;l(h),h&&(f&&h.focus({preventScroll:!0}),lt(o,h)),o.addEventListener("focusout",S=>{(!(S.relatedTarget instanceof Node)||!o.contains(S.relatedTarget))&&l(v)}),o.addEventListener("keydown",S=>{const $=a.indexOf(S.target);if($<0||S.altKey||S.ctrlKey||S.metaKey)return;let P;switch(S.key){case"ArrowLeft":P=($+a.length-1)%a.length;break;case"ArrowRight":P=($+1)%a.length;break;case"Home":P=0;break;case"End":P=a.length-1;break;default:return}S.preventDefault(),l(a[P]);const w=a[P];w&&(w.focus({preventScroll:!0}),lt(o,w))})}}function j(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const aa=ee("chevron-down",12),tt=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],na={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},oa=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],De=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function sa(e,t){const o=Number(String(e).replaceAll(",","")),a=t??"";return Number.isFinite(o)?a==="kWh"&&Math.abs(o)>=1e4?{value:(o/1e3).toFixed(1),unit:"MWh",title:`精确值：${o.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(o)?o.toLocaleString("en-US"):o.toLocaleString("en-US",{maximumFractionDigits:1}),unit:a,title:`${o.toLocaleString("en-US")} ${a}`.trim()}:{value:e,unit:a,title:`${e} ${a}`.trim()}}function ia(e,t){const o=Math.max(...e.series.map(L=>Math.max(L.value,L.baseline??0)),1),a=46,l=34,v=36,f=Math.max(e.series.length*(a+l)+v*2,620),h=228,S=184,$=132,P=[0,.25,.5,.75,1].map(L=>{const U=Math.round(S-L*$);return`<line x1="${v-8}" y1="${U}" x2="${f-18}" y2="${U}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${L===0?"0":"3 3"}" />`}).join(""),w=e.series.map((L,U)=>{const I=v+U*(a+l),T=Math.max(0,Math.round(L.value/o*$)),fe=S-T,y=typeof L.baseline=="number"&&L.value>L.baseline*1.08,ye=y?`<rect x="${I-8}" y="34" width="${a+16}" height="${S-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",G=typeof L.baseline=="number"?`<line x1="${I-5}" y1="${Math.round(S-L.baseline/o*$)}" x2="${I+a+5}" y2="${Math.round(S-L.baseline/o*$)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",le=t&&(y||U===1)?`<g><title>${y?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${I+a/2}" cy="18" r="7" fill="${y?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${I+a/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${y?"!":"S"}</text></g>`:"",W=L.value>=1e4?`${(L.value/1e3).toFixed(1)}k`:L.value.toLocaleString("en-US");return`
        ${ye}
        ${G}
        ${le}
        <g>
          <title>${j(L.label)}：实测 ${L.value.toLocaleString("en-US")} ${j(e.unit)}${L.baseline!==void 0?` / 基线 ${L.baseline.toLocaleString("en-US")} ${j(e.unit)}`:""}</title>
          <rect x="${I}" y="${fe}" width="${a}" height="${T}" rx="7" fill="${y?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${I+a/2}" y="${fe-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${W}</text>
        <text x="${I+a/2}" y="${S+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${j(L.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${f} ${h}" style="width:100%; height:232px; display:block;" role="img" aria-label="${j(e.category)} 趋势图">
      ${P}
      ${w}
    </svg>
  `}function la(e,t){const o=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:o?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:o,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:o?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:o,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:o?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:o,colorIdx:t+2}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:o,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:o,colorIdx:t+1}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:o,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:o,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:o,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:o,colorIdx:t}]}function ca(e){const t=e.points.filter(h=>typeof h=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const o=Math.min(...t),a=Math.max(...t),l=t.reduce((h,S)=>h+S,0)/t.length,v=e.points[e.points.length-1],f=h=>Math.abs(h)<100&&!Number.isInteger(h)?h.toFixed(1):Math.round(h).toString();return{min:f(o),avg:l.toFixed(Math.abs(l)<100?1:0),max:f(a),curr:typeof v=="number"?f(v):"离线"}}function ra(e,t,o){const a=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const l=(f,h)=>{const fe=[];for(const V of f)for(const _ of V.points)typeof _=="number"&&fe.push(_);const y=fe.length?Math.min(...fe)*.92:0,ye=fe.length?Math.max(...fe)*1.08:100,G=Math.max(ye-y,1),le=[0,.5,1].map(V=>{const _=Math.round(26+106*(1-V)),ce=(y+G*V).toFixed(G<15?1:0);return`
          <line x1="44" y1="${_}" x2="662" y2="${_}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${V===0?"0":"3 3"}" />
          <text x="38" y="${_+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ce}</text>
        `}).join(""),W=a.map((V,_)=>`<text x="${44+_/(a.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${V}</text>`).join(""),Ce=f.map((V,_)=>{const ce=De[(V.colorIdx+_)%De.length],Z=V.points,Y=[];let ge=44,ne=26+106/2,je=!1;Z.forEach((X,Ee)=>{const x=44+Ee/(Z.length-1)*618;if(typeof X=="number"){const D=26+106*(1-(X-y)/G);Y.push(`${x.toFixed(1)},${D.toFixed(1)}`),ge=x,ne=D}else je=!0});const Le=o?Z.map((X,Ee)=>{if(typeof X!="number")return null;const x=44+Ee/(Z.length-1)*618,re=26+106*(1-(X*.96-y)/G);return`${x.toFixed(1)},${re.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Le?`<polyline fill="none" stroke="${ce}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Le}" />`:""}
          ${Y.length?`<polyline fill="none" stroke="${ce}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Y.join(" ")}" />`:""}
          ${je?`<line x1="${ge.toFixed(1)}" y1="${ne.toFixed(1)}" x2="662" y2="${ne.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${ne-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,$e=f.map((V,_)=>{const ce=De[(V.colorIdx+_)%De.length],Z=ca(V);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:7px; height:7px; border-radius:50%; background:${ce};"></span>${j(V.deviceName)} ｜ ${j(V.label)}</span></td>
            <td><strong>${j(Z.curr)}</strong> <span class="pacom-row-sub">${j(V.unit)}</span></td>
            <td>${j(Z.min)} <span class="pacom-row-sub">${j(V.unit)}</span></td>
            <td>${j(Z.avg)} <span class="pacom-row-sub">${j(V.unit)}</span></td>
            <td>${j(Z.max)} <span class="pacom-row-sub">${j(V.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="font-size:13px; font-weight:500;">${j(h)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${f.map((V,_)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${De[(V.colorIdx+_)%De.length]};"></span>${j(V.deviceName)}｜${j(V.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${le}
          ${W}
          ${Se}
          ${Ce}
        </svg>
        <div class="pacom-table-wrap" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${$e}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return l(e,"单图叠合对比（Shared）");const v=new Map;for(const f of e){const h=v.get(f.unit)??[];h.push(f),v.set(f.unit,h)}return Array.from(v.entries()).map(([f,h])=>l(h,`按单位分组泳道（${f}）`)).join("")}function da(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(v=>[v.label,String(v.value),v.baseline!==void 0?String(v.baseline):""].join(","))],o=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`pacom-${e.category}-${e.range}.csv`,l.click(),URL.revokeObjectURL(a)}function pa(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],o=["时间",...e.map(h=>`${h.deviceName}｜${h.label}(${h.unit})`)].join(","),a=t.map((h,S)=>[h,...e.map($=>String($.points[S]??"No Data"))].join(",")),l=new Blob([`\uFEFF${[o,...a].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),v=URL.createObjectURL(l),f=document.createElement("a");f.href=v,f.download="pacom-timeseries-export.csv",f.click(),URL.revokeObjectURL(v)}async function Ca(e,t,o){const a=new URLSearchParams(window.location.hash.split("?")[1]??""),l=a.get("tab"),v=a.get("cat"),f=a.get("device"),h=a.get("points"),S=a.get("mode"),$=a.get("interval");let P=l==="timeseries"?"timeseries":v&&tt.some(Q=>Q.id===v)?v:"energy",w="7d",L="2026-11-16",U="2026-11-23";const I=await t.getSpatialTree(),T=ct(I,o.scope),fe=!!o.scope.allowedZoneIds?.length,y=t.mode!=="demo";function ye(Q){if(T.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const B=T.floors[0],z=B?T.buildings.find(R=>R.id===B.buildingId):T.buildings[0],N=z?T.projects.find(R=>R.id===z.projectId):T.projects[0],pe=()=>B&&z&&N?{scope:{level:"floor",projectId:N.id,buildingId:z.id,floorId:B.id},scopeId:B.id,scopeLabel:`${N.name} / ${z.name} / ${B.name}`,floorIds:[B.id]}:z&&N?{scope:{level:"building",projectId:N.id,buildingId:z.id},scopeId:z.id,scopeLabel:`${N.name} / ${z.name}`,floorIds:[]}:{scope:{level:"project",projectId:N.id},scopeId:N.id,scopeLabel:N.name,floorIds:[]};if(Q.level==="floor"){const R=T.floors.find(ue=>ue.id===Q.floorId);if(R){const ue=T.buildings.find(H=>H.id===R.buildingId),ae=ue?T.projects.find(H=>H.id===ue.projectId):void 0;return{scope:{level:"floor",projectId:ae?.id??Q.projectId,buildingId:ue?.id??Q.buildingId,floorId:R.id},scopeId:R.id,scopeLabel:[ae?.name,ue?.name,R.name].filter(Boolean).join(" / "),floorIds:[R.id]}}return pe()}if(fe)return pe();if(Q.level==="building"){const R=T.buildings.find(ue=>ue.id===Q.buildingId);if(R){const ue=T.projects.find(ae=>ae.id===R.projectId);return{scope:{level:"building",projectId:ue?.id??Q.projectId,buildingId:R.id},scopeId:R.id,scopeLabel:[ue?.name,`${R.name}（整栋）`].filter(Boolean).join(" / "),floorIds:T.floors.filter(ae=>ae.buildingId===R.id).map(ae=>ae.id)}}return pe()}if(Q.level==="project"){const R=T.projects.find(ue=>ue.id===Q.projectId);if(R){const ue=new Set(T.buildings.filter(ae=>ae.projectId===R.id).map(ae=>ae.id));return{scope:{level:"project",projectId:R.id},scopeId:R.id,scopeLabel:`${R.name}（全园区）`,floorIds:T.floors.filter(ae=>ue.has(ae.buildingId)).map(ae=>ae.id)}}return pe()}const C=T.projects[0],Te=new Set(T.buildings.filter(R=>R.projectId===C.id).map(R=>R.id));return{scope:{level:"project",projectId:C.id},scopeId:C.id,scopeLabel:`${C.name}（全园区）`,floorIds:T.floors.filter(R=>Te.has(R.buildingId)).map(R=>R.id)}}const G=ye(St());let le=G.scope,W=!1,Ce="",Se=G.scopeId,$e=G.scopeLabel,V=G.floorIds,_="chart",ce=!y,Z="breakdown",Y=!1,ge=null,ne=null,je=0,Le=0,X=!1,Ee="",x=[];const D=new Map;let re=[];const oe=new Set,q=new Set;let J=[];function qe(Q){if(D.clear(),re=[],y){oe.clear(),q.clear(),J=[];return}x.forEach((z,N)=>{const pe=la(z,N);D.set(z.id,pe),re.push(...pe)}),oe.clear(),q.clear();const B=[];if(Q&&h?h.split(",").forEach(z=>{re.some(N=>N.id===z)&&B.push(z)}):Q&&f&&D.has(f)&&(D.get(f)??[]).slice(0,2).forEach(z=>B.push(z.id)),!B.length){const z=x.find(C=>C.category==="hvac"),N=x.find(C=>C.category==="sensor"),pe=x.find(C=>C.category==="lighting");z&&(D.get(z.id)??[]).slice(0,2).forEach(C=>B.push(C.id)),N&&(D.get(N.id)??[]).slice(0,1).forEach(C=>B.push(C.id)),pe&&(D.get(pe.id)??[]).slice(0,1).forEach(C=>B.push(C.id)),B.length||re.slice(0,3).forEach(C=>B.push(C.id))}B.forEach(z=>oe.add(z)),x.filter((z,N)=>N<2||(D.get(z.id)??[]).some(pe=>oe.has(pe.id))).forEach(z=>q.add(z.id)),J=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:re.filter(z=>z.pointKey==="temp"||z.pointKey==="setpoint"||z.pointKey==="co2").slice(0,4).map(z=>z.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:re.filter(z=>z.pointKey==="dimming"||z.pointKey==="power").slice(0,4).map(z=>z.id),mode:"grouped",interval:"15m"}]}async function Oe(Q){const B=++Le,z=[...V],N=await Promise.all(z.map(pe=>t.getFloorDevices(pe).catch(()=>[])));B===Le&&(x=N.flat(),qe(Q))}await Oe(!0);let Ie=S==="shared"||S==="grouped"?S:"grouped",de=$==="15m"||$==="1h"||$==="1d"?$:"1h",ve=!1,Me="";function Re(){return w==="custom"&&!y?"30d":w==="custom"?"7d":w}async function he(){const Q=++je,B=Se,z=$e;if(!B){ge=null,ne=null,X=!1,Ee="",te();return}const N=P==="timeseries"?"energy":P,pe=Re();X=!0,Ee="",te();try{const C=await t.getAnalysisReport(N,pe,B);if(Q!==je)return;if(C?.scopeId!==B||C.category!==N||C.range!==pe)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");ge=C,ne={scopeId:B,scopeLabel:z,category:N,range:pe},X=!1,te()}catch(C){if(Q!==je)return;ge=null,ne=null,X=!1,Ee=C instanceof Error?C.message:String(C),te()}}function te(){if(!Se){Ze(e,"analysis",{body:`
          <div class="pacom-workspace-tools">
            ${_e({placement:"content",tree:T,session:o,scope:le,isOpen:W,searchKeyword:Ce})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Q=P==="timeseries",B=P==="timeseries"?"energy":P,z=Re(),N=!!(!X&&!Ee&&ge&&ne&&ne.scopeId===Se&&ne.category===B&&ne.range===z),pe=tt.find(m=>m.id===B)??tt[0],C=N?ge:null,Te=le.level==="floor"?le.floorId:null,R=Te?T.floors.find(m=>m.id===Te):T.floors.find(m=>V.includes(m.id)&&!!m.plan?.imageUrl),ue=C?C.zoneBreakdown.filter(m=>m.status==="warning"):[],ae=na[B],H=C?Math.max(...C.zoneBreakdown.map(m=>m.value),1):1,ze=re.filter(m=>oe.has(m.id)),Ge=Q?!y&&!X&&ze.length>0:N;Ze(e,"analysis",{body:`
          <div class="pacom-workspace-tools">
            ${_e({placement:"content",tree:T,session:o,scope:le,isOpen:W,searchKeyword:Ce})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${w==="today"?"selected":""}>今日</option>
                <option value="7d" ${w==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${w==="30d"?"selected":""}>近 30 天</option>
                ${y?"":`<option value="custom" ${w==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${Ge?"":"disabled"}>导出 CSV</button>
              ${Q?"":`<button class="pacom-btn ${Y?"pacom-btn--primary":""}" data-toggle-canvas="1">${Y?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${tt.map(m=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${P===m.id}" data-cat="${m.id}">${m.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${P==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${w==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${j(L)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${j(U)}" data-custom-end />
                </div>
              </div>`:""}


        ${Q?y?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px; min-width:272px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${ze.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${J.map(m=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${j(m.id)}">${ee("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${j(m.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${x.map(m=>{const F=D.get(m.id)??[],xe=q.has(m.id),Fe=F.filter(be=>oe.has(be.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${j(m.id)}" style="cursor:pointer; justify-content:space-between;" title="${j(m.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${xe?"0deg":"-90deg"}); opacity:0.65;">${aa}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${j(m.name)}</div>
                                <div class="pacom-row-sub">${F.length} 个测点 ｜ ${m.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Fe>0?`<span class="pacom-badge pacom-badge--accent">${Fe}</span>`:""}
                          </button>
                          ${xe?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${F.map(be=>{const Ae=oe.has(be.id),Ye=De[be.colorIdx%De.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Ae?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${j(be.id)}" data-ts-point="${j(be.id)}" ${Ae?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${Ye};"></span>
                                            <span style="color:var(--pacom-text-primary);">${j(be.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${j(be.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main" style="padding:2px 4px 24px;">
                ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${j(Me)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${ee("clock",12)} 排程(S) ｜ ${ee("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ve}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${de==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${de==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${de==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${Ie==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${Ie==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${ra(ze,Ie,ve)}
              </div>
            </div>`:Ee?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${j(Ee)}</div>
              </div>`:C?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${C.kpis.map(m=>{const F=sa(m.value,m.unit);return`
                      <div class="pacom-kpi-cell" title="${j(F.title)}">
                        <span class="pacom-kpi-label">${j(m.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${j(F.value)}</span>
                          ${F.unit?`<span class="pacom-kpi-unit">${j(F.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${j(m.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${j(pe?.label??"趋势")}趋势（${j(C.unit)}）</h2>
                    ${y?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${j($e)} ｜ 更新于 ${j(C.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${y?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ce}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs">
                      <button class="pacom-tab" aria-selected="${_==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-selected="${_==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ue.length>0?`关注：${ue.map(m=>j(m.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:y?"":`${j(pe?.desc??"空间运行洞察")} ｜ ${j(ae.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${_==="chart"?C.series.length?ia(C,ce&&!y):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${j(C.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${C.series.map(m=>{const F=typeof m.baseline=="number"&&m.value>m.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${j(m.label)}</strong></td>
                                    <td>${m.value.toLocaleString("en-US")}</td>
                                    <td>${m.baseline!==void 0?m.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${m.baseline===void 0?"pacom-badge--neutral":F?"pacom-badge--warning":"pacom-badge--online"}">${m.baseline===void 0?"无基线":F?"超基线":"正常"}</span></td>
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
                          ${C.zoneBreakdown.map(m=>{const F=Math.max(0,Math.round(m.value/H*100));return`
                                <tr>
                                  <td style="font-weight:500;">${j(m.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${F}%; height:100%; border-radius:999px; background:${m.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${m.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${j(m.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${m.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${m.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${Y?`${j(R?.name??"当前范围")} 空间对照预览`:y?"报表范围":B==="energy"&&Z==="load"?"峰谷负荷分布（Load Profile）":ae.title}</h2>
                    ${!y&&!Y&&B==="energy"?`
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${Z==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-selected="${Z==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${Y?"与首页状态独立":y?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${Y?R?.plan?.imageUrl?`<img class="pacom-plan-img" src="${j(R.plan.imageUrl)}" alt="${j(R.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':y?`<strong>${j($e)}</strong><span class="pacom-row-sub">已返回 ${C.series.length} 个统计时段、${C.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${B==="environment"?`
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
                        ${(B==="energy"&&Z==="load"?oa:ae.items).map(m=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${m.name}</span>
                                <span class="pacom-row-sub">${m.detail} ｜ <strong style="color:var(--pacom-text-primary);">${m.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,m.pct)}%; height:100%; border-radius:999px; background:${m.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${j($e)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),jt(e,{onToggle:()=>{W=!W,te(),W&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:m=>{Ce=m,te();const F=e.querySelector("[data-global-space-search]");F&&(F.focus(),F.setSelectionRange(m.length,m.length))},onPick:m=>{const F=ye(m);le=F.scope,Se=F.scopeId,$e=F.scopeLabel,V=F.floorIds,W=!1,ne=null,Oe(!1),he()}}),e.querySelectorAll("[data-cat]").forEach(m=>{m.addEventListener("click",()=>{P=m.dataset.cat??"energy",Me="",P==="timeseries"?te():he()})}),e.querySelector("[data-range-select]")?.addEventListener("change",m=>{w=m.currentTarget.value??"7d",he()}),e.querySelector("[data-custom-start]")?.addEventListener("change",m=>{L=m.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",m=>{U=m.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(m=>{m.addEventListener("click",()=>{_=m.dataset.chartMode??"chart",te()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ce=!ce,te()}),e.querySelectorAll("[data-energy-right]").forEach(m=>{m.addEventListener("click",()=>{Z=m.dataset.energyRight??"breakdown",te()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Q?!y&&!X&&ze.length>0&&pa(ze):N&&C&&da(C)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{Y=!Y,te()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(m=>{m.addEventListener("click",()=>{const F=m.dataset.tsExpand;F&&(q.has(F)?q.delete(F):q.add(F),te())})}),e.querySelectorAll("[data-ts-point]").forEach(m=>{m.addEventListener("change",()=>{const F=m.dataset.tsPoint;F&&(m.checked?oe.add(F):oe.delete(F),Me="",te())})}),e.querySelectorAll("[data-ts-mode]").forEach(m=>{m.addEventListener("click",()=>{Ie=m.dataset.tsMode??"grouped",te()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",m=>{de=m.currentTarget.value??"1h",te()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{ve=!ve,te()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const F=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(oe).join(","))}&mode=${Ie}&interval=${de}`,xe=`${window.location.origin}${window.location.pathname}${F}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(xe).catch(()=>{}),window.history.replaceState(null,"",F),Me=`已复制分享链接（含 ${oe.size} 个测点、${Ie==="grouped"?"按单位分组":"单图叠合"}、${de} 粒度）。`,te()}),e.querySelectorAll("[data-load-fav]").forEach(m=>{m.addEventListener("click",()=>{const F=J.find(xe=>xe.id===m.dataset.loadFav);F&&(oe.clear(),F.pointIds.forEach(xe=>{oe.add(xe);const Fe=xe.split(":")[0];Fe&&q.add(Fe)}),Ie=F.mode,de=F.interval,Me=`已加载收藏视图「${F.name}」。`,te())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(oe.size===0)return;const m=`自定义对比 #${J.length+1}（${oe.size} 测点）`;J.push({id:`fav-${Date.now()}`,name:m,pointIds:Array.from(oe),mode:Ie,interval:de}),Me=`已保存当前时序配置为「${m}」。`,te()})}await he()}function bt(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function ua(e,t,o={}){const a=e.managementBoundary,l=[],v=[];a?.mode==="partial"&&l.push(`<polygon class="plan-management-line${Ut(e)?" needs-review":""}" points="${bt(a.vertices)}"><title>${j(a.areaName)}</title></polygon>`);for(const f of t){if(f.floorId!==e.id||!f.outline||f.id===o.omitId)continue;const h=o.selectedId===f.id,S=Wt(f,e),$=o.action==="filter-zone"&&h?"all":f.id,P=o.action?` data-${o.action}="${j($)}"`:"",w=o.detail?.(f),L=j(f.name+(S?" · 待复核":"")+(w?` · ${w}`:""));if(l.push(`<polygon class="plan-zone-shape${h?" is-selected":""}${S?" needs-review":""}" data-zone-shape="${j(f.id)}" points="${bt(f.outline.vertices)}"${P}><title>${L}</title></polygon>`),o.labels===!1)continue;const U=_t(f.outline.vertices);if(!U)continue;const I=`left:${U.x*100}%;top:${U.y*100}%`;v.push(P?`<button type="button" class="plan-zone-label" style="${I}"${P} aria-pressed="${h}">${L}</button>`:`<span class="plan-zone-label" style="${I}">${L}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${l.join("")}</svg>${v.join("")}`}const yt="pacom.web.home.list-width",$t=400,He=320,ma=12;function fa(){let e=$t;try{const o=localStorage.getItem(yt),a=Number(o);Number.isFinite(a)&&a>=He&&(e=a)}catch{}let t;return{disconnect(){t?.disconnect()},bind(o){t?.disconnect();const a=o.querySelector(".pacom-home-split"),l=a?.querySelector('[role="separator"]');if(!a||!l)return;let v,f=$t,h=e;const S=w=>{h=Math.max(He,Math.min(f,Math.round(w))),a.style.setProperty("--home-list-width",h+"px"),l.setAttribute("aria-valuenow",String(h)),l.setAttribute("aria-valuetext",h+" 像素")},$=()=>{const w=a.clientWidth;f=Math.max(He,Math.floor(Math.min(w*.7,w-He-ma))),l.setAttribute("aria-valuemin",String(He)),l.setAttribute("aria-valuemax",String(f)),S(v?h:e)};function P(){e=h;try{localStorage.setItem(yt,String(e))}catch{}}$(),t=new ResizeObserver($),t.observe(a),l.addEventListener("pointerdown",w=>{w.button!==0||!w.isPrimary||(v={id:w.pointerId,initial:h,offset:w.clientX-a.getBoundingClientRect().left-h},l.setPointerCapture(w.pointerId),l.classList.add("is-dragging"))}),l.addEventListener("pointermove",w=>{w.pointerId===v?.id&&S(w.clientX-a.getBoundingClientRect().left-v.offset)}),l.addEventListener("pointerup",w=>{w.pointerId===v?.id&&(S(w.clientX-a.getBoundingClientRect().left-v.offset),h!==v.initial&&P(),v=void 0,l.classList.remove("is-dragging"))}),l.addEventListener("lostpointercapture",()=>{v=void 0,l.classList.remove("is-dragging"),S(e)}),l.addEventListener("keydown",w=>{if(w.altKey||w.ctrlKey||w.metaKey)return;const L=w.shiftKey?32:16,U={ArrowLeft:h-L,ArrowRight:h+L,Home:He,End:f};if(!Object.hasOwn(U,w.key))return;w.preventDefault();const I=h;S(U[w.key]),h!==I&&P()})}}}function ga(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const o=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return o.length>8?`${o.slice(0,7)}…`:o}function nt(e,t){const o=e.telemetry[t];return!o||o.stale||e.connectivity!=="online"||o.value===null||typeof o.value=="number"&&!Number.isFinite(o.value)?null:o.value}function Pe(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[o,a]=t.split(".");return e.category===o&&!!(a&&e.telemetry[a]?.writable)}function xt(e){const t=ga(e.name);if(e.connectivity==="offline")return`${t} 离线`;const o=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",a=nt(e,o);return a!==null?`${t} ${a}${e.telemetry[o]?.unit??(o==="dimming"?"%":"°C")}`:t}const wt={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},va={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},ha=ee("chevron-down",12);function u(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function It(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const o=t.match(/(-?\d+)/);if(!o)return 0;const a=Number(o[1]);return t.startsWith("B")?-Math.abs(a):a}async function za(e,t,o){const a=ct(await t.getSpatialTree(),o.scope),l=o.scope.canControlDevices,v=o.scope.canManageAlarms,f=o.scope.allowedZoneIds?.length?o.scope.allowedZoneIds:null,h=i=>o.scope.allowedFloorIds.includes(i),S=a.floors.filter(i=>h(i.id)),$=f||a.projects.length<=1&&a.buildings.length<=1&&S.length<=1?"floors-only":a.projects.length>1?"multi-project":a.buildings.length>1?"single-project-multi-building":"single-building",P=$==="multi-project",w=$==="multi-project"||$==="single-project-multi-building",L=$!=="floors-only",U=$==="floors-only"&&S.length<=1;let I=St(),T="devices";const fe=fa();let y=!1,ye="",G="",le="all",W="all";const Ce=new URLSearchParams(window.location.hash.split("?")[1]??""),Se=S.find(i=>i.id===Ce.get("floor")),$e=a.buildings.find(i=>i.id===(Se?.buildingId??Ce.get("building"))),V=a.projects.find(i=>i.id===Ce.get("project"));V&&(I={level:"project",projectId:V.id}),$e&&(I={level:"building",projectId:$e.projectId,buildingId:$e.id}),Se&&$e&&(I={level:"floor",projectId:$e.projectId,buildingId:$e.id,floorId:Se.id});const _=Ce.get("device"),ce=Ce.get("zone");let Z=_,Y=!!_,ge,ne=_||Se&&!ce?"canvas":"list",je="control",Le="",X=!1,Ee="today",x="devices";const D=t.mode==="demo",re=new Set,oe=new Set;let q=[],J=[],qe=[],Oe=[],Ie=null,de=null,ve=null,Me=null,Re=[],he=0,te="",Q=!1,B="",z="",N=!1,pe=0;const C=new Map,Te=new Map;let R=[],ue=[];function ae(i){const p=Ge(i,q,R,ue);J=p.alarms,qe=p.orders}const H={devices:new Set,alarms:new Set,orders:new Set};function ze(i,p){const d=H[i].size;if(!d)return String(p);const n=pt(I).length;return d>=n?"暂无数据":`${p}（已读 ${n-d}/${n} 层）`}function Ge(i,p,d,n){return Kt(i,o.scope,p,d,n)}let m=1,F=0,xe=0,Fe=null,be=!1;function Ae(i,p){const d=Zt(i);return d.status==="forbidden"?`当前账号无权查看${p}（403）`:`${p}加载失败：${d.detail}`}function Ye(i,p){if(p<=1)return{left:50,top:48};if(p===2)return i===0?{left:56,top:44}:{left:34,top:60};const d=Math.min(3,Math.ceil(Math.sqrt(p))),n=Math.ceil(p/d),s=i%d,c=Math.floor(i/d),r=d===1?50:20+60/(d-1)*s,g=n===1?48:24+52/(n-1)*c;return{left:Math.round(r),top:Math.round(g)}}function Xe(){return a.zones.filter(i=>!(I.level==="floor"&&i.floorId!==I.floorId||f&&!f.includes(i.id)))}function Be(i){return[...a.floors.filter(d=>d.buildingId!==i?!1:$==="floors-only"?o.scope.allowedFloorIds.includes(d.id):!0)].sort((d,n)=>It(n.name)-It(d.name))}function ot(i){const p=Be(i),d=p.filter(c=>c.kind==="above").sort((c,r)=>c.level-r.level),n=d.find(c=>!!c.plan),s=d.find(c=>c.level===1)??d[0];return n??s??p.find(c=>!!c.plan)??p[0]??null}function pt(i){if(i.level==="floor")return S.filter(p=>p.id===i.floorId);if(i.level==="building")return Be(i.buildingId).filter(p=>h(p.id));if(i.level==="project"){const p=new Set(a.buildings.filter(d=>d.projectId===i.projectId).map(d=>d.id));return S.filter(d=>p.has(d.buildingId))}return S}function ut(i){if(i.level==="all-projects")return"全部项目";const p=a.projects.find(s=>s.id===i.projectId);if(i.level==="project")return p?.name??"当前项目";const d=a.buildings.find(s=>s.id===i.buildingId);if(i.level==="building")return[p?.name,d?.name].filter(Boolean).join(" ")||"当前楼宇";const n=a.floors.find(s=>s.id===i.floorId);return[p?.name,d?.name,n?.name].filter(Boolean).join(" ")||"当前楼层"}function At(i){const p=new Set(Be(i).map(d=>d.id));return J.some(d=>p.has(d.floorId)&&d.status==="active")}function Ct(i){return J.some(p=>p.floorId===i&&p.status==="active")}function zt(i){const p=a.projects[0];if(!p)return{level:"all-projects"};let d=i;if(d.level==="floor"){const n=d.floorId,s=a.floors.find(r=>r.id===n&&h(r.id)),c=s?a.buildings.find(r=>r.id===s.buildingId):null;s&&c?d={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:s.id}:d={level:"all-projects"}}else if(d.level==="building"){const n=d.buildingId,s=a.buildings.find(c=>c.id===n);s?d={level:"building",projectId:s.projectId,buildingId:s.id}:d={level:"all-projects"}}else if(d.level==="project"){const n=d.projectId;a.projects.find(c=>c.id===n)||(d={level:"all-projects"})}if(d.level==="all-projects"&&!P&&(d={level:"project",projectId:p.id}),d.level==="project"&&!w){const n=d.projectId,s=a.buildings.find(c=>c.projectId===n)??a.buildings[0];s&&(d={level:"building",projectId:s.projectId,buildingId:s.id})}if(d.level==="building"&&!L){const n=ot(d.buildingId)??S[0];n&&(d={level:"floor",projectId:a.buildings.find(c=>c.id===n.buildingId)?.projectId??d.projectId,buildingId:n.buildingId,floorId:n.id})}return d}async function Je(i,p=!1){const d=++he;if(a.projects.length===0){I={level:"all-projects"},it(I),q=[],J=[],qe=[],Oe=[],de=null,ve=null,Me=null,Re=[],se();return}const n=zt(i);if(G="",le="all",ge=void 0,te="",N=!1,Ie=null,C.clear(),R=[],ue=[],B="",z="",Object.values(H).forEach(s=>s.clear()),q=[],J=[],qe=[],Z=p?_:null,Y=!1,Q=!0,I=n,it(n),de=null,ve=null,Me=null,Re=[],Oe=[],Le="",W=p&&ce?ce:"all",X=!1,y=!1,oe.clear(),m=1,F=0,xe=0,Fe&&(Fe(),Fe=null),se(),I.level==="floor"){const s=I.floorId,[c,r,g,E]=await Promise.allSettled([t.getFloorDevices(s),t.listAlarms(s),t.listWorkOrders(s),t.listFloorDocs?t.listFloorDocs(s):Promise.resolve([])]);if(be||d!==he||I.level!=="floor"||I.floorId!==s)return;c.status==="fulfilled"?(q=at(c.value,s,o.scope),te=s):(q=[],Z=null,Y=!1,H.devices.add(s),de=Ae(c.reason,"该楼层设备")),r.status==="fulfilled"?R=r.value:(J=[],H.alarms.add(s),ve=Ae(r.reason,"该楼层告警")),g.status==="fulfilled"?ue=g.value:(qe=[],H.orders.add(s),Me=Ae(g.reason,"该楼层工单")),ae(s),f&&c.status==="rejected"&&(H.alarms.add(s),H.orders.add(s)),Oe=E.status==="fulfilled"?E.value:[],z=E.status==="rejected"?Ae(E.reason,"楼层文档"):"",de||(q.some(k=>k.id===Z)?p&&_&&(Y=!0,ne="canvas"):(Z=q[1]?.id??q[0]?.id??null,Y=!1));const b=()=>!be&&d===he,A={device:0,alarm:0,receipt:0};Fe=t.subscribeFloorEvents(s,async k=>{if(!b())return;const O=k.type==="control.receipt.updated"?"receipt":k.type==="alarm.changed"?"alarm":k.type==="telemetry.updated"||k.type==="device.connectivity"?"device":null;if(!O)return;const me=k.type==="control.receipt.updated"?C.get(k.batchId):void 0;if(O==="receipt"&&!me)return;const M=me?++me.revision:++A[O],K=()=>b()&&(me?me.revision:A[O])===M;try{if(k.type==="control.receipt.updated"){const we=await t.getControlBatch(k.batchId);K()&&me&&we.batchId===k.batchId&&mt(we,me)}else if(O==="device"){const we=await t.getFloorDevices(s);if(!K())return;q=at(we,s,o.scope),te=s,H.devices.delete(s),de=null,f&&(ve||H.alarms.delete(s),Me||H.orders.delete(s)),ae(s)}else{const we=await t.listAlarms(s);if(!K())return;R=we,ae(s),H.alarms.delete(s),ve=null}}catch(we){if(!K())return;O==="device"?(q=[],te="",Y=!1,f&&(J=[],qe=[],H.alarms.add(s),H.orders.add(s)),H.devices.add(s),de=Ae(we,"该楼层设备")):O==="alarm"?(R=[],ae(s),H.alarms.add(s),ve=Ae(we,"该楼层告警")):B=Ae(we,"控制回执")}K()&&We()})}else{Y=!1;const s=pt(I);if(s.length===0)q=[],J=[],qe=[];else{const c=[],r=[],g=[],E=[];for(let b=0;b<s.length;b+=4){const A=await Promise.all(s.slice(b,b+4).map(async k=>{const[O,me,M]=await Promise.allSettled([t.getFloorDevices(k.id),t.listAlarms(k.id),t.listWorkOrders(k.id)]);return{fl:k,dRes:O,aRes:me,wRes:M}}));if(d!==he)return;for(const{fl:k,dRes:O,aRes:me,wRes:M}of A){const we=[a.buildings.find(Ht=>Ht.id===k.buildingId)?.name??"",k.name].filter(Boolean).join(" ")||k.id,ke=Ge(k.id,O.status==="fulfilled"?O.value:[],me.status==="fulfilled"?me.value:[],M.status==="fulfilled"?M.value:[]);f&&O.status==="rejected"&&(H.alarms.add(k.id),H.orders.add(k.id)),O.status==="fulfilled"?c.push(...at(O.value,k.id,o.scope)):(H.devices.add(k.id),E.push(`${we} 设备：${Ae(O.reason,"设备")}`)),me.status==="fulfilled"?r.push(...ke.alarms):(H.alarms.add(k.id),E.push(`${we} 告警：${Ae(me.reason,"告警")}`)),M.status==="fulfilled"?g.push(...ke.orders):(H.orders.add(k.id),E.push(`${we} 工单：${Ae(M.reason,"工单")}`))}}if(d!==he)return;q=c,J=r,qe=g,Re=E}}Q=!1,se()}function Qe(i){return i?a.zones.find(p=>p.id===i)?.name??i:"未分配逻辑区"}function Ft(){const i=G.trim().toLowerCase();return q.filter(p=>W!=="all"&&p.logicalZoneId!==W||le!=="all"&&p.category!==le?!1:i?p.name.toLowerCase().includes(i)||p.id.toLowerCase().includes(i)||Qe(p.logicalZoneId).toLowerCase().includes(i):!0)}function mt(i,p){if(I.level!=="floor"||i.floorId!==I.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(i.receipts.map(n=>n.deviceId)).size!==i.receipts.length||i.receipts.some(n=>!p.ids.has(n.deviceId)||n.command!==p.command||n.targetValue!==p.value))throw new Error("控制回执与下发对象不一致。");(!Ie||(C.get(Ie.batchId)?.sequence??0)<=p.sequence)&&(Ie=i);for(const n of i.receipts)n.status!=="verified_success"||!q.some(s=>s.id===n.deviceId)||(Te.get(n.deviceId)??0)>p.sequence||(Te.set(n.deviceId,p.sequence),n.command==="device.restore_auto"?re.delete(n.deviceId):re.add(n.deviceId))}async function Ne(i,p,d){if(be||N||I.level!=="floor"||te!==I.floorId||!l||!i.length)return;const n=[...new Set(i)];if(n.map(g=>q.find(E=>E.floorId===te&&E.id===g)).some(g=>!g||!Pe(g,p))){B="所选设备未全部开放此控制项。",We();return}const c=he,r={sequence:++pe,ids:new Set(n),command:p,value:d,revision:0};N=!0,B="正在提交设备控制…",We();try{const g=await t.dispatchControlBatch({floorId:te,idempotencyKey:crypto.randomUUID(),targets:n.map(E=>({deviceId:E,command:p,targetValue:d}))});if(be||c!==he)return;if(!g.batchId)throw new Error("缺少控制批次号。");mt(g,r),C.set(g.batchId,r),B=g.receipts.length?"":"已提交，等待逐设备回执。"}catch(g){if(be||c!==he)return;B=g instanceof Error?`控制未确认：${g.message}`:"控制未确认，请核对设备状态。"}finally{!be&&c===he&&(N=!1,We())}}function We(){const i=document.activeElement,p=i?.dataset?.role,d=i&&"selectionStart"in i?i.selectionStart:null,n=i&&"selectionEnd"in i?i.selectionEnd:null,s=e.querySelector(".pacom-list")?.scrollTop??0;se();const c=e.querySelector(".pacom-list");if(c&&(c.scrollTop=s),p==="search"||p==="space-search"){const r=e.querySelector(`[data-role="${p}"]`);r&&(r.focus(),d!==null&&n!==null&&r.setSelectionRange(d,n))}}function et(){const i=e.querySelector('[data-role="canvas-viewport"]');i&&(i.style.transform=`translate(${F}px, ${xe}px) scale(${m})`);const p=e.querySelector('[data-role="zoom-label"]');p&&(p.textContent=`${Math.round(m*100)}%`)}function qt(i){if(i==="all")return{level:"all-projects"};const p=i.split(":");return p[0]==="project"&&p[1]?{level:"project",projectId:p[1]}:p[0]==="building"&&p[1]&&p[2]?{level:"building",projectId:p[1],buildingId:p[2]}:p[0]==="floor"&&p[1]&&p[2]&&p[3]?{level:"floor",projectId:p[1],buildingId:p[2],floorId:p[3]}:{level:"all-projects"}}function Ve(i,p){return`<div class="pacom-directory-empty"><span>${p?"没有匹配的":"暂无"}${i}</span>${p?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Bt(){const i=I;if(i.level==="all-projects"){const n=G.trim().toLowerCase(),s=a.projects.filter(c=>!n||c.name.toLowerCase().includes(n));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">项目（${s.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${s.map(c=>{const r=a.buildings.filter(g=>g.projectId===c.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${u(c.id)}">
                  <div>
                    <div class="pacom-row-title">${u(c.name)}</div>
                    <div class="pacom-row-sub">${u(c.city??"")} ｜ ${r} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${s.length?"":Ve("项目",!!n)}
        </div>
      `}if(i.level==="project"){const n=G.trim().toLowerCase(),s=a.buildings.filter(c=>c.projectId===i.projectId&&(!n||c.name.toLowerCase().includes(n)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">楼宇（${s.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${s.map(c=>{const r=new Set(Be(c.id).map(k=>k.id)),g=q.filter(k=>r.has(k.floorId)),E=g.filter(k=>k.connectivity==="online").length,b=At(c.id),A=g.length?Math.round(E/g.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${u(c.projectId)}:${u(c.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${b?"pacom-dot--warning":E>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${u(c.name)}</div>
                      <div class="pacom-row-sub">地上 ${c.aboveFloors} 层 ｜ ${c.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${A!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${A!==null?`在线 ${A}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${s.length?"":Ve("楼宇",!!n)}
        </div>
      `}if(i.level==="building"){const n=G.trim().toLowerCase(),s=Be(i.buildingId).filter(r=>!n||r.name.toLowerCase().includes(n)),c=a.buildings.find(r=>r.id===i.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${u(c?.name??"楼宇")} 楼层导览（${s.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${s.map(r=>{const g=h(r.id),E=J.filter(b=>b.floorId===r.id&&b.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${g?"":"opacity:0.6;"}" data-nav-scope="floor:${u(i.projectId)}:${u(i.buildingId)}:${u(r.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${E>0?"pacom-dot--warning":r.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${u(c?.name??"")} ${u(r.name)}</div>
                      <div class="pacom-row-sub">${r.plan?"2D 平面控图就绪":"暂未上传平面图"}${E>0?` ｜ ${E} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${g&&r.plan?"pacom-badge--online":"pacom-badge--neutral"}">${g?r.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${s.length?"":Ve("楼层",!!n)}
        </div>
      `}if(T==="devices"){const n=Ft(),s=Xe(),c=Array.from(oe);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${f?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${f.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${le==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${le==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${le==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${le==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${le==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${n.length} 台${l&&c.length?` ｜ 已选 ${c.length}`:""}</span>
          </div>
          ${s.length>0&&!de?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${W==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${s.map(r=>`<button type="button" class="pacom-zone-pill ${W===r.id?"is-active":""}" data-filter-zone="${u(r.id)}">${u(r.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${de?`<div class="pacom-alert-banner">${u(de)}</div>`:n.length===0?Ve("设备",!!G.trim()):n.map(r=>{const g=r.id===Z&&Y,E=oe.has(r.id),b=r.connectivity==="offline",A=b?"pacom-dot--critical":"pacom-dot--online",k=b?"离线":r.category==="lighting"?`${r.telemetry.dimming?.value??"--"}%`:r.category==="hvac"?`${r.telemetry.setpoint?.value??"--"}°C`:r.category==="sensor"?`${r.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${g?"is-selected":""}">
                          ${l?`<input type="checkbox" name="devCheck-${u(r.id)}" data-check-device="${u(r.id)}" ${E?"checked":""} aria-label="勾选 ${u(r.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${u(r.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${u(r.name)}</span>
                              <span class="pacom-row-sub">${u(Qe(r.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${u(wt[r.category])}</span>
                            </span>
                            <span class="pacom-badge ${b?"pacom-badge--critical":"pacom-badge--online"}">
                              <span class="pacom-dot ${A}"></span>${u(k)}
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
      `}const p=G.trim().toLowerCase();if(T==="zones"){const n=Xe().filter(c=>c.name.toLowerCase().includes(p)),s={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${n.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${n.map(c=>{const r=q.filter(k=>k.logicalZoneId===c.id),g=r.filter(k=>k.connectivity==="online").length,E=r.filter(k=>k.category==="lighting"||k.category==="hvac").length,b=W===c.id,A=s[c.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${b?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${b?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${u(b?"all":c.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${u(c.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${g}/${r.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${A.temp} ｜ ${A.occ}</div>
                  ${E>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${u(c.id)}" data-zone-val="true" ${l?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${u(c.id)}" data-zone-val="false" ${l?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${n.length?"":Ve("功能区",!!p)}
        </div>
      `}const d=J.filter(n=>(n.title+" "+n.message).toLowerCase().includes(p));return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${d.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${ve?`<div class="pacom-alert-banner">${u(ve)}</div>`:d.length===0?Ve("告警",!!p):d.map(n=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${u(n.title)}</strong>
                      <span class="pacom-badge ${n.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${n.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${u(n.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${u(n.deviceId)}">定位设备</button>
                      ${n.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${u(n.id)}" ${v?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Rt(i){const p=I,d=Xe().length,n=p.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[T]:p.level==="building"?"搜索楼层…":p.level==="project"?"搜索楼宇…":"搜索项目…",s=p.level==="floor"?`<div class="pacom-home-list-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ze("devices",q.length)],["zones","区域",d],["alarms","告警",ze("alarms",i)]].map(([c,r,g])=>`<button type="button" class="pacom-hud-pill" aria-pressed="${T===c}" data-hud-tab="${c}">${r} ${g}</button>`).join("")}
        </div>`:(p.level==="project"||p.level==="building")&&i>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ze("alarms",i)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${ee("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${n}" value="${u(G)}" aria-label="${n}" />
          </label>
          ${s}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Bt()}</div>
      </aside>
    `}function Pt(i){if(U||I.level!=="building"&&I.level!=="floor")return"";const p=I.buildingId,d=I.projectId,n=Be(p);return!L&&n.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${L?`<button type="button" class="pacom-elev-item ${I.level==="building"?"is-active":""}" data-nav-scope="building:${u(d)}:${u(p)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${n.map(s=>{const c=h(s.id),r=I.level==="floor"&&I.floorId===s.id,g=J.filter(b=>b.floorId===s.id&&b.status==="active").length,E=g>0;return`
              <button type="button" class="pacom-elev-item ${r?"is-active":""} ${c?"":"is-locked"}"
                data-nav-scope="floor:${u(d)}:${u(p)}:${u(s.id)}"
                title="${u(s.name)}${c?E?` ｜ ${g} 条告警`:"":"（无权限）"}">
                ${E?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${u(s.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Dt(i,p){const d=I;if(d.level==="floor")return de?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${x==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${x==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${x==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${ee("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(m*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${ee("plus",14)}</button>
        </div>
      `;const n=q.length>0?Math.round(i/q.length*100):null,s=D?d.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",c=D?"96.2%":"暂无数据",r=D?String(Math.round(96.2*.45+93.6*.35+(n??100)*.2)):n!==null?`${n}%`:"暂无数据",g=D?"健康":"在线率",E=d.level==="building"?ot(d.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${n!==null&&n>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${g} <strong>${r}</strong></span>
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
          <span class="pacom-dot ${p>0||H.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ze("alarms",p)}</strong></span>
        </button>
        ${d.level==="building"&&E?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${u(d.projectId)}:${u(d.buildingId)}:${u(E.id)}">进入 ${u(E.name)} 平面图 →</button>`:""}
      </div>
    `}function Ot(i,p){const d=I;if(d.level==="all-projects")return`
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
            ${a.projects.map((r,g)=>{const E=new Set(a.buildings.filter(K=>K.projectId===r.id).map(K=>K.id)),b=new Set(a.floors.filter(K=>E.has(K.buildingId)).map(K=>K.id)),A=q.filter(K=>b.has(K.floorId)),k=A.filter(K=>K.connectivity==="online").length,O=J.filter(K=>b.has(K.floorId)&&K.status==="active").length,me=[...b].some(K=>H.devices.has(K))?"设备数据不完整":A.length>0?`在线 ${Math.round(k/A.length*100)}%${O>0?` ｜ 告警 ${O}`:""}`:"暂无设备",M=Ye(g,a.projects.length);return`
                <button type="button" class="pacom-pin ${g===0?"is-selected":""}" style="left:${M.left}%; top:${M.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${u(r.id)}">
                  <span class="pacom-dot ${O>0||[...b].some(K=>H.alarms.has(K)||H.devices.has(K))?"pacom-dot--warning":k>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${u(r.name)} ｜ ${me}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(d.level==="project"){const r=a.projects.find(b=>b.id===d.projectId)??a.projects[0],g=a.buildings.filter(b=>!r||b.projectId===r.id),E=g.map((b,A)=>{const k=new Set(Be(b.id).map(ke=>ke.id)),O=q.filter(ke=>k.has(ke.floorId)),me=O.filter(ke=>ke.connectivity==="online").length,M=J.filter(ke=>k.has(ke.floorId)&&ke.status==="active").length,K=[...k].some(ke=>H.devices.has(ke))?"设备数据不完整":O.length>0?`在线 ${Math.round(me/O.length*100)}%${M>0?` ｜ 告警 ${M}`:""}`:"暂无设备",we=Ye(A,g.length);return`
            <button type="button" class="pacom-pin ${A===0?"is-selected":""}" style="left:${we.left}%; top:${we.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${u(b.projectId)}:${u(b.id)}">
              <span class="pacom-dot ${M>0||[...k].some(ke=>H.alarms.has(ke)||H.devices.has(ke))?"pacom-dot--warning":me>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${u(b.name)} ｜ ${K}</span>
            </button>`}).join("");return r?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${u(r.imageUrl)}" alt="${u(r.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${E}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ee("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${u(r?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${g.map(b=>`<button type="button" class="pacom-btn" data-nav-scope="building:${u(b.projectId)}:${u(b.id)}">${u(b.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(d.level==="building"){const r=a.buildings.find(O=>O.id===d.buildingId),g=ot(d.buildingId),E=Be(d.buildingId);if(!r?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${ee("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${u(r?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${E.slice(0,6).map(O=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${u(d.projectId)}:${u(d.buildingId)}:${u(O.id)}">${u(O.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const b=g?q.filter(O=>O.floorId===g.id):[],A=b.filter(O=>O.connectivity==="online").length,k=g&&H.devices.has(g.id)?"设备数据不完整":b.length>0?`在线 ${A}/${b.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${u(r.imageUrl)}" alt="${u(r.name)} 整栋实景图" style="max-height:74vh;" />
            ${g?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${u(d.projectId)}:${u(d.buildingId)}:${u(g.id)}">
                    <span class="pacom-dot ${Ct(g.id)||H.devices.has(g.id)||H.alarms.has(g.id)?"pacom-dot--warning":A>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${u(r.name)} ${u(g.name)} ｜ ${k}</span>
                  </button>`:""}
          </div>
        </div>
      `}const n=a.floors.find(r=>r.id===d.floorId),s=a.buildings.find(r=>r.id===d.buildingId),c=Xe();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${de?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${u(de)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:n?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${F}px, ${xe}px) scale(${m});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${u(n.plan.imageUrl)}" alt="${u(s?.name??"楼宇")} ${u(n.name)} 平面图" />
                  ${ua(n,c,{selectedId:W,action:"filter-zone",detail:r=>{if(x==="devices")return"";const g=q.filter(b=>b.floorId===n.id&&b.logicalZoneId===r.id).map(b=>b.telemetry[x]).filter(b=>b&&!b.stale);if(x==="temp"){const b=g.flatMap(A=>typeof A.value=="number"&&A.unit==="°C"?[A.value]:[]);return b.length?`${(b.reduce((A,k)=>A+k,0)/b.length).toFixed(1)} °C`:"暂无温度数据"}const E=g.flatMap(b=>typeof b.value=="boolean"?[b.value]:[]);return E.length?E.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${q.filter(r=>r.planPoint).map(r=>{const g=J.some(O=>O.deviceId===r.id&&O.status==="active"),E=T==="alarms",b=W!=="all"&&r.logicalZoneId!==W||E&&!g,A=E&&g?"background:var(--pacom-status-critical);":"",k=r.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${r.id===Z&&Y?"is-selected":""} ${r.connectivity==="offline"?"pacom-pin--offline":""} ${b?"pacom-pin--dimmed":""}"
                          style="left:${(r.planPoint.x*100).toFixed(2)}%; top:${k.toFixed(2)}%; ${A}"
                          data-pin-device="${u(r.id)}" title="${u(r.name)}">
                          <span class="pacom-dot ${g?"pacom-dot--critical":r.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${u(xt(r))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${ee("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${u(s?.name??"")} ${u(n?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${o.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(n?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Tt(){if(I.level!=="floor"||!Y)return"";const i=q.find(M=>M.id===Z);if(!i)return"";const p=i.category==="lighting",d=i.category==="hvac",n=nt(i,"dimming"),s=typeof n=="number"?n:50,c=nt(i,"setpoint"),r=typeof c=="number"?c:24,g=re.has(i.id),E=J.filter(M=>M.deviceId===i.id&&M.status==="active"),b=qe.filter(M=>M.deviceId===i.id&&M.status!=="closed"),A=i.hardwareBinding?.gatewayId,k=A?q.find(M=>M.id===A)?.name??`已绑定网关（${A}，详情不可见）`:"未绑定上游网关",O=Oe,me=D?p?[{label:"当前开关",value:s>0?"开启":"关闭"},{label:"当前亮度",value:`${s}%`},{label:"实时功率",value:s>0?`${Math.round(s*1.4)} W`:"0 W"},{label:"运行模式",value:g?"人工覆盖":"自动策略"}]:d?[{label:"室内温度",value:`${i.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${r.toFixed(1)}°C`},{label:"运行工况",value:i.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:g?"人工覆盖":"自动策略"}]:i.category==="sensor"?[{label:"实时温度",value:`${i.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${i.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${i.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:i.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:i.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:i.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:i.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:i.connectivity==="online"?"18 ms":"--"}]:Object.values(i.telemetry).map(M=>({label:M.label||M.key,value:nt(i,M.key)===null?"暂无数据":`${M.value}${M.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${u(i.name)}</h2>
            <div class="pacom-row-sub">${u(Qe(i.logicalZoneId))} ｜ ${u(wt[i.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${i.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${i.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${ee("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="trend"}" data-drawer-tab="trend">趋势与告警${E.length>0?` (${E.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${je==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${je==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${me.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${me.map(M=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${u(M.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${u(M.value)}</strong>
                  </div>`).join("")}
            </div>

            ${d&&D?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${i.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${u(i.telemetry.temp?.value??"23.8")}°</text>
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
                    ${g&&l?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${u(i.id)}">恢复自动策略</button>`:l?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${i.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${p?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${l&&Pe(i,"lighting.power")&&!N?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${l&&Pe(i,"lighting.power")&&!N?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${n===null&&!D?"待选择":`${s}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${s}" data-ctrl-slider="lighting.dimming" ${l&&Pe(i,"lighting.dimming")&&!N?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${l&&Pe(i,"hvac.power")&&!N?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${l&&Pe(i,"hvac.power")&&!N?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${r-.5}" ${l&&Pe(i,"hvac.setpoint")&&typeof c=="number"&&!N?"":"disabled"}>-0.5°C</button>
                        <strong>${r.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${r+.5}" ${l&&Pe(i,"hvac.setpoint")&&typeof c=="number"&&!N?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${Ie?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${u(Ie.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${Ie.receipts.map(M=>{const K=va[M.status]??{text:M.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${u(M.deviceId)}</strong> ｜ ${u(M.command)} → ${u(M.targetValue)}</div>
                              ${M.errorMessage?`<div style="color:var(--pacom-status-critical);">${u(M.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${K.badge}">${K.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:je==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${p?"亮度 %":d?"温度 °C":i.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${u(i.id)}">查看完整时序 →</button>
                </div>
                ${D?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${i.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${p?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":d?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${E.length===0&&b.length===0?`<div class="pacom-row-sub">${ve||Me?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${E.map(M=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${u(M.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u(M.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${b.map(M=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${u(M.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u(M.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${u(k)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${u(xt(i))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${u(Qe(i.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Le?`<div class="pacom-info-banner">${u(Le)}</div>`:""}
                ${O.length===0?`<div class="pacom-row-sub">${z?u(z):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:O.map(M=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${u(M.name)}">${u(M.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${u(M.id)}" data-drawer-doc-name="${u(M.name)}" data-drawer-doc-url="${u(M.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${ee("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${u(i.id)}</code> ｜ v${i.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${i.planPoint?`x=${i.planPoint.x.toFixed(2)}, y=${i.planPoint.y.toFixed(2)} (图 v${i.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${i.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${i.hardwareBinding?`${i.hardwareBinding.protocol.toUpperCase()} ｜ ${i.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function st(i,p){const d=Ee==="week",n=q.flatMap(c=>{const r=c.telemetry.temp;return c.connectivity==="online"&&r&&!r.stale&&(!r.unit||["°C","℃","C"].includes(r.unit))&&typeof r.value=="number"&&Number.isFinite(r.value)?[r.value]:[]}),s=n.length?`${Number((n.reduce((c,r)=>c+r,0)/n.length).toFixed(1))}°C`:"暂无数据";return{isWeek:d,periodTitle:d?"本周运行汇总简报":"今日值班晨报",filename:d?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:D?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:d?"本周累计节能":"昨日能耗偏差",energyValue:D?d?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:s,onlineDisplay:ze("devices",`${i}/${q.length}`),alarmDisplay:ze("alarms",p),offlineCount:ze("devices",q.filter(c=>c.connectivity==="offline").length),overrideCount:q.filter(c=>re.has(c.id)).length,openWorkOrderCount:ze("orders",qe.filter(c=>c.status!=="closed").length)}}function Nt(i,p){if(!X)return"";const d=st(i,p),n=J.filter(s=>s.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${u(ut(I))} ${d.periodTitle}</strong>
            <div class="pacom-row-sub">${u(d.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!d.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${d.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${ee("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${d.energyLabel}</span><strong style="color:${D?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${u(d.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${u(d.tempDisplay)} ｜ ${d.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${d.alarmDisplay} 告警 ｜ ${d.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${d.overrideCount} 覆盖 ｜ ${d.openWorkOrderCount} 工单</strong></div>
        </div>
        ${n.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${n.map(s=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${u(s.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${u(s.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function se(){if(fe.disconnect(),Q){Ze(e,"home",{body:`<div class="pacom-workspace-tools">${_e({placement:"content",tree:a,session:o,scope:I,isOpen:y,searchKeyword:ye})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ft();return}if(a.projects.length===0){const c=o.scope.canEditDeployment;Ze(e,"home",{body:`
          <div class="pacom-workspace-tools">
            ${_e({placement:"content",tree:a,session:o,scope:I,isOpen:!1,searchKeyword:""})}
          </div>

          <section class="pacom-spatial-stage" style="display:flex; align-items:center; justify-content:center; padding:24px;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${ee("building-2",20)}</div>
              ${c?`<strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">尚未创建任何项目</strong>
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
          </section>
      `}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const i=J.filter(c=>c.status==="active").length,p=q.filter(c=>c.connectivity==="online").length,d=st(p,i),n=[];ve&&n.push(ve),Me&&n.push(Me),Re.length>0&&n.push(...Re);const s=d.tempDisplay!=="暂无数据"?`${d.onlineDisplay} 在线 ｜ ${d.tempDisplay} ｜ 简报`:`${d.onlineDisplay} 在线 ｜ 简报`;Ze(e,"home",{body:`
          <div class="pacom-workspace-tools">
            ${_e({placement:"content",tree:a,session:o,scope:I,alarmFloorIds:Array.from(new Set(J.filter(c=>c.status==="active").map(c=>c.floorId))),isOpen:y,searchKeyword:ye})}
            <div class="pacom-workspace-actions">
              ${de?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${X}" title="点击查看运行简报">
                      <span class="pacom-dot ${n.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${u(s)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${ha}</span>
                    </button>`}
            </div>
            ${Nt(p,i)}
          </div>

        ${B?`<p class="pacom-info-banner" role="status">${u(B)}</p>`:""}

        <div class="pacom-home-pane-switch" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ne==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ne==="canvas"}">${I.level==="floor"?"楼层图":I.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ne}">
          ${Rt(i)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${n.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${u(n.slice(0,3).join("；"))}${n.length>3?` 等 ${n.length} 项`:""}
                </div>`:""}
          ${Ot()}
          ${Pt()}
          ${Dt(p,i)}
          ${Tt()}
          </section>
        </div>
    `}),Vt()}function ft(){jt(e,{onToggle:()=>{y=!y,y&&(X=!1),se(),y&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:i=>{ye=i,se();const p=e.querySelector("[data-global-space-search]");p&&(p.focus(),p.setSelectionRange(i.length,i.length))},onPick:i=>{y=!1,Je(i)}})}function gt(){Y=!1,ge&&(ne=ge.pane),se();const i=e.querySelector(".pacom-list");i&&ge&&(i.scrollTop=ge.scrollTop);const p=ge?.attribute??"data-pin-device",d=ge?.value??Z,n=[...e.querySelectorAll("["+p+"]")].find(c=>c.getAttribute(p)===d),s=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(n?.getClientRects().length?n:s)?.focus({preventScroll:!0}),ge=void 0}function Vt(){ft(),e.querySelectorAll("[data-nav-scope]").forEach(n=>{n.addEventListener("click",s=>{if(s.stopPropagation(),n.dataset.navScope){const c=qt(n.dataset.navScope);c.level==="floor"&&(ne="canvas"),Je(c)}})}),fe.bind(e),e.querySelectorAll("[data-home-pane]").forEach(n=>{n.addEventListener("click",()=>{ne=n.dataset.homePane==="canvas"?"canvas":"list",se(),e.querySelector(`[data-home-pane="${ne}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(n=>{n.addEventListener("click",()=>{T=n.dataset.hudTab,G="",se(),e.querySelector(`[data-hud-tab="${T}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{G="",se(),e.querySelector('[data-role="search"]')?.focus()}),e.querySelector('[data-role="search"]')?.addEventListener("input",n=>{G=n.currentTarget.value,We()}),e.querySelector('[data-role="category"]')?.addEventListener("change",n=>{le=n.currentTarget.value,se()}),e.querySelectorAll("[data-filter-zone]").forEach(n=>{n.addEventListener("click",s=>{s.stopPropagation(),W=n.dataset.filterZone??"all",se()})});for(const n of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+n+"]").forEach(s=>{s.addEventListener("click",c=>{const r=s.getAttribute(n);!r||!q.some(g=>g.id===r)||(c.stopPropagation(),ge={attribute:n,value:r,pane:n==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},Z=r,Y=!0,ne="canvas",y=!1,X=!1,se(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(n=>{n.addEventListener("change",()=>{const s=n.dataset.checkDevice;s&&(n.checked?oe.add(s):oe.delete(s),se(),[...e.querySelectorAll("[data-check-device]")].find(c=>c.dataset.checkDevice===s)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",gt),e.querySelectorAll("[data-drawer-tab]").forEach(n=>{n.addEventListener("click",()=>{je=n.dataset.drawerTab??"control",Le="",se()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(n=>{n.addEventListener("click",async()=>{const s=n.dataset.drawerDocId??"",c=n.dataset.drawerDocName??"未命名文档";let r=n.dataset.drawerDocUrl??"";try{if(s&&t.getFloorDocContent){const g=await t.getFloorDocContent(s);g?.fileUrl&&(r=g.fileUrl)}r?(typeof window.open=="function"&&window.open(r,"_blank","noopener,noreferrer"),Le=`已打开「${c}」。`):Le=`文档「${c}」暂未关联可访问文件。`}catch(g){Le=`文档「${c}」读取失败：${g instanceof Error?g.message:String(g)}`}se()})}),e.querySelectorAll("[data-briefing-period]").forEach(n=>{n.addEventListener("click",()=>{Ee=n.dataset.briefingPeriod??"today",se()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.goAlarmId??"";window.location.hash=s?`#alarms?alarm=${encodeURIComponent(s)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.goWoId??"";window.location.hash=s?`#alarms?wo=${encodeURIComponent(s)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",n=>{const s=n.currentTarget.dataset.releaseOverride;s&&Ne([s],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(n=>{n.addEventListener("click",s=>{s.stopPropagation();const c=n.dataset.zonePower,r=n.dataset.zoneVal==="true";if(!c)return;const g=q.filter(b=>b.logicalZoneId===c&&b.category==="lighting").map(b=>b.id),E=q.filter(b=>b.logicalZoneId===c&&b.category==="hvac").map(b=>b.id);g.length?Ne(g,"lighting.power",r):E.length&&Ne(E,"hvac.power",r)})}),e.querySelectorAll("[data-go-alarms]").forEach(n=>{n.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(s)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(s)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(n=>{n.addEventListener("click",s=>{s.stopPropagation(),X=!X,X&&(y=!1),se()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const n=q.filter(A=>A.connectivity==="online").length,s=J.filter(A=>A.status==="active").length,c=st(n,s),r=[`PACOM Station ${c.periodTitle}（${ut(I)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,c.weatherLine,`${c.energyLabel}：${c.energyValue}`,`当前有效测点均温：${c.tempDisplay}`,`设备在线：${c.onlineDisplay}（离线 ${c.offlineCount} 台）`,`待处理告警：${c.alarmDisplay}`,`本次确认人工覆盖：${c.overrideCount} 台 ｜ 未结工单：${c.openWorkOrderCount} 项`].join(`
`),g=new Blob([r],{type:"text/plain;charset=utf-8;"}),E=URL.createObjectURL(g),b=document.createElement("a");b.href=E,b.download=c.filename,b.click(),URL.revokeObjectURL(E)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(n=>{n.addEventListener("click",()=>{if(!Z||!n.dataset.ctrlCmd)return;const s=n.dataset.ctrlVal??"",c=s==="true"?!0:s==="false"?!1:Number(s);Ne([Z],n.dataset.ctrlCmd,c)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",n=>{const s=n.currentTarget;!Z||!s.dataset.ctrlSlider||Ne([Z],s.dataset.ctrlSlider,Number(s.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(n=>{n.addEventListener("click",()=>{const s=Array.from(oe),c=n.dataset.batchVal??"",r=c==="true"?!0:c==="false"?!1:c;Ne(s,n.dataset.batchCmd,r)})}),e.querySelectorAll("[data-ack-alarm]").forEach(n=>{n.addEventListener("click",async()=>{if(!n.dataset.ackAlarm||I.level!=="floor"||!v||!J.some(g=>g.id===n.dataset.ackAlarm)||n.disabled)return;n.disabled=!0;const s=I.floorId,c=he;let r=!1;try{await t.acknowledgeAlarm(n.dataset.ackAlarm,"首页快速确认"),r=!0;const g=await t.listAlarms(s);if(be||c!==he||I.level!=="floor"||I.floorId!==s)return;R=g,ae(s),B="",H.alarms.delete(s),ve=null,se()}catch(g){if(be||c!==he)return;r&&(ve=Ae(g,"告警列表"),H.alarms.add(s)),B=r?"已确认，告警列表刷新失败。":Ae(g,"告警确认"),se()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.canvasLayer;s&&(x=s,se())})}),e.querySelectorAll("[data-zoom]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.zoom;s==="in"?m=Math.min(2.6,Number((m+.2).toFixed(2))):s==="out"?m=Math.max(.6,Number((m-.2).toFixed(2))):(m=1,F=0,xe=0),et()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",n=>{n.preventDefault();const s=I;if(s.level!=="building"&&s.level!=="floor")return;const c=Be(s.buildingId),r=[...L?[{level:"building",projectId:s.projectId,buildingId:s.buildingId}]:[],...c.map(b=>({level:"floor",projectId:s.projectId,buildingId:s.buildingId,floorId:b.id}))],g=r.findIndex(b=>b.level==="building"?s.level==="building":b.level==="floor"&&s.level==="floor"&&b.floorId===s.floorId);if(g<0)return;const E=Math.max(0,Math.min(r.length-1,g+(n.deltaY>0?1:-1)));E!==g&&r[E]&&Je(r[E])},{passive:!1});const d=e.querySelector('[data-role="canvas-stage"]');if(d&&!de){let n=!1,s=!1,c=0,r=0,g=0,E=0;d.addEventListener("pointerdown",A=>{A.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(n=!0,s=!1,c=A.clientX,r=A.clientY,g=F,E=xe,d.classList.add("is-panning"),d.setPointerCapture?.(A.pointerId))}),d.addEventListener("pointermove",A=>{if(!n)return;const k=A.clientX-c,O=A.clientY-r;(Math.abs(k)>3||Math.abs(O)>3)&&(s=!0),F=g+k,xe=E+O,et()});const b=()=>{n&&(n=!1,d.classList.remove("is-panning"),!s&&(y||X)&&(y=!1,X=!1,se()))};d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b),d.addEventListener("wheel",A=>{A.preventDefault();const k=A.deltaY<0?.12:-.12;m=Math.max(.6,Math.min(2.6,Number((m+k).toFixed(2)))),et()},{passive:!1}),d.addEventListener("dblclick",A=>{A.target?.closest("button")||(m=1,F=0,xe=0,et())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",n=>{n.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(y||X)&&(y=!1,X=!1,se())})}const vt=i=>{if(i.key==="Escape")if(y||X){const p=y?"button.pacom-path-trigger":"[data-toggle-briefing]";y=!1,X=!1,se(),e.querySelector(p)?.focus({preventScroll:!0})}else Y&&gt()};return e.addEventListener("keydown",vt),await Je(I,!0),()=>{be=!0,fe.disconnect(),he+=1,Fe&&(Fe(),Fe=null),e.removeEventListener("keydown",vt)}}const Fa=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,qa='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Ba='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',ba='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ra='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Pa='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Et='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',ya='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',$a='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Da='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Oa='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ta='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',xa=ee("x",16),wa=ee("check",14),kt="".trim(),Ia="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",ka=Ia.split(";").map(e=>{const[t="",o=""]=e.split(":");return[t,o.split(",")]});function Na(e){return ka.find(([t])=>t===e)?.[1]??[]}const Sa=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function ja(e){return Array.from(String(e??"")).length}function Ue(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Mt(e){const t=Ue(e);if(t.length>254||/\s/.test(t))return!1;const o=t.split("@");if(o.length!==2)return!1;const[a,l]=o;if(!a||!l||a.length>64||!l.includes("."))return!1;const v=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(a),f=l.split(".").every(h=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(h));return v&&f}function dt(e){const t=Ue(e);if(!t)return"";if(t.includes("@"))return Mt(t)?"email":"bad";const o=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(o))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(o)||o.startsWith("+1")&&!/^\+1\d{10}$/.test(o)||o.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(o))return"bad";const a=Sa.find(([l])=>o.startsWith(l));return a&&o.length-a[0].length!==a[1]?"bad":"phone"}function Va(e){const t=Ue(e);if(!t)return"请输入有效的手机号码";const o=dt(t);if(o==="cn"||o==="phone")return"";const a=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(a)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Ha(e){const t=Ue(e);if(!t)return"请输入电子邮箱或手机号码";const o=dt(t);if(o==="email"||o==="cn"||o==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const a=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(a)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Ua(e){const t=Ue(e);if(!t)return"";if(t.includes("@"))return Mt(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const o=t.replace(/[\s\-()]/g,""),a=/^(?:(\+86|0086))?(1\d{10})$/.exec(o);return a?`${a[1]?"+86 ":""}${a[2].slice(0,3)} •••• ${a[2].slice(-4)}`:dt(t)==="phone"?`${o.slice(0,4)} •••• ${o.slice(-4)}`:"••••"}function Wa(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function _a(e){const t=Ue(e),o=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(o)?`${o.slice(0,3)} ${o.slice(3,7)} ${o.slice(7)}`:t}const Za=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],La="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ka(e){if(!e)return"请设置密码";const t=ja(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const o=e.normalize("NFKC"),a=/[A-Za-z]/.test(o),l=/[0-9]/.test(o),v=Array.from(e).some(f=>La.includes(f));return!a||!l||!v?"密码需要包含字母、数字和英文符号":""}function Ga(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${kt?`<a href="${j(kt)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Ya(e){return`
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
              ${`${Et}<span>复制</span>`}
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
  `}function Xa(e,t,o){const a=o.length>1?o.map(l=>`<span class="au-info-l au-info-li">${j(l)}</span>`).join(""):j(o[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${j(e)}" aria-label="${j(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${j(e)}">
        ${ba}
      </button>
      <span id="${j(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${j(t)}" hidden>
        <span class="ws-info-text">${a}</span>
      </span>
    </span>
  `}function Ja(){let e=null,t=null,o=null,a=null;function l(){if(!e||!t||t.hidden)return;if(!document.contains(e)){f(!1);return}const w=e.getBoundingClientRect(),L=t.getBoundingClientRect(),U=12,I=4;let T="top",fe=w.top-L.height-I;fe<U&&(T="bottom",fe=w.bottom+I);let y=w.left+w.width/2-L.width/2;y=Math.max(U,Math.min(y,window.innerWidth-L.width-U)),t.dataset.side=T,t.style.top=`${Math.round(fe)}px`,t.style.left=`${Math.round(y)}px`}function v(){t&&(o&&document.contains(o)?a&&a.parentNode===o?o.insertBefore(t,a):o.appendChild(t):t.parentNode===document.body&&t.remove(),o=null,a=null)}function f(w=!1){const L=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,v()),e=null,t=null,w&&L&&document.contains(L)&&L.focus({preventScroll:!0})}function h(w){const L=w.dataset.infoTrigger;if(!L)return;const U=document.getElementById(L);if(U){if(e===w&&!U.hidden){f(!1);return}f(!1),e=w,t=U,o=U.parentNode,a=U.nextSibling,U.parentNode!==document.body&&document.body.appendChild(U),w.setAttribute("aria-expanded","true"),U.hidden=!1,l()}}function S(w){if(!t||t.hidden)return;const L=w.target;L&&(t.contains(L)||e?.contains(L))||f(!1)}function $(w){w.key==="Escape"&&t&&!t.hidden&&(w.preventDefault(),w.stopPropagation(),f(!0))}function P(){l()}return document.addEventListener("pointerdown",S,!0),document.addEventListener("keydown",$,!0),window.addEventListener("resize",P),window.addEventListener("scroll",P,!0),{bind(w){w.querySelectorAll("[data-info-trigger]").forEach(L=>{L.dataset.infoBound!=="1"&&(L.dataset.infoBound="1",L.addEventListener("click",U=>{U.preventDefault(),h(L)}))})},close:f,isOpen:()=>!!(t&&!t.hidden),destroy(){f(!1),document.removeEventListener("pointerdown",S,!0),document.removeEventListener("keydown",$,!0),window.removeEventListener("resize",P),window.removeEventListener("scroll",P,!0)}}}function Qa(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",o=>{if(t.disabled)return;const a=t.dataset.spaceResize,l=a?document.getElementById(a):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;o.preventDefault();const v=o.clientY,f=l.getBoundingClientRect().height,h=parseFloat(getComputedStyle(l).minHeight)||72;try{t.setPointerCapture(o.pointerId)}catch{}const S=P=>{l.style.height=`${Math.max(h,Math.round(f+P.clientY-v))}px`},$=()=>{t.removeEventListener("pointermove",S),t.removeEventListener("pointerup",$),t.removeEventListener("pointercancel",$)};t.addEventListener("pointermove",S),t.addEventListener("pointerup",$),t.addEventListener("pointercancel",$)}),t.addEventListener("keydown",o=>{if(t.disabled||o.key!=="ArrowUp"&&o.key!=="ArrowDown")return;const a=t.dataset.spaceResize,l=a?document.getElementById(a):null;if(!(l instanceof HTMLTextAreaElement)||l.disabled)return;o.preventDefault();const v=parseFloat(getComputedStyle(l).minHeight)||72,f=Math.max(v,Math.round(l.getBoundingClientRect().height+(o.key==="ArrowDown"?16:-16)));l.style.height=`${f}px`}))})}function en(e){const t=e.querySelector(".au-split"),o=e.querySelector(".au-left");if(!t||!o)return()=>{};const a=()=>{const f=o.scrollHeight-o.clientHeight-o.scrollTop;t.classList.toggle("has-scroll-more",f>6)};o.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);const l=typeof ResizeObserver<"u"?new ResizeObserver(a):null;if(l){l.observe(o);const f=o.querySelector(".au-center");f&&l.observe(f)}a();const v=window.requestAnimationFrame(a);return()=>{window.cancelAnimationFrame(v),o.removeEventListener("scroll",a),window.removeEventListener("resize",a),l?.disconnect()}}function tn(e,t="support@pacom.cn"){const o=e.querySelector('[data-act="copy-support"]');if(!o)return()=>{};let a=null;const l=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),o.classList.add("is-copied"),o.innerHTML=`${wa}<span>已复制</span>`,a!==null&&window.clearTimeout(a),a=window.setTimeout(()=>{a=null,document.contains(o)&&(o.classList.remove("is-copied"),o.innerHTML=`${Et}<span>复制</span>`)},1800)};return o.addEventListener("click",l),()=>{o.removeEventListener("click",l),a!==null&&(window.clearTimeout(a),a=null)}}function an(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',o=a=>{if(a.key!=="Tab")return;const l=Array.from(e.querySelectorAll(t)).filter(S=>!S.closest("[hidden]")&&S.offsetParent!==null);if(l.length===0){a.preventDefault(),e.focus();return}const v=l[0],f=l[l.length-1],h=document.activeElement;a.shiftKey?(!h||h===v||!e.contains(h))&&(a.preventDefault(),f.focus()):(!h||h===f||!e.contains(h))&&(a.preventDefault(),v.focus())};return e.addEventListener("keydown",o),()=>{e.removeEventListener("keydown",o)}}export{Ra as A,Ba as B,Ka as C,Va as D,qa as E,Ya as F,xa as G,Xa as H,Pa as I,Za as J,Wa as K,wa as L,Et as M,_a as N,Ta as O,Fa as P,Mt as Q,ja as R,Da as S,kt as T,Na as U,Oa as V,ea as W,ka as X,Qa as Y,Ze as a,ee as b,Zt as c,ct as d,Kt as e,at as f,_e as g,j as h,jt as i,St as j,ua as k,it as l,Ca as m,za as n,Aa as o,Ja as p,Ga as q,Ma as r,bt as s,Ue as t,en as u,dt as v,an as w,tn as x,Ha as y,Ua as z};
