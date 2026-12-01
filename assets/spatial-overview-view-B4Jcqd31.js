import{n as Gt,d as Yt,f as Xt}from"./contracts-C5-AyxBQ.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const v of s)if(v.type==="childList")for(const u of v.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(s){const v={};return s.integrity&&(v.integrity=s.integrity),s.referrerPolicy&&(v.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?v.credentials="include":s.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function a(s){if(s.ep)return;s.ep=!0;const v=n(s);fetch(s.href,v)}})();let lt;function Ra(e){lt=e}const Oe={get persistent(){return lt?.persistent??globalThis.localStorage},get tab(){return lt?.tab??globalThis.sessionStorage}};function Pa(e){const t=e.filter(n=>n.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Jt(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,n=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",a=e instanceof Error?e.message:String(e),s=a.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||a;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:n.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(a)?"forbidden":"error",detail:s}}function tt(e,t,n){const a=n.allowedZoneIds?.length?new Set(n.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||a&&(!s.logicalZoneId||!a.has(s.logicalZoneId))))}function Qt(e,t,n,a,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const v=!!t.allowedZoneIds?.length,u=new Set(tt(n,e,t).map(w=>w.id)),h=a.filter(w=>w.floorId===e&&(!v||u.has(w.deviceId))),L=new Set(h.map(w=>w.id));return{alarms:h,orders:s.filter(w=>w.floorId===e&&(!v||(w.deviceId?u.has(w.deviceId):!!(w.alarmId&&L.has(w.alarmId)))))}}function dt(e,t){const n=e.projects.filter(w=>t.allowedProjectIds.includes(w.id)),a=new Set(n.map(w=>w.id)),s=e.buildings.filter(w=>a.has(w.projectId)&&t.allowedBuildingIds.includes(w.id)),v=new Set(s.map(w=>w.id)),u=e.floors.filter(w=>v.has(w.buildingId)&&t.allowedFloorIds.includes(w.id)),h=new Set(u.map(w=>w.id)),L=e.zones.filter(w=>h.has(w.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(w.id)));return{projects:n,buildings:s,floors:u,zones:L}}const ea={"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function ta(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function J(e,t=16,n=""){const a=ta(t);return`<svg${n?` class="${n}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${ea[e]}</svg>`}const pt="pacom.web.spaceScope.v1";function aa(){try{if(Oe.tab){const e=Oe.tab.getItem(pt);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let nt;function ut(){return nt??=aa()}function ct(e){nt=e;try{Oe.tab&&Oe.tab.setItem(pt,JSON.stringify(e))}catch{}return nt}function Ta(){nt={level:"all-projects"};try{Oe.tab&&Oe.tab.removeItem(pt)}catch{}}function ie(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function $t(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const a=Number(n[1]);return t.startsWith("B")?-Math.abs(a):a}function na(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function oa(e,t,n){return n==="project"?e.level==="all-projects"?{level:"project",projectId:t.projects[0]?.id??""}:{level:"project",projectId:e.projectId}:n==="building"&&e.level==="floor"?{level:"building",projectId:e.projectId,buildingId:e.buildingId}:e}function ot(e){const{session:t,isOpen:n,searchKeyword:a}=e,s=dt(e.tree,t.scope),v=e.placement==="content",u=v?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>';if(s.projects.length===0)return`${u}<div class="pacom-path-wrap"><span class="pacom-path-trigger is-static"><span class="pacom-path-muted">暂无项目</span></span></div>`;const h=e.maxGranularity??"floor",L=new Set(e.alarmFloorIds),w=t.scope.allowedZoneIds?.length?t.scope.allowedZoneIds:null,P=$=>t.scope.allowedFloorIds.includes($),x=s.floors.filter($=>P($.id)),k=w||s.projects.length<=1&&s.buildings.length<=1&&x.length<=1?"floors-only":s.projects.length>1?"multi-project":s.buildings.length>1?"single-project-multi-building":"single-building",H=k==="multi-project"&&h!=="project",I=s.projects.length>0,D=k!=="floors-only"&&h!=="project",fe=h==="project"&&s.projects.length<=1||k==="floors-only"&&x.length===0,y=oa(e.scope??ut(),s,h),ye=y.level==="all-projects"?null:s.projects.find($=>$.id===y.projectId)??s.projects[0],G=y.level==="building"||y.level==="floor"?s.buildings.find($=>$.id===y.buildingId):null,le=y.level==="floor"?s.floors.find($=>$.id===y.floorId):null,W=[];if(y.level==="all-projects")W.push(`全部项目（${s.projects.length}）`);else if(y.level==="project")W.push(ie(ye?.name??"请选择项目"));else if(y.level==="building")ye&&W.push(`<span class="pacom-path-muted">${ie(ye.name)}</span>`),W.push(ie(G?.name??"请选择楼宇"));else{ye&&k!=="floors-only"&&W.push(`<span class="pacom-path-muted">${ie(ye.name)}</span>`),G&&D&&W.push(`<span class="pacom-path-muted">${ie(G.name)}</span>`);const $=!D&&G?`${G.name} ${le?.name??"请选择楼层"}`:le?.name??"请选择楼层";W.push(ie($))}const Ce='<span class="pacom-path-muted" style="margin:0 3px;">｜</span>',$e=[ye?.name,G?.name,le?.name].filter(Boolean).join(" / ")||"全部项目",xe=fe?`<span class="pacom-path-trigger is-static" tabindex="-1" title="${ie($e)}"><span>${W.join(Ce)}</span></span>`:`<button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${n}" aria-haspopup="dialog" aria-label="查看范围，${ie($e)}" title="${ie($e)}">
        <span>${W.join(Ce)}</span>
        <span style="display:inline-flex; color:var(--pacom-text-secondary);">${J("chevron-down",v?16:12)}</span>
      </button>`;if(!n||fe)return`${u}<div class="pacom-path-wrap">${xe}</div>`;const V=a.trim().toLowerCase(),_=y.level==="all-projects"?s.projects[0]?.id??"":y.projectId,ce=y.level==="building"||y.level==="floor"?y.buildingId:s.buildings.find($=>$.projectId===_)?.id??"",Z=$=>s.projects.find(T=>T.id===$)?.name??"",Y=$=>{const T=s.buildings.find(re=>re.id===$);return T?`${Z(T.projectId)} / ${T.name}`:""},ge=s.projects.filter($=>!V||$.name.toLowerCase().includes(V)),ne=s.buildings.filter($=>V?Y($.id).toLowerCase().includes(V):$.projectId===_),je=s.floors.filter($=>V?`${Y($.buildingId)} / ${$.name}`.toLowerCase().includes(V):$.buildingId===ce).sort(($,T)=>$t(T.name)-$t($.name)),Le=h==="project"||s.projects.length>1,X=h!=="project"&&I,Ee=h==="floor";return`
    ${u}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      ${xe}
      <div class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="全局空间切换" data-role="global-space-pop">
        <div class="pacom-space-pop-head">
          ${J("search",14)}
          <input type="text" name="globalSpaceSearch" data-global-space-search placeholder="检索园区、楼宇或楼层…" value="${ie(a)}" aria-label="检索空间" />
          <button type="button" class="pacom-drawer-close" style="width:24px; height:24px;" data-global-space-toggle="1" aria-label="关闭">${J("x",14)}</button>
        </div>
        <div class="pacom-space-pop-cols">
          ${Le?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">项目 / 园区</div>
                ${H?`<button type="button" class="pacom-space-pop-item ${y.level==="all-projects"?"is-active":""}" data-global-space-pick="all">
                        <span>全部项目（${s.projects.length}）</span>
                        ${y.level==="all-projects"?J("check",14):""}
                      </button>`:""}
                ${ge.map($=>{const T=y.level==="project"&&y.projectId===$.id;return`<button type="button" class="pacom-space-pop-item ${T?"is-active":""}" data-global-space-pick="project:${ie($.id)}">
                      <span>${ie($.name)}</span>
                      ${T?J("check",14):J("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${X?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${ie(s.projects.find($=>$.id===_)?.name??"园区")} ｜ 楼宇</div>
                <button type="button" class="pacom-space-pop-item ${y.level==="project"?"is-active":""}" data-global-space-pick="project:${ie(_)}">
                  <span>整个项目</span>
                  ${y.level==="project"?J("check",14):""}
                </button>
                ${ne.map($=>{const T=y.level==="building"&&y.buildingId===$.id;return`<button type="button" class="pacom-space-pop-item ${T?"is-active":""}" data-global-space-pick="building:${ie($.projectId)}:${ie($.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${ie(V?Y($.id):$.name)}</span>
                        ${x.some(re=>re.buildingId===$.id&&L.has(re.id))?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      ${T?J("check",14):J("chevron-right",12)}
                    </button>`}).join("")}
              </div>`:""}
          ${Ee?`
              <div class="pacom-space-pop-col">
                <div class="pacom-space-pop-label">${ie(s.buildings.find($=>$.id===ce)?.name??"楼宇")} ｜ 楼层</div>
                ${D&&ce?`<button type="button" class="pacom-space-pop-item ${y.level==="building"&&y.buildingId===ce?"is-active":""}" data-global-space-pick="building:${ie(_)}:${ie(ce)}">
                        <span>整栋</span>
                        ${y.level==="building"&&y.buildingId===ce?J("check",14):""}
                      </button>`:""}
                ${je.map($=>{const T=P($.id),re=y.level==="floor"&&y.floorId===$.id,oe=L.has($.id);return`<button type="button" class="pacom-space-pop-item ${re?"is-active":""}" ${T?"":"disabled"} aria-current="${re}" data-global-space-pick="floor:${ie(s.buildings.find(q=>q.id===$.buildingId)?.projectId)}:${ie($.buildingId)}:${ie($.id)}">
                      <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${ie(V?`${Y($.buildingId)} / ${$.name}`:$.name)}</span>
                        ${oe?'<span class="pacom-elev-dot"></span>':""}
                      </span>
                      <span class="pacom-row-sub" style="font-size:11px;">${re?J("check",14):T?$.plan?"2D":"待部署":"未授权"}</span>
                    </button>`}).join("")}
              </div>`:""}
        </div>
      </div>
    </div>
  `}function At(e,t){e.querySelectorAll("[data-global-space-toggle]").forEach(s=>{s.addEventListener("click",v=>{v.stopPropagation(),t.onToggle()})});const n=e.querySelector("[data-global-space-search]"),a=e.querySelector('[data-role="global-space-pop"]');a?.addEventListener("keydown",s=>{if(s.key==="Escape"){s.preventDefault(),s.stopPropagation(),t.onToggle(),e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0});return}if(!["ArrowDown","ArrowUp","Home","End"].includes(s.key)||s.target===n&&(s.key==="Home"||s.key==="End"))return;const v=Array.from(a.querySelectorAll("[data-global-space-pick]:not(:disabled)"));if(!v.length)return;s.preventDefault();const u=v.indexOf(document.activeElement);let h=Math.min(u+1,v.length-1);s.key==="ArrowUp"&&(h=u<0?v.length-1:Math.max(0,u-1)),s.key==="Home"&&(h=0),s.key==="End"&&(h=v.length-1),v[h]?.focus()}),n?.addEventListener("input",s=>{t.onSearch(s.currentTarget.value)}),e.querySelectorAll("[data-global-space-pick]").forEach(s=>{s.addEventListener("click",v=>{v.stopPropagation();const u=s.dataset.globalSpacePick;if(!u)return;const h=ct(na(u));t.onPick(h)})})}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(a=>a.tHead);if(!t.length)return;const n=()=>{this.wide=[];for(const a of t){const s=a.parentElement,v=a.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=v?"wide":"fit",v){const u=a.closest(".pacom-subnav-main"),h=u&&getComputedStyle(u).overflowY==="auto"?u:e;this.wide.push({table:a,pane:h})}else a.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(n);for(const a of t)this.resize.observe(a),this.resize.observe(a.parentElement);this.resize.observe(e),n(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:n}of this.wide){const a=t.getBoundingClientRect(),s=t.tHead,v=Math.max(e,n.getBoundingClientRect().top+n.clientTop),u=Math.max(0,Math.min(v-a.top,a.height-s.offsetHeight));s.style.setProperty("--table-head-shift",u+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const xt=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function wt(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function sa(e,t){if(!e||e.dataset.scrollKey!==t)return;const n=e.scrollTop,a=new Map;for(const s of e.querySelectorAll(xt))(s.scrollLeft||s.scrollTop)&&a.set(wt(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const v of s.querySelectorAll(xt)){const u=a.get(wt(v));u&&v.scrollTo(u)}s.scrollTop=n}}const ia={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ze(e,t,n){const a=ia[t],s=JSON.stringify(n.scrollContext??[]),v=sa(e.querySelector(`#${t}-content`),s),u=document.activeElement,h=u?.closest('[role="tablist"]'),L=h&&e.contains(h)?{label:h.getAttribute("aria-label"),index:[...h.querySelectorAll(Ct)].indexOf(u)}:void 0,w=u?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(u),P=t==="deployment"?"部署正文":a+"正文";e.innerHTML=`
    <div class="pacom-shell pacom-workspace${t==="deployment"?" dep-workspace-shell":""}">
      <div class="pacom-unified-sheet ${n.menu?"pacom-sheet-with-menu":"pacom-sheet-page"}">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <h1 class="pacom-title">${a}</h1>
            <div class="pacom-header-meta">${n.status??""}</div>
          </div>
        </header>
        ${n.menu??""}
        <pacom-workspace-body class="pacom-workspace-bounds">
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${P}">
            ${n.menu?n.body:`<div class="pacom-page-layout">${n.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${n.dock??""}
      </div>
    </div>
    ${n.dialogs??""}`;const x=e.querySelector(`#${t}-content`);x&&(x.dataset.scrollKey=s,v?.(x)),la(e,L);const k=e.querySelector(".pacom-unified-rail"),H=k?.querySelector('[aria-current="true"]');k&&H&&(w&&H.focus({preventScroll:!0}),rt(k,H)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function rt(e,t){if(e.scrollWidth<=e.clientWidth)return;const n=e.getBoundingClientRect(),a=t.getBoundingClientRect();a.left<n.left?e.scrollLeft+=a.left-n.left:a.right>n.right&&(e.scrollLeft+=a.right-n.right)}const Ct='button[role="tab"]:not(:disabled)';function la(e,t){for(const n of e.querySelectorAll('[role="tablist"]')){const a=[...n.querySelectorAll(Ct)],s=L=>a.forEach(w=>{w.tabIndex=w===L?0:-1}),v=a.find(L=>L.getAttribute("aria-selected")==="true")??a[0],u=t&&t.index>=0&&t.label===n.getAttribute("aria-label"),h=u&&a[t.index]||v;s(h),h&&(u&&h.focus({preventScroll:!0}),rt(n,h)),n.addEventListener("focusout",L=>{(!(L.relatedTarget instanceof Node)||!n.contains(L.relatedTarget))&&s(v)}),n.addEventListener("keydown",L=>{const w=a.indexOf(L.target);if(w<0||L.altKey||L.ctrlKey||L.metaKey)return;let P;switch(L.key){case"ArrowLeft":P=(w+a.length-1)%a.length;break;case"ArrowRight":P=(w+1)%a.length;break;case"Home":P=0;break;case"End":P=a.length-1;break;default:return}L.preventDefault(),s(a[P]);const x=a[P];x&&(x.focus({preventScroll:!0}),rt(n,x))})}}function j(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const ca=J("chevron-down",12),et=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],ra={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-accent-solid)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-brand)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-status-online)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-text-muted)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-status-online)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-accent-solid)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-brand)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-accent-solid)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-brand)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-status-online)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-accent-solid)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-accent-solid)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-brand)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-text-muted)"}]}},da=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-accent-solid)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-status-online)"}],Te=["#0088cc","#2e9461","#d97706","#6d4aff","#c2410c","#202a44"];function pa(e,t){const n=Number(String(e).replaceAll(",","")),a=t??"";return Number.isFinite(n)?a==="kWh"&&Math.abs(n)>=1e4?{value:(n/1e3).toFixed(1),unit:"MWh",title:`精确值：${n.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(n)?n.toLocaleString("en-US"):n.toLocaleString("en-US",{maximumFractionDigits:1}),unit:a,title:`${n.toLocaleString("en-US")} ${a}`.trim()}:{value:e,unit:a,title:`${e} ${a}`.trim()}}function ua(e,t){const n=Math.max(...e.series.map(k=>Math.max(k.value,k.baseline??0)),1),a=46,s=34,v=36,u=Math.max(e.series.length*(a+s)+v*2,620),h=228,L=184,w=132,P=[0,.25,.5,.75,1].map(k=>{const H=Math.round(L-k*w);return`<line x1="${v-8}" y1="${H}" x2="${u-18}" y2="${H}" stroke="oklch(85.12% 0 107 / 0.55)" stroke-dasharray="${k===0?"0":"3 3"}" />`}).join(""),x=e.series.map((k,H)=>{const I=v+H*(a+s),D=Math.max(0,Math.round(k.value/n*w)),fe=L-D,y=typeof k.baseline=="number"&&k.value>k.baseline*1.08,ye=y?`<rect x="${I-8}" y="34" width="${a+16}" height="${L-34}" rx="8" fill="oklch(58.53% 0.2203 26.56 / 0.09)" />`:"",G=typeof k.baseline=="number"?`<line x1="${I-5}" y1="${Math.round(L-k.baseline/n*w)}" x2="${I+a+5}" y2="${Math.round(L-k.baseline/n*w)}" stroke="var(--pacom-brand)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",le=t&&(y||H===1)?`<g><title>${y?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${I+a/2}" cy="18" r="7" fill="${y?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${I+a/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="#fff">${y?"!":"S"}</text></g>`:"",W=k.value>=1e4?`${(k.value/1e3).toFixed(1)}k`:k.value.toLocaleString("en-US");return`
        ${ye}
        ${G}
        ${le}
        <g>
          <title>${j(k.label)}：实测 ${k.value.toLocaleString("en-US")} ${j(e.unit)}${k.baseline!==void 0?` / 基线 ${k.baseline.toLocaleString("en-US")} ${j(e.unit)}`:""}</title>
          <rect x="${I}" y="${fe}" width="${a}" height="${D}" rx="7" fill="${y?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${I+a/2}" y="${fe-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${W}</text>
        <text x="${I+a/2}" y="${L+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${j(k.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${u} ${h}" style="width:100%; height:232px; display:block;" role="img" aria-label="${j(e.category)} 趋势图">
      ${P}
      ${x}
    </svg>
  `}function ma(e,t){const n=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:n?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:n,colorIdx:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:n?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:n,colorIdx:t+1},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:n?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:n,colorIdx:t+2}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:n,colorIdx:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:n,colorIdx:t+1}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:n,colorIdx:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:n,colorIdx:t+1},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:n,colorIdx:t+2}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:n,colorIdx:t}]}function fa(e){const t=e.points.filter(h=>typeof h=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const n=Math.min(...t),a=Math.max(...t),s=t.reduce((h,L)=>h+L,0)/t.length,v=e.points[e.points.length-1],u=h=>Math.abs(h)<100&&!Number.isInteger(h)?h.toFixed(1):Math.round(h).toString();return{min:u(n),avg:s.toFixed(Math.abs(s)<100?1:0),max:u(a),curr:typeof v=="number"?u(v):"离线"}}function ga(e,t,n){const a=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(u,h)=>{const fe=[];for(const V of u)for(const _ of V.points)typeof _=="number"&&fe.push(_);const y=fe.length?Math.min(...fe)*.92:0,ye=fe.length?Math.max(...fe)*1.08:100,G=Math.max(ye-y,1),le=[0,.5,1].map(V=>{const _=Math.round(26+106*(1-V)),ce=(y+G*V).toFixed(G<15?1:0);return`
          <line x1="44" y1="${_}" x2="662" y2="${_}" stroke="oklch(85.12% 0 107 / 0.5)" stroke-dasharray="${V===0?"0":"3 3"}" />
          <text x="38" y="${_+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ce}</text>
        `}).join(""),W=a.map((V,_)=>`<text x="${44+_/(a.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${V}</text>`).join(""),Ce=u.map((V,_)=>{const ce=Te[(V.colorIdx+_)%Te.length],Z=V.points,Y=[];let ge=44,ne=26+106/2,je=!1;Z.forEach((X,Ee)=>{const $=44+Ee/(Z.length-1)*618;if(typeof X=="number"){const T=26+106*(1-(X-y)/G);Y.push(`${$.toFixed(1)},${T.toFixed(1)}`),ge=$,ne=T}else je=!0});const Le=n?Z.map((X,Ee)=>{if(typeof X!="number")return null;const $=44+Ee/(Z.length-1)*618,re=26+106*(1-(X*.96-y)/G);return`${$.toFixed(1)},${re.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Le?`<polyline fill="none" stroke="${ce}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Le}" />`:""}
          ${Y.length?`<polyline fill="none" stroke="${ce}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Y.join(" ")}" />`:""}
          ${je?`<line x1="${ge.toFixed(1)}" y1="${ne.toFixed(1)}" x2="662" y2="${ne.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${ne-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),$e=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-accent-solid)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="#fff">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="#fff">!</text></g>
    `,xe=u.map((V,_)=>{const ce=Te[(V.colorIdx+_)%Te.length],Z=fa(V);return`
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
            ${u.map((V,_)=>`<span style="display:inline-flex; align-items:center; gap:5px;"><span style="width:8px; height:8px; border-radius:50%; background:${Te[(V.colorIdx+_)%Te.length]};"></span>${j(V.deviceName)}｜${j(V.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${le}
          ${W}
          ${$e}
          ${Ce}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${j(h)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${xe}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const v=new Map;for(const u of e){const h=v.get(u.unit)??[];h.push(u),v.set(u.unit,h)}return Array.from(v.entries()).map(([u,h])=>s(h,`按单位分组泳道（${u}）`)).join("")}function va(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].join(","),...e.series.map(v=>[v.label,String(v.value),v.baseline!==void 0?String(v.baseline):""].join(","))],n=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(a)}function ha(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],n=["时间",...e.map(h=>`${h.deviceName}｜${h.label}(${h.unit})`)].join(","),a=t.map((h,L)=>[h,...e.map(w=>String(w.points[L]??"No Data"))].join(",")),s=new Blob([`\uFEFF${[n,...a].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),v=URL.createObjectURL(s),u=document.createElement("a");u.href=v,u.download="pacom-timeseries-export.csv",u.click(),URL.revokeObjectURL(v)}async function Oa(e,t,n){const a=new URLSearchParams(window.location.hash.split("?")[1]??""),s=a.get("tab"),v=a.get("cat"),u=a.get("device"),h=a.get("points"),L=a.get("mode"),w=a.get("interval");let P=s==="timeseries"?"timeseries":v&&et.some(ee=>ee.id===v)?v:"energy",x="7d",k="2026-11-16",H="2026-11-23";const I=await t.getSpatialTree(),D=dt(I,n.scope),fe=!!n.scope.allowedZoneIds?.length,y=t.mode!=="demo";function ye(ee){if(D.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};const B=D.floors[0],z=B?D.buildings.find(R=>R.id===B.buildingId):D.buildings[0],N=z?D.projects.find(R=>R.id===z.projectId):D.projects[0],pe=()=>B&&z&&N?{scope:{level:"floor",projectId:N.id,buildingId:z.id,floorId:B.id},scopeId:B.id,scopeLabel:`${N.name} / ${z.name} / ${B.name}`,floorIds:[B.id]}:z&&N?{scope:{level:"building",projectId:N.id,buildingId:z.id},scopeId:z.id,scopeLabel:`${N.name} / ${z.name}`,floorIds:[]}:{scope:{level:"project",projectId:N.id},scopeId:N.id,scopeLabel:N.name,floorIds:[]};if(ee.level==="floor"){const R=D.floors.find(ue=>ue.id===ee.floorId);if(R){const ue=D.buildings.find(U=>U.id===R.buildingId),ae=ue?D.projects.find(U=>U.id===ue.projectId):void 0;return{scope:{level:"floor",projectId:ae?.id??ee.projectId,buildingId:ue?.id??ee.buildingId,floorId:R.id},scopeId:R.id,scopeLabel:[ae?.name,ue?.name,R.name].filter(Boolean).join(" / "),floorIds:[R.id]}}return pe()}if(fe)return pe();if(ee.level==="building"){const R=D.buildings.find(ue=>ue.id===ee.buildingId);if(R){const ue=D.projects.find(ae=>ae.id===R.projectId);return{scope:{level:"building",projectId:ue?.id??ee.projectId,buildingId:R.id},scopeId:R.id,scopeLabel:[ue?.name,`${R.name}（整栋）`].filter(Boolean).join(" / "),floorIds:D.floors.filter(ae=>ae.buildingId===R.id).map(ae=>ae.id)}}return pe()}if(ee.level==="project"){const R=D.projects.find(ue=>ue.id===ee.projectId);if(R){const ue=new Set(D.buildings.filter(ae=>ae.projectId===R.id).map(ae=>ae.id));return{scope:{level:"project",projectId:R.id},scopeId:R.id,scopeLabel:`${R.name}（全园区）`,floorIds:D.floors.filter(ae=>ue.has(ae.buildingId)).map(ae=>ae.id)}}return pe()}const C=D.projects[0],Ne=new Set(D.buildings.filter(R=>R.projectId===C.id).map(R=>R.id));return{scope:{level:"project",projectId:C.id},scopeId:C.id,scopeLabel:`${C.name}（全园区）`,floorIds:D.floors.filter(R=>Ne.has(R.buildingId)).map(R=>R.id)}}const G=ye(ut());let le=G.scope,W=!1,Ce="",$e=G.scopeId,xe=G.scopeLabel,V=G.floorIds,_="chart",ce=!y,Z="breakdown",Y=!1,ge=null,ne=null,je=0,Le=0,X=!1,Ee="",$=[];const T=new Map;let re=[];const oe=new Set,q=new Set;let Q=[];function qe(ee){if(T.clear(),re=[],y){oe.clear(),q.clear(),Q=[];return}$.forEach((z,N)=>{const pe=ma(z,N);T.set(z.id,pe),re.push(...pe)}),oe.clear(),q.clear();const B=[];if(ee&&h?h.split(",").forEach(z=>{re.some(N=>N.id===z)&&B.push(z)}):ee&&u&&T.has(u)&&(T.get(u)??[]).slice(0,2).forEach(z=>B.push(z.id)),!B.length){const z=$.find(C=>C.category==="hvac"),N=$.find(C=>C.category==="sensor"),pe=$.find(C=>C.category==="lighting");z&&(T.get(z.id)??[]).slice(0,2).forEach(C=>B.push(C.id)),N&&(T.get(N.id)??[]).slice(0,1).forEach(C=>B.push(C.id)),pe&&(T.get(pe.id)??[]).slice(0,1).forEach(C=>B.push(C.id)),B.length||re.slice(0,3).forEach(C=>B.push(C.id))}B.forEach(z=>oe.add(z)),$.filter((z,N)=>N<2||(T.get(z.id)??[]).some(pe=>oe.has(pe.id))).forEach(z=>q.add(z.id)),Q=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:re.filter(z=>z.pointKey==="temp"||z.pointKey==="setpoint"||z.pointKey==="co2").slice(0,4).map(z=>z.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:re.filter(z=>z.pointKey==="dimming"||z.pointKey==="power").slice(0,4).map(z=>z.id),mode:"grouped",interval:"15m"}]}async function De(ee){const B=++Le,z=[...V],N=await Promise.all(z.map(pe=>t.getFloorDevices(pe).catch(()=>[])));B===Le&&($=N.flat(),qe(ee))}await De(!0);let ke=L==="shared"||L==="grouped"?L:"grouped",de=w==="15m"||w==="1h"||w==="1d"?w:"1h",ve=!1,Me="";function Re(){return x==="custom"&&!y?"30d":x==="custom"?"7d":x}async function he(){const ee=++je,B=$e,z=xe;if(!B){ge=null,ne=null,X=!1,Ee="",te();return}const N=P==="timeseries"?"energy":P,pe=Re();X=!0,Ee="",te();try{const C=await t.getAnalysisReport(N,pe,B);if(ee!==je)return;if(C?.scopeId!==B||C.category!==N||C.range!==pe)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");ge=C,ne={scopeId:B,scopeLabel:z,category:N,range:pe},X=!1,te()}catch(C){if(ee!==je)return;ge=null,ne=null,X=!1,Ee=C instanceof Error?C.message:String(C),te()}}function te(){if(!$e){Ze(e,"analysis",{scrollContext:[P,$e],body:`
          <div class="pacom-workspace-tools">
            ${ot({placement:"content",tree:D,session:n,scope:le,isOpen:W,searchKeyword:Ce})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const ee=P==="timeseries",B=P==="timeseries"?"energy":P,z=Re(),N=!!(!X&&!Ee&&ge&&ne&&ne.scopeId===$e&&ne.category===B&&ne.range===z),pe=et.find(f=>f.id===B)??et[0],C=N?ge:null,Ne=le.level==="floor"?le.floorId:null,R=Ne?D.floors.find(f=>f.id===Ne):D.floors.find(f=>V.includes(f.id)&&!!f.plan?.imageUrl),ue=C?C.zoneBreakdown.filter(f=>f.status==="warning"):[],ae=ra[B],U=C?Math.max(...C.zoneBreakdown.map(f=>f.value),1):1,ze=re.filter(f=>oe.has(f.id)),Ke=ee?!y&&!X&&ze.length>0:N;Ze(e,"analysis",{scrollContext:[P,$e],body:`
          <div class="pacom-workspace-tools">
            ${ot({placement:"content",tree:D,session:n,scope:le,isOpen:W,searchKeyword:Ce})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${x==="today"?"selected":""}>今日</option>
                <option value="7d" ${x==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${x==="30d"?"selected":""}>近 30 天</option>
                ${y?"":`<option value="custom" ${x==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${Ke?"":"disabled"}>导出 CSV</button>
              ${ee?"":`<button class="pacom-btn ${Y?"pacom-btn--primary":""}" data-toggle-canvas="1">${Y?"关闭对照":"空间对照"}</button>`}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${et.map(f=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${P===f.id}" data-cat="${f.id}">${f.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${P==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${x==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${j(k)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${j(H)}" data-custom-end />
                </div>
              </div>`:""}


        ${ee?y?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500;">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${ze.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Q.map(f=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${j(f.id)}">${J("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${j(f.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${$.map(f=>{const F=T.get(f.id)??[],we=q.has(f.id),Fe=F.filter(be=>oe.has(be.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${j(f.id)}" style="cursor:pointer; justify-content:space-between;" title="${j(f.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${we?"0deg":"-90deg"}); opacity:0.65;">${ca}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${j(f.name)}</div>
                                <div class="pacom-row-sub">${F.length} 个测点 ｜ ${f.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Fe>0?`<span class="pacom-badge pacom-badge--accent">${Fe}</span>`:""}
                          </button>
                          ${we?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${F.map(be=>{const Ae=oe.has(be.id),Ge=Te[be.colorIdx%Te.length];return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-radius-sm); cursor:pointer; font-size:12px; background:${Ae?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${j(be.id)}" data-ts-point="${j(be.id)}" ${Ae?"checked":""} />
                                            <span style="width:7px; height:7px; border-radius:50%; background:${Ge};"></span>
                                            <span style="color:var(--pacom-text-primary);">${j(be.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${j(be.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${j(Me)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${J("clock",12)} 排程(S) ｜ ${J("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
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
                      <button class="pacom-tab" aria-selected="${ke==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-selected="${ke==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${ga(ze,ke,ve)}
              </div>
            </div>`:Ee?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${j(Ee)}</div>
              </div>`:C?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${C.kpis.map(f=>{const F=pa(f.value,f.unit);return`
                      <div class="pacom-kpi-cell" title="${j(F.title)}">
                        <span class="pacom-kpi-label">${j(f.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${j(F.value)}</span>
                          ${F.unit?`<span class="pacom-kpi-unit">${j(F.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${j(f.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${j(pe?.label??"趋势")}趋势（${j(C.unit)}）</h2>
                    ${y?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${j(xe)} ｜ 更新于 ${j(C.updatedAt.slice(5,16).replace("T"," "))}</span>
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
                      ${ue.length>0?`关注：${ue.map(f=>j(f.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:y?"":`${j(pe?.desc??"空间运行洞察")} ｜ ${j(ae.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${_==="chart"?C.series.length?ua(C,ce&&!y):"<p>当前期间暂无趋势记录</p>":`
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
                            ${C.series.map(f=>{const F=typeof f.baseline=="number"&&f.value>f.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${j(f.label)}</strong></td>
                                    <td>${f.value.toLocaleString("en-US")}</td>
                                    <td>${f.baseline!==void 0?f.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${f.baseline===void 0?"pacom-badge--neutral":F?"pacom-badge--warning":"pacom-badge--online"}">${f.baseline===void 0?"无基线":F?"超基线":"正常"}</span></td>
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
                          ${C.zoneBreakdown.map(f=>{const F=Math.max(0,Math.round(f.value/U*100));return`
                                <tr>
                                  <td style="font-weight:500;">${j(f.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${F}%; height:100%; border-radius:999px; background:${f.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${f.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${j(f.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${f.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${f.status==="warning"?"偏高关注":"正常"}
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
                    ${Y?R?.plan?.imageUrl?`<img class="pacom-plan-img" src="${j(R.plan.imageUrl)}" alt="${j(R.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':y?`<strong>${j(xe)}</strong><span class="pacom-row-sub">已返回 ${C.series.length} 个统计时段、${C.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(B==="energy"&&Z==="load"?da:ae.items).map(f=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${f.name}</span>
                                <span class="pacom-row-sub">${f.detail} ｜ <strong style="color:var(--pacom-text-primary);">${f.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,f.pct)}%; height:100%; border-radius:999px; background:${f.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${j(xe)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),At(e,{onToggle:()=>{W=!W,te(),W&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:f=>{Ce=f,te();const F=e.querySelector("[data-global-space-search]");F&&(F.focus(),F.setSelectionRange(f.length,f.length))},onPick:f=>{const F=ye(f);le=F.scope,$e=F.scopeId,xe=F.scopeLabel,V=F.floorIds,W=!1,ne=null,De(!1),he()}}),e.querySelectorAll("[data-cat]").forEach(f=>{f.addEventListener("click",()=>{P=f.dataset.cat??"energy",Me="",P==="timeseries"?te():he()})}),e.querySelector("[data-range-select]")?.addEventListener("change",f=>{x=f.currentTarget.value??"7d",he()}),e.querySelector("[data-custom-start]")?.addEventListener("change",f=>{k=f.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",f=>{H=f.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(f=>{f.addEventListener("click",()=>{_=f.dataset.chartMode??"chart",te()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ce=!ce,te()}),e.querySelectorAll("[data-energy-right]").forEach(f=>{f.addEventListener("click",()=>{Z=f.dataset.energyRight??"breakdown",te()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{ee?!y&&!X&&ze.length>0&&ha(ze):N&&C&&va(C)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{Y=!Y,te()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(f=>{f.addEventListener("click",()=>{const F=f.dataset.tsExpand;F&&(q.has(F)?q.delete(F):q.add(F),te())})}),e.querySelectorAll("[data-ts-point]").forEach(f=>{f.addEventListener("change",()=>{const F=f.dataset.tsPoint;F&&(f.checked?oe.add(F):oe.delete(F),Me="",te())})}),e.querySelectorAll("[data-ts-mode]").forEach(f=>{f.addEventListener("click",()=>{ke=f.dataset.tsMode??"grouped",te()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",f=>{de=f.currentTarget.value??"1h",te()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{ve=!ve,te()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const F=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(oe).join(","))}&mode=${ke}&interval=${de}`,we=`${window.location.origin}${window.location.pathname}${F}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(we).catch(()=>{}),window.history.replaceState(null,"",F),Me=`已复制分享链接（含 ${oe.size} 个测点、${ke==="grouped"?"按单位分组":"单图叠合"}、${de} 粒度）。`,te()}),e.querySelectorAll("[data-load-fav]").forEach(f=>{f.addEventListener("click",()=>{const F=Q.find(we=>we.id===f.dataset.loadFav);F&&(oe.clear(),F.pointIds.forEach(we=>{oe.add(we);const Fe=we.split(":")[0];Fe&&q.add(Fe)}),ke=F.mode,de=F.interval,Me=`已加载收藏视图「${F.name}」。`,te())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(oe.size===0)return;const f=`自定义对比 #${Q.length+1}（${oe.size} 测点）`;Q.push({id:`fav-${Date.now()}`,name:f,pointIds:Array.from(oe),mode:ke,interval:de}),Me=`已保存当前时序配置为「${f}」。`,te()})}await he()}const Da={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Na=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],zt={"Asia/Shanghai":"北京时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Ha=[...new Set([...Object.keys(zt),...Intl.supportedValuesOf?.("timeZone")??[]])],Va=e=>zt[e]??e;function Ua(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}const Wa=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:#202a44;}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,_a='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Za='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',ba='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',Ka='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Ga='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Ft='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',ya='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',$a='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ya='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Xa='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Ja='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',xa=J("x",16),wa=J("check",14),It="".trim(),Ia="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",ka=Ia.split(";").map(e=>{const[t="",n=""]=e.split(":");return[t,n.split(",")]});function Qa(e){return ka.find(([t])=>t===e)?.[1]??[]}const Sa=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function ja(e){return Array.from(String(e??"")).length}function We(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function qt(e){const t=We(e);if(t.length>254||/\s/.test(t))return!1;const n=t.split("@");if(n.length!==2)return!1;const[a,s]=n;if(!a||!s||a.length>64||!s.includes("."))return!1;const v=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(a),u=s.split(".").every(h=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(h));return v&&u}function mt(e){const t=We(e);if(!t)return"";if(t.includes("@"))return qt(t)?"email":"bad";const n=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(n))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(n)||n.startsWith("+1")&&!/^\+1\d{10}$/.test(n)||n.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(n))return"bad";const a=Sa.find(([s])=>n.startsWith(s));return a&&n.length-a[0].length!==a[1]?"bad":"phone"}function en(e){const t=We(e);if(!t)return"请输入有效的手机号码";const n=mt(t);if(n==="cn"||n==="phone")return"";const a=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(a)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function tn(e){const t=We(e);if(!t)return"请输入电子邮箱或手机号码";const n=mt(t);if(n==="email"||n==="cn"||n==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const a=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(a)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function an(e){const t=We(e);if(!t)return"";if(t.includes("@"))return qt(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const n=t.replace(/[\s\-()]/g,""),a=/^(?:(\+86|0086))?(1\d{10})$/.exec(n);return a?`${a[1]?"+86 ":""}${a[2].slice(0,3)} •••• ${a[2].slice(-4)}`:mt(t)==="phone"?`${n.slice(0,4)} •••• ${n.slice(-4)}`:"••••"}function nn(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function on(e){const t=We(e),n=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(n)?`${n.slice(0,3)} ${n.slice(3,7)} ${n.slice(7)}`:t}const sn=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],La="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function ln(e){if(!e)return"请设置密码";const t=ja(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const n=e.normalize("NFKC"),a=/[A-Za-z]/.test(n),s=/[0-9]/.test(n),v=Array.from(e).some(u=>La.includes(u));return!a||!s||!v?"密码需要包含字母、数字和英文符号":""}function cn(){return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${It?`<a href="${j(It)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function rn(e){return`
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
              ${`${Ft}<span>复制</span>`}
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
  `}function dn(e,t,n){const a=n.length>1?n.map(s=>`<span class="au-info-l au-info-li">${j(s)}</span>`).join(""):j(n[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-trigger="${j(e)}" aria-label="${j(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${j(e)}">
        ${ba}
      </button>
      <span id="${j(e)}" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${j(t)}" hidden>
        <span class="ws-info-text">${a}</span>
      </span>
    </span>
  `}function pn(){let e=null,t=null,n=null,a=null;function s(){if(!e||!t||t.hidden)return;if(!document.contains(e)){u(!1);return}const x=e.getBoundingClientRect(),k=t.getBoundingClientRect(),H=12,I=4;let D="top",fe=x.top-k.height-I;fe<H&&(D="bottom",fe=x.bottom+I);let y=x.left+x.width/2-k.width/2;y=Math.max(H,Math.min(y,window.innerWidth-k.width-H)),t.dataset.side=D,t.style.top=`${Math.round(fe)}px`,t.style.left=`${Math.round(y)}px`}function v(){t&&(n&&document.contains(n)?a&&a.parentNode===n?n.insertBefore(t,a):n.appendChild(t):t.parentNode===document.body&&t.remove(),n=null,a=null)}function u(x=!1){const k=e;e&&e.setAttribute("aria-expanded","false"),t&&(t.hidden=!0,v()),e=null,t=null,x&&k&&document.contains(k)&&k.focus({preventScroll:!0})}function h(x){const k=x.dataset.infoTrigger;if(!k)return;const H=document.getElementById(k);if(H){if(e===x&&!H.hidden){u(!1);return}u(!1),e=x,t=H,n=H.parentNode,a=H.nextSibling,H.parentNode!==document.body&&document.body.appendChild(H),x.setAttribute("aria-expanded","true"),H.hidden=!1,s()}}function L(x){if(!t||t.hidden)return;const k=x.target;k&&(t.contains(k)||e?.contains(k))||u(!1)}function w(x){x.key==="Escape"&&t&&!t.hidden&&(x.preventDefault(),x.stopPropagation(),u(!0))}function P(){s()}return document.addEventListener("pointerdown",L,!0),document.addEventListener("keydown",w,!0),window.addEventListener("resize",P),window.addEventListener("scroll",P,!0),{bind(x){x.querySelectorAll("[data-info-trigger]").forEach(k=>{k.dataset.infoBound!=="1"&&(k.dataset.infoBound="1",k.addEventListener("click",H=>{H.preventDefault(),h(k)}))})},close:u,isOpen:()=>!!(t&&!t.hidden),destroy(){u(!1),document.removeEventListener("pointerdown",L,!0),document.removeEventListener("keydown",w,!0),window.removeEventListener("resize",P),window.removeEventListener("scroll",P,!0)}}}function un(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",n=>{if(t.disabled)return;const a=t.dataset.spaceResize,s=a?document.getElementById(a):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;n.preventDefault();const v=n.clientY,u=s.getBoundingClientRect().height,h=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(n.pointerId)}catch{}const L=P=>{s.style.height=`${Math.max(h,Math.round(u+P.clientY-v))}px`},w=()=>{t.removeEventListener("pointermove",L),t.removeEventListener("pointerup",w),t.removeEventListener("pointercancel",w)};t.addEventListener("pointermove",L),t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w)}),t.addEventListener("keydown",n=>{if(t.disabled||n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;const a=t.dataset.spaceResize,s=a?document.getElementById(a):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;n.preventDefault();const v=parseFloat(getComputedStyle(s).minHeight)||72,u=Math.max(v,Math.round(s.getBoundingClientRect().height+(n.key==="ArrowDown"?16:-16)));s.style.height=`${u}px`}))})}function mn(e){const t=e.querySelector(".au-split"),n=e.querySelector(".au-left");if(!t||!n)return()=>{};const a=()=>{const u=n.scrollHeight-n.clientHeight-n.scrollTop;t.classList.toggle("has-scroll-more",u>6)};n.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);const s=typeof ResizeObserver<"u"?new ResizeObserver(a):null;if(s){s.observe(n);const u=n.querySelector(".au-center");u&&s.observe(u)}a();const v=window.requestAnimationFrame(a);return()=>{window.cancelAnimationFrame(v),n.removeEventListener("scroll",a),window.removeEventListener("resize",a),s?.disconnect()}}function fn(e,t="support@pacom.cn"){const n=e.querySelector('[data-act="copy-support"]');if(!n)return()=>{};let a=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),n.classList.add("is-copied"),n.innerHTML=`${wa}<span>已复制</span>`,a!==null&&window.clearTimeout(a),a=window.setTimeout(()=>{a=null,document.contains(n)&&(n.classList.remove("is-copied"),n.innerHTML=`${Ft}<span>复制</span>`)},1800)};return n.addEventListener("click",s),()=>{n.removeEventListener("click",s),a!==null&&(window.clearTimeout(a),a=null)}}function gn(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',n=a=>{if(a.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(L=>!L.closest("[hidden]")&&L.offsetParent!==null);if(s.length===0){a.preventDefault(),e.focus();return}const v=s[0],u=s[s.length-1],h=document.activeElement;a.shiftKey?(!h||h===v||!e.contains(h))&&(a.preventDefault(),u.focus()):(!h||h===u||!e.contains(h))&&(a.preventDefault(),v.focus())};return e.addEventListener("keydown",n),()=>{e.removeEventListener("keydown",n)}}function Ea(e,t,n="layers",a="deployment"){const s=a==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${J(n,20)}</span>
    <h3>${e?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可添加楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${s}="1">${J("plus",16)} 创建项目</button>`:a==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function kt(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Ma(e,t,n={}){const a=e.managementBoundary,s=[],v=[];a?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Gt(e)?" needs-review":""}" points="${kt(a.vertices)}"><title>${j(a.areaName)}</title></polygon>`);for(const u of t){if(u.floorId!==e.id||!u.outline||u.id===n.omitId)continue;const h=n.selectedId===u.id,L=Yt(u,e),w=n.action==="filter-zone"&&h?"all":u.id,P=n.action?` data-${n.action}="${j(w)}"`:"",x=n.detail?.(u),k=j(u.name+(L?" · 待复核":"")+(x?` · ${x}`:""));if(s.push(`<polygon class="plan-zone-shape${h?" is-selected":""}${L?" needs-review":""}" data-zone-shape="${j(u.id)}" points="${kt(u.outline.vertices)}"${P}><title>${k}</title></polygon>`),n.labels===!1)continue;const H=Xt(u.outline.vertices);if(!H)continue;const I=`left:${H.x*100}%;top:${H.y*100}%`;v.push(P?`<button type="button" class="plan-zone-label" style="${I}"${P} aria-pressed="${h}">${k}</button>`:`<span class="plan-zone-label" style="${I}">${k}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${v.join("")}`}const St="pacom.web.home.list-width",jt=400,Ue=320,Aa=12;function Ca(){let e=jt;try{const n=Oe.persistent.getItem(St),a=Number(n);Number.isFinite(a)&&a>=Ue&&(e=a)}catch{}let t;return{disconnect(){t?.disconnect()},bind(n){t?.disconnect();const a=n.querySelector(".pacom-home-split"),s=a?.querySelector('[role="separator"]');if(!a||!s)return;let v,u=jt,h=e;const L=x=>{h=Math.max(Ue,Math.min(u,Math.round(x))),a.style.setProperty("--home-list-width",h+"px"),s.setAttribute("aria-valuenow",String(h)),s.setAttribute("aria-valuetext",h+" 像素")},w=()=>{const x=a.clientWidth;u=Math.max(Ue,Math.floor(Math.min(x*.7,x-Ue-Aa))),s.setAttribute("aria-valuemin",String(Ue)),s.setAttribute("aria-valuemax",String(u)),L(v?h:e)};function P(){e=h;try{Oe.persistent.setItem(St,String(e))}catch{}}w(),t=new ResizeObserver(w),t.observe(a),s.addEventListener("pointerdown",x=>{x.button!==0||!x.isPrimary||(v={id:x.pointerId,initial:h,offset:x.clientX-a.getBoundingClientRect().left-h},s.setPointerCapture(x.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",x=>{x.pointerId===v?.id&&L(x.clientX-a.getBoundingClientRect().left-v.offset)}),s.addEventListener("pointerup",x=>{x.pointerId===v?.id&&(L(x.clientX-a.getBoundingClientRect().left-v.offset),h!==v.initial&&P(),v=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{v=void 0,s.classList.remove("is-dragging"),L(e)}),s.addEventListener("keydown",x=>{if(x.altKey||x.ctrlKey||x.metaKey)return;const k=x.shiftKey?32:16,H={ArrowLeft:h-k,ArrowRight:h+k,Home:Ue,End:u};if(!Object.hasOwn(H,x.key))return;x.preventDefault();const I=h;L(H[x.key]),h!==I&&P()})}}}function za(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const n=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return n.length>8?`${n.slice(0,7)}…`:n}function at(e,t){const n=e.telemetry[t];return!n||n.stale||e.connectivity!=="online"||n.value===null||typeof n.value=="number"&&!Number.isFinite(n.value)?null:n.value}function Pe(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[n,a]=t.split(".");return e.category===n&&!!(a&&e.telemetry[a]?.writable)}function Lt(e){const t=za(e.name);if(e.connectivity==="offline")return`${t} 离线`;const n=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",a=at(e,n);return a!==null?`${t} ${a}${e.telemetry[n]?.unit??(n==="dimming"?"%":"°C")}`:t}const Et={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Fa={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},qa=J("chevron-down",12);function m(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Mt(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const n=t.match(/(-?\d+)/);if(!n)return 0;const a=Number(n[1]);return t.startsWith("B")?-Math.abs(a):a}async function vn(e,t,n){const a=dt(await t.getSpatialTree(),n.scope),s=n.scope.canControlDevices,v=n.scope.canManageAlarms,u=n.scope.allowedZoneIds?.length?n.scope.allowedZoneIds:null,h=l=>n.scope.allowedFloorIds.includes(l),L=a.floors.filter(l=>h(l.id)),w=u||a.projects.length<=1&&a.buildings.length<=1&&L.length<=1?"floors-only":a.projects.length>1?"multi-project":a.buildings.length>1?"single-project-multi-building":"single-building",P=w==="multi-project",x=w==="multi-project"||w==="single-project-multi-building",k=w!=="floors-only",H=w==="floors-only"&&L.length<=1;let I=ut(),D="devices";const fe=Ca();let y=!1,ye="",G="",le="all",W="all";const Ce=new URLSearchParams(window.location.hash.split("?")[1]??""),$e=L.find(l=>l.id===Ce.get("floor")),xe=a.buildings.find(l=>l.id===($e?.buildingId??Ce.get("building"))),V=a.projects.find(l=>l.id===Ce.get("project"));V&&(I={level:"project",projectId:V.id}),xe&&(I={level:"building",projectId:xe.projectId,buildingId:xe.id}),$e&&xe&&(I={level:"floor",projectId:xe.projectId,buildingId:xe.id,floorId:$e.id});const _=Ce.get("device"),ce=Ce.get("zone");let Z=_,Y=!!_,ge,ne=_||$e&&!ce?"canvas":"list",je="control",Le="",X=!1,Ee="today",$="devices";const T=t.mode==="demo",re=new Set,oe=new Set;let q=[],Q=[],qe=[],De=[],ke=null,de=null,ve=null,Me=null,Re=[],he=0,te="",ee=!1,B="",z="",N=!1,pe=0;const C=new Map,Ne=new Map;let R=[],ue=[];function ae(l){const p=Ke(l,q,R,ue);Q=p.alarms,qe=p.orders}const U={devices:new Set,alarms:new Set,orders:new Set};function ze(l,p){const d=U[l].size;if(!d)return String(p);const o=ft(I).length;return d>=o?"暂无数据":`${p}（已读 ${o-d}/${o} 层）`}function Ke(l,p,d,o){return Qt(l,n.scope,p,d,o)}let f=1,F=0,we=0,Fe=null,be=!1;function Ae(l,p){const d=Jt(l);return d.status==="forbidden"?`当前账号无权查看${p}（403）`:`${p}加载失败：${d.detail}`}function Ge(l,p){if(p<=1)return{left:50,top:48};if(p===2)return l===0?{left:56,top:44}:{left:34,top:60};const d=Math.min(3,Math.ceil(Math.sqrt(p))),o=Math.ceil(p/d),i=l%d,c=Math.floor(l/d),r=d===1?50:20+60/(d-1)*i,g=o===1?48:24+52/(o-1)*c;return{left:Math.round(r),top:Math.round(g)}}function Ye(){return a.zones.filter(l=>!(I.level==="floor"&&l.floorId!==I.floorId||u&&!u.includes(l.id)))}function Be(l){return[...a.floors.filter(d=>d.buildingId!==l?!1:w==="floors-only"?n.scope.allowedFloorIds.includes(d.id):!0)].sort((d,o)=>Mt(o.name)-Mt(d.name))}function st(l){const p=Be(l),d=p.filter(c=>c.kind==="above").sort((c,r)=>c.level-r.level),o=d.find(c=>!!c.plan),i=d.find(c=>c.level===1)??d[0];return o??i??p.find(c=>!!c.plan)??p[0]??null}function ft(l){if(l.level==="floor")return L.filter(p=>p.id===l.floorId);if(l.level==="building")return Be(l.buildingId).filter(p=>h(p.id));if(l.level==="project"){const p=new Set(a.buildings.filter(d=>d.projectId===l.projectId).map(d=>d.id));return L.filter(d=>p.has(d.buildingId))}return L}function gt(l){if(l.level==="all-projects")return"全部项目";const p=a.projects.find(i=>i.id===l.projectId);if(l.level==="project")return p?.name??"当前项目";const d=a.buildings.find(i=>i.id===l.buildingId);if(l.level==="building")return[p?.name,d?.name].filter(Boolean).join(" ")||"当前楼宇";const o=a.floors.find(i=>i.id===l.floorId);return[p?.name,d?.name,o?.name].filter(Boolean).join(" ")||"当前楼层"}function Bt(l){const p=new Set(Be(l).map(d=>d.id));return Q.some(d=>p.has(d.floorId)&&d.status==="active")}function Rt(l){return Q.some(p=>p.floorId===l&&p.status==="active")}function Pt(l){const p=a.projects[0];if(!p)return{level:"all-projects"};let d=l;if(d.level==="floor"){const o=d.floorId,i=a.floors.find(r=>r.id===o&&h(r.id)),c=i?a.buildings.find(r=>r.id===i.buildingId):null;i&&c?d={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:i.id}:d={level:"all-projects"}}else if(d.level==="building"){const o=d.buildingId,i=a.buildings.find(c=>c.id===o);i?d={level:"building",projectId:i.projectId,buildingId:i.id}:d={level:"all-projects"}}else if(d.level==="project"){const o=d.projectId;a.projects.find(c=>c.id===o)||(d={level:"all-projects"})}if(d.level==="all-projects"&&!P&&(d={level:"project",projectId:p.id}),d.level==="project"&&!x){const o=d.projectId,i=a.buildings.find(c=>c.projectId===o)??a.buildings[0];i&&(d={level:"building",projectId:i.projectId,buildingId:i.id})}if(d.level==="building"&&!k){const o=st(d.buildingId)??L[0];o&&(d={level:"floor",projectId:a.buildings.find(c=>c.id===o.buildingId)?.projectId??d.projectId,buildingId:o.buildingId,floorId:o.id})}return d}async function Xe(l,p=!1){const d=++he;if(a.projects.length===0){I={level:"all-projects"},ct(I),q=[],Q=[],qe=[],De=[],de=null,ve=null,Me=null,Re=[],se();return}const o=Pt(l);if(G="",le="all",ge=void 0,te="",N=!1,ke=null,C.clear(),R=[],ue=[],B="",z="",Object.values(U).forEach(i=>i.clear()),q=[],Q=[],qe=[],Z=p?_:null,Y=!1,ee=!0,I=o,ct(o),de=null,ve=null,Me=null,Re=[],De=[],Le="",W=p&&ce?ce:"all",X=!1,y=!1,oe.clear(),f=1,F=0,we=0,Fe&&(Fe(),Fe=null),se(),I.level==="floor"){const i=I.floorId,[c,r,g,E]=await Promise.allSettled([t.getFloorDevices(i),t.listAlarms(i),t.listWorkOrders(i),t.listFloorDocs?t.listFloorDocs(i):Promise.resolve([])]);if(be||d!==he||I.level!=="floor"||I.floorId!==i)return;c.status==="fulfilled"?(q=tt(c.value,i,n.scope),te=i):(q=[],Z=null,Y=!1,U.devices.add(i),de=Ae(c.reason,"该楼层设备")),r.status==="fulfilled"?R=r.value:(Q=[],U.alarms.add(i),ve=Ae(r.reason,"该楼层告警")),g.status==="fulfilled"?ue=g.value:(qe=[],U.orders.add(i),Me=Ae(g.reason,"该楼层工单")),ae(i),u&&c.status==="rejected"&&(U.alarms.add(i),U.orders.add(i)),De=E.status==="fulfilled"?E.value:[],z=E.status==="rejected"?Ae(E.reason,"楼层文档"):"",de||(q.some(S=>S.id===Z)?p&&_&&(Y=!0,ne="canvas"):(Z=q[1]?.id??q[0]?.id??null,Y=!1));const b=()=>!be&&d===he,A={device:0,alarm:0,receipt:0};Fe=t.subscribeFloorEvents(i,async S=>{if(!b())return;const O=S.type==="control.receipt.updated"?"receipt":S.type==="alarm.changed"?"alarm":S.type==="telemetry.updated"||S.type==="device.connectivity"?"device":null;if(!O)return;const me=S.type==="control.receipt.updated"?C.get(S.batchId):void 0;if(O==="receipt"&&!me)return;const M=me?++me.revision:++A[O],K=()=>b()&&(me?me.revision:A[O])===M;try{if(S.type==="control.receipt.updated"){const Ie=await t.getControlBatch(S.batchId);K()&&me&&Ie.batchId===S.batchId&&vt(Ie,me)}else if(O==="device"){const Ie=await t.getFloorDevices(i);if(!K())return;q=tt(Ie,i,n.scope),te=i,U.devices.delete(i),de=null,u&&(ve||U.alarms.delete(i),Me||U.orders.delete(i)),ae(i)}else{const Ie=await t.listAlarms(i);if(!K())return;R=Ie,ae(i),U.alarms.delete(i),ve=null}}catch(Ie){if(!K())return;O==="device"?(q=[],te="",Y=!1,u&&(Q=[],qe=[],U.alarms.add(i),U.orders.add(i)),U.devices.add(i),de=Ae(Ie,"该楼层设备")):O==="alarm"?(R=[],ae(i),U.alarms.add(i),ve=Ae(Ie,"该楼层告警")):B=Ae(Ie,"控制回执")}K()&&_e()})}else{Y=!1;const i=ft(I);if(i.length===0)q=[],Q=[],qe=[];else{const c=[],r=[],g=[],E=[];for(let b=0;b<i.length;b+=4){const A=await Promise.all(i.slice(b,b+4).map(async S=>{const[O,me,M]=await Promise.allSettled([t.getFloorDevices(S.id),t.listAlarms(S.id),t.listWorkOrders(S.id)]);return{fl:S,dRes:O,aRes:me,wRes:M}}));if(d!==he)return;for(const{fl:S,dRes:O,aRes:me,wRes:M}of A){const Ie=[a.buildings.find(Kt=>Kt.id===S.buildingId)?.name??"",S.name].filter(Boolean).join(" ")||S.id,Se=Ke(S.id,O.status==="fulfilled"?O.value:[],me.status==="fulfilled"?me.value:[],M.status==="fulfilled"?M.value:[]);u&&O.status==="rejected"&&(U.alarms.add(S.id),U.orders.add(S.id)),O.status==="fulfilled"?c.push(...tt(O.value,S.id,n.scope)):(U.devices.add(S.id),E.push(`${Ie} 设备：${Ae(O.reason,"设备")}`)),me.status==="fulfilled"?r.push(...Se.alarms):(U.alarms.add(S.id),E.push(`${Ie} 告警：${Ae(me.reason,"告警")}`)),M.status==="fulfilled"?g.push(...Se.orders):(U.orders.add(S.id),E.push(`${Ie} 工单：${Ae(M.reason,"工单")}`))}}if(d!==he)return;q=c,Q=r,qe=g,Re=E}}ee=!1,se()}function Je(l){return l?a.zones.find(p=>p.id===l)?.name??l:"未分配逻辑区"}function Tt(){const l=G.trim().toLowerCase();return q.filter(p=>W!=="all"&&p.logicalZoneId!==W||le!=="all"&&p.category!==le?!1:l?p.name.toLowerCase().includes(l)||p.id.toLowerCase().includes(l)||Je(p.logicalZoneId).toLowerCase().includes(l):!0)}function vt(l,p){if(I.level!=="floor"||l.floorId!==I.floorId)throw new Error("回执范围不一致，请重新核对。");if(new Set(l.receipts.map(o=>o.deviceId)).size!==l.receipts.length||l.receipts.some(o=>!p.ids.has(o.deviceId)||o.command!==p.command||o.targetValue!==p.value))throw new Error("控制回执与下发对象不一致。");(!ke||(C.get(ke.batchId)?.sequence??0)<=p.sequence)&&(ke=l);for(const o of l.receipts)o.status!=="verified_success"||!q.some(i=>i.id===o.deviceId)||(Ne.get(o.deviceId)??0)>p.sequence||(Ne.set(o.deviceId,p.sequence),o.command==="device.restore_auto"?re.delete(o.deviceId):re.add(o.deviceId))}async function He(l,p,d){if(be||N||I.level!=="floor"||te!==I.floorId||!s||!l.length)return;const o=[...new Set(l)];if(o.map(g=>q.find(E=>E.floorId===te&&E.id===g)).some(g=>!g||!Pe(g,p))){B="所选设备未全部开放此控制项。",_e();return}const c=he,r={sequence:++pe,ids:new Set(o),command:p,value:d,revision:0};N=!0,B="正在提交设备控制…",_e();try{const g=await t.dispatchControlBatch({floorId:te,idempotencyKey:crypto.randomUUID(),targets:o.map(E=>({deviceId:E,command:p,targetValue:d}))});if(be||c!==he)return;if(!g.batchId)throw new Error("缺少控制批次号。");vt(g,r),C.set(g.batchId,r),B=g.receipts.length?"":"已提交，等待逐设备回执。"}catch(g){if(be||c!==he)return;B=g instanceof Error?`控制未确认：${g.message}`:"控制未确认，请核对设备状态。"}finally{!be&&c===he&&(N=!1,_e())}}function _e(){const l=document.activeElement,p=l?.dataset?.role,d=l&&"selectionStart"in l?l.selectionStart:null,o=l&&"selectionEnd"in l?l.selectionEnd:null,i=e.querySelector(".pacom-list")?.scrollTop??0;se();const c=e.querySelector(".pacom-list");if(c&&(c.scrollTop=i),p==="search"||p==="space-search"){const r=e.querySelector(`[data-role="${p}"]`);r&&(r.focus(),d!==null&&o!==null&&r.setSelectionRange(d,o))}}function Qe(){const l=e.querySelector('[data-role="canvas-viewport"]');l&&(l.style.transform=`translate(${F}px, ${we}px) scale(${f})`);const p=e.querySelector('[data-role="zoom-label"]');p&&(p.textContent=`${Math.round(f*100)}%`)}function Ot(l){if(l==="all")return{level:"all-projects"};const p=l.split(":");return p[0]==="project"&&p[1]?{level:"project",projectId:p[1]}:p[0]==="building"&&p[1]&&p[2]?{level:"building",projectId:p[1],buildingId:p[2]}:p[0]==="floor"&&p[1]&&p[2]&&p[3]?{level:"floor",projectId:p[1],buildingId:p[2],floorId:p[3]}:{level:"all-projects"}}function Ve(l,p){return`<div class="pacom-directory-empty"><span>${p?"没有匹配的":"暂无"}${l}</span>${p?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Dt(){const l=I;if(l.level==="all-projects"){const o=G.trim().toLowerCase(),i=a.projects.filter(c=>!o||c.name.toLowerCase().includes(o));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">项目（${i.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${i.map(c=>{const r=a.buildings.filter(g=>g.projectId===c.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${m(c.id)}">
                  <div>
                    <div class="pacom-row-title">${m(c.name)}</div>
                    <div class="pacom-row-sub">${m(c.city??"")} ｜ ${r} 栋楼宇</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${i.length?"":Ve("项目",!!o)}
        </div>
      `}if(l.level==="project"){const o=G.trim().toLowerCase(),i=a.buildings.filter(c=>c.projectId===l.projectId&&(!o||c.name.toLowerCase().includes(o)));return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">楼宇（${i.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${i.map(c=>{const r=new Set(Be(c.id).map(S=>S.id)),g=q.filter(S=>r.has(S.floorId)),E=g.filter(S=>S.connectivity==="online").length,b=Bt(c.id),A=g.length?Math.round(E/g.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${m(c.projectId)}:${m(c.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${b?"pacom-dot--warning":E>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${m(c.name)}</div>
                      <div class="pacom-row-sub">地上 ${c.aboveFloors} 层 ｜ ${c.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${A!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${A!==null?`在线 ${A}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${i.length?"":Ve("楼宇",!!o)}
        </div>
      `}if(l.level==="building"){const o=G.trim().toLowerCase(),i=Be(l.buildingId).filter(r=>!o||r.name.toLowerCase().includes(o)),c=a.buildings.find(r=>r.id===l.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">${m(c?.name??"楼宇")} 楼层导览（${i.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${i.map(r=>{const g=h(r.id),E=Q.filter(b=>b.floorId===r.id&&b.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${g?"":"opacity:0.6;"}" data-nav-scope="floor:${m(l.projectId)}:${m(l.buildingId)}:${m(r.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${E>0?"pacom-dot--warning":r.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${m(c?.name??"")} ${m(r.name)}</div>
                      <div class="pacom-row-sub">${r.plan?"2D 平面控图就绪":"暂未上传平面图"}${E>0?` ｜ ${E} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${g&&r.plan?"pacom-badge--online":"pacom-badge--neutral"}">${g?r.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${i.length?"":Ve("楼层",!!o)}
        </div>
      `}if(D==="devices"){const o=Tt(),i=Ye(),c=Array.from(oe);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${u?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${u.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${le==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${le==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${le==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${le==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${le==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${o.length} 台${s&&c.length?` ｜ 已选 ${c.length}`:""}</span>
          </div>
          ${i.length>0&&!de?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${W==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${i.map(r=>`<button type="button" class="pacom-zone-pill ${W===r.id?"is-active":""}" data-filter-zone="${m(r.id)}">${m(r.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${de?`<div class="pacom-alert-banner">${m(de)}</div>`:o.length===0?Ve("设备",!!G.trim()):o.map(r=>{const g=r.id===Z&&Y,E=oe.has(r.id),b=r.connectivity==="offline",A=b?"pacom-dot--critical":"pacom-dot--online",S=b?"离线":r.category==="lighting"?`${r.telemetry.dimming?.value??"--"}%`:r.category==="hvac"?`${r.telemetry.setpoint?.value??"--"}°C`:r.category==="sensor"?`${r.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${g?"is-selected":""}">
                          ${s?`<input type="checkbox" name="devCheck-${m(r.id)}" data-check-device="${m(r.id)}" ${E?"checked":""} aria-label="勾选 ${m(r.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${m(r.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${m(r.name)}</span>
                              <span class="pacom-row-sub">${m(Je(r.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${m(Et[r.category])}</span>
                            </span>
                            <span class="pacom-badge ${b?"pacom-badge--critical":"pacom-badge--online"}">
                              <span class="pacom-dot ${A}"></span>${m(S)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&c.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${c.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const p=G.trim().toLowerCase();if(D==="zones"){const o=Ye().filter(c=>c.name.toLowerCase().includes(p)),i={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong style="font-size:13px; font-weight:500;">功能区快控（${o.length}）</strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${o.map(c=>{const r=q.filter(S=>S.logicalZoneId===c.id),g=r.filter(S=>S.connectivity==="online").length,E=r.filter(S=>S.category==="lighting"||S.category==="hvac").length,b=W===c.id,A=i[c.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:${b?"var(--pacom-surface-card)":"#fff"}; cursor:pointer; ${b?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${m(b?"all":c.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong style="font-size:13px; font-weight:500;">${m(c.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${g}/${r.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${A.temp} ｜ ${A.occ}</div>
                  ${E>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${m(c.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${m(c.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${o.length?"":Ve("功能区",!!p)}
        </div>
      `}const d=Q.filter(o=>(o.title+" "+o.message).toLowerCase().includes(p));return`
      <div class="pacom-hud-sheet-head">
        <strong style="font-size:13px; font-weight:500;">本层告警（${d.length}）</strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${ve?`<div class="pacom-alert-banner">${m(ve)}</div>`:d.length===0?Ve("告警",!!p):d.map(o=>`
                  <div class="pacom-control-box" style="background:#fff;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:13px;">${m(o.title)}</strong>
                      <span class="pacom-badge ${o.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${o.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${m(o.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${m(o.deviceId)}">定位设备</button>
                      ${o.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${m(o.id)}" ${v?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Nt(l){const p=I,d=Ye().length,o=p.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[D]:p.level==="building"?"搜索楼层…":p.level==="project"?"搜索楼宇…":"搜索项目…",i=p.level==="floor"?`<div class="pacom-home-list-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ze("devices",q.length)],["zones","区域",d],["alarms","告警",ze("alarms",l)]].map(([c,r,g])=>`<button type="button" class="pacom-hud-pill" aria-pressed="${D===c}" data-hud-tab="${c}">${r} ${g}</button>`).join("")}
        </div>`:(p.level==="project"||p.level==="building")&&l>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ze("alarms",l)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${J("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${o}" value="${m(G)}" aria-label="${o}" />
          </label>
          ${i}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Dt()}</div>
      </aside>
    `}function Ht(l){if(H||I.level!=="building"&&I.level!=="floor")return"";const p=I.buildingId,d=I.projectId,o=Be(p);return!k&&o.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${k?`<button type="button" class="pacom-elev-item ${I.level==="building"?"is-active":""}" data-nav-scope="building:${m(d)}:${m(p)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${o.map(i=>{const c=h(i.id),r=I.level==="floor"&&I.floorId===i.id,g=Q.filter(b=>b.floorId===i.id&&b.status==="active").length,E=g>0;return`
              <button type="button" class="pacom-elev-item ${r?"is-active":""} ${c?"":"is-locked"}"
                data-nav-scope="floor:${m(d)}:${m(p)}:${m(i.id)}"
                title="${m(i.name)}${c?E?` ｜ ${g} 条告警`:"":"（无权限）"}">
                ${E?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${m(i.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Vt(l,p){const d=I;if(d.level==="floor")return de?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <button type="button" class="pacom-dock-btn" aria-pressed="${$==="devices"}" data-canvas-layer="devices">设备点位</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${$==="temp"}" data-canvas-layer="temp">温度热力</button>
          <button type="button" class="pacom-dock-btn" aria-pressed="${$==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${J("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(f*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${J("plus",14)}</button>
        </div>
      `;const o=q.length>0?Math.round(l/q.length*100):null,i=T?d.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",c=T?"96.2%":"暂无数据",r=T?String(Math.round(96.2*.45+93.6*.35+(o??100)*.2)):o!==null?`${o}%`:"暂无数据",g=T?"健康":"在线率",E=d.level==="building"?st(d.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${o!==null&&o>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${g} <strong>${r}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${c}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${i}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${p>0||U.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ze("alarms",p)}</strong></span>
        </button>
        ${d.level==="building"&&E?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${m(d.projectId)}:${m(d.buildingId)}:${m(E.id)}">进入 ${m(E.name)} 平面图 →</button>`:""}
      </div>
    `}function Ut(l,p){const d=I;if(d.level==="all-projects")return`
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
            ${a.projects.map((r,g)=>{const E=new Set(a.buildings.filter(K=>K.projectId===r.id).map(K=>K.id)),b=new Set(a.floors.filter(K=>E.has(K.buildingId)).map(K=>K.id)),A=q.filter(K=>b.has(K.floorId)),S=A.filter(K=>K.connectivity==="online").length,O=Q.filter(K=>b.has(K.floorId)&&K.status==="active").length,me=[...b].some(K=>U.devices.has(K))?"设备数据不完整":A.length>0?`在线 ${Math.round(S/A.length*100)}%${O>0?` ｜ 告警 ${O}`:""}`:"暂无设备",M=Ge(g,a.projects.length);return`
                <button type="button" class="pacom-pin ${g===0?"is-selected":""}" style="left:${M.left}%; top:${M.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${m(r.id)}">
                  <span class="pacom-dot ${O>0||[...b].some(K=>U.alarms.has(K)||U.devices.has(K))?"pacom-dot--warning":S>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${m(r.name)} ｜ ${me}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(d.level==="project"){const r=a.projects.find(b=>b.id===d.projectId)??a.projects[0],g=a.buildings.filter(b=>!r||b.projectId===r.id),E=g.map((b,A)=>{const S=new Set(Be(b.id).map(Se=>Se.id)),O=q.filter(Se=>S.has(Se.floorId)),me=O.filter(Se=>Se.connectivity==="online").length,M=Q.filter(Se=>S.has(Se.floorId)&&Se.status==="active").length,K=[...S].some(Se=>U.devices.has(Se))?"设备数据不完整":O.length>0?`在线 ${Math.round(me/O.length*100)}%${M>0?` ｜ 告警 ${M}`:""}`:"暂无设备",Ie=Ge(A,g.length);return`
            <button type="button" class="pacom-pin ${A===0?"is-selected":""}" style="left:${Ie.left}%; top:${Ie.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${m(b.projectId)}:${m(b.id)}">
              <span class="pacom-dot ${M>0||[...S].some(Se=>U.alarms.has(Se)||U.devices.has(Se))?"pacom-dot--warning":me>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${m(b.name)} ｜ ${K}</span>
            </button>`}).join("");return r?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(15,23,42,0.12); background:#fff;">
            <img src="${m(r.imageUrl)}" alt="${m(r.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${E}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${J("building-2",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${m(r?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${g.map(b=>`<button type="button" class="pacom-btn" data-nav-scope="building:${m(b.projectId)}:${m(b.id)}">${m(b.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(d.level==="building"){const r=a.buildings.find(O=>O.id===d.buildingId),g=st(d.buildingId),E=Be(d.buildingId);if(!r?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:#ffffff;">
              <div class="dep-empty-icon">${J("layers",20)}</div>
              <strong style="font-size:16px; font-weight:500; color:var(--pacom-text-primary);">${m(r?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${E.slice(0,6).map(O=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${m(d.projectId)}:${m(d.buildingId)}:${m(O.id)}">${m(O.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const b=g?q.filter(O=>O.floorId===g.id):[],A=b.filter(O=>O.connectivity==="online").length,S=g&&U.devices.has(g.id)?"设备数据不完整":b.length>0?`在线 ${A}/${b.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${m(r.imageUrl)}" alt="${m(r.name)} 整栋实景图" style="max-height:74vh;" />
            ${g?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${m(d.projectId)}:${m(d.buildingId)}:${m(g.id)}">
                    <span class="pacom-dot ${Rt(g.id)||U.devices.has(g.id)||U.alarms.has(g.id)?"pacom-dot--warning":A>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${m(r.name)} ${m(g.name)} ｜ ${S}</span>
                  </button>`:""}
          </div>
        </div>
      `}const o=a.floors.find(r=>r.id===d.floorId),i=a.buildings.find(r=>r.id===d.buildingId),c=Ye();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${de?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${m(de)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:o?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${F}px, ${we}px) scale(${f});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${m(o.plan.imageUrl)}" alt="${m(i?.name??"楼宇")} ${m(o.name)} 平面图" />
                  ${Ma(o,c,{selectedId:W,action:"filter-zone",detail:r=>{if($==="devices")return"";const g=q.filter(b=>b.floorId===o.id&&b.logicalZoneId===r.id).map(b=>b.telemetry[$]).filter(b=>b&&!b.stale);if($==="temp"){const b=g.flatMap(A=>typeof A.value=="number"&&A.unit==="°C"?[A.value]:[]);return b.length?`${(b.reduce((A,S)=>A+S,0)/b.length).toFixed(1)} °C`:"暂无温度数据"}const E=g.flatMap(b=>typeof b.value=="boolean"?[b.value]:[]);return E.length?E.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${q.filter(r=>r.planPoint).map(r=>{const g=Q.some(O=>O.deviceId===r.id&&O.status==="active"),E=D==="alarms",b=W!=="all"&&r.logicalZoneId!==W||E&&!g,A=E&&g?"background:var(--pacom-status-critical);":"",S=r.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${r.id===Z&&Y?"is-selected":""} ${r.connectivity==="offline"?"pacom-pin--offline":""} ${b?"pacom-pin--dimmed":""}"
                          style="left:${(r.planPoint.x*100).toFixed(2)}%; top:${S.toFixed(2)}%; ${A}"
                          data-pin-device="${m(r.id)}" title="${m(r.name)}">
                          <span class="pacom-dot ${g?"pacom-dot--critical":r.connectivity==="online"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                          <span>${m(Lt(r))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${J("layers",20)}</div>
                    <strong style="font-size:16px; line-height:24px; font-weight:500; color:var(--pacom-text-primary);">${m(i?.name??"")} ${m(o?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${n.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(o?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Wt(){if(I.level!=="floor"||!Y)return"";const l=q.find(M=>M.id===Z);if(!l)return"";const p=l.category==="lighting",d=l.category==="hvac",o=at(l,"dimming"),i=typeof o=="number"?o:50,c=at(l,"setpoint"),r=typeof c=="number"?c:24,g=re.has(l.id),E=Q.filter(M=>M.deviceId===l.id&&M.status==="active"),b=qe.filter(M=>M.deviceId===l.id&&M.status!=="closed"),A=l.hardwareBinding?.gatewayId,S=A?q.find(M=>M.id===A)?.name??`已绑定网关（${A}，详情不可见）`:"未绑定上游网关",O=De,me=T?p?[{label:"当前开关",value:i>0?"开启":"关闭"},{label:"当前亮度",value:`${i}%`},{label:"实时功率",value:i>0?`${Math.round(i*1.4)} W`:"0 W"},{label:"运行模式",value:g?"人工覆盖":"自动策略"}]:d?[{label:"室内温度",value:`${l.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${r.toFixed(1)}°C`},{label:"运行工况",value:l.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:g?"人工覆盖":"自动策略"}]:l.category==="sensor"?[{label:"实时温度",value:`${l.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${l.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${l.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:l.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:l.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:l.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:l.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:l.connectivity==="online"?"18 ms":"--"}]:Object.values(l.telemetry).map(M=>({label:M.label||M.key,value:at(l,M.key)===null?"暂无数据":`${M.value}${M.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${m(l.name)}</h2>
            <div class="pacom-row-sub">${m(Je(l.logicalZoneId))} ｜ ${m(Et[l.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${l.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">
              ${l.connectivity==="online"?"在线":"离线"}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${J("x",16)}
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
                    <span class="pacom-row-sub">${m(M.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${m(M.value)}</strong>
                  </div>`).join("")}
            </div>

            ${d&&T?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span style="font-weight:500; color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${l.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="oklch(85.12% 0 107)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="oklch(82% 0 107)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${m(l.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${l.connectivity==="online"?"oklch(95% 0.04 145)":"var(--pacom-surface-recessed)"}" stroke="${l.connectivity==="online"?"var(--pacom-status-online)":"oklch(82% 0 107)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${l.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${l.connectivity==="online"?"var(--pacom-accent-solid)":"oklch(75% 0 107)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${r.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${p||d?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:500; font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${g&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${m(l.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${l.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${p?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Pe(l,"lighting.power")&&!N?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Pe(l,"lighting.power")&&!N?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${o===null&&!T?"待选择":`${i}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${i}" data-ctrl-slider="lighting.dimming" ${s&&Pe(l,"lighting.dimming")&&!N?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Pe(l,"hvac.power")&&!N?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Pe(l,"hvac.power")&&!N?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${r-.5}" ${s&&Pe(l,"hvac.setpoint")&&typeof c=="number"&&!N?"":"disabled"}>-0.5°C</button>
                        <strong>${r.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${r+.5}" ${s&&Pe(l,"hvac.setpoint")&&typeof c=="number"&&!N?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ke?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${m(ke.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ke.receipts.map(M=>{const K=Fa[M.status]??{text:M.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${m(M.deviceId)}</strong> ｜ ${m(M.command)} → ${m(M.targetValue)}</div>
                              ${M.errorMessage?`<div style="color:var(--pacom-status-critical);">${m(M.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${K.badge}">${K.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:je==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${p?"亮度 %":d?"温度 °C":l.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${m(l.id)}">查看完整时序 →</button>
                </div>
                ${T?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="oklch(82% 0 107)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${l.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${p?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":d?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:12px; font-weight:500;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${E.length===0&&b.length===0?`<div class="pacom-row-sub">${ve||Me?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${E.map(M=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${m(M.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${m(M.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${b.map(M=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${m(M.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${m(M.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${m(S)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${m(Lt(l))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${m(Je(l.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span style="font-size:12px; font-weight:500;">关联竣工图纸与设备手册</span>
                ${Le?`<div class="pacom-info-banner">${m(Le)}</div>`:""}
                ${O.length===0?`<div class="pacom-row-sub">${z?m(z):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:O.map(M=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${m(M.name)}">${m(M.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${m(M.id)}" data-drawer-doc-name="${m(M.name)}" data-drawer-doc-url="${m(M.fileUrl??"")}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${J("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${m(l.id)}</code> ｜ v${l.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${l.planPoint?`x=${l.planPoint.x.toFixed(2)}, y=${l.planPoint.y.toFixed(2)} (图 v${l.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${l.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${l.hardwareBinding?`${l.hardwareBinding.protocol.toUpperCase()} ｜ ${l.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function it(l,p){const d=Ee==="week",o=q.flatMap(c=>{const r=c.telemetry.temp;return c.connectivity==="online"&&r&&!r.stale&&(!r.unit||["°C","℃","C"].includes(r.unit))&&typeof r.value=="number"&&Number.isFinite(r.value)?[r.value]:[]}),i=o.length?`${Number((o.reduce((c,r)=>c+r,0)/o.length).toFixed(1))}°C`:"暂无数据";return{isWeek:d,periodTitle:d?"本周运行汇总简报":"今日值班晨报",filename:d?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:T?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:d?"本周累计节能":"昨日能耗偏差",energyValue:T?d?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:i,onlineDisplay:ze("devices",`${l}/${q.length}`),alarmDisplay:ze("alarms",p),offlineCount:ze("devices",q.filter(c=>c.connectivity==="offline").length),overrideCount:q.filter(c=>re.has(c.id)).length,openWorkOrderCount:ze("orders",qe.filter(c=>c.status!=="closed").length)}}function _t(l,p){if(!X)return"";const d=it(l,p),o=Q.filter(i=>i.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong style="font-size:14px; font-weight:500;">${m(gt(I))} ${d.periodTitle}</strong>
            <div class="pacom-row-sub">${m(d.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${!d.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-selected="${d.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${J("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${d.energyLabel}</span><strong style="color:${T?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${m(d.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${m(d.tempDisplay)} ｜ ${d.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${d.alarmDisplay} 告警 ｜ ${d.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${d.overrideCount} 覆盖 ｜ ${d.openWorkOrderCount} 工单</strong></div>
        </div>
        ${o.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub">优先关注事项（点击直达）</span>
                ${o.map(i=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${m(i.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${m(i.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function se(){if(fe.disconnect(),ee){Ze(e,"home",{scrollContext:[I],body:`<div class="pacom-workspace-tools">${ot({placement:"content",tree:a,session:n,scope:I,isOpen:y,searchKeyword:ye})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ht();return}if(a.projects.length===0){const c=n.scope.canEditDeployment&&n.scope.visibleModules.includes("deployment");Ze(e,"home",{scrollContext:[I],body:Ea(c,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const l=Q.filter(c=>c.status==="active").length,p=q.filter(c=>c.connectivity==="online").length,d=it(p,l),o=[];ve&&o.push(ve),Me&&o.push(Me),Re.length>0&&o.push(...Re);const i=d.tempDisplay!=="暂无数据"?`${d.onlineDisplay} 在线 ｜ ${d.tempDisplay} ｜ 简报`:`${d.onlineDisplay} 在线 ｜ 简报`;Ze(e,"home",{scrollContext:[I],body:`
          <div class="pacom-workspace-tools">
            ${ot({placement:"content",tree:a,session:n,scope:I,alarmFloorIds:Array.from(new Set(Q.filter(c=>c.status==="active").map(c=>c.floorId))),isOpen:y,searchKeyword:ye})}
            <div class="pacom-workspace-actions">
              ${de?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${X}" title="点击查看运行简报">
                      <span class="pacom-dot ${o.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${m(i)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${qa}</span>
                    </button>`}
            </div>
            ${_t(p,l)}
          </div>

        ${B?`<p class="pacom-info-banner" role="status">${m(B)}</p>`:""}

        <div class="pacom-home-pane-switch" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ne==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ne==="canvas"}">${I.level==="floor"?"楼层图":I.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ne}">
          ${Nt(l)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${o.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${m(o.slice(0,3).join("；"))}${o.length>3?` 等 ${o.length} 项`:""}
                </div>`:""}
          ${Ut()}
          ${Ht()}
          ${Vt(p,l)}
          ${Wt()}
          </section>
        </div>
    `}),Zt()}function ht(){At(e,{onToggle:()=>{y=!y,y&&(X=!1),se(),y&&e.querySelector("[data-global-space-search]")?.focus()},onSearch:l=>{ye=l,se();const p=e.querySelector("[data-global-space-search]");p&&(p.focus(),p.setSelectionRange(l.length,l.length))},onPick:l=>{y=!1,Xe(l)}})}function bt(){Y=!1,ge&&(ne=ge.pane),se();const l=e.querySelector(".pacom-list");l&&ge&&(l.scrollTop=ge.scrollTop);const p=ge?.attribute??"data-pin-device",d=ge?.value??Z,o=[...e.querySelectorAll("["+p+"]")].find(c=>c.getAttribute(p)===d),i=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(o?.getClientRects().length?o:i)?.focus({preventScroll:!0}),ge=void 0}function Zt(){ht(),e.querySelectorAll("[data-nav-scope]").forEach(o=>{o.addEventListener("click",i=>{if(i.stopPropagation(),o.dataset.navScope){const c=Ot(o.dataset.navScope);c.level==="floor"&&(ne="canvas"),Xe(c)}})}),fe.bind(e),e.querySelectorAll("[data-home-pane]").forEach(o=>{o.addEventListener("click",()=>{ne=o.dataset.homePane==="canvas"?"canvas":"list",se(),e.querySelector(`[data-home-pane="${ne}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(o=>{o.addEventListener("click",()=>{D=o.dataset.hudTab,G="",se(),e.querySelector(`[data-hud-tab="${D}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{G="",se(),e.querySelector('[data-role="search"]')?.focus()}),e.querySelector('[data-role="search"]')?.addEventListener("input",o=>{G=o.currentTarget.value,_e()}),e.querySelector('[data-role="category"]')?.addEventListener("change",o=>{le=o.currentTarget.value,se()}),e.querySelectorAll("[data-filter-zone]").forEach(o=>{o.addEventListener("click",i=>{i.stopPropagation(),W=o.dataset.filterZone??"all",se()})});for(const o of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+o+"]").forEach(i=>{i.addEventListener("click",c=>{const r=i.getAttribute(o);!r||!q.some(g=>g.id===r)||(c.stopPropagation(),ge={attribute:o,value:r,pane:o==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},Z=r,Y=!0,ne="canvas",y=!1,X=!1,se(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(o=>{o.addEventListener("change",()=>{const i=o.dataset.checkDevice;i&&(o.checked?oe.add(i):oe.delete(i),se(),[...e.querySelectorAll("[data-check-device]")].find(c=>c.dataset.checkDevice===i)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",bt),e.querySelectorAll("[data-drawer-tab]").forEach(o=>{o.addEventListener("click",()=>{je=o.dataset.drawerTab??"control",Le="",se()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(o=>{o.addEventListener("click",async()=>{const i=o.dataset.drawerDocId??"",c=o.dataset.drawerDocName??"未命名文档";let r=o.dataset.drawerDocUrl??"";try{if(i&&t.getFloorDocContent){const g=await t.getFloorDocContent(i);g?.fileUrl&&(r=g.fileUrl)}r?(typeof window.open=="function"&&window.open(r,"_blank","noopener,noreferrer"),Le=`已打开「${c}」。`):Le=`文档「${c}」暂未关联可访问文件。`}catch(g){Le=`文档「${c}」读取失败：${g instanceof Error?g.message:String(g)}`}se()})}),e.querySelectorAll("[data-briefing-period]").forEach(o=>{o.addEventListener("click",()=>{Ee=o.dataset.briefingPeriod??"today",se()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.goAlarmId??"";window.location.hash=i?`#alarms?alarm=${encodeURIComponent(i)}`:"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.goWoId??"";window.location.hash=i?`#alarms?wo=${encodeURIComponent(i)}`:"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",o=>{const i=o.currentTarget.dataset.releaseOverride;i&&He([i],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(o=>{o.addEventListener("click",i=>{i.stopPropagation();const c=o.dataset.zonePower,r=o.dataset.zoneVal==="true";if(!c)return;const g=q.filter(b=>b.logicalZoneId===c&&b.category==="lighting").map(b=>b.id),E=q.filter(b=>b.logicalZoneId===c&&b.category==="hvac").map(b=>b.id);g.length?He(g,"lighting.power",r):E.length&&He(E,"hvac.power",r)})}),e.querySelectorAll("[data-go-alarms]").forEach(o=>{o.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(i)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(i)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(o=>{o.addEventListener("click",i=>{i.stopPropagation(),X=!X,X&&(y=!1),se()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const o=q.filter(A=>A.connectivity==="online").length,i=Q.filter(A=>A.status==="active").length,c=it(o,i),r=[`PACOM Station ${c.periodTitle}（${gt(I)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,c.weatherLine,`${c.energyLabel}：${c.energyValue}`,`当前有效测点均温：${c.tempDisplay}`,`设备在线：${c.onlineDisplay}（离线 ${c.offlineCount} 台）`,`待处理告警：${c.alarmDisplay}`,`本次确认人工覆盖：${c.overrideCount} 台 ｜ 未结工单：${c.openWorkOrderCount} 项`].join(`
`),g=new Blob([r],{type:"text/plain;charset=utf-8;"}),E=URL.createObjectURL(g),b=document.createElement("a");b.href=E,b.download=c.filename,b.click(),URL.revokeObjectURL(E)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(o=>{o.addEventListener("click",()=>{if(!Z||!o.dataset.ctrlCmd)return;const i=o.dataset.ctrlVal??"",c=i==="true"?!0:i==="false"?!1:Number(i);He([Z],o.dataset.ctrlCmd,c)})}),e.querySelector("[data-ctrl-slider]")?.addEventListener("change",o=>{const i=o.currentTarget;!Z||!i.dataset.ctrlSlider||He([Z],i.dataset.ctrlSlider,Number(i.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(o=>{o.addEventListener("click",()=>{const i=Array.from(oe),c=o.dataset.batchVal??"",r=c==="true"?!0:c==="false"?!1:c;He(i,o.dataset.batchCmd,r)})}),e.querySelectorAll("[data-ack-alarm]").forEach(o=>{o.addEventListener("click",async()=>{if(!o.dataset.ackAlarm||I.level!=="floor"||!v||!Q.some(g=>g.id===o.dataset.ackAlarm)||o.disabled)return;o.disabled=!0;const i=I.floorId,c=he;let r=!1;try{await t.acknowledgeAlarm(o.dataset.ackAlarm,"首页快速确认"),r=!0;const g=await t.listAlarms(i);if(be||c!==he||I.level!=="floor"||I.floorId!==i)return;R=g,ae(i),B="",U.alarms.delete(i),ve=null,se()}catch(g){if(be||c!==he)return;r&&(ve=Ae(g,"告警列表"),U.alarms.add(i)),B=r?"已确认，告警列表刷新失败。":Ae(g,"告警确认"),se()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.canvasLayer;i&&($=i,se())})}),e.querySelectorAll("[data-zoom]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.zoom;i==="in"?f=Math.min(2.6,Number((f+.2).toFixed(2))):i==="out"?f=Math.max(.6,Number((f-.2).toFixed(2))):(f=1,F=0,we=0),Qe()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",o=>{o.preventDefault();const i=I;if(i.level!=="building"&&i.level!=="floor")return;const c=Be(i.buildingId),r=[...k?[{level:"building",projectId:i.projectId,buildingId:i.buildingId}]:[],...c.map(b=>({level:"floor",projectId:i.projectId,buildingId:i.buildingId,floorId:b.id}))],g=r.findIndex(b=>b.level==="building"?i.level==="building":b.level==="floor"&&i.level==="floor"&&b.floorId===i.floorId);if(g<0)return;const E=Math.max(0,Math.min(r.length-1,g+(o.deltaY>0?1:-1)));E!==g&&r[E]&&Xe(r[E])},{passive:!1});const d=e.querySelector('[data-role="canvas-stage"]');if(d&&!de){let o=!1,i=!1,c=0,r=0,g=0,E=0;d.addEventListener("pointerdown",A=>{A.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(o=!0,i=!1,c=A.clientX,r=A.clientY,g=F,E=we,d.classList.add("is-panning"),d.setPointerCapture?.(A.pointerId))}),d.addEventListener("pointermove",A=>{if(!o)return;const S=A.clientX-c,O=A.clientY-r;(Math.abs(S)>3||Math.abs(O)>3)&&(i=!0),F=g+S,we=E+O,Qe()});const b=()=>{o&&(o=!1,d.classList.remove("is-panning"),!i&&(y||X)&&(y=!1,X=!1,se()))};d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b),d.addEventListener("wheel",A=>{A.preventDefault();const S=A.deltaY<0?.12:-.12;f=Math.max(.6,Math.min(2.6,Number((f+S).toFixed(2)))),Qe()},{passive:!1}),d.addEventListener("dblclick",A=>{A.target?.closest("button")||(f=1,F=0,we=0,Qe())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",o=>{o.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(y||X)&&(y=!1,X=!1,se())})}const yt=l=>{if(l.key==="Escape")if(y||X){const p=y?"button.pacom-path-trigger":"[data-toggle-briefing]";y=!1,X=!1,se(),e.querySelector(p)?.focus({preventScroll:!0})}else Y&&bt()};return e.addEventListener("keydown",yt),await Xe(I,!0),()=>{be=!0,fe.disconnect(),he+=1,Fe&&(Fe(),Fe=null),e.removeEventListener("keydown",yt)}}export{Ya as $,Ka as A,cn as B,We as C,mn as D,mt as E,_a as F,gn as G,fn as H,Ga as I,tn as J,an as K,Za as L,ln as M,en as N,rn as O,Wa as P,xa as Q,dn as R,sn as S,nn as T,wa as U,Ft as V,ia as W,on as X,Ja as Y,qt as Z,ja as _,Ze as a,It as a0,Qa as a1,Xa as a2,ka as a3,Ra as a4,J as b,Jt as c,dt as d,Qt as e,tt as f,ut as g,ot as h,j as i,At as j,Da as k,Ha as l,un as m,Ua as n,Ea as o,Na as p,Ma as q,Pa as r,kt as s,Va as t,ct as u,Oa as v,Oe as w,vn as x,Ta as y,pn as z};
