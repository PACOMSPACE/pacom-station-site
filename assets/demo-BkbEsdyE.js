import{w as et,r as ci,a as Rn,c as sa,b as ke,d as Na,g as Tn,e as pi,f as Qo,h as jo,i,j as xo,p as ui,k as Ua,l as mi,m as fi,n as rr,t as rs,o as Ha,q as vi,s as lr,u as yo,W as oa,v as dr,x as cr,y as Is,z as gi,P as bi,I as mo,A as $a,B as hi,C as Lt,D as yi,E as pr,F as Ia,G as wi,H as $i,J as fo,K as Sa,L as Ea,M as Xo,N as wa,O as Si,Q as wo,R as nn,S as es,T as Es,U as ur,V as Bo,X as ks,Y as js,Z as Xn,_ as pa,$ as xs,a0 as Xa,a1 as Cs,a2 as Fs,a3 as mr,a4 as fr}from"./spatial-overview-view-B4Jcqd31.js";import{R as Rt,g as on,n as ia,i as Ds,c as Po,a as $o,b as vr,z as Ii,d as Va,h as ts,B as jt,e as As,M as Mn}from"./contracts-C5-AyxBQ.js";const gr="/assets/project-location-map-BAFPESt9.webp",br={imageUrl:gr,crs:"WGS84",extentLabel:"广州演示区域",bounds:{west:113.37127772,north:23.07440802,east:113.37409666,south:23.07250166},attribution:"天地图 · GS（2026）4921号",attributionUrl:"https://www.tianditu.gov.cn/"};function zo(t,e,a){return{label:t,address:"海珠区"+t,province:"广东省",city:"广州市",point:{lng:e,lat:a,crs:"WGS84"}}}const No=[zo("寰宇一路与星际三路交叉口",113.37350065,23.07279353),zo("寰宇一路与星际二路交叉口",113.3714992,23.07279353),zo("星岛环北路与星际二路交叉口",113.3714992,23.07392035)],hr={label:"广州市",province:"广东省",city:"广州市"};function Ls(t,e){return(!t||t==="广东省")&&(!e||["广州","广州市"].includes(e))}function yr(t,e){return Math.hypot((t.lng-e.lng)*Math.cos(t.lat*Math.PI/180),t.lat-e.lat)}const wr={async search(t,e){if(!Ls(e.province,e.city))return[];const a=t.trim().replace(/^广东省/,"").replace(/^广州市/,"").replace(/^海珠区/,""),o=a?No.filter(n=>n.label.includes(a)):No;return/^(广东省)?广州(市)?$/.test(t.trim())?[hr,...o]:o},async frame(t){if(!Ls(t.province,t.city))throw new Error("演示底图覆盖广州市海珠区。其他地区可手填地址。");return br},async reverse(t){const e=No.map(a=>({item:a,d:yr(t,a.point)})).sort((a,o)=>a.d-o.d)[0];return e&&e.d<8e-4?e.item:null}},ce={projectId:"project-3989b2e6-da39-4723-aff1-f1618e396cc5",project1Id:"project-6fb7b56d-2ac3-4301-97c2-9c0a18cc5d58",buildingId:"building-455b8ac0-d092-47f8-a293-ea0b74765773",buildingFId:"building-a5c34dec-5fa3-455a-a49b-3c7c68288277",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-7",lockedFloor8Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-8",lockedFloor6Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-6"};function $r(){const t="2026-11-25T09:00:00Z",e=[];for(let s=1;s<=22;s+=1){const r=s===7?ce.floorId:s===8?ce.lockedFloor8Id:s===6?ce.lockedFloor6Id:`structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-${s}`,l=String(s).padStart(2,"0");e.push({id:r,buildingId:ce.buildingId,kind:"above",level:s,name:`${s}F`,areaSqm:s===7?1383.1:s===1?2680:s<=4?1920:1480,plan:{floorId:r,imageUrl:`./media/floors/e/${l}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const a="structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-roof-1";e.push({id:a,buildingId:ce.buildingId,kind:"roof",level:99,name:"RF",areaSqm:1260,plan:{floorId:a,imageUrl:"./media/floors/e/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}});const o=[];for(let s=1;s<=12;s+=1){const r=`structure-f-above-${s}`,l=String(s).padStart(2,"0");o.push({id:r,buildingId:ce.buildingFId,kind:"above",level:s,name:`${s}F`,areaSqm:s===1?2450:s<=3?2100:1580,plan:{floorId:r,imageUrl:`./media/floors/f/${l}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const n="structure-f-roof-1";return o.push({id:n,buildingId:ce.buildingFId,kind:"roof",level:99,name:"RF",areaSqm:960,plan:{floorId:n,imageUrl:"./media/floors/f/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}}),{projects:[{id:ce.projectId,name:"广实2号园",city:"广州市",address:"官洲街道星际四路",timezone:"Asia/Shanghai",location:{lat:23.0652,lng:113.3824,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"},{id:ce.project1Id,name:"广实1号园",city:"广州市",address:"官洲街道寰宇一路",timezone:"Asia/Shanghai",location:{lat:23.0681,lng:113.3792,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"}],buildings:[{id:ce.buildingId,projectId:ce.projectId,name:"E栋",aboveFloors:22,belowFloors:0,hasRoof:!0,areaSqm:34656.3,imageUrl:"./media/building-e.webp"},{id:ce.buildingFId,projectId:ce.projectId,name:"F栋",aboveFloors:12,belowFloors:0,hasRoof:!0,areaSqm:21400,imageUrl:"./media/building-f.webp"}],floors:[...e,...o],zones:[{id:"zone-e1f-lobby",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 首层大堂与庭院入口",category:"corridor"},{id:"zone-e1f-power",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 配电房与后勤区",category:"utility"},{id:"zone-e7f-lab-east",floorId:ce.floorId,name:"7F 东侧实验区",category:"lab"},{id:"zone-e7f-office-west",floorId:ce.floorId,name:"7F 西侧办公区",category:"office"},{id:"zone-e7f-meeting-702",floorId:ce.floorId,name:"702 会议室",category:"meeting"},{id:"zone-e7f-corridor",floorId:ce.floorId,name:"核心走廊与弱电井",category:"corridor"},{id:"zone-erf-hvac",floorId:a,name:"RF 屋面空调主机与稳压泵区",category:"utility"},{id:"zone-f1f-lobby",floorId:"structure-f-above-1",name:"1F 南入口大堂与弧形展示翼",category:"corridor"},{id:"zone-f8f-office",floorId:"structure-f-above-8",name:"8F 会议与行政办公区",category:"office"},{id:"zone-f11f-sports",floorId:"structure-f-above-11",name:"11F 体育活动与茶歇区",category:"outdoor"},{id:"zone-f12f-lounge",floorId:"structure-f-above-12",name:"12F 休息区、母婴室与桌球室",category:"office"},{id:"zone-frf-plant",floorId:n,name:"RF 屋面设备基础与机房区",category:"utility"}]}}const Ei=$r(),_s=Ei.floors.map(t=>t.id),Ht={org_admin:{userId:"demo-org-admin",displayName:"林致远",email:"lin.zhiyuan@pacom.cn",phone:"13800138001",role:"org_admin",roleLabel:Rt.org_admin,authMode:"demo",scope:{canReceiveDelivery:!0,allowedProjectIds:[ce.projectId,ce.project1Id],allowedBuildingIds:[ce.buildingId,ce.buildingFId],allowedFloorIds:[..._s],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},project_admin:{userId:"demo-project-admin",displayName:"陈明轩",email:"chen.mingxuan@pacom.cn",phone:"13800138002",role:"project_admin",roleLabel:Rt.project_admin,authMode:"demo",scope:{allowedProjectIds:[ce.projectId],allowedBuildingIds:[ce.buildingId,ce.buildingFId],allowedFloorIds:[..._s],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},operator:{userId:"demo-operator-e7f",displayName:"周宁",email:"zhou.ning@pacom.cn",phone:"13800138003",role:"operator",roleLabel:Rt.operator,authMode:"demo",scope:{allowedProjectIds:[ce.projectId],allowedBuildingIds:[ce.buildingId],allowedFloorIds:[ce.floorId],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}},space_user:{userId:"demo-space-user-e7f",displayName:"沈嘉",email:"shen.jia@pacom.cn",phone:"13800138004",role:"space_user",roleLabel:Rt.space_user,authMode:"demo",scope:{allowedProjectIds:[ce.projectId],allowedBuildingIds:[ce.buildingId],allowedFloorIds:[ce.floorId],allowedZoneIds:["zone-e7f-lab-east","zone-e7f-meeting-702"],visibleModules:["home","account"],canControlDevices:!0,canManageAlarms:!1,canEditScenes:!1,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}}},en="pacom.web.demo.role",qs="pacom.web.demo.spatial.v5",ua="pacom.web.demo.orgs.v1",Ms="pacom.web.demo.activeOrg.v1",eo="pacom.web.demo.deployExt.v1",wt="org-gzlab";function Os(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Rs(){return{extraDevices:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{[ce.floorId]:1},layoutRevisionByFloor:{[ce.floorId]:1},deliverySnapshotMeta:{},deferredFloorIds:[],lightMarkers:[{id:"lm-1",deviceId:"dev-e7f-lt-01",floorId:ce.floorId,channel:"回路 1",label:"东侧实验台主灯",x:.68,y:.28},{id:"lm-2",deviceId:"dev-e7f-lt-01",floorId:ce.floorId,channel:"回路 2",label:"东侧靠窗辅灯",x:.78,y:.36},{id:"lm-3",deviceId:"dev-e7f-lt-02",floorId:ce.floorId,channel:"回路 1",label:"702 会议室主灯",x:.24,y:.34}],meshRoles:{"dev-e7f-gw-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-02":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-env-01":{proxy:!0,relay:!0,meshUuid:"mesh-e7f-01"}},edgeSyncByFloor:{[ce.floorId]:{version:3,dirty:!1,lastSyncedAt:"2026-11-25T09:00:00Z"}},deviceParams:{},groups:[{id:"grp-mesh-auto-1",track:"mesh_auto",groupType:"灯光联动组（传感-面板）",name:"7F 东侧实验区人感自治联动",floorId:ce.floorId,includesAdapter:!0,deviceIds:["dev-e7f-env-01","dev-e7f-lt-01","dev-e7f-gw-01"]},{id:"grp-mesh-dim-1",track:"mesh_auto",groupType:"调光器群控组",name:"7F 照明统一节能群控",floorId:ce.floorId,includesAdapter:!0,deviceIds:["dev-e7f-lt-01","dev-e7f-lt-02","dev-e7f-gw-01"]},{id:"grp-cloud-hvac-1",track:"cloud_biz",groupType:"空调业务组",name:"7F 暖通末端统调组",floorId:ce.floorId,includesAdapter:!1,deviceIds:["dev-e7f-hvac-01","dev-e7f-hvac-02"]},{id:"grp-cloud-dept-1",track:"cloud_biz",groupType:"行政 / 标牌管控组",name:"702 会议室标牌管控集",floorId:ce.floorId,includesAdapter:!1,deviceIds:["dev-e7f-lt-02","dev-e7f-hvac-01"]}],docs:[{id:"doc-hvac-7f",floorId:ce.floorId,name:"E7F_暖通空调与末端竣工图_v2.3.pdf",category:"竣工图纸",boundScope:"E栋 7F ｜ 空调末端",updatedAt:"2026-09-12",size:"4.8 MB"},{id:"doc-light-7f",floorId:ce.floorId,name:"E7F_强电照明与调光回路拓扑.pdf",category:"回路图纸",boundScope:"E栋 7F ｜ 东侧实验区 / 702 会议室",updatedAt:"2026-09-10",size:"2.6 MB"},{id:"doc-point-map",floorId:ce.floorId,name:"E7F_协议点位与蓝牙Mesh映射表.xlsx",category:"点位清单",boundScope:"E栋 7F ｜ 主控网关",updatedAt:"2026-10-04",size:"640 KB"},{id:"doc-fcu-manual",floorId:ce.floorId,name:"风机盘管维保与排障手册.pdf",category:"设备手册",boundScope:"东侧实验区 ｜ FCU-01",updatedAt:"2026-08-21",size:"3.1 MB"}]}}class Sr{constructor(e){this.initialOrganization=e,this.orgs=this.loadOrgs();const a=et.persistent?et.persistent.getItem(Ms):null,o=this.orgs.find(r=>r.id===a)??this.orgs[0];this.activeOrgId=o.id,this.spatial=o.spatial,this.overrides=[],this.syncAdminScopesFromSpatial();const n=et.tab?et.tab.getItem(en):null;n&&Ht[n]&&(this.activeSession=this.sessionForDemoRole(n),this.applyOverridesToSession());const s=new Date().toISOString();if(e){this.deployExt=this.loadDeployExtensions(),this.devices=[],this.alarms=[],this.workOrders=[],this.connections=this.deployExt.connectionsOverride??[],this.deliveryBatches=this.deployExt.deliveryBatchesOverride??[],this.scenes=[],this.calendarsByProject=new Map,this.rules=[];const r=this.sessionForDemoRole("org_admin");this.members=[{userId:r.userId,displayName:r.displayName,email:r.email??"",role:r.role,roleLabel:r.roleLabel,scopeSummary:"机构全部项目",status:"active",lastActiveAt:s}],this.auditLogs=[];return}this.devices=[{id:"dev-e7f-gw-01",name:"E7F 主控网关-01",category:"gateway",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-corridor",planPoint:{floorId:ce.floorId,planVersion:1,x:.48,y:.52},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.10",portOrChannel:"UDP/47808",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:3,telemetry:{cpuLoad:{key:"cpuLoad",label:"网关负载",value:24,unit:"%",writable:!1,collectedAt:s,stale:!1},subDevicesOnline:{key:"subDevicesOnline",label:"在线子设备",value:"5 / 6",writable:!1,collectedAt:s,stale:!1}}},{id:"dev-e7f-lt-01",name:"东侧实验区主照明回路",category:"lighting",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:ce.floorId,planVersion:1,x:.72,y:.34},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G01",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:5,telemetry:{power:{key:"power",label:"开关状态",value:!0,writable:!0,collectedAt:s,stale:!1},dimming:{key:"dimming",label:"亮度",value:80,unit:"%",writable:!0,collectedAt:s,stale:!1}}},{id:"dev-e7f-lt-02",name:"702 会议室调光回路",category:"lighting",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-meeting-702",planPoint:{floorId:ce.floorId,planVersion:1,x:.28,y:.38},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G04",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{power:{key:"power",label:"开关状态",value:!1,writable:!0,collectedAt:s,stale:!1},dimming:{key:"dimming",label:"亮度",value:0,unit:"%",writable:!0,collectedAt:s,stale:!1}}},{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",category:"hvac",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:ce.floorId,planVersion:1,x:.66,y:.62},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.21",portOrChannel:"AI-1 / AO-1",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:4,telemetry:{power:{key:"power",label:"运行状态",value:!0,writable:!0,collectedAt:s,stale:!1},mode:{key:"mode",label:"模式",value:"cooling",writable:!0,collectedAt:s,stale:!1},temp:{key:"temp",label:"室内温度",value:23.4,unit:"°C",writable:!1,collectedAt:s,stale:!1},setpoint:{key:"setpoint",label:"设定温度",value:24,unit:"°C",writable:!0,collectedAt:s,stale:!1}}},{id:"dev-e7f-hvac-02",name:"西侧办公区 VAV-02",category:"hvac",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-office-west",planPoint:{floorId:ce.floorId,planVersion:1,x:.24,y:.68},physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"modbus_tcp",networkAddress:"10.7.1.32",portOrChannel:"Slave 12",boundAt:s,boundBy:"commissioning-lead"},connectivity:"offline",version:1,telemetry:{power:{key:"power",label:"运行状态",value:!1,writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0},setpoint:{key:"setpoint",label:"设定温度",value:25,unit:"°C",writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0}}},{id:"dev-e7f-env-01",name:"东侧环境传感（温湿/CO₂）",category:"sensor",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:ce.floorId,planVersion:1,x:.78,y:.54},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"mqtt",networkAddress:"pacom/e7f/env-01",portOrChannel:"QoS1",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{temp:{key:"temp",label:"温度",value:23.2,unit:"°C",writable:!1,collectedAt:s,stale:!1},humidity:{key:"humidity",label:"湿度",value:52,unit:"%RH",writable:!1,collectedAt:s,stale:!1},co2:{key:"co2",label:"CO₂",value:640,unit:"ppm",writable:!1,collectedAt:s,stale:!1}}}],this.alarms=[{id:"alm-e7f-001",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,deviceId:"dev-e7f-hvac-02",severity:"major",status:"active",title:"西侧办公区 VAV-02 通讯离线",message:"Modbus TCP (10.7.1.32 / Slave 12) 超过 3 个采集周期无心跳响应。",triggeredAt:"2026-11-22T13:15:00Z",workOrderId:"wo-e7f-101"},{id:"alm-e7f-002",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,deviceId:"dev-e7f-env-01",severity:"minor",status:"active",title:"东侧实验区 CO₂ 接近提示阈值",message:"当前 CO₂ 为 640 ppm，建议检查新风联动策略。",triggeredAt:"2026-11-22T13:42:00Z",workOrderId:null}],this.workOrders=[{id:"wo-e7f-101",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,deviceId:"dev-e7f-hvac-02",alarmId:"alm-e7f-001",title:"排查 E7F 西侧 VAV-02 网关链路与物理安装状态",description:"现场确认设备已接线但未完成物理安装复核，需排查终端电阻与地址冲突。",status:"assigned",assigneeId:"eng-field-02",createdAt:"2026-11-22T13:20:00Z",updatedAt:"2026-11-22T13:25:00Z"}],this.connections=[{id:"conn-e7f-bacnet",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,name:"E7F BACnet/IP 暖通采集通道",protocol:"bacnet_ip",endpoint:"10.7.1.10:47808",status:"connected",collectedPoints:48,calculatedPoints:12,lastHeartbeatAt:s},{id:"conn-e7f-dali",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,name:"E7F DALI-2 照明总线",protocol:"dali",endpoint:"DALI-BUS-1 (GW-01)",status:"connected",collectedPoints:24,calculatedPoints:4,lastHeartbeatAt:s},{id:"conn-e7f-modbus",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,name:"E7F 西侧 VAV Modbus TCP",protocol:"modbus_tcp",endpoint:"10.7.1.32:502",status:"degraded",collectedPoints:16,calculatedPoints:2,lastHeartbeatAt:"2026-11-22T12:10:00Z"}],this.deployExt=this.loadDeployExtensions(),this.deployExt.seedDevicesOverride&&this.activeOrgId===wt&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),this.deployExt.connectionsOverride&&(this.connections=structuredClone(this.deployExt.connectionsOverride)),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):[{id:"dlv-e7f-20261120",projectId:ce.projectId,floorId:ce.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}],this.scenes=[{id:"scn-e7f-morning",projectId:ce.projectId,floorId:ce.floorId,name:"E7F 晨间科研开启",description:"开启东侧实验区主照明至 80%，并将 FCU-01 设定为 24.0°C 制冷",enabled:!0,scheduleSummary:"工作日 08:30 自动触发",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.dimming",targetValue:80},{deviceId:"dev-e7f-hvac-01",command:"hvac.setpoint",targetValue:24}],lastExecutedAt:"2026-11-22T00:30:00Z"},{id:"scn-e7f-meeting",projectId:ce.projectId,floorId:ce.floorId,name:"702 会议投影模式",description:"将 702 会议室调光降至 30% 柔光",enabled:!0,scheduleSummary:"手动触发",actions:[{deviceId:"dev-e7f-lt-02",command:"lighting.dimming",targetValue:30}],lastExecutedAt:null},{id:"scn-e7f-night",projectId:ce.projectId,floorId:ce.floorId,name:"E7F 夜间节能全关",description:"关闭实验区与会议室照明并关闭空调机组",enabled:!0,scheduleSummary:"每日 21:30 夜间巡检",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-lt-02",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-hvac-01",command:"hvac.power",targetValue:!1},{deviceId:"dev-e7f-hvac-02",command:"hvac.power",targetValue:!1}],lastExecutedAt:null}],this.calendarsByProject=new Map([[ce.projectId,{projectId:ce.projectId,version:3,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:"2026-11-20T08:00:00Z"}]]),this.rules=[{id:"rule-lt-01",projectId:ce.projectId,category:"lighting",name:"工作日照明定时开启",scopeLabel:"广实2号园 / E栋 7F",summary:"随运行日历上班前 15 分钟开启主照明",enabled:!0,version:2,lastAppliedAt:s,receiptSummary:"2/2 设备回读确认"},{id:"rule-hvac-01",projectId:ce.projectId,category:"hvac",name:"实验区暖通预冷与下班关闭",scopeLabel:"广实2号园 / E栋 7F",summary:"上班前 30 分钟预冷至 24°C，下班后 30 分钟关闭",enabled:!0,version:4,lastAppliedAt:s,receiptSummary:"1/2 确认，1 离线待重试"},{id:"rule-wx-01",projectId:ce.projectId,category:"weather_area",name:"广州官洲气象源与计费面积口径",scopeLabel:"广实2号园",summary:"采用官洲气象站实况；E栋 34,656.3 m²",enabled:!0,version:1,lastAppliedAt:s,receiptSummary:"已同步报表引擎"},{id:"rule-mtr-01",projectId:ce.projectId,category:"metering_carbon",name:"电网碳排放因子（南方电网）",scopeLabel:"广实2号园",summary:"0.5271 kgCO₂/kWh ｜ 计量支路自动去重",enabled:!0,version:1,lastAppliedAt:s,receiptSummary:"生效中"},{id:"rule-alm-01",projectId:ce.projectId,category:"alarm_rules",name:"关键暖通离线 5 分钟升级工单",scopeLabel:"广实2号园 / E栋 7F",summary:"连续 3 周期无心跳触发重要告警，响应 SLA 30 分钟",enabled:!0,version:2,lastAppliedAt:s,receiptSummary:"已生效"},{id:"rule-tpl-01",projectId:ce.projectId,category:"templates",name:"实验室标准 FCU 参数模板",scopeLabel:"项目模板库",summary:"制冷 23–25°C，防冻保护 6°C，回读超时 10s",enabled:!0,version:1,lastAppliedAt:s,receiptSummary:"已绑定 2 台设备"}],this.members=Object.values(Ht).map((r,l)=>({userId:r.userId,displayName:r.displayName,email:`${r.role.replaceAll("_",".")}@gzlab.ac.cn`,role:r.role,roleLabel:r.roleLabel,scopeSummary:r.scope.allowedZoneIds?.length?`E栋 7F（${r.scope.allowedZoneIds.length} 个授权功能区）`:`${r.scope.allowedProjectIds.length} 项目 / ${r.scope.allowedFloorIds.length} 授权楼层`,status:"active",lastActiveAt:l===0?s:"2026-11-22T12:40:00Z"})),this.auditLogs=[{id:"aud-001",at:"2026-11-22T13:20:00Z",actor:"周宁",role:"operator",action:"work_order.create",target:"wo-e7f-101",result:"success",detail:"由告警 alm-e7f-001 转单"},{id:"aud-002",at:"2026-11-22T13:05:00Z",actor:"陈明轩",role:"project_admin",action:"device.hardware_binding",target:"dev-e7f-lt-01",result:"success",detail:"绑定 DALI-BUS-1 / G01"},{id:"aud-003",at:"2026-11-22T12:50:00Z",actor:"沈嘉",role:"space_user",action:"floor.read",target:"E栋 8F",result:"denied",detail:"403 FORBIDDEN 超出授权楼层"}]}projectMap=wr;mode="demo";batches=new Map;listeners=new Set;traces=[];activeSession=null;inviteMissTimestamps=[];inviteLockedUntil=0;sentCodeTargets=new Set;joinReceipts=new Map;joinWithdrawTokens=new Map;joinAccountByRequestId=new Map;pendingApprovalAccounts=new Set;orgs;activeOrgId;spatial;devices;alarms;workOrders;connections;deliveryBatches;scenes;calendarsByProject;rules;members;auditLogs;overrides;deployExt;reconcileOverrides(){const e=Date.now();for(const a of this.overrides)a.status==="active"&&new Date(a.expiresAt).getTime()<=e&&(a.status="expired")}applyOverridesToSession(){if(this.reconcileOverrides(),!this.activeSession)return;const e=Ht[this.activeSession.role].scope,a=this.overrides.filter(o=>o.targetUserId===this.activeSession.userId&&o.status==="active");this.activeSession.scope.activeOverrides=structuredClone(a),this.activeSession.scope.canEditDeployment=e.canEditDeployment||a.some(o=>o.module==="deployment"),this.activeSession.scope.canEditSettings=e.canEditSettings||a.some(o=>o.module==="settings")}record(e,a,o,n,s){this.traces.unshift({at:new Date().toISOString(),channel:e,operation:a,endpoint:o,request:s,response:n}),this.traces.length>40&&this.traces.pop()}pushAudit(e,a,o,n){const s=this.activeSession;this.auditLogs.unshift({id:`aud-${Date.now().toString(36)}`,at:new Date().toISOString(),actor:s?.displayName??"anonymous",role:s?.role??"space_user",action:e,target:a,result:o,detail:n})}requireSession(){if(!this.activeSession)throw new Error("401 UNAUTHORIZED: 当前未登录");return this.applyOverridesToSession(),this.activeSession}async getSession(){return this.applyOverridesToSession(),this.record("REST","getSession","GET /api/v1/auth/me",this.activeSession??{authenticated:!1}),this.activeSession?structuredClone(this.activeSession):null}async login(e){const a=e.method??"password",o=e.account.trim(),n=this.normalizeContactKey(o);if(!o)throw new Error("400 BAD_REQUEST: 请输入电子邮箱或手机号码");if(a==="sms"){const p=(e.smsCode??e.password??"").trim();if(!/^\d{6}$/.test(p))throw new Error("验证码不正确或已过期");const u=`login:${n}`;if(!this.sentCodeTargets.has(u))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(u)}else if(!(e.password??"").trim())throw new Error("400 BAD_REQUEST: 请输入账户和密码");if(this.pendingApprovalAccounts.has(n))throw new Error("你的加入申请正在等待机构管理员审批，批准后即可登录。");const s=Object.values(Ht).find(p=>{const u=!!p.email&&this.normalizeContactKey(p.email)===n,m=!!p.phone&&this.normalizeContactKey(p.phone)===n;return u||m}),r=o.toLowerCase(),l=s?s.role:r.includes("org")||r.includes("admin")?"org_admin":r.includes("proj")?"project_admin":r.includes("space")||r.includes("member")?"space_user":"operator";return this.activeSession=this.sessionForDemoRole(l),this.applyOverridesToSession(),et.tab.setItem(en,l),this.record("REST","login","POST /api/v1/auth/login",this.activeSession,{method:a,account:o,rememberMe:!!e.rememberMe}),this.pushAudit("auth.login",this.activeSession.userId,"success",a==="sms"?"短信验证码登录":"密码登录"),structuredClone(this.activeSession)}async logout(){this.pushAudit("auth.logout",this.activeSession?.userId??"-","success"),this.activeSession=null,et.tab.removeItem(en),this.record("REST","logout","POST /api/v1/auth/logout",{ok:!0})}maskTarget(e){const a=e.trim();if(a.includes("@")){const[n,s]=a.split("@");return n&&s?`${n[0]}•••@${s}`:"••••"}const o=a.replace(/\D/g,"");return o.length===11?`${o.slice(0,3)} •••• ${o.slice(7)}`:o.length>=6?`${o.slice(0,3)} •••• ${o.slice(-4)}`:"••••"}async sendVerificationCode(e){const a=e.target.trim(),o=a.includes("@")?"email":"sms";this.sentCodeTargets.add(`${e.purpose}:${this.normalizeContactKey(a)}`);const n={maskedTarget:this.maskTarget(a),channel:o,cooldownSeconds:60};return this.record("REST","sendVerificationCode","POST /api/v1/auth/verification-codes",n,{purpose:e.purpose,channel:o}),n}async confirmPasswordReset(e){const a=e.account.trim(),o=this.normalizeContactKey(a);if(!a)throw new Error("请输入电子邮箱或手机号码");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const n=`reset:${o}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");if(!e.newPassword||e.newPassword.length<8)throw new Error("密码至少需要 8 个字符");this.sentCodeTargets.delete(n),this.record("REST","confirmPasswordReset","POST /api/v1/auth/password-reset/confirm",{ok:!0},{account:this.maskTarget(a)}),this.pushAudit("auth.password_reset",this.maskTarget(a),"success")}async resolveInviteCode(e){const a=Date.now();if(this.inviteLockedUntil>a)return{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const o=e.replace(/\D/g,""),s={482916305:this.orgs[0]?.name??"广州国家实验室",618204917:"天环智慧园区"}[o];if(!s){if(this.inviteMissTimestamps=this.inviteMissTimestamps.filter(p=>a-p<36e5),this.inviteMissTimestamps.push(a),this.inviteMissTimestamps.length>=10)return this.inviteLockedUntil=a+36e5,this.inviteMissTimestamps=[],{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const l={valid:!1,message:"邀请码不正确或已失效，请向机构管理员确认。"};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",l,{code:o}),l}const r={valid:!0,organizationName:s};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",r,{code:o}),r}async registerAndJoin(e){const a=await this.resolveInviteCode(e.inviteCode);if(!a.valid||!a.organizationName)throw new Error(a.message??"邀请码不正确或已失效，请向机构管理员确认。");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const o=this.normalizeContactKey(e.account),n=`register_join:${o}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");const s=e.account.includes("@")?"email":"phone";if(this.isContactOccupied(s,e.account))throw new Error("该账户已注册，请直接登录或联系机构管理员发送定向邀请。");if(this.pendingApprovalAccounts.has(o))throw new Error("该账户已提交加入申请，正在等待机构管理员审批。");this.sentCodeTargets.delete(n);const r=`JR-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,l=`wt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,p={requestId:r,organizationName:a.organizationName,maskedAccount:this.maskTarget(e.account),status:"pending_approval",submittedAt:new Date().toISOString(),withdrawToken:l};return this.joinReceipts.set(r,p),this.joinWithdrawTokens.set(r,l),this.joinAccountByRequestId.set(r,o),this.pendingApprovalAccounts.add(o),this.record("REST","registerAndJoin","POST /api/v1/auth/register-join",p,{organizationName:a.organizationName,displayName:e.displayName}),p}async withdrawJoinApplication(e,a){const o=this.joinWithdrawTokens.get(e);if(o&&a!==o)throw new Error("撤回凭证无效或已失效，请刷新后重试。");this.joinReceipts.delete(e),this.joinWithdrawTokens.delete(e);const n=this.joinAccountByRequestId.get(e);n&&(this.pendingApprovalAccounts.delete(n),this.joinAccountByRequestId.delete(e)),this.record("REST","withdrawJoinApplication",`DELETE /api/v1/org/join-requests/${e}`,{ok:!0})}async submitOrgApplication(e){if(!/^\d{6}$/.test(e.smsCode.trim()))throw new Error("验证码不正确或已过期");const a=`org_apply:${this.normalizeContactKey(e.phone)}`;if(!this.sentCodeTargets.has(a))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(a);const o=e.province===e.city?e.province:`${e.province} ${e.city}`,n={applicationId:`APP-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,organizationName:e.organizationName.trim(),region:o,maskedEmail:this.maskTarget(e.email),status:"pending_review",submittedAt:new Date().toISOString()};return this.record("REST","submitOrgApplication","POST /api/v1/org/applications",n,{organizationName:n.organizationName,region:o}),n}async getInvitationPreview(e){const a=e.trim(),o=this.orgs[0]?.name??"广州国家实验室",n=new Date(Date.now()+7*864e5).toISOString().slice(0,10);return a==="expired"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Rt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:"2026-11-20",status:"expired"}:a==="revoked"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Rt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"revoked"}:a==="accepted"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Rt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"accepted"}:a.startsWith("owner")?{token:a,kind:"owner",organizationName:"广州天环智能科技有限公司",role:"org_admin",roleLabel:Rt.org_admin,targetChannel:"email",targetValue:"chen@company.com",prefillName:"陈志远",accountExists:!1,requiredSecondaryChannel:null,verifiedSecondaryMasked:"139 •••• 9000",expiresAt:n,status:"pending"}:a==="admin-email"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"org_admin",roleLabel:Rt.org_admin,targetChannel:"email",targetValue:"zhao.admin@pacom.cn",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:on("member","org_admin","email"),expiresAt:n,status:"pending"}:a==="admin-phone"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"org_admin",roleLabel:Rt.org_admin,targetChannel:"phone",targetValue:"13900139088",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:on("member","org_admin","phone"),expiresAt:n,status:"pending"}:a==="project-admin-email"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"project_admin",roleLabel:Rt.project_admin,targetChannel:"email",targetValue:"wu.proj@pacom.cn",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:on("member","project_admin","email"),expiresAt:n,status:"pending"}:a==="project-admin-phone"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"project_admin",roleLabel:Rt.project_admin,targetChannel:"phone",targetValue:"13700137066",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:on("member","project_admin","phone"),expiresAt:n,status:"pending"}:a==="existing-demo"?{token:a,kind:"member",organizationName:"天环智慧园区",inviterName:"林致远",role:"operator",roleLabel:Rt.operator,targetChannel:"email",targetValue:"zhou.ning@pacom.cn",prefillName:"周宁",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}:{token:a||"member-demo",kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Rt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",prefillName:"林明远",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}}normalizeContactKey(e){return e.trim().toLowerCase().replace(/[\s\-()]/g,"")}isContactOccupied(e,a){const o=this.normalizeContactKey(a);return Object.values(Ht).some(n=>{const s=e==="email"?n.email:n.phone;return!!s&&this.normalizeContactKey(s)===o})}async acceptInvitation(e){const a=await this.getInvitationPreview(e.token);if(a.status!=="pending")throw new Error("邀请已过期或已失效，请联系邀请人重新发送。");const o=a.kind==="owner"?"org_admin":a.role??"operator",n=this.activeSession;if(!!n&&(a.targetChannel==="email"&&!!n?.email&&this.normalizeContactKey(n.email)===this.normalizeContactKey(a.targetValue)||a.targetChannel==="phone"&&!!n?.phone&&this.normalizeContactKey(n.phone)===this.normalizeContactKey(a.targetValue))&&n){const u=structuredClone(n);return this.activeSession=u,this.applyOverridesToSession(),et.tab.setItem(en,u.role),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,u),this.pushAudit("auth.invite.accept",u.userId,"success","已有账户确认加入"),structuredClone(u)}if(a.accountExists)throw new Error("该账户已注册，请使用原账户登录后再接受邀请。");const r=a.requiredSecondaryChannel!==void 0?a.requiredSecondaryChannel:on(a.kind,a.role,a.targetChannel);let l="";if(r){const u=(e.secondaryContact??"").trim(),m=(e.secondaryVerificationCode??"").trim();if(!u)throw new Error(r==="phone"?"请补充并验证手机号码":"请补充并验证电子邮箱");if(!/^\d{6}$/.test(m))throw new Error("验证码不正确或已过期");const v=`bind:${this.normalizeContactKey(u)}`;if(!this.sentCodeTargets.has(v))throw new Error("请先获取验证码");if(this.isContactOccupied(r,u))throw new Error(r==="phone"?"该手机号码已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。":"该电子邮箱已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。");this.sentCodeTargets.delete(v),l=u}const p=this.sessionForDemoRole(o);return e.displayName?.trim()&&(p.displayName=e.displayName.trim()),a.targetChannel==="email"?(p.email=a.targetValue,p.phone=l||(a.kind==="owner"?"13900139000":void 0)):(p.phone=a.targetValue,p.email=l||void 0),this.activeSession=p,this.applyOverridesToSession(),et.tab.setItem(en,o),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,p),this.pushAudit("auth.invite.accept",p.userId,"success"),structuredClone(p)}async switchDemoRole(e){return this.activeSession=this.sessionForDemoRole(e),this.applyOverridesToSession(),et.tab.setItem(en,e),this.record("REST","switchDemoRole",`POST /api/v1/auth/demo-role/${e}`,this.activeSession),structuredClone(this.activeSession)}loadLegacySpatial(){try{if(et.persistent){const e=et.persistent.getItem(qs);if(e){const a=JSON.parse(e);if(Array.isArray(a?.projects)&&Array.isArray(a?.buildings)&&Array.isArray(a?.floors)&&Array.isArray(a?.zones))return a}}}catch{}return structuredClone(Ei)}loadOrgs(){try{if(et.persistent){const e=et.persistent.getItem(ua);if(e){const a=JSON.parse(e);if(Array.isArray(a)&&a.length>0&&a.every(o=>o?.id&&o?.name&&Array.isArray(o?.spatial?.projects)))return a}}}catch{}return this.initialOrganization?[structuredClone(this.initialOrganization)]:[{id:wt,name:"广州国家实验室",spatial:this.loadLegacySpatial()}]}persistSpatial(){const e=this.orgs.find(a=>a.id===this.activeOrgId);e&&(e.spatial=this.spatial),this.syncAdminScopesFromSpatial();try{et.persistent&&(et.persistent.setItem(ua,JSON.stringify(this.orgs)),et.persistent.setItem(Ms,this.activeOrgId),this.activeOrgId===wt&&et.persistent.setItem(qs,JSON.stringify(this.spatial)))}catch{}}async listOrganizations(){return this.orgs.map(e=>({id:e.id,name:e.name,projectCount:e.spatial.projects.length}))}getActiveOrganizationId(){return this.activeOrgId}loadDeployExtensions(){try{if(et.persistent){const e=et.persistent.getItem(`${eo}.${this.activeOrgId}`);if(e){const a=JSON.parse(e),o=this.activeOrgId===wt?Rs():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]};return{extraDevices:Array.isArray(a.extraDevices)?a.extraDevices:o.extraDevices,seedDevicesOverride:Array.isArray(a.seedDevicesOverride)?a.seedDevicesOverride:void 0,lightMarkers:Array.isArray(a.lightMarkers)?a.lightMarkers:o.lightMarkers,meshRoles:a.meshRoles&&typeof a.meshRoles=="object"?a.meshRoles:o.meshRoles,edgeSyncByFloor:a.edgeSyncByFloor&&typeof a.edgeSyncByFloor=="object"?a.edgeSyncByFloor:o.edgeSyncByFloor,deviceParams:a.deviceParams&&typeof a.deviceParams=="object"?a.deviceParams:o.deviceParams,groups:Array.isArray(a.groups)?a.groups:o.groups,docs:Array.isArray(a.docs)?a.docs:o.docs,connectionsOverride:Array.isArray(a.connectionsOverride)?a.connectionsOverride:void 0,deliveryBatchesOverride:Array.isArray(a.deliveryBatchesOverride)?a.deliveryBatchesOverride:void 0,planChangeAlerts:a.planChangeAlerts&&typeof a.planChangeAlerts=="object"?a.planChangeAlerts:o.planChangeAlerts,floorFttRecords:a.floorFttRecords&&typeof a.floorFttRecords=="object"?a.floorFttRecords:o.floorFttRecords,configRevisionByFloor:a.configRevisionByFloor&&typeof a.configRevisionByFloor=="object"?a.configRevisionByFloor:o.configRevisionByFloor,layoutRevisionByFloor:a.layoutRevisionByFloor&&typeof a.layoutRevisionByFloor=="object"?a.layoutRevisionByFloor:o.layoutRevisionByFloor,deliverySnapshotMeta:a.deliverySnapshotMeta&&typeof a.deliverySnapshotMeta=="object"?a.deliverySnapshotMeta:o.deliverySnapshotMeta,deferredFloorIds:Array.isArray(a.deferredFloorIds)?a.deferredFloorIds:o.deferredFloorIds}}}}catch{}return this.activeOrgId===wt?Rs():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]}}persistDeployExtensions(){try{et.persistent&&et.persistent.setItem(`${eo}.${this.activeOrgId}`,JSON.stringify(this.deployExt))}catch{}}findAllDevices(){return[...this.activeOrgId===wt?this.devices:[],...this.deployExt.extraDevices]}markEdgeSyncDirty(e,a=this.deployExt){const o=a.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};a.edgeSyncByFloor[e]={...o,dirty:!0}}getFloorElectricalSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,o=this.spatial.floors.find(n=>n.id===e)?.plan?.planVersion??0;return`cfg-${a}-plan-${o}`}getFloorConfigSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,o=this.deployExt.layoutRevisionByFloor[e]??1,n=this.spatial.floors.find(l=>l.id===e),s=n?.plan?.planVersion??0,r=n?.managementBoundary?.revision;return`cfg-${a}-lay-${o}-plan-${s}${r?`-boundary-${r}`:""}${n?.zoneLayoutRevision?`-zones-${n.zoneLayoutRevision}`:""}`}invalidateFloorVerification(e,a=!0,o=this.deployExt){o.configRevisionByFloor[e]=(o.configRevisionByFloor[e]??1)+1,delete o.floorFttRecords[e],a&&this.markEdgeSyncDirty(e,o)}summarizeDeviceParams(e){const a=this.deployExt.deviceParams[e.id];return a?e.category==="hvac"?`制冷≥${a.coolMinC??22}°C / 制热≤${a.heatMaxC??26}°C / 节能${a.unoccupiedDelayMin??20}分`:e.category==="gateway"?`心跳${a.heartbeatSec??30}s / 断网自治${a.offlineHoldMin??120}分`:e.category==="meter"?`轮询${a.pollSec??15}s / CT×${a.ctRatio??1}`:`关灯${a.offDelayMin}分 / 恢复${a.restoreMin}分 / ${a.luxOn}–${a.luxOff}lx`:"默认出厂参数"}buildSnapshotMetaForFloor(e,a){const o=this.spatial.floors.find(u=>u.id===a),n=this.findAllDevices().filter(u=>u.floorId===a),s=new Map(n.map(u=>[u.id,u.name])),r=new Map(this.spatial.zones.map(u=>[u.id,u.name])),l=this.deployExt.edgeSyncByFloor[a]??{version:1},p=this.deployExt.floorFttRecords[a]??null;return{batchId:e,floorId:a,floorName:o?.name??a,planVersion:o?.plan?.planVersion??0,edgeSyncVersion:l.version,configSignature:this.getFloorConfigSignature(a),fttPassedAt:p?.passedAt??null,snapshotSource:"recorded",devices:n.map(u=>({id:u.id,name:u.name,category:u.category,zoneId:u.logicalZoneId,zoneLabel:u.logicalZoneId?r.get(u.logicalZoneId)??"未分配功能区":"未分配功能区",placed:!!u.planPoint,planX:u.planPoint?.x,planY:u.planPoint?.y,bound:!!u.hardwareBinding,gatewayName:u.hardwareBinding?.gatewayId?s.get(u.hardwareBinding.gatewayId)??u.hardwareBinding.gatewayId:void 0,protocol:u.hardwareBinding?.protocol,address:u.hardwareBinding?.networkAddress,portOrChannel:u.hardwareBinding?.portOrChannel,paramsSummary:this.summarizeDeviceParams(u),diagnostic:(()=>{const m=p?.diagnosticReceipt,v=m?.results.find(k=>k.targetId===u.id);return v&&m?{requestId:m.requestId,mode:m.mode,recordedAt:v.recordedAt,status:v.status}:void 0})(),physicalInstalled:u.physicalInstalled,connectivity:u.connectivity}))}}async switchOrganization(e){const a=this.orgs.find(o=>o.id===e);if(!a)throw new Error(`404 NOT_FOUND: 机构 ${e} 不存在`);this.activeOrgId=a.id,this.spatial=a.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):this.activeOrgId===wt?[{id:"dlv-e7f-20261120",projectId:ce.projectId,floorId:ce.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}]:[],this.persistSpatial()}async createOrganization(e){if(this.requireSession().role!=="org_admin")throw new Error("403 FORBIDDEN: 仅机构管理员可新建机构");const o=e.trim()||"新建机构",n={id:`org-${Date.now().toString(36)}`,name:o,spatial:{projects:[],buildings:[],floors:[],zones:[]}};return this.orgs.push(n),this.activeOrgId=n.id,this.spatial=n.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=[],this.persistSpatial(),this.pushAudit("org.create",n.id,"success",o),{id:n.id,name:n.name,projectCount:0}}sessionForDemoRole(e){const a=structuredClone(Ht[e]);return this.initialOrganization&&(a.displayName="示例"+a.roleLabel,a.email=e+"@example.invalid"),this.applyOrganizationResourceScope(a),a}applyOrganizationResourceScope(e){if(this.activeOrgId===wt)return;const a=this.orgs.find(s=>s.id===this.activeOrgId)?.projectGrants?.[e.userId]??[],o=this.spatial.projects.filter(s=>e.role==="org_admin"||a.includes(s.id));e.scope.allowedProjectIds=o.map(s=>s.id);const n=this.spatial.buildings.filter(s=>e.scope.allowedProjectIds.includes(s.projectId));e.scope.allowedBuildingIds=n.map(s=>s.id),e.scope.allowedFloorIds=this.spatial.floors.filter(s=>e.scope.allowedBuildingIds.includes(s.buildingId)).map(s=>s.id),e.scope.allowedZoneIds=void 0}syncAdminScopesFromSpatial(){if(this.activeOrgId!==wt){this.activeSession&&this.applyOrganizationResourceScope(this.activeSession);return}const e=this.spatial.projects.map(n=>n.id),a=this.spatial.buildings.map(n=>n.id),o=this.spatial.floors.map(n=>n.id);for(const n of[Ht.org_admin,Ht.project_admin])n.scope.allowedProjectIds=[...e],n.scope.allowedBuildingIds=[...a],n.scope.allowedFloorIds=[...o];if(this.activeSession){const{scope:n}=Ht[this.activeSession.role];this.activeSession.scope.allowedProjectIds=[...n.allowedProjectIds],this.activeSession.scope.allowedBuildingIds=[...n.allowedBuildingIds],this.activeSession.scope.allowedFloorIds=[...n.allowedFloorIds],this.activeSession.scope.allowedZoneIds=n.allowedZoneIds?.slice()}}async getSpatialTree(){const e=this.requireSession();if(et.persistent&&et.persistent.getItem(ua)){const u=this.loadOrgs(),m=u.find(v=>v.id===this.activeOrgId);m&&(this.orgs=u,this.spatial=m.spatial)}this.applyOrganizationResourceScope(e);const a=this.spatial.projects.filter(u=>e.scope.allowedProjectIds.includes(u.id)),o=this.spatial.buildings.filter(u=>e.scope.allowedBuildingIds.includes(u.id)),n=new Set(o.map(u=>u.id)),s=this.spatial.floors.filter(u=>n.has(u.buildingId)),r=new Set(s.map(u=>u.id)),l=this.spatial.zones.filter(u=>r.has(u.floorId)&&e.scope.allowedFloorIds.includes(u.floorId)&&(!e.scope.allowedZoneIds?.length||e.scope.allowedZoneIds.includes(u.id))),p=structuredClone({projects:a,buildings:o,floors:s,zones:l});return this.record("REST","getSpatialTree","GET /api/v1/spatial/tree",{projects:p.projects.length,buildings:p.buildings.length,floors:p.floors.length}),p}async createProject(e){const{requestId:a,...o}=e,n=this.requireSession().userId,s=this.activeOrgId,r=a?Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(o)))),l=>l.toString(16).padStart(2,"0")).join(""):"";if(s!==this.activeOrgId||n!==this.requireSession().userId)throw Error("409 CONFLICT: 当前机构或账号已切换。");return this.withSpatialOrg((l,p)=>{const u=this.requireSession();if(!u.scope.canEditDeployment)throw new Error("403 FORBIDDEN: 当前角色无权创建项目");const m=e.name.trim();if(!m)throw new Error("400 BAD_REQUEST: 请填写项目名称");const v=JSON.stringify([u.userId,a]),k=a?l.projectCreationRequests?.[v]:void 0;if(k){const c=l.spatial.projects.find(S=>S.id===k.projectId&&u.scope.allowedProjectIds.includes(S.id));if(k.signature!==r||!c)throw Error("409 CONFLICT: 此次创建的记录已变化或不可访问，请核对项目清单。");return structuredClone(c)}const g={id:`project-${crypto.randomUUID()}`,name:m,timezone:e.timezone||"Asia/Shanghai",province:e.province?.trim()||void 0,projectType:e.projectType?.trim()||void 0,description:e.description?.trim()||void 0,city:e.city?.trim()||void 0,address:e.address?.trim()||void 0,location:e.location,imageUrl:e.imageUrl},F=l.projectGrants??{},h=this.activeOrgId!==wt&&u.role!=="org_admin",w=p.map(c=>c.id!==l.id?c:{...c,projectGrants:h?{...F,[u.userId]:[...F[u.userId]??[],g.id]}:c.projectGrants,projectCreationRequests:a?{...c.projectCreationRequests,[v]:{projectId:g.id,signature:r}}:c.projectCreationRequests});if(this.saveSpatialChange(w,{...l.spatial,projects:[...l.spatial.projects,g]}),u.scope.allowedProjectIds.push(g.id),this.activeOrgId===wt){const c=new Set([Ht.org_admin,Ht[u.role]]);for(const S of c)S.scope.allowedProjectIds.push(g.id)}return this.record("REST","createProject","POST /api/v1/projects",g,e),this.pushAudit("project.create",g.id,"success",m),structuredClone(g)})}async updateProject(e,a){return this.withSpatialOrg((o,n)=>{const s=this.requireSession();if(!s.scope.canEditDeployment||!s.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 当前角色无权修改项目");const r=o.spatial.projects.find(u=>u.id===e);if(!r)throw new Error("404 NOT_FOUND: 目标项目不存在");const l={...r,...a,location:a.location===void 0?r.location:a.location??void 0};if(!l.name.trim())throw new Error("400 BAD_REQUEST: 请填写项目名称");const p={...o.spatial,projects:o.spatial.projects.map(u=>u.id===e?l:u)};return this.saveSpatialChange(n,p),this.record("REST","updateProject",`PATCH /api/v1/projects/${e}`,l,a),this.pushAudit("project.update",e,"success",l.name),structuredClone(l)})}async deleteProject(e){return this.deleteSpatialObject("project",e)}async createBuildingWithFloors(e){const a=()=>{const o=this.requireSession();if(!o.scope.canEditDeployment||!o.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 当前角色无权在该项目创建楼宇。");let n=this.orgs;if(et.persistent){const S=et.persistent.getItem(ua);if(S){const x=JSON.parse(S);if(!Array.isArray(x)||!x.every(q=>q?.id&&Array.isArray(q.spatial?.projects)))throw new Error("409 CONFLICT: 机构资料已变化，请重新加载后创建。");n=x}}const s=n.find(S=>S.id===this.activeOrgId);if(!s?.spatial.projects.some(S=>S.id===e.projectId))throw new Error("404 NOT_FOUND: 当前机构不存在目标项目。");const r=e.requestId?.trim(),l=e.name?.trim(),p=S=>S==null||Number.isFinite(S)&&S>=0;if(!r||!l||!Number.isInteger(e.aboveFloors)||e.aboveFloors<0||e.aboveFloors>jt.above||!Number.isInteger(e.belowFloors)||e.belowFloors<0||e.belowFloors>jt.below||typeof e.hasRoof!="boolean"||!["whole","selected"].includes(e.managedFloorMode)||!p(e.areaSqm)||!Array.isArray(e.floors)||e.floors.length>jt.total)throw new Error("400 BAD_REQUEST: 请核对楼宇名称、请求编号、地上及地下层数和面积。");const u=new Set,m=new Set,v=e.floors.map(S=>{const x=S.name?.trim(),q=Number.isInteger(S.level)&&(S.kind==="above"?S.level>=1&&S.level<=e.aboveFloors:S.kind==="below"?S.level<=-1&&S.level>=-e.belowFloors:S.kind==="roof"&&e.hasRoof&&S.level===jt.roofLevel),K=`${S.kind}:${S.level}`,H=x?.normalize("NFKC").toLocaleLowerCase();if(!q||!x||!p(S.areaSqm)||u.has(K)||m.has(H))throw new Error("400 BAD_REQUEST: 楼层名称或层号重复、超出楼宇结构范围，或面积无效。");return u.add(K),m.add(H),{kind:S.kind,level:S.level,name:x,areaSqm:S.areaSqm??null}}),k=e.aboveFloors+e.belowFloors+Number(e.hasRoof);if(!v.length||e.managedFloorMode==="whole"&&v.length!==k)throw new Error("400 BAD_REQUEST: 整栋管理须包含全部声明楼层，指定楼层至少选择一层。");const g={projectId:e.projectId,name:l,aboveFloors:e.aboveFloors,belowFloors:e.belowFloors,hasRoof:e.hasRoof,managedFloorMode:e.managedFloorMode,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl,floors:v},F=JSON.stringify({...g,floors:[...v].sort((S,x)=>S.kind.localeCompare(x.kind)||S.level-x.level)}),h=Object.hasOwn(s.buildingCreationRequests??{},r)?s.buildingCreationRequests[r]:void 0;let w;if(h){if(h.userId!==o.userId||!o.scope.allowedBuildingIds.includes(h.result.building.id)||!h.result.floors.every(S=>o.scope.allowedFloorIds.includes(S.id)))throw new Error("403 FORBIDDEN: 当前会话无权读取该楼宇创建记录。");if(h.signature!==F)throw new Error("409 CONFLICT: 请求编号已用于其他楼宇创建内容。");if(w=structuredClone(h.result),!s.spatial.buildings.some(S=>S.id===w.building.id)||w.floors.some(S=>!s.spatial.floors.some(x=>x.id===S.id&&x.buildingId===w.building.id)))throw new Error("409 CONFLICT: 该请求创建的楼宇或楼层已移除，请重新核对。")}else{const S=l.normalize("NFKC").toLocaleLowerCase();if(s.spatial.buildings.some(ie=>ie.projectId===e.projectId&&ie.name.trim().normalize("NFKC").toLocaleLowerCase()===S))throw new Error("409 CONFLICT: 当前项目已存在同名楼宇。");const x=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,q={id:`building-${x}`,projectId:g.projectId,name:g.name,aboveFloors:g.aboveFloors,belowFloors:g.belowFloors,hasRoof:g.hasRoof,managedFloorMode:g.managedFloorMode,areaSqm:g.areaSqm,imageUrl:g.imageUrl};w={building:q,floors:v.map(ie=>({...ie,id:`floor-${x}-${ie.kind}-${Math.abs(ie.level)}`,buildingId:q.id,plan:null}))};const K={...s.spatial,buildings:[...s.spatial.buildings,w.building],floors:[...s.spatial.floors,...w.floors]},H={...s,spatial:K,buildingCreationRequests:{...s.buildingCreationRequests,[r]:{userId:o.userId,signature:F,result:structuredClone(w)}}},Y=n.map(ie=>ie.id===s.id?H:ie);et.persistent&&et.persistent.setItem(ua,JSON.stringify(Y)),n=Y}this.orgs=n,this.spatial=this.orgs.find(S=>S.id===this.activeOrgId).spatial;const c=new Set([o]);if(this.activeOrgId===wt)for(const S of[Ht.org_admin,Ht.project_admin])S.scope.allowedProjectIds.includes(e.projectId)&&c.add(S);for(const{scope:S}of c)S.allowedBuildingIds=[...new Set([...S.allowedBuildingIds,w.building.id])],S.allowedFloorIds=[...new Set([...S.allowedFloorIds,...w.floors.map(x=>x.id)])];return this.record("REST","createBuildingWithFloors","POST /api/v1/buildings/with-floors",w,e),h||this.pushAudit("building.create_with_floors",w.building.id,"success",`${w.building.name} · ${w.floors.length} 层`),structuredClone(w)};return typeof window<"u"&&typeof navigator<"u"&&navigator.locks?navigator.locks.request(ua,a):a()}async upsertBuilding(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护楼宇`);let o=e.id?this.spatial.buildings.find(n=>n.id===e.id):void 0;return o?(o.name=e.name.trim()||o.name,o.aboveFloors=Math.max(0,e.aboveFloors),o.belowFloors=Math.max(0,e.belowFloors),o.hasRoof=e.hasRoof,e.areaSqm!==void 0&&(o.areaSqm=e.areaSqm),e.imageUrl!==void 0&&(o.imageUrl=e.imageUrl)):(o={id:`building-${Date.now().toString(36)}`,projectId:e.projectId,name:e.name.trim()||"新建楼宇",aboveFloors:Math.max(1,e.aboveFloors),belowFloors:Math.max(0,e.belowFloors),hasRoof:e.hasRoof,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl??"./media/building-e.webp"},this.spatial.buildings.push(o)),this.persistSpatial(),this.record("REST","upsertBuilding","PUT /api/v1/buildings",o,e),this.pushAudit("building.upsert",o.id,"success",o.name),structuredClone(o)}async updateBuilding(e,a){return this.withSpatialOrg((o,n)=>{this.requireFloorWriteScope(e,void 0,o.spatial);const s=o.spatial.buildings.find(p=>p.id===e);if(s.managedFloorMode==="selected"&&(a.aboveFloors!==void 0||a.belowFloors!==void 0||a.hasRoof!==void 0))throw new Error("400 BAD_REQUEST: 指定楼层由楼层清单维护");const r={...s,...a};if(!r.name.trim())throw new Error("400 BAD_REQUEST: 请填写楼宇名称");const l={...o.spatial,buildings:o.spatial.buildings.map(p=>p.id===e?r:p)};return this.saveSpatialChange(n,l),this.record("REST","updateBuilding",`PATCH /api/v1/buildings/${e}`,r,a),this.pushAudit("building.update",e,"success",r.name),structuredClone(r)})}async deleteBuilding(e){return this.deleteSpatialObject("building",e)}async deleteSpatialObject(e,a){return this.withSpatialOrg((o,n)=>{const{spatial:s}=o,{scope:r}=this.requireSession(),l=e==="project",p=l?a:s.buildings.find(h=>h.id===a)?.projectId;if(!p||!s.projects.some(h=>h.id===p))throw new Error("404 NOT_FOUND: 目标对象不存在。");const u=new Set(s.buildings.filter(h=>l?h.projectId===a:h.id===a).map(h=>h.id)),m=new Set(s.floors.filter(h=>u.has(h.buildingId)).map(h=>h.id));if(!r.canEditDeployment||r.allowedZoneIds?.length||!r.allowedProjectIds.includes(p)||[...u].some(h=>!r.allowedBuildingIds.includes(h))||[...m].some(h=>!r.allowedFloorIds.includes(h)))throw new Error("403 FORBIDDEN: 删除需要整个对象的管理权限。");const v=this.orgDevices(this.latestDeployExtensions()).filter(h=>m.has(h.floorId)),k=ci(v);if(k)throw new Error(`409 CONFLICT: ${k}`);this.saveSpatialChange(n,{...s,projects:l?s.projects.filter(h=>h.id!==a):s.projects,buildings:s.buildings.filter(h=>!u.has(h.id)),floors:s.floors.filter(h=>!m.has(h.id)),zones:s.zones.filter(h=>!m.has(h.floorId))});const g=new Set([r]);if(this.activeOrgId===wt)for(const h of Object.values(Ht))g.add(h.scope);for(const h of g)l&&(h.allowedProjectIds=h.allowedProjectIds.filter(w=>w!==a)),h.allowedBuildingIds=h.allowedBuildingIds.filter(w=>!u.has(w)),h.allowedFloorIds=h.allowedFloorIds.filter(w=>!m.has(w));const F=l?"projects":"buildings";this.record("REST",l?"deleteProject":"deleteBuilding",`DELETE /api/v1/${F}/${a}`,{ok:!0}),this.pushAudit(`${e}.delete`,a,"success")})}requireFloorWriteScope(e,a,o=this.spatial){const n=this.requireSession(),s=o.buildings.find(r=>r.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼宇不存在。");if(a&&!o.floors.some(r=>r.id===a&&r.buildingId===e))throw new Error("404 NOT_FOUND: 目标楼层不存在或不属于当前楼宇。");if(!n.scope.canEditDeployment||!n.scope.allowedProjectIds.includes(s.projectId)||!n.scope.allowedBuildingIds.includes(e)||a&&!n.scope.allowedFloorIds.includes(a))throw new Error("403 FORBIDDEN: 当前角色无权维护该楼宇或楼层。")}requireManagedFloorPoint(e,a){const o=e.managementBoundary;if(o?.mode==="partial"){if(ia(e))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");if(!Ds(a)||!Po(o.vertices,a))throw new Error("400 BAD_REQUEST: 点位须在当前楼层的管理边界内。")}}async upsertFloor(e){return this.withSpatialOrg((a,o)=>{const{spatial:n}=a;this.requireFloorWriteScope(e.buildingId,e.id,n);const s=n.floors.find(u=>u.id===e.id),r=s?{...s}:{id:`floor-${crypto.randomUUID()}`,buildingId:e.buildingId,plan:null,name:"",kind:e.kind,level:e.level};r.name=e.name.trim()||s?.name||`${e.level}F`,r.kind=e.kind,r.level=e.level,e.areaSqm!==void 0&&(r.areaSqm=e.areaSqm);const l=s?.plan?.planVersion??0;let p;if(e.planImageUrl!==void 0){if(e.expectedPlanVersion!==void 0&&e.expectedPlanVersion!==l)throw new Error("409 CONFLICT: 图纸版本已变化，请重新载入该楼层。");if(e.planImageUrl===null&&(r.managementBoundary?.mode==="partial"||n.zones.some(u=>u.floorId===r.id&&u.outline)))throw new Error("409 CONFLICT: 当前楼层带有已绘制的区域，不能清空基础图纸。请更换图纸后复核。");if(e.planImageUrl!==(s?.plan?.imageUrl??null)){const u=new Date().toISOString(),m=l+1;if(r.plan=e.planImageUrl?{floorId:r.id,imageUrl:e.planImageUrl,planVersion:m,updatedAt:u}:null,s?.plan){const v=this.latestDeployExtensions();(this.orgDevices(v).some(g=>g.floorId===r.id)||!r.plan)&&(p=structuredClone(v),r.plan?p.planChangeAlerts[r.id]={floorId:r.id,planChangedAt:u,previousVersion:l,currentVersion:m}:delete p.planChangeAlerts[r.id],delete p.floorFttRecords[r.id],p.configRevisionByFloor[r.id]=(p.configRevisionByFloor[r.id]??1)+1)}}}return this.saveSpatialChange(o,{...n,floors:s?n.floors.map(u=>u.id===r.id?r:u):[...n.floors,r]},p),s||(this.syncAdminScopesFromSpatial(),this.activeSession&&!this.activeSession.scope.allowedFloorIds.includes(r.id)&&this.activeSession.scope.allowedFloorIds.push(r.id)),this.record("REST","upsertFloor","PUT /api/v1/floors",{id:r.id,name:r.name,hasPlan:!!r.plan}),this.pushAudit("floor.upsert",r.id,"success",r.name),structuredClone(r)})}latestDeployExtensions(){const e=`${eo}.${this.activeOrgId}`;return et.persistent&&et.persistent.getItem(e)?this.loadDeployExtensions():this.deployExt}orgDevices(e){return[...this.activeOrgId===wt?e.seedDevicesOverride??this.devices:[],...e.extraDevices]}async saveFloorManagementBoundary(e){return this.withSpatialOrg((a,o)=>this.commitFloorManagementBoundary(e,a,o))}async withSpatialOrg(e){const a=this.activeOrgId,o=this.requireSession().userId,n=()=>{if(a!==this.activeOrgId||o!==this.requireSession().userId)throw new Error("409 CONFLICT: 当前机构或账号已切换。");const r=et.persistent?et.persistent.getItem(ua):null,l=r?JSON.parse(r):this.orgs,p=l.find(u=>u.id===a);if(!p)throw new Error("404 NOT_FOUND: 目标机构不存在。");return e(p,l)},s=typeof window>"u"?void 0:window.navigator?.locks;return s?s.request(ua,n):n()}saveSpatialChange(e,a,o){const n=e.map(s=>s.id===this.activeOrgId?{...s,spatial:a}:s);if(et.persistent){const s=`${eo}.${this.activeOrgId}`,r=o?et.persistent.getItem(s):null;let l=!1;try{o&&(et.persistent.setItem(s,JSON.stringify(o)),l=!0),et.persistent.setItem(ua,JSON.stringify(n))}catch{throw l&&(r===null?et.persistent.removeItem(s):et.persistent.setItem(s,r)),new Error("507 INSUFFICIENT_STORAGE: 本地存储不可用，更改未保存。")}}this.orgs=n,this.spatial=a,o&&(this.deployExt=o,o.seedDevicesOverride&&this.activeOrgId===wt&&(this.devices=structuredClone(o.seedDevicesOverride)))}commitFloorManagementBoundary(e,a,o){const n=a.spatial.floors.find(x=>x.id===e.floorId);if(!n)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(n.buildingId,n.id,a.spatial),this.requireSession().scope.allowedZoneIds?.length)throw new Error("403 FORBIDDEN: 当前仅有部分功能区权限。");const s=n.plan?.planVersion??0,r=n.managementBoundary,l=r?.revision??0;if(e.expectedPlanVersion!==s||e.expectedBoundaryRevision!==l)throw new Error("409 CONFLICT: 楼层图纸或管理边界已变更，请刷新后重新核对。");const p=e.boundary;if(p.mode==="whole"&&r?.mode!=="partial")return structuredClone(n);if(p.mode==="partial"&&(!n.plan||!$o(p.vertices)))throw new Error("400 BAD_REQUEST: 先上传楼层图，再沿管理区域绘制至少 3 个不交叉的边界顶点。");const u=p.mode==="partial"?p.areaName.trim():"";if(p.mode==="partial"&&(!u||u.length>80))throw new Error("400 BAD_REQUEST: 管理区域名称应为 1 到 80 个字符。");const m=p.mode==="partial"&&r?.mode==="partial"&&r.vertices.length===p.vertices.length&&r.vertices.every((x,q)=>x.x===p.vertices[q]?.x&&x.y===p.vertices[q]?.y);if(m&&r?.mode==="partial"&&r.areaName===u&&r.planVersion===s)return structuredClone(n);const v=this.latestDeployExtensions(),k=this.orgDevices(v).filter(x=>x.floorId===n.id),g=v.lightMarkers.filter(x=>x.floorId===n.id),F=a.spatial.zones.filter(x=>x.floorId===n.id),h=(r?.mode??"whole")!==p.mode;if(!m&&(h&&(F.length||k.length||g.length)||F.some(x=>!x.outline)))throw new Error("409 CONFLICT: 本层已有功能区或设备。请先核对现有配置并迁移，再调整管理范围。");if(!m&&p.mode==="partial"&&F.some(x=>x.outline&&!vr(p.vertices,x.outline.vertices)))throw new Error("409 CONFLICT: 新管理边界会截断已有功能区。请先核对其轮廓。");if(p.mode==="partial"&&(k.some(x=>x.planPoint&&!Po(p.vertices,x.planPoint))||g.some(x=>!Po(p.vertices,x))))throw new Error("409 CONFLICT: 新边界会排除已有设备或回路灯点。请先核对点位。");const w=p.mode==="whole"?{mode:"whole",revision:l+1}:{mode:"partial",revision:l+1,areaName:u,planVersion:s,vertices:structuredClone(p.vertices)},c={...n,managementBoundary:w},S={...a.spatial,floors:a.spatial.floors.map(x=>x.id===n.id?c:x)};return this.saveSpatialChange(o,S),this.record("REST","saveFloorManagementBoundary",`PUT /api/v1/floors/${n.id}/management-boundary`,c),this.pushAudit("floor.management_boundary",n.id,"success",p.mode==="whole"?"整层":u),structuredClone(c)}async deleteFloor(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除楼层`);const o=this.findAllDevices().filter(n=>n.floorId===e).length;if(o>0)throw new Error(`400 BAD_REQUEST: 当前楼层已关联 ${o} 台设备，请先清理或解绑后再删除`);this.spatial.floors=this.spatial.floors.filter(n=>n.id!==e),this.spatial.zones=this.spatial.zones.filter(n=>n.floorId!==e),delete this.deployExt.planChangeAlerts[e],delete this.deployExt.floorFttRecords[e],this.persistSpatial(),this.persistDeployExtensions(),this.record("REST","deleteFloor",`DELETE /api/v1/floors/${e}`,{ok:!0}),this.pushAudit("floor.delete",e,"success")}requireZoneScope(e,a,o){this.requireFloorWriteScope(e.buildingId,e.id,a);const n=this.requireSession().scope.allowedZoneIds;if(n?.length&&(!o||!n.includes(o)))throw new Error("403 FORBIDDEN: 功能区不在授权范围内。")}async upsertZone(e){return this.withSpatialOrg((a,o)=>{const{spatial:n}=a,s=n.floors.find(g=>g.id===e.floorId);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");this.requireZoneScope(s,n,e.id);const r=e.id?n.zones.find(g=>g.id===e.id&&g.floorId===s.id):void 0;if(e.id&&!r)throw new Error("404 NOT_FOUND: 该功能区不属于当前楼层或已删除。");const l=r?.revision??0,{drawing:p}=e;if((p||e.expectedRevision!==void 0)&&e.expectedRevision!==l)throw new Error("409 CONFLICT: 功能区已变更，请重新载入楼层。");const u=e.name.trim();if(!u||u.length>80||!["lab","office","corridor","meeting","utility","outdoor"].includes(e.category))throw new Error("400 BAD_REQUEST: 请填写 1 至 80 个字符的功能区名称并选择有效类型。");let m=r?.outline;if(p){if(p.expectedPlanVersion!==s.plan?.planVersion||p.expectedBoundaryRevision!==(s.managementBoundary?.revision??0))throw new Error("409 CONFLICT: 楼层图或管理边界已变更，请重新核对。");const g=Ii(s,n.zones,p.vertices,r?.id);if(g)throw new Error(`400 BAD_REQUEST: ${g}`);m={planVersion:p.expectedPlanVersion,vertices:structuredClone(p.vertices)}}if(r&&r.name===u&&r.category===e.category&&(!p||r.outline?.planVersion===m?.planVersion&&r.outline?.vertices.length===p.vertices.length&&r.outline.vertices.every((g,F)=>g.x===p.vertices[F]?.x&&g.y===p.vertices[F]?.y)))return structuredClone(r);const v={id:r?.id??`zone-${crypto.randomUUID()}`,floorId:s.id,name:u,category:e.category,revision:l+1,...m?{outline:m}:{}},k=r?n.zones.map(g=>g.id===r.id?v:g):[...n.zones,v];return this.saveSpatialChange(o,{...n,zones:k,floors:n.floors.map(g=>g.id===s.id?{...g,zoneLayoutRevision:(g.zoneLayoutRevision??0)+1}:g)}),this.record("REST","upsertZone","PUT /api/v1/zones",v),this.pushAudit("zone.upsert",v.id,"success",u),structuredClone(v)})}async deleteZone(e,a){await this.withSpatialOrg((o,n)=>{const{spatial:s}=o,r=s.zones.find(g=>g.id===e),l=s.floors.find(g=>g.id===r?.floorId);if(!r||!l)throw new Error("404 NOT_FOUND: 功能区已删除。");if(this.requireZoneScope(l,s,r.id),a!==void 0&&a!==(r.revision??0))throw new Error("409 CONFLICT: 功能区已变更，请重新确认删除。");const p=this.latestDeployExtensions(),u=o.id===wt?p.seedDevicesOverride??this.devices:[],m=g=>g.floorId===l.id&&g.logicalZoneId===e,v=g=>m(g)?{...g,logicalZoneId:null,version:g.version+1}:g,k=u.some(m)||p.extraDevices.some(m)?{...p,extraDevices:p.extraDevices.map(v),...u.some(m)?{seedDevicesOverride:u.map(v)}:{}}:void 0;this.saveSpatialChange(n,{...s,zones:s.zones.filter(g=>g.id!==e),floors:s.floors.map(g=>g.id===l.id?{...g,zoneLayoutRevision:(g.zoneLayoutRevision??0)+1}:g)},k),this.record("REST","deleteZone",`DELETE /api/v1/zones/${e}`,{ok:!0}),this.pushAudit("zone.delete",e,"success",r.name)})}async copyZonesToFloors(e,a){return this.withSpatialOrg((o,n)=>{const{spatial:s}=o,r=s.floors.find(m=>m.id===e);if(!r)throw new Error("404 NOT_FOUND: 找不到来源楼层。");this.requireZoneScope(r,s);const l=s.zones.filter(m=>m.floorId===r.id),p=[],u=new Set;for(const m of new Set(a)){if(m===r.id)continue;const v=s.floors.find(g=>g.id===m&&g.buildingId===r.buildingId);if(!v)throw new Error("404 NOT_FOUND: 目标楼层不属于当前楼宇。");this.requireZoneScope(v,s);const k=new Set(s.zones.filter(g=>g.floorId===m).map(g=>g.name));for(const g of l){const F=g.name.startsWith(r.name+" ")?g.name.slice(r.name.length).trimStart():g.name,h=`${v.name} ${F}`;k.has(h)||(p.push({id:`zone-${crypto.randomUUID()}`,floorId:m,name:h,category:g.category,revision:1}),k.add(h),u.add(m))}}return p.length&&this.saveSpatialChange(n,{...s,zones:[...s.zones,...p],floors:s.floors.map(m=>u.has(m.id)?{...m,zoneLayoutRevision:(m.zoneLayoutRevision??0)+1}:m)}),this.record("REST","copyZonesToFloors","POST /api/v1/zones/copy",{sourceFloorId:e,added:p.length}),p.length})}async getFloorDevices(e){const a=this.requireSession();if(!e)return[];if(!a.scope.allowedFloorIds.includes(e)){const n={code:"FORBIDDEN",status:403,message:`当前角色「${a.roleLabel}」无权访问目标楼层`};throw this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,n),this.pushAudit("floor.read",e,"denied",n.message),new Error(`403 FORBIDDEN: ${n.message}`)}let o=structuredClone(this.findAllDevices().filter(n=>n.floorId===e));return a.scope.allowedZoneIds?.length&&(o=o.filter(n=>n.logicalZoneId&&a.scope.allowedZoneIds.includes(n.logicalZoneId))),this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,{count:o.length}),o}async dispatchControlBatch(e){const a=this.requireSession();if(!a.scope.canControlDevices||!a.scope.allowedFloorIds.includes(e.floorId))throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权下发控制指令`);const o=`batch-e7f-${Date.now().toString(36)}`,n={batchId:o,floorId:e.floorId,createdBy:a.userId,createdAt:new Date().toISOString(),receipts:e.targets.map(s=>({deviceId:s.deviceId,command:s.command,targetValue:s.targetValue,status:"queued"}))};return this.batches.set(o,n),this.record("REST","dispatchControlBatch","POST /api/v1/control/batches",n,e),this.pushAudit("control.dispatch",o,"success",`下发 ${e.targets.length} 台设备`),n.receipts.forEach((s,r)=>{const l=this.devices.find(p=>p.id===s.deviceId);setTimeout(()=>{s.status="dispatched",s.dispatchedAt=new Date().toISOString(),this.emit({type:"control.receipt.updated",batchId:o,deviceId:s.deviceId,status:"dispatched",at:s.dispatchedAt})},280+r*120),setTimeout(()=>{const p=new Date().toISOString();!l||l.connectivity==="offline"?(s.status="timeout",s.errorCode="GATEWAY_READBACK_TIMEOUT",s.errorMessage="设备离线，网关未收到回读确认",s.verifiedAt=p):(s.status="verified_success",s.observedValue=s.targetValue,s.verifiedAt=p,this.applyObservedTelemetry(l,s.command,s.targetValue,p)),this.emit({type:"control.receipt.updated",batchId:o,deviceId:s.deviceId,status:s.status,observedValue:s.observedValue,at:p})},900+r*220)}),structuredClone(n)}applyObservedTelemetry(e,a,o,n){a==="lighting.dimming"&&e.telemetry.dimming?(e.telemetry.dimming={...e.telemetry.dimming,value:o,collectedAt:n,stale:!1},e.telemetry.power&&(e.telemetry.power={...e.telemetry.power,value:Number(o)>0,collectedAt:n,stale:!1})):(a==="lighting.power"||a==="hvac.power")&&e.telemetry.power?e.telemetry.power={...e.telemetry.power,value:o,collectedAt:n,stale:!1}:a==="hvac.setpoint"&&e.telemetry.setpoint&&(e.telemetry.setpoint={...e.telemetry.setpoint,value:o,collectedAt:n,stale:!1}),this.emit({type:"telemetry.updated",floorId:e.floorId,deviceId:e.id,collectedAt:n,values:{[a]:o}})}async getControlBatch(e){this.requireSession();const a=this.batches.get(e);if(!a)throw new Error(`404 NOT_FOUND: 批次 ${e} 不存在`);return structuredClone(a)}async listAlarms(e){const a=this.requireSession();return this.activeOrgId!==wt?[]:!a.scope.allowedFloorIds.includes(e)||e!==ce.floorId?[]:structuredClone(this.alarms)}async acknowledgeAlarm(e,a){const o=this.requireSession();if(!o.scope.canManageAlarms){const s=`角色「${o.roleLabel}」仅可查看告警，无权确认`;throw this.pushAudit("alarm.acknowledge",e,"denied",s),new Error(`403 FORBIDDEN: ${s}`)}const n=this.alarms.find(s=>s.id===e);if(!n)throw new Error(`404 NOT_FOUND: 告警 ${e} 不存在`);return n.status="acknowledged",n.acknowledgedAt=new Date().toISOString(),n.acknowledgedBy=o.displayName,this.record("REST","acknowledgeAlarm",`POST /api/v1/alarms/${e}/acknowledge`,n,{note:a}),this.pushAudit("alarm.acknowledge",e,"success",a),this.emit({type:"alarm.changed",floorId:n.floorId,alarmId:e,status:"acknowledged",at:n.acknowledgedAt}),structuredClone(n)}async listWorkOrders(e){const a=this.requireSession();return this.activeOrgId!==wt?[]:!a.scope.allowedFloorIds.includes(e)||e!==ce.floorId?[]:structuredClone(this.workOrders)}async createWorkOrder(e){const a=this.requireSession();if(!a.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建工单`);const o=new Date().toISOString(),n={id:`wo-e7f-${Date.now().toString(36)}`,projectId:ce.projectId,buildingId:ce.buildingId,floorId:e.floorId,deviceId:e.deviceId??null,alarmId:e.alarmId??null,title:e.title,description:e.description,status:"open",assigneeId:null,createdAt:o,updatedAt:o};if(this.workOrders.unshift(n),e.alarmId){const s=this.alarms.find(r=>r.id===e.alarmId);s&&(s.workOrderId=n.id)}return this.record("REST","createWorkOrder","POST /api/v1/work-orders",n,e),this.pushAudit("work_order.create",n.id,"success",n.title),structuredClone(n)}async updateWorkOrderStatus(e,a){const o=this.requireSession();if(!o.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权流转工单`);const n=this.workOrders.find(s=>s.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工单 ${e} 不存在`);return n.status=a,n.updatedAt=new Date().toISOString(),this.record("REST","updateWorkOrderStatus",`PATCH /api/v1/work-orders/${e}`,n,{status:a}),this.pushAudit("work_order.update",e,"success",`状态更新为 ${a}`),structuredClone(n)}editFloorDevice(e,a,o){return this.withSpatialOrg((n,s)=>{const r=this.latestDeployExtensions(),l=n.id===wt?r.seedDevicesOverride??this.devices:[],p=l.find(F=>F.id===e)??r.extraDevices.find(F=>F.id===e),u=n.spatial.floors.find(F=>F.id===p?.floorId&&F.buildingId===p.buildingId);if(!p||!u)throw new Error("404 NOT_FOUND: 找不到设备或其所属楼层。");if(this.requireZoneScope(u,n.spatial,p.logicalZoneId??void 0),a!==void 0&&p.version!==a)throw new Error(`409 CONFLICT: 设备版本已变更为 v${p.version}，请刷新后重试。`);const m=structuredClone(r),v=o(p,u,m,n.spatial);if(v===p)return structuredClone(p);const k={...v,version:p.version+1},g=F=>F.id===e?k:F;return l.includes(p)?m.seedDevicesOverride=l.map(g):m.extraDevices=m.extraDevices.map(g),this.saveSpatialChange(s,n.spatial,m),structuredClone(k)})}async updateDevicePlanPoint(e){const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(o,n,s)=>{if(o.floorId!==e.floorId)throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");if(!n.plan||n.plan.planVersion!==e.planVersion)throw new Error("409 CONFLICT: 楼层图纸版本已变更，请刷新后重试。");if(!Ds(e))throw new Error("400 BAD_REQUEST: 坐标须在楼层图内。");const r=Number(e.x.toFixed(4)),l=Number(e.y.toFixed(4));this.requireManagedFloorPoint(n,{x:r,y:l});const p=o.planPoint;return p?.floorId===n.id&&p.planVersion===e.planVersion&&Math.abs(p.x-r)<1e-4&&Math.abs(p.y-l)<1e-4?o:(s.layoutRevisionByFloor[n.id]=(s.layoutRevisionByFloor[n.id]??1)+1,{...o,planPoint:{floorId:n.id,planVersion:e.planVersion,x:r,y:l}})});return a.version!==e.expectedVersion&&(this.record("REST","updateDevicePlanPoint",`PATCH /api/v1/devices/${e.deviceId}/plan-point`,a,e),this.pushAudit("device.plan_point",e.deviceId,"success",`坐标更新 (${a.planPoint.x}, ${a.planPoint.y})`)),a}async updateDeviceHardwareBinding(e){if(e.modbusUnitId!==void 0&&(!e.protocol.startsWith("modbus_")||!Number.isInteger(e.modbusUnitId)||e.modbusUnitId<(e.protocol==="modbus_rtu"?1:0)||e.modbusUnitId>(e.protocol==="modbus_rtu"?247:255)))throw new Error("400 BAD_REQUEST: Modbus 单元地址超出协议范围");const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(o,n,s)=>{const r=new Date().toISOString();return this.invalidateFloorVerification(n.id,!0,s),{...o,physicalInstalled:e.physicalInstalled,physicalVerifiedAt:e.physicalInstalled?r:null,hardwareBinding:{gatewayId:e.gatewayId,protocol:e.protocol,networkAddress:e.networkAddress,portOrChannel:e.portOrChannel,...e.modbusUnitId!==void 0?{modbusUnitId:e.modbusUnitId}:{},boundAt:r,boundBy:this.requireSession().displayName},connectivity:o.connectivity==="unknown"?"online":o.connectivity}});return this.record("REST","updateDeviceHardwareBinding",`PUT /api/v1/devices/${e.deviceId}/hardware-binding`,a,e),this.pushAudit("device.hardware_binding",e.deviceId,"success",`${e.protocol} ${e.networkAddress}`),a}deploymentDiagnostics=new Map;async diagnosticTargets(e){const a=this.requireSession();if(!a.scope.canEditDeployment||!a.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 无权诊断此项目");if(e.kind==="connection_probe"){const p=(await this.listConnections(e.projectId)).find(u=>u.id===e.objectId&&(u.floorId||void 0)===e.floorId);if(!p)throw new Error("通道不在当前范围");return[{id:p.id,online:p.status==="connected"}]}const o=this.spatial.floors.find(p=>p.id===e.floorId),n=this.spatial.buildings.find(p=>p.id===o?.buildingId&&p.projectId===e.projectId);if(!o||!n||!a.scope.allowedFloorIds.includes(o.id)||!a.scope.allowedBuildingIds.includes(n.id))throw new Error("403 FORBIDDEN: 楼层超出当前授权范围");const s=await this.getFloorDevices(o.id),r=[...new Set(e.deviceIds)].sort(),l=e.kind==="group_test"?(await this.listDeviceGroups(o.id)).find(p=>p.id===e.objectId)?.deviceIds.filter(p=>s.some(u=>u.id===p&&u.category!=="gateway")):e.kind==="floor_test"?e.objectId===o.id?s.map(p=>p.id):void 0:[e.objectId];if(!r.length||!l||JSON.stringify(r)!==JSON.stringify([...new Set(l)].sort()))throw new Error("诊断范围已变化，请重新选择");return r.map(p=>{const u=s.find(m=>m.id===p);if(!u)throw new Error("诊断对象不在当前范围");return{id:p,online:u.connectivity==="online"&&!!u.hardwareBinding}})}async runDeploymentDiagnostic(e){const a=this.requireSession(),o=[this.activeOrgId,a.userId,e.requestId].join("/"),n=await this.diagnosticTargets(e),s=this.deploymentDiagnostics.get(o);if(s){if(s.request.objectId!==e.objectId||s.request.kind!==e.kind||s.request.projectId!==e.projectId||s.request.floorId!==e.floorId||JSON.stringify([...s.request.deviceIds].sort())!==JSON.stringify([...e.deviceIds].sort()))throw new Error("请求编号已由其他诊断使用");return structuredClone(s.receipt)}const r={requestId:e.requestId,kind:e.kind,objectId:e.objectId,mode:"demo",results:n.map(l=>({targetId:l.id,status:l.online?"confirmed":"failed",recordedAt:new Date().toISOString(),message:l.online?"演示模拟回读":"演示对象未连通或未绑定"}))};return this.deploymentDiagnostics.set(o,{request:structuredClone(e),signature:e.floorId?this.getFloorConfigSignature(e.floorId):void 0,receipt:r}),structuredClone(r)}async getDeploymentDiagnostic(e){const a=this.deploymentDiagnostics.get([this.activeOrgId,this.requireSession().userId,e].join("/"));if(!a)throw new Error("没有此诊断记录");return await this.diagnosticTargets(a.request),structuredClone(a.receipt)}async listConnections(e){const{scope:a}=this.requireSession(),o=this.deployExt.connectionsOverride??(this.activeOrgId===wt?this.connections:[]);return structuredClone(o.filter(n=>(!e||n.projectId===e)&&a.allowedProjectIds.includes(n.projectId)&&(!n.buildingId||a.allowedBuildingIds.includes(n.buildingId))&&(!n.floorId||a.allowedFloorIds.includes(n.floorId))))}async listDeliveryBatches(e){const a=this.requireSession(),o=new Set(a.scope.allowedFloorIds);if(e&&!o.has(e))return[];const n=this.deliveryBatches.filter(s=>(!e||s.floorId===e)&&o.has(s.floorId)&&a.scope.allowedProjectIds.includes(s.projectId));return structuredClone(n)}withDeliveryState(e){return this.withSpatialOrg(a=>(this.spatial=structuredClone(a.spatial),this.deployExt=this.latestDeployExtensions(),this.deployExt.deliveryBatchesOverride&&(this.deliveryBatches=structuredClone(this.deployExt.deliveryBatchesOverride)),this.deployExt.seedDevicesOverride&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),e()))}async freezeDeliveryBatch(e,a,o){return this.withDeliveryState(()=>this.freezeCurrentFloor(e,a,o))}freezeCurrentFloor(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权冻结交付批次`);const s=this.spatial.floors.find(Y=>Y.id===e),r=s?this.spatial.buildings.find(Y=>Y.id===s.buildingId):void 0,l=this.findAllDevices().filter(Y=>Y.floorId===e);if(l.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，无法生成正式交付冻结快照。");const p=l.filter(Y=>Y.physicalInstalled&&Y.hardwareBinding).length,u=l.filter(Y=>!!Y.planPoint).length,m=l.filter(Y=>Y.connectivity==="online").length,v=this.deployExt.planChangeAlerts[e],k=this.deployExt.edgeSyncByFloor[e]??{dirty:!1,lastSyncedAt:null},g=this.getFloorConfigSignature(e);if(o&&o!==g)throw new Error("409 CONFLICT: 待冻结的配置版本已变化");if(!r)throw new Error("楼层不属于当前项目");if(this.requireFloorWriteScope(r.id,e),this.deployExt.deferredFloorIds.includes(e))throw new Error("本期暂缓楼层无法冻结");const F=this.getFloorElectricalSignature(e),h=this.deployExt.floorFttRecords[e],w=h&&!k.dirty&&h.diagnosticReceipt?.kind==="floor_test"&&h.diagnosticReceipt.objectId===e&&h.electricalSignature===F&&k.lastSyncedAt&&l.every(Y=>h.diagnosticReceipt?.results.some(ie=>ie.targetId===Y.id&&ie.status==="confirmed"))?h:null,c=[];if(s?.plan||c.push("缺少平面底图"),ia(s)&&c.push("管理边界待复核"),s&&this.spatial.zones.some(Y=>Y.floorId===s.id&&Va(Y,s))&&c.push("功能区轮廓待复核"),u<l.length&&c.push(`尚有 ${l.length-u} 台设备未标记`),p<l.length&&c.push(`尚有 ${l.length-p} 台设备未完成硬件绑定与物理复核`),m<l.length&&c.push(`尚有 ${l.length-m} 台设备未在线入网`),k.dirty&&c.push("存在待同步边缘配置"),v&&c.push("更换底图后尚未复核点位"),w||c.push("配置变更或同步后尚未重新通过全层自检（FTT）"),c.length>0)throw new Error(`400 BAD_REQUEST: 尚未满足正式冻结门槛（${c.join("；")}），可先保存为「阶段留档」。`);if(!o)throw new Error("409 CONFLICT: 缺少待冻结楼层的期望版本");const S=this.deliveryBatches.find(Y=>{if(Y.floorId!==e||Y.status==="draft")return!1;const ie=this.deployExt.deliverySnapshotMeta[Y.id];return ie&&ie.snapshotSource!=="legacy_missing"&&ie.configSignature===g&&(Y.status==="delivered"||ts(ie.devices,Y.deviceCount,"demo"))});if(S)throw S.status==="delivered"?new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已完成签收交付（${S.versionTag}），无新增变更无需重复冻结，可在下方记录中「查看交付」。`):new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已正式冻结为「${S.versionTag}」，无新增变更无需重复冻结；如需移交请对既有基线执行「去签收」。`);const x=`${r?.name??"FL"}-${s?.name??e.slice(-4)}`.replace(/\s+/g,""),q=this.deliveryBatches.filter(Y=>Y.floorId===e).map(Y=>{const ie=Y.versionTag.match(/-v1\.(\d+)$/);return ie?Number(ie[1]):-1}).filter(Y=>Y>=0),K=q.length>0?Math.max(...q)+1:0,H={id:`dlv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:r?.projectId??this.spatial.projects[0]?.id??ce.projectId,floorId:e,versionTag:`${x}-v1.${K}`,deviceCount:l.length,verifiedCount:p,status:"frozen",frozenAt:new Date().toISOString(),frozenBy:n.displayName,note:a||"全层自检通过，正式交付冻结"};return this.deliveryBatches.unshift(H),this.deployExt.deliverySnapshotMeta[H.id]=this.buildSnapshotMetaForFloor(H.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.record("REST","freezeDeliveryBatch",`POST /api/v1/floors/${e}/deliveries/freeze`,H,{note:a}),this.pushAudit("delivery.freeze",H.id,"success",`${p}/${l.length} 正式冻结`),structuredClone(H)}async saveDeliveryStageSnapshot(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权生成阶段留档`);const n=this.spatial.floors.find(v=>v.id===e),s=n?this.spatial.buildings.find(v=>v.id===n.buildingId):void 0,r=this.findAllDevices().filter(v=>v.floorId===e);if(!s)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(s.id,e),r.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，请先添加并配置设备后再留档。");const l=r.filter(v=>v.physicalInstalled&&v.hardwareBinding).length,p=`${s?.name??"FL"}-${n?.name??e.slice(-4)}`.replace(/\s+/g,""),u=this.deliveryBatches.filter(v=>v.floorId===e&&v.status==="draft").length+1,m={id:`stg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:s?.projectId??this.spatial.projects[0]?.id??ce.projectId,floorId:e,versionTag:`${p}-stage-${u}`,deviceCount:r.length,verifiedCount:l,status:"draft",frozenAt:new Date().toISOString(),frozenBy:o.displayName,note:a||"阶段性施工留档（待补齐剩余门控项后正式冻结）"};return this.deliveryBatches.unshift(m),this.deployExt.deliverySnapshotMeta[m.id]=this.buildSnapshotMetaForFloor(m.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.stage_snapshot",m.id,"success",`${l}/${r.length} 阶段留档`),structuredClone(m)}async signOffDeliveryBatch(e,a,o,n){return this.withDeliveryState(()=>this.signCurrentBatch(e,a,o,n))}signCurrentBatch(e,a,o,n){const s=this.requireSession();if(!s.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」未获接收方签收授权`);const r=this.deliveryBatches.find(F=>F.id===e);if(!r)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!s.scope.allowedProjectIds.includes(r.projectId)||!s.scope.allowedFloorIds.includes(r.floorId))throw new Error("403 FORBIDDEN: 无权签收此范围");if(this.deployExt.deferredFloorIds.includes(r.floorId))throw new Error("本期暂缓楼层无法签收");if(r.status!=="frozen")throw new Error(r.status==="delivered"?"400 BAD_REQUEST: 该基线已完成签收交付。":"400 BAD_REQUEST: 阶段留档（草稿）不可直接签收，请先满足门控并生成正式冻结基线。");const l=a.trim();if(!l)throw new Error("400 BAD_REQUEST: 请填写接收方签收人姓名与部门后再确认签收。");const p=this.deployExt.deliverySnapshotMeta[r.id];if(!p||p.snapshotSource==="legacy_missing"||p.devices.length===0)throw new Error("400 BAD_REQUEST: 该历史基线缺失冻结时刻的原始逐设备证据，禁止直接签收；请完成现场复核与全层自检后重新冻结新版再签收。");if(!p.fttPassedAt||!ts(p.devices,r.deviceCount,"demo")||r.verifiedCount!==r.deviceCount)throw new Error(`400 BAD_REQUEST: 该基线核验不完整（${r.verifiedCount}/${r.deviceCount}），禁止正式签收交付；请补齐剩余设备核验后重新冻结。`);const u=this.getFloorConfigSignature(r.floorId);if(this.deliveryBatches.some(F=>F.floorId===r.floorId&&F.id!==r.id&&F.status!=="draft"&&F.frozenAt>r.frozenAt)||!!this.deployExt.planChangeAlerts[r.floorId]||!!this.deployExt.edgeSyncByFloor[r.floorId]?.dirty||p.configSignature!==u||!!(n&&n!==u))throw new Error("400 BAD_REQUEST: 该冻结基线已过期（现场配置、图纸或点位已发生变更），禁止签收旧版本，请完成新版核验与冻结后再签收。");if(!n)throw new Error("409 CONFLICT: 缺少待签收记录的期望版本");const k=new Date().toISOString();r.status="delivered";const g=p;return g.signedOffBy=l,g.signedOffAccountId=s.userId,g.signedOffAccountName=s.displayName,g.signedOffAt=k,g.signOffNote=o?.trim()||"现场验收通过，正式签收移交运维",this.deployExt.deliverySnapshotMeta[r.id]=g,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.sign_off",r.id,"success",`签收人：${l}`),structuredClone(r)}async rejectDeliveryBatch(e,a,o){const n=this.requireSession();if(!n.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权退回整改`);const s=this.deliveryBatches.find(u=>u.id===e);if(!s)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!n.scope.allowedFloorIds.includes(s.floorId)||!n.scope.allowedProjectIds.includes(s.projectId))throw new Error("403 FORBIDDEN: 记录超出当前授权范围");if(s.status!=="frozen")throw new Error("400 BAD_REQUEST: 仅处于「已冻结（待签收）」状态的基线支持退回整改。");const r=this.deployExt.deliverySnapshotMeta[s.id];if(!r||r.snapshotSource==="legacy_missing")throw new Error("400 BAD_REQUEST: 历史缺证基线仅支持只读查阅，请重新核验后冻结新版。");if(o&&r.configSignature!==o)throw new Error("409 CONFLICT: 冻结版本已变化");const l=a.trim();if(!l)throw new Error("400 BAD_REQUEST: 请填写具体退回整改原因后再提交。");const p=new Date().toISOString();return s.status="draft",s.note=`退回整改：${l}`,r.rejectedBy=n.displayName,r.rejectedAt=p,r.rejectReason=l,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.reject",s.id,"success",l),structuredClone(s)}async getDeliverySnapshotMeta(e){const a=this.requireSession(),o=this.deliveryBatches.find(l=>l.id===e);if(!o||!a.scope.allowedFloorIds.includes(o.floorId)||!a.scope.allowedProjectIds.includes(o.projectId))return null;const n=l=>{const p=a.scope.allowedZoneIds;if(!p||p.length===0)return l;const u=new Set(this.spatial.zones.filter(m=>p.includes(m.id)).map(m=>m.name));return{...l,devices:l.devices.filter(m=>m.zoneId?p.includes(m.zoneId):u.has(m.zoneLabel))}},s=this.deployExt.deliverySnapshotMeta[e];if(s)return n(structuredClone(s));const r=this.spatial.floors.find(l=>l.id===o.floorId);return{batchId:o.id,floorId:o.floorId,floorName:r?.name??o.floorId,planVersion:r?.plan?.planVersion??0,edgeSyncVersion:this.deployExt.edgeSyncByFloor[o.floorId]?.version??1,configSignature:"legacy-seed",fttPassedAt:null,snapshotSource:"legacy_missing",devices:[]}}async listDeliverySnapshotMeta(e){const a=this.requireSession(),o=new Set(a.scope.allowedFloorIds),n=this.activeOrgId===wt,s=new Set(this.spatial.floors.filter(l=>l.buildingId===e&&(!n||o.has(l.id))).map(l=>l.id)),r={};for(const l of this.deliveryBatches){if(!s.has(l.floorId))continue;const p=await this.getDeliverySnapshotMeta(l.id);p&&(r[l.id]=p)}return r}async getFloorCurrentSignature(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看楼层版本");return this.getFloorConfigSignature(e)}async listDeferredFloorIds(e){this.requireSession();const a=new Set(this.spatial.floors.filter(o=>o.buildingId===e).map(o=>o.id));return this.deployExt.deferredFloorIds.filter(o=>a.has(o))}async toggleFloorDeferred(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权调整本期验收范围`);const n=this.spatial.floors.find(l=>l.id===e);if(!n)throw new Error("目标楼层不存在");this.requireFloorWriteScope(n.buildingId,e);const s=new Set(this.deployExt.deferredFloorIds);s.has(e)!==a&&(this.deployExt.layoutRevisionByFloor[e]=(this.deployExt.layoutRevisionByFloor[e]??1)+1),a?s.add(e):s.delete(e),this.deployExt.deferredFloorIds=Array.from(s),this.persistDeployExtensions();const r=this.spatial.floors.find(l=>l.id===e);return r?this.listDeferredFloorIds(r.buildingId):this.deployExt.deferredFloorIds}async createDeploymentDevice(e){return this.withSpatialOrg((a,o)=>{const n=a.spatial.floors.find(p=>p.id===e.floorId&&p.buildingId===e.buildingId);if(!n||!a.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId))throw new Error("404 NOT_FOUND: 目标楼层不属于该项目或楼宇。");this.requireDeviceZone(n,a.spatial,e.logicalZoneId);const s=structuredClone(this.latestDeployExtensions()),r=`dev-custom-${crypto.randomUUID()}`,l={id:r,name:e.name.trim(),category:e.category,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId,logicalZoneId:e.logicalZoneId,planPoint:null,physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:null,connectivity:"unknown",version:1,telemetry:{}};return s.extraDevices.push(l),e.category!=="hvac"&&e.category!=="meter"&&(s.meshRoles[r]={proxy:!!e.defaultProxy,relay:!!e.defaultRelay,meshUuid:Os(e.floorId)}),this.invalidateFloorVerification(e.floorId,!0,s),this.saveSpatialChange(o,a.spatial,s),this.pushAudit("device.create",r,"success",l.name),structuredClone(l)})}requireDeviceZone(e,a,o){if(this.requireZoneScope(e,a,o??void 0),o&&!a.zones.some(n=>n.floorId===e.id&&n.id===o))throw new Error("404 NOT_FOUND: 所选功能区不属于该设备所在楼层。")}async updateDeploymentDevice(e,a){const o=await this.editFloorDevice(e,void 0,(n,s,r,l)=>(a.logicalZoneId!==void 0&&this.requireDeviceZone(s,l,a.logicalZoneId),this.invalidateFloorVerification(s.id,!0,r),{...n,name:a.name?.trim()||n.name,logicalZoneId:a.logicalZoneId===void 0?n.logicalZoneId:a.logicalZoneId}));return this.pushAudit("device.update",e,"success",o.name),o}async deleteDeploymentDevice(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备`);const o=this.findAllDevices().find(n=>n.id===e);if(!o)throw new Error(`404 NOT_FOUND: 设备 ${e} 不存在`);this.devices=this.devices.filter(n=>n.id!==e),this.deployExt.extraDevices=this.deployExt.extraDevices.filter(n=>n.id!==e),this.activeOrgId===wt&&(this.deployExt.seedDevicesOverride=structuredClone(this.devices)),this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.deviceId!==e),this.deployExt.groups=this.deployExt.groups.map(n=>({...n,deviceIds:n.deviceIds.filter(s=>s!==e)})),delete this.deployExt.meshRoles[e],delete this.deployExt.deviceParams[e],this.invalidateFloorVerification(o.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device.delete",e,"success",o.name)}async listLightMarkers(e){return this.requireSession(),structuredClone(this.deployExt.lightMarkers.filter(a=>a.floorId===e))}async addLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权编辑回路灯点`);const o=this.spatial.floors.find(s=>s.id===e.floorId);if(!o)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(o.buildingId,o.id),!this.findAllDevices().some(s=>s.id===e.deviceId&&s.floorId===o.id))throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");this.requireManagedFloorPoint(o,e);const n={...e,id:`lm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`};return this.deployExt.lightMarkers.push(n),this.deployExt.layoutRevisionByFloor[e.floorId]=(this.deployExt.layoutRevisionByFloor[e.floorId]??1)+1,this.persistDeployExtensions(),structuredClone(n)}async deleteLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除回路灯点`);const o=this.deployExt.lightMarkers.find(n=>n.id===e);this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.id!==e),o&&(this.deployExt.layoutRevisionByFloor[o.floorId]=(this.deployExt.layoutRevisionByFloor[o.floorId]??1)+1),this.persistDeployExtensions()}async listMeshRoles(e){this.requireSession();const a=new Set(this.findAllDevices().filter(n=>n.floorId===e).map(n=>n.id)),o={};for(const[n,s]of Object.entries(this.deployExt.meshRoles))a.has(n)&&(o[n]={...s});return o}async updateMeshRole(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权修改蓝牙 Mesh 节点角色`);const r={...this.deployExt.meshRoles[e]??{proxy:!1,relay:!1,meshUuid:Os(a)},...o};return this.deployExt.meshRoles[e]=r,this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...r}}async getEdgeSyncState(e){return this.requireSession(),{...this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null}}}async syncEdgeGateway(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权执行边缘同步`);if(!this.findAllDevices().filter(l=>l.floorId===e).some(l=>l.category==="gateway"&&l.connectivity==="online"&&!!l.hardwareBinding))throw new Error("400 BAD_REQUEST: 本层尚无已绑定且在线的边缘网关 / 蓝牙适配器，请先完成网关硬件绑定后再执行同步。");const s=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1};if(!s.dirty){const l={version:s.version,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=l,this.persistDeployExtensions(),this.pushAudit("edge.sync_verify",e,"success",`边缘基线 v${l.version} 无变更校验通过`),{...l}}const r={version:s.version+1,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=r,delete this.deployExt.floorFttRecords[e],this.persistDeployExtensions(),this.pushAudit("edge.sync",e,"success",`边缘基线同步至 v${r.version}`),{...r}}async getDeviceParams(e){return this.requireSession(),{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15,...this.deployExt.deviceParams[e]??{}}}async saveDeviceParams(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权下发设备参数`);const s=(await this.getFloorDevices(a)).find(r=>r.id===e);if(!s)throw new Error("403 FORBIDDEN: 设备不在当前授权楼层");return this.requireFloorWriteScope(s.buildingId,a),this.deployExt.deviceParams[e]={...o},this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...o}}async listDeviceGroups(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))return[];const o=new Set((await this.getFloorDevices(e)).map(n=>n.id));return structuredClone(this.deployExt.groups.filter(n=>n.floorId===e).map(n=>({...n,deviceIds:n.deviceIds.filter(s=>o.has(s))})))}async upsertDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护设备分组`);const o=e.id?this.deployExt.groups.find(l=>l.id===e.id):void 0,n=this.spatial.floors.find(l=>l.id===e.floorId);if(!n||e.id&&(!o||o.floorId!==n.id))throw new Error("无权修改本层以外的分组");this.requireFloorWriteScope(n.buildingId,n.id);const s=new Set((await this.getFloorDevices(n.id)).map(l=>l.id));if(e.deviceIds.some(l=>!s.has(l)))throw new Error("分组成员不属于当前楼层或授权范围");let r;return o?(o.name=e.name.trim()||o.name,o.track=e.track,o.groupType=e.groupType,o.includesAdapter=e.includesAdapter,o.deviceIds=[...e.deviceIds],r=o):(r={...e,id:`grp-${Date.now().toString(36)}`,name:e.name.trim(),deviceIds:[...e.deviceIds]},this.deployExt.groups.unshift(r)),r.track==="mesh_auto"&&this.invalidateFloorVerification(r.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.upsert",r.id,"success",r.name),structuredClone(r)}async deleteDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备分组`);const o=this.deployExt.groups.find(s=>s.id===e),n=this.spatial.floors.find(s=>s.id===o?.floorId);if(!n)throw new Error("分组不存在");this.requireFloorWriteScope(n.buildingId,n.id),this.deployExt.groups=this.deployExt.groups.filter(s=>s.id!==e),o?.track==="mesh_auto"&&this.invalidateFloorVerification(o.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.delete",e,"success")}async listFloorDocs(e){if(!this.requireSession().scope.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看此楼层资料");return structuredClone(this.deployExt.docs.filter(a=>a.floorId===e))}async attachFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权关联工程资料`);const o=this.spatial.floors.find(s=>s.id===e.floorId);if(!o)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(o.buildingId,o.id),e.planVersion!==void 0&&e.planVersion!==o.plan?.planVersion)throw new Error("底图版本已变化，请刷新后重新关联");const n={...e,planVersion:o.plan?.planVersion,id:`doc-${Date.now().toString(36)}`};return this.deployExt.docs.unshift(n),this.persistDeployExtensions(),structuredClone(n)}async updateFloorDocCategory(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权修改工程资料分类`);const n=this.deployExt.docs.find(r=>r.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工程资料 ${e} 不存在`);const s=this.spatial.floors.find(r=>r.id===n.floorId);if(!s)throw new Error("目标楼层不存在");return this.requireFloorWriteScope(s.buildingId,s.id),n.category=a.trim()||n.category,this.persistDeployExtensions(),structuredClone(n)}async deleteFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除工程资料`);const o=this.deployExt.docs.find(s=>s.id===e),n=this.spatial.floors.find(s=>s.id===o?.floorId);if(!n)throw new Error("目标楼层资料不存在");this.requireFloorWriteScope(n.buildingId,n.id),this.deployExt.docs=this.deployExt.docs.filter(s=>s.id!==e),this.persistDeployExtensions()}async upsertConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护系统接入通道`);const o=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===wt?structuredClone(this.connections):[],n=e.endpoint.trim(),s=o.find(p=>p.endpoint===n&&p.id!==e.id&&p.projectId===e.projectId);if(s)throw new Error(`端口冲突警告：局域网端点「${n}」已被通道「${s.name}」占用，请更换端口后重试。`);if(!a.scope.allowedProjectIds.includes(e.projectId)||e.buildingId&&!this.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId&&a.scope.allowedBuildingIds.includes(p.id))||e.floorId&&!this.spatial.floors.some(p=>p.id===e.floorId&&p.buildingId===e.buildingId&&a.scope.allowedFloorIds.includes(p.id)))throw new Error("403 FORBIDDEN: 接入通道超出授权范围");let r;const l=e.id?o.find(p=>p.id===e.id):void 0;if(e.id&&(!l||l.projectId!==e.projectId||!(await this.listConnections(e.projectId)).some(p=>p.id===e.id)))throw new Error("403 FORBIDDEN: 无权修改此通道");if(l){const p=l.endpoint!==n||l.protocol!==e.protocol||l.floorId!==(e.floorId??"")||l.buildingId!==e.buildingId;l.name=e.name.trim()||l.name,l.protocol=e.protocol,l.endpoint=n,l.buildingId=e.buildingId,l.floorId=e.floorId??"",p&&(l.status="pending",l.lastHeartbeatAt=null,l.gatewayId=null,l.pointMappings=[],l.collectedPoints=0,l.calculatedPoints=0),r=l}else r={id:`conn-${Date.now().toString(36)}`,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId??"",name:e.name.trim(),protocol:e.protocol,endpoint:n,status:"pending",collectedPoints:0,calculatedPoints:0,lastHeartbeatAt:null},o.unshift(r);return this.deployExt.connectionsOverride=o,this.connections=structuredClone(o),this.persistDeployExtensions(),this.pushAudit("connection.upsert",r.id,"success",`${r.name} (${r.endpoint})`),structuredClone(r)}async deleteConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除系统接入通道`);const o=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===wt?structuredClone(this.connections):[];if(!(await this.listConnections("")).some(s=>s.id===e))throw new Error("403 FORBIDDEN: 无权删除此通道");const n=o.filter(s=>s.id!==e);this.deployExt.connectionsOverride=n,this.connections=structuredClone(n),this.persistDeployExtensions(),this.pushAudit("connection.delete",e,"success")}async restartEdgeService(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权重启边缘服务`);if(!a.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 无权重启此项目");this.pushAudit("edge.restart",e,"success","已下发重启边缘服务指令")}async listPlanChangeAlerts(e){const{scope:a}=this.requireSession();if(!a.allowedBuildingIds.includes(e))return{};const o=new Set(a.allowedFloorIds),n=this.spatial.floors.filter(l=>l.buildingId===e&&o.has(l.id)),{planChangeAlerts:s}=this.latestDeployExtensions(),r={};for(const{id:l}of n)s[l]&&(r[l]={...s[l]});return r}async clearPlanChangeAlert(e,a){await this.withSpatialOrg((o,n)=>{const s=o.spatial.floors.find(g=>g.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireZoneScope(s,o.spatial),!s.plan||s.plan.planVersion!==a.expectedPlanVersion||ia(s))throw new Error("409 CONFLICT: 请先核对当前图纸及管理边界。");const r=this.latestDeployExtensions();if(!r.planChangeAlerts[e])return;const l=this.orgDevices(r).filter(g=>g.floorId===e&&g.planPoint),p=r.lightMarkers.filter(g=>g.floorId===e),u=new Map(a.devices.map(g=>[g.deviceId,g.version])),m=new Map(a.lightMarkers.map(g=>[g.id,g]));if(u.size!==l.length||l.some(g=>u.get(g.id)!==g.version)||m.size!==p.length||p.some(g=>m.get(g.id)?.x!==g.x||m.get(g.id)?.y!==g.y))throw new Error("409 CONFLICT: 待核对的设备或灯点已变更，请重新打开核对清单。");for(const g of l)this.requireManagedFloorPoint(s,g.planPoint);for(const g of p)this.requireManagedFloorPoint(s,g);const v=structuredClone(r),k=g=>g.floorId===e&&g.planPoint&&g.planPoint.planVersion!==a.expectedPlanVersion?{...g,planPoint:{...g.planPoint,planVersion:a.expectedPlanVersion},version:g.version+1}:g;v.extraDevices=v.extraDevices.map(k),o.id===wt&&(v.seedDevicesOverride=(v.seedDevicesOverride??this.devices).map(k)),delete v.planChangeAlerts[e],this.saveSpatialChange(n,o.spatial,v),this.pushAudit("floor.plan_point_review",e,"success",`v${a.expectedPlanVersion} · ${l.length} 台设备`)})}async getFloorFttRecord(e){this.requireSession();const a=this.deployExt.floorFttRecords[e];if(!a)return null;const o=this.deployExt.edgeSyncByFloor[e]??{dirty:!1},n=this.getFloorElectricalSignature(e);return o.dirty||this.deployExt.planChangeAlerts[e]||!a.diagnosticReceipt||a.electricalSignature!==n?null:{...a}}async recordFloorFttPass(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权登记全层自检凭证`);const s=this.spatial.floors.find(m=>m.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(s.buildingId,s.id),ia(s))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");const r=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};if(!o)throw new Error("缺少已确认的逐设备回执");const l=this.deploymentDiagnostics.get([this.activeOrgId,n.userId,o.requestId].join("/")),p=this.findAllDevices().filter(m=>m.floorId===e);if(o.configSignature!==this.getFloorConfigSignature(e)||!l||l.signature!==o.configSignature||l.request.kind!=="floor_test"||l.request.floorId!==e||l.receipt.results.length!==p.length||a!==p.length||!a||r.dirty||!r.lastSyncedAt||this.deployExt.deferredFloorIds.includes(e)||this.deployExt.planChangeAlerts[e]||this.spatial.zones.some(m=>m.floorId===e&&Va(m,s))||p.some(m=>!m.planPoint||!m.physicalInstalled||!m.hardwareBinding||m.connectivity!=="online"||!l.receipt.results.some(v=>v.targetId===m.id&&v.status==="confirmed")))throw new Error("409 CONFLICT: 全层回执、配置或本期范围已变化");const u={floorId:e,passedAt:new Date().toISOString(),deviceCount:a,edgeSyncVersion:r.version,configSignature:this.getFloorConfigSignature(e),electricalSignature:this.getFloorElectricalSignature(e),mode:"demo_sim",diagnosticReceipt:structuredClone(l.receipt)};return this.deployExt.floorFttRecords[e]=u,this.persistDeployExtensions(),{...u}}getOrCreateProjectCalendar(e){const a=e||ce.projectId,o=this.calendarsByProject.get(a);if(o)return o;const n={projectId:a,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:new Date().toISOString()};return this.calendarsByProject.set(a,n),n}async getAnalysisReport(e,a,o){this.requireSession();const n=a==="today"?1:a==="7d"?7:30,s=a==="today"?["08:00","10:00","12:00","14:00","16:00","18:00","20:00","22:00"]:["D1","D2","D3","D4","D5","D6","D7","D8"],r=this.spatial.floors.find(c=>c.id===o),l=r?this.spatial.buildings.find(c=>c.id===r.buildingId):this.spatial.buildings.find(c=>c.id===o),p=l?this.spatial.projects.find(c=>c.id===l.projectId):this.spatial.projects.find(c=>c.id===o),u=r?[p?.name,l?.name,r.name].filter(Boolean).join(" / "):l?[p?.name,l.name].filter(Boolean).join(" / "):p?.name??o,m=new Set(r?[r.id]:l?this.spatial.floors.filter(c=>c.buildingId===l.id).map(c=>c.id):p?this.spatial.floors.filter(c=>this.spatial.buildings.some(S=>S.id===c.buildingId&&S.projectId===p.id)).map(c=>c.id):[]),v=this.findAllDevices().filter(c=>m.has(c.floorId)),k=this.spatial.zones.filter(c=>m.has(c.floorId)),g={energy:"kWh",environment:"ppm",occupancy:"%",health:"%",carbon:"kgCO₂"};if(v.length===0){const c=g[e],S={category:e,range:a,scopeId:o,scopeLabel:u,updatedAt:new Date().toISOString(),unit:c,kpis:[{key:"total",label:"当前范围数据",value:"0",unit:c,delta:"暂无设备接入",trend:"flat"}],series:s.map(x=>({label:x,value:0})),zoneBreakdown:k.map(x=>({zoneId:x.id,zoneName:x.name,value:0,unit:c,status:"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${o}`,{kpis:S.kpis.length}),S}const h={energy:{unit:"kWh",kpis:[{key:"total",label:"累计用电量",value:String(Math.round(318*n)),unit:"kWh",delta:"-6.4%",trend:"down"},{key:"hvac",label:"暖通占比",value:"54.2",unit:"%",delta:"-2.1%",trend:"down"},{key:"lighting",label:"照明占比",value:"28.6",unit:"%",delta:"-4.8%",trend:"down"},{key:"eui",label:"单位面积能耗",value:(.23*n).toFixed(2),unit:"kWh/m²",delta:"优于基准",trend:"flat"}],base:[28,34,48,52,49,44,38,25]},environment:{unit:"ppm",kpis:[{key:"temp",label:"平均室内温度",value:"23.3",unit:"°C",delta:"达标 98%",trend:"flat"},{key:"hum",label:"平均相对湿度",value:"52.0",unit:"%RH",delta:"舒适区间",trend:"flat"},{key:"co2",label:"峰值 CO₂",value:"640",unit:"ppm",delta:"< 800 ppm",trend:"up"},{key:"pm25",label:"室内 PM2.5",value:"14",unit:"μg/m³",delta:"优",trend:"down"}],base:[420,480,560,640,610,590,520,450]},occupancy:{unit:"%",kpis:[{key:"peak",label:"峰值工位占用率",value:"76",unit:"%",delta:"+4.2%",trend:"up"},{key:"avg",label:"工作日均值",value:"58",unit:"%",delta:"+1.5%",trend:"up"},{key:"meeting",label:"会议室利用率",value:"64",unit:"%",delta:"4 场/日",trend:"flat"},{key:"idle",label:"空置能耗浪费",value:"3.1",unit:"%",delta:"-1.8%",trend:"down"}],base:[12,45,72,76,68,74,52,18]},health:{unit:"%",kpis:[{key:"online",label:"设备在线率",value:(v.filter(c=>c.connectivity==="online").length/v.length*100).toFixed(1),unit:"%",delta:`${v.filter(c=>c.connectivity==="online").length} / ${v.length} 在线`,trend:"down"},{key:"ack",label:"指令回读成功率",value:"96.2",unit:"%",delta:"排除离线 100%",trend:"flat"},{key:"mttr",label:"平均修复时长",value:"28",unit:"min",delta:"-12%",trend:"down"},{key:"alarms",label:"活跃告警数",value:String(this.alarms.filter(c=>m.has(c.floorId)&&c.status==="active").length),unit:"条",delta:"当前范围",trend:"up"}],base:[100,100,100,83,83,83,83,83]},carbon:{unit:"kgCO₂",kpis:[{key:"total",label:"累计碳排放",value:(167.6*n).toFixed(1),unit:"kgCO₂",delta:"-6.4%",trend:"down"},{key:"factor",label:"电网排放因子",value:"0.5271",unit:"kg/kWh",delta:"南方电网",trend:"flat"},{key:"saved",label:"策略减排估算",value:(19.4*n).toFixed(1),unit:"kgCO₂",delta:"照明+暖通",trend:"up"},{key:"intensity",label:"碳排强度",value:(.12*n).toFixed(2),unit:"kg/m²",delta:"达标",trend:"down"}],base:[15,18,25,27,26,23,20,13]}}[e],w={category:e,range:a,scopeId:o,scopeLabel:u,updatedAt:new Date().toISOString(),kpis:h.kpis,unit:h.unit,series:h.base.map((c,S)=>({label:s[S],value:Math.round(c*(e==="energy"||e==="carbon"?n/2+.5:1)),baseline:Math.round(c*1.08)})),zoneBreakdown:k.slice(0,4).map((c,S)=>({zoneId:c.id,zoneName:c.name,value:h.base[(S+1)%h.base.length],unit:h.unit,status:e==="health"&&S===1?"warning":"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${o}`,{kpis:w.kpis.length}),w}async listScenes(e){return this.requireSession(),this.activeOrgId!==wt?[]:structuredClone(this.scenes.filter(a=>!e||a.floorId===e))}async createScene(e){const a=this.requireSession();if(!a.scope.canEditScenes)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建场景`);const o={id:`scn-${Date.now().toString(36)}`,projectId:e.projectId,floorId:e.floorId,name:e.name,description:e.description,enabled:!0,scheduleSummary:"手动触发",actions:e.actions,lastExecutedAt:null};return this.scenes.unshift(o),this.record("REST","createScene","POST /api/v1/scenes",o,e),this.pushAudit("scene.create",o.id,"success",o.name),structuredClone(o)}async executeScene(e){const a=this.scenes.find(n=>n.id===e);if(!a)throw new Error(`404 NOT_FOUND: 场景 ${e} 不存在`);const o=await this.dispatchControlBatch({floorId:a.floorId,idempotencyKey:`scene-${e}-${Date.now()}`,targets:a.actions,reason:`触发场景：${a.name}`});return a.lastExecutedAt=new Date().toISOString(),a.lastBatchId=o.batchId,o}async getRuntimeSettings(e){this.requireSession();const a=e||ce.projectId,o=this.getOrCreateProjectCalendar(a),n=this.rules.filter(s=>s.projectId===a);return structuredClone({projectId:a,calendar:o,rules:n})}async previewCalendarImpact(e,a,o){this.requireSession();const n=this.getOrCreateProjectCalendar(e),s=o>=n.nightGuardStart?`下班时间 ${o} 与夜间巡检起点 ${n.nightGuardStart} 存在交叠冲突`:void 0,r=[{ruleId:"rule-lt-01",ruleName:"工作日照明定时开启",category:"lighting",beforeWindow:`${n.workdayStart} - ${n.workdayEnd}`,afterWindow:`${a} - ${o}`},{ruleId:"rule-hvac-01",ruleName:"实验区暖通预冷与下班关闭",category:"hvac",beforeWindow:`${n.workdayStart} (-30m) ~ ${n.workdayEnd} (+30m)`,afterWindow:`${a} (-30m) ~ ${o} (+30m)`,conflictWarning:s},{ruleId:"scn-e7f-night",ruleName:"夜间节能巡检窗口",category:"night_guard",beforeWindow:`${n.nightGuardStart} - ${n.nightGuardEnd}`,afterWindow:`${n.nightGuardStart} - ${n.nightGuardEnd}`,conflictWarning:s}];return this.record("REST","previewCalendarImpact","POST /api/v1/settings/calendar/impact-preview",r,{projectId:e,workdayStart:a,workdayEnd:o}),r}async saveWorkCalendar(e,a,o,n){const s=this.requireSession(),r=e||ce.projectId;if(!s.scope.canEditSettings)throw this.pushAudit("settings.calendar",r,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权修改应用设置`);const l=this.getOrCreateProjectCalendar(r);if(l.version!==n)throw new Error(`409 CONFLICT: 运行日历已被更新至 v${l.version}`);if(a>=o)throw new Error("400 BAD_REQUEST: 上班时间必须早于下班时间");const p={...l,projectId:r,workdayStart:a,workdayEnd:o,version:l.version+1,updatedAt:new Date().toISOString()};return this.calendarsByProject.set(r,p),this.record("REST","saveWorkCalendar","PUT /api/v1/settings/calendar",p,{projectId:r,workdayStart:a,workdayEnd:o,expectedVersion:n}),this.pushAudit("settings.calendar",r,"success",`${a}-${o}`),structuredClone(p)}async toggleRuntimeRule(e,a,o){const n=this.requireSession();if(!n.scope.canEditSettings)throw this.pushAudit("settings.rule_toggle",e,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权启停应用设置规则`);const s=this.rules.find(r=>r.id===e);if(!s)throw new Error(`404 NOT_FOUND: 规则 ${e} 不存在`);if(s.version!==o)throw new Error(`409 CONFLICT: 规则版本冲突（当前 v${s.version}）`);return s.enabled=a,s.version+=1,s.lastAppliedAt=new Date().toISOString(),this.record("REST","toggleRuntimeRule",`PATCH /api/v1/settings/rules/${e}`,s,{enabled:a,expectedVersion:o}),this.pushAudit("settings.rule_toggle",e,"success",a?"启用":"停用"),structuredClone(s)}async listOrgMembers(){return this.requireSession(),structuredClone(this.members)}async inviteOrgMember(e,a){if(!this.requireSession().scope.canManageMembers)throw this.pushAudit("org.invite",e,"denied","仅管理员可邀请成员"),new Error("403 FORBIDDEN: 仅管理员可邀请成员");const n=Ht[a],s={userId:`inv-${Date.now().toString(36)}`,displayName:e.split("@")[0]||e,email:e,role:a,roleLabel:n.roleLabel,scopeSummary:"待激活后分配范围",status:"invited",lastActiveAt:null};return this.members.unshift(s),this.record("REST","inviteOrgMember","POST /api/v1/org/invites",s,{email:e,role:a}),this.pushAudit("org.invite",e,"success",n.roleLabel),structuredClone(s)}async listAuditLogs(){if(!this.requireSession().scope.canViewAuditLogs)throw this.pushAudit("audit.read","org.audit_logs","denied","仅授权管理员可只读查阅审计日志"),new Error("403 FORBIDDEN: 仅授权管理员可查阅审计日志");return structuredClone(this.auditLogs)}async listOverrides(){const e=this.requireSession();return this.reconcileOverrides(),e.scope.canGrantOverride?structuredClone(this.overrides):structuredClone(this.overrides.filter(a=>a.targetUserId===e.userId))}async grantOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.grant",e.targetUserId,"denied","仅机构/项目管理员可审批临时提权"),new Error("403 FORBIDDEN: 仅管理员可授予限时提权");const o=e.reason.trim();if(!o)throw new Error("400 BAD_REQUEST: 必须填写提权事由");if(![2,8,24].includes(e.durationHours))throw new Error("400 BAD_REQUEST: 提权有效期必须为 2h / 8h / 24h");const n=this.members.find(l=>l.userId===e.targetUserId);if(!n)throw new Error(`404 NOT_FOUND: 目标成员 ${e.targetUserId} 不存在`);if(n.role!=="operator")throw new Error("400 BAD_REQUEST: 仅支持为运营人员授予临时提权");const s=Date.now(),r={id:`ovr-${s.toString(36)}`,targetUserId:n.userId,targetUserName:n.displayName,module:e.module,durationHours:e.durationHours,grantedAt:new Date(s).toISOString(),expiresAt:new Date(s+e.durationHours*36e5).toISOString(),approvedBy:a.displayName,reason:o,status:"active",revokedAt:null,revokedBy:null};return this.overrides.unshift(r),this.applyOverridesToSession(),this.record("REST","grantOverride","POST /api/v1/org/overrides",r,e),this.pushAudit("override.grant",`${n.displayName} ｜ ${e.module==="deployment"?"系统部署":"应用设置"}`,"success",`${e.durationHours}h ｜ ${o}`),structuredClone(r)}async revokeOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.revoke",e,"denied","仅管理员可收回临时提权"),new Error("403 FORBIDDEN: 仅管理员可收回限时提权");const o=this.overrides.find(n=>n.id===e);if(!o)throw new Error(`404 NOT_FOUND: 提权记录 ${e} 不存在`);return o.status="revoked",o.revokedAt=new Date().toISOString(),o.revokedBy=a.displayName,this.applyOverridesToSession(),this.record("REST","revokeOverride",`POST /api/v1/org/overrides/${e}/revoke`,o),this.pushAudit("override.revoke",`${o.targetUserName} ｜ ${o.module==="deployment"?"系统部署":"应用设置"}`,"success","管理员提前收回"),structuredClone(o)}subscribeFloorEvents(e,a){return e!==ce.floorId?()=>{}:(this.listeners.add(a),()=>{this.listeners.delete(a)})}emit(e){this.record("WS",e.type,`WS /ws/v1/stream?floorId=${ce.floorId}`,e),this.listeners.forEach(a=>a(e))}}function Ir(t){const e=new Map,a=2e3,o=()=>e.clear(),n=(r,l)=>{const p=e.get(r);if(p&&p.expiresAt>Date.now())return p.promise;const u={promise:l(),expiresAt:1/0};return e.set(r,u),u.promise.then(()=>{u.expiresAt=Date.now()+a},()=>{e.get(r)===u&&e.delete(r)}),u.promise};return{adapter:new Proxy(t,{get(r,l,p){if(l==="subscribeFloorEvents")return(m,v)=>r.subscribeFloorEvents(m,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&e.delete(`getFloorDevices:${m}`),k.type==="alarm.changed"&&(e.delete(`listAlarms:${m}`),e.delete(`listWorkOrders:${m}`)),v(k)));if(l==="getSpatialTree")return()=>n("getSpatialTree",()=>r.getSpatialTree());if(l==="getFloorDevices")return m=>n(`getFloorDevices:${m}`,()=>r.getFloorDevices(m));if(l==="listAlarms")return m=>n(`listAlarms:${m}`,()=>r.listAlarms(m));if(l==="listWorkOrders")return m=>n(`listWorkOrders:${m}`,()=>r.listWorkOrders(m));const u=Reflect.get(r,l,p);if(typeof u=="function"){const m=String(l),v=m.startsWith("get")||m.startsWith("list")||m.startsWith("subscribe")||m.startsWith("preview");return(...k)=>(v||o(),u.apply(r,k))}return u}}),clear:o}}const Uo=["org_admin","project_admin","operator","space_user"],Er=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function He(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Vo(t){return t?t.slice(0,16).replace("T"," "):"—"}function to(t){return t==="deployment"?"系统部署":"运行设置"}async function kr(t,e,a,o,n){const s=a.scope.canManageMembers,r=a.scope.canGrantOverride,l=a.scope.canViewAuditLogs,p=r||a.role==="operator",u=a.role!=="space_user";let m="profile";const v=e.mode==="live";let k=[],g=[],F=[],h={state:"loaded"},w={state:"loaded"},c={state:"loaded"};function S(G,B){const{status:V,detail:ue}=sa(G);return V==="forbidden"?{state:"forbidden",message:`无权查看${B}（403）`}:{state:"error",message:`${B}加载失败：${ue}`}}let x="",q="all",K="all",H="all",Y=!1,ie=!1,U="",ve=a.displayName,D=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",te=v?"":"138-0013-8072",me="",Ae="";const Be={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function qe(G){const[B,V,ue,ge]=await Promise.allSettled([G?e.getSession():Promise.resolve(null),u?e.listOrgMembers():Promise.resolve([]),p?e.listOverrides():Promise.resolve([]),l?e.listAuditLogs():Promise.resolve([])]);V.status==="fulfilled"?(k=V.value,h={state:"loaded"}):(k=[],h=S(V.reason,"成员列表")),ue.status==="fulfilled"?(g=ue.value,w={state:"loaded"}):(g=[],w=S(ue.reason,"限时提权记录")),ge.status==="fulfilled"?(F=ge.value,c={state:"loaded"}):(F=[],c=S(ge.reason,"审计日志")),G&&B.status==="fulfilled"&&B.value&&(a=B.value,o(B.value))}async function ae(){await qe(!0),Z()}await qe(!1);function le(){const G=["profile"];return u&&G.push("members","roles"),p&&G.push("overrides"),l&&G.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${G.map(B=>{const V=Be[B],ue=B==="overrides"?g.filter(ge=>ge.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${m===B}" data-anav="${B}">
                  ${ke(V.icon,16)}
                  <span>${V.label}</span>
                  ${ue>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ue}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function j(){return m==="members"&&s?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':m==="overrides"&&r?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':m==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function _(){const G=a.scope.activeOverrides.filter(V=>V.status==="active"),B=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${He(a.roleLabel)}</span>
        </div>
        ${v?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${He(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${He(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${He(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${He(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${He(ve)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${He(D)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${He(te)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${He(B)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${He(As[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${He(a.roleLabel)}</span>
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
          ${G.length>0?G.map(V=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${He(to(V.module))}（${V.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${He(V.approvedBy)} ｜ 到期时间：${He(Vo(V.expiresAt))} ｜ 事由：${He(V.reason)}</span>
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
    `}function X(){if(h.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${He(h.message??"成员列表加载失败")}</div>`;const G=x.trim().toLowerCase(),B=k.filter(V=>q!=="all"&&V.role!==q?!1:G?`${V.displayName} ${V.email} ${V.roleLabel} ${V.scopeSummary}`.toLowerCase().includes(G):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${He(x)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${q==="all"?"selected":""}>全部角色（${k.length}）</option>
            ${Uo.map(V=>`<option value="${V}" ${q===V?"selected":""}>${He(Rt[V])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${B.length} / ${k.length} 人</span>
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
                              <span class="pacom-pop-avatar">${He(V.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${He(V.displayName)}</div>
                                ${s?`<div class="pacom-row-sub">${He(V.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${V.role==="org_admin"||V.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${He(V.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${He(V.scopeSummary)}</span></td>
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
    `}function fe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Uo.map(G=>{const B=k.filter(V=>V.role===G).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${He(Rt[G])}</span>
                  <span class="pacom-setting-desc">${He(As[G])}</span>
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
                ${Er.map(G=>`
                  <tr>
                    <td><strong style="font-weight:450;">${He(G.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${G.org_admin.tone}">${He(G.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${G.project_admin.tone}">${He(G.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${G.operator.tone}">${He(G.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${G.space_user.tone}">${He(G.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Fe(){return w.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${He(w.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(B=>B.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${g.length===0?`<tr><td colspan="${r?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${r?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(B=>`
                          <tr>
                            <td><strong style="font-weight:450;">${He(B.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${He(to(B.module))}</span></td>
                            <td>
                              <div>${B.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${He(Vo(B.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${He(B.approvedBy)}</div>
                              <div class="pacom-row-sub">${He(B.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${B.status==="active"?"pacom-badge--online":B.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${B.status==="active"?"生效中":B.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${r?`<td style="text-align:right;">
                                    ${B.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${He(B.id)}">提前收回</button>`:`<span class="pacom-row-sub">${B.revokedBy?`${He(B.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Te(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${He(c.message??"审计日志加载失败")}</div>`;const G=F.filter(B=>{if(K==="success"&&B.result!=="success"||K==="denied"&&B.result==="success")return!1;if(H!=="all"){const V=`${B.action} ${B.target}`.toLowerCase();if(H==="control"&&!V.includes("control")&&!V.includes("scene")||H==="alarm"&&!V.includes("alarm")&&!V.includes("work")||H==="deploy"&&!V.includes("deploy")&&!V.includes("plan")&&!V.includes("hardware")&&!V.includes("project")&&!V.includes("building")&&!V.includes("floor")&&!V.includes("zone")||H==="settings"&&!V.includes("settings")||H==="override"&&!V.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${H==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${H==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${H==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${H==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${H==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${H==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${K==="all"}" data-audit-filter="all">全部（${F.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${K==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${K==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${G.length} 条只读记录</span>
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
              ${G.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':G.map(B=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${He(B.action)}</div>
                            ${B.detail?`<div class="pacom-row-sub">${He(B.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${He(B.target)}</code></td>
                          <td>
                            <div>${He(B.actor)}</div>
                            <div class="pacom-row-sub">${He(Rt[B.role]??B.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${He(Vo(B.at))}</span></td>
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
    `}function Pe(){const G=[];if(Y&&s){const B=a.role==="org_admin"?Uo:["project_admin","operator","space_user"];G.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${U?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${He(U)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${B.map(V=>`<option value="${V}" ${V==="space_user"?"selected":""}>${He(Rt[V])}</option>`).join("")}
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
        </div>`)}if(ie&&r){const B=k.filter(V=>V.role==="operator");G.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${U?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${He(U)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${B.length===0?'<option value="">暂无运营人员</option>':B.map(V=>`<option value="${He(V.userId)}">${He(V.displayName)}（${He(V.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${He(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${B.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return G.join("")}function Z(){const G=Be[m],B=j();Rn(t,"account",{scrollContext:[m],menu:le(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${He(a.roleLabel)}</span>`,dialogs:Pe(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${B?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${G.label}</h2>
                  <p class="pacom-unified-subtitle">${G.subtitle}</p>
                </div>
                ${B?`<div class="pacom-unified-head-actions">${B}</div>`:""}
              </div>
              ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${He(me)}</span></div>`:""}
              ${Ae?`<div class="pacom-alert-banner">${He(Ae)}</div>`:""}
              ${m==="profile"?_():m==="members"?X():m==="roles"?fe():m==="overrides"?Fe():Te()}
            </div>
          </div>`}),se()}function se(){t.querySelectorAll("[data-anav]").forEach(B=>{B.addEventListener("click",()=>{m=B.dataset.anav??"profile",me="",Ae="",Z()})}),t.querySelector('[data-role="profile-form"]')?.addEventListener("submit",B=>{B.preventDefault();const V=new FormData(B.currentTarget);ve=String(V.get("displayName")??"").trim()||a.displayName,D=String(V.get("jobTitle")??"").trim()||D,te=String(V.get("phone")??"").trim()||te,me=`已保存个人资料：${ve}（${D}）｜ ${te}`,Z()}),t.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{n()}),t.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Y=!0,ie=!1,U="",Z()}),t.querySelector("[data-open-grant]")?.addEventListener("click",()=>{ie=!0,Y=!1,U="",Z()}),t.querySelectorAll("[data-close-modals]").forEach(B=>{B.addEventListener("click",()=>{Y=!1,ie=!1,U="",Z()})}),t.querySelectorAll("[data-modal-scrim]").forEach(B=>{B.addEventListener("click",V=>{V.target===B&&(Y=!1,ie=!1,U="",Z())})}),t.querySelector("[data-member-search]")?.addEventListener("input",B=>{const V=B.currentTarget,ue=V.selectionStart??V.value.length;x=V.value,Z();const ge=t.querySelector("[data-member-search]");ge&&(ge.focus(),ge.setSelectionRange(ue,ue))}),t.querySelector("[data-role-filter]")?.addEventListener("change",B=>{q=B.currentTarget.value,Z()}),t.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),U="",Ae="";const V=B.currentTarget;if(V.inert)return;const ue=new FormData(V);V.inert=!0;try{const ge=await e.inviteOrgMember(String(ue.get("email")??""),String(ue.get("role")));Y=!1,U="",me=`已向 ${ge.email} 发送「${ge.roleLabel}」邀请。`,await ae()}catch(ge){if(U=ge instanceof Error?ge.message:String(ge),V.isConnected){const Ge=V.querySelector('[data-role="account-modal-error"]'),W=Ge??document.createElement("div");W.className="pacom-alert-banner",W.setAttribute("role","alert"),W.setAttribute("data-role","account-modal-error"),W.textContent=U,Ge||V.querySelector(".dep-modal-body")?.prepend(W)}}finally{V.inert=!1,U&&V.isConnected&&V.querySelector('[type="submit"]')?.focus()}}),t.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),U="",Ae="";const V=B.currentTarget;if(V.inert)return;const ue=new FormData(V);V.inert=!0;try{const ge=await e.grantOverride({targetUserId:String(ue.get("targetUserId")??""),module:String(ue.get("module")??"deployment"),durationHours:Number(ue.get("durationHours")??8),reason:String(ue.get("reason")??"")});ie=!1,U="",me=`已为「${ge.targetUserName}」开启「${to(ge.module)}」${ge.durationHours} 小时限时修改权，到期自动收回。`,await ae()}catch(ge){if(U=ge instanceof Error?ge.message:String(ge),V.isConnected){const Ge=V.querySelector('[data-role="account-modal-error"]'),W=Ge??document.createElement("div");W.className="pacom-alert-banner",W.setAttribute("role","alert"),W.setAttribute("data-role","account-modal-error"),W.textContent=U,Ge||V.querySelector(".dep-modal-body")?.prepend(W)}}finally{V.inert=!1,U&&V.isConnected&&V.querySelector('[type="submit"]')?.focus()}}),t.querySelectorAll("[data-revoke-override]").forEach(B=>{B.addEventListener("click",async()=>{const V=B.dataset.revokeOverride;if(V){Ae="";try{const ue=await e.revokeOverride(V);me=`已提前收回「${ue.targetUserName}」的「${to(ue.module)}」限时修改权。`,await ae()}catch(ue){Ae=ue instanceof Error?ue.message:String(ue),Z()}}})}),t.querySelectorAll("[data-audit-filter]").forEach(B=>{B.addEventListener("click",()=>{K=B.dataset.auditFilter??"all",Z()})}),t.querySelector("[data-audit-cat]")?.addEventListener("change",B=>{H=B.currentTarget.value??"all",Z()})}Z()}const Ra={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},jr={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},xr={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Cr(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("modbus")||e.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":e.includes("co₂")||e.includes("co2")||e.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Fr(t){return t.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:t.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Wo(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("vav")||t.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:e.includes("co₂")||e.includes("co2")||t.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Dr(t,e,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),n=o.get("alarm"),s=o.get("wo"),r=a.scope.canManageAlarms;let l=Na(await e.getSpatialTree(),a.scope);function p(G){return G.level==="floor"?l.floors.some(B=>B.id===G.floorId)?G:{level:"all-projects"}:G.level==="building"?l.buildings.some(B=>B.id===G.buildingId)?G:{level:"all-projects"}:G.level==="project"?l.projects.some(B=>B.id===G.projectId)?G:{level:"all-projects"}:{level:"all-projects"}}let u=p(Tn()),m=!1,v="",k=[],g=[],F=[],h=s?"workorders":"alarms",w="all",c="all",S="all",x="impact",q=!1,K="",H=n,Y=s,ie=null,U=null,ve="resolved";const D=new Set,te=new Map,me=new Map,Ae=new Map,Be=new Map;let qe=0,ae="loaded",le="loaded",j=[],_="",X="";function fe(G){if(G.level==="floor")return l.floors.some(B=>B.id===G.floorId)?[G.floorId]:[];if(G.level==="building")return l.buildings.some(B=>B.id===G.buildingId)?l.floors.filter(B=>B.buildingId===G.buildingId).map(B=>B.id):[];if(G.level==="project"){if(!l.projects.some(V=>V.id===G.projectId))return[];const B=new Set(l.buildings.filter(V=>V.projectId===G.projectId).map(V=>V.id));return l.floors.filter(V=>B.has(V.buildingId)).map(V=>V.id)}return l.floors.map(B=>B.id)}function Fe(G){const B=Be.get(G.id);if(B)return B;const V=G.id.match(/(\d+)$/),ue=`WO-2026-${V?V[1]:G.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,ge={estCost:"¥ 450",actualCost:G.status==="closed"?"¥ 380":"--",cmmsNo:ue,assigneeGroup:"暖通运维组",tasks:[{id:`${G.id}-t1`,label:"核查设备供电与现场指示灯状态",done:G.status!=="open"},{id:`${G.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:G.status==="resolved"||G.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:G.createdAt?G.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ue}）`}]};return Be.set(G.id,ge),ge}async function Te(){const G=++qe,B=fe(u);if(ae="loaded",le="loaded",j=[],B.length===0){k=[],g=[],F=[],D.clear(),se();return}const V=[],ue=[],ge=[],Ge=[];let W=0,Le=0,he=0,ze=0,Ze=0,M=0;for(let ee=0;ee<B.length;ee+=4){const Ee=await Promise.all(B.slice(ee,ee+4).map(async oe=>{const[xe,y,P]=await Promise.allSettled([e.listAlarms(oe),e.listWorkOrders(oe),e.getFloorDevices(oe)]);return{fid:oe,aRes:xe,wRes:y,dRes:P}}));if(G!==qe)return;for(const{fid:oe,aRes:xe,wRes:y,dRes:P}of Ee){const re=l.floors.find(T=>T.id===oe),$=[(re?l.buildings.find(T=>T.id===re.buildingId):void 0)?.name,re?.name].filter(Boolean).join(" ")||oe,L=pi(oe,a.scope,P.status==="fulfilled"?P.value:[],xe.status==="fulfilled"?xe.value:[],y.status==="fulfilled"?y.value:[]);if(a.scope.allowedZoneIds?.length&&P.status==="rejected"){const T=sa(P.reason);T.status==="forbidden"?(Le++,Ze++):(he++,M++),Ge.push(`${$} 无法核实功能区的设备范围：${T.detail}`);continue}if(xe.status==="fulfilled")W+=1,V.push(...L.alarms);else{const T=sa(xe.reason);T.status==="forbidden"?Le+=1:he+=1,Ge.push(`${$} 告警：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}if(y.status==="fulfilled")ze+=1,ue.push(...L.orders);else{const T=sa(y.reason);T.status==="forbidden"?Ze+=1:M+=1,Ge.push(`${$} 工单：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}if(P.status==="fulfilled")ge.push(...Qo(P.value,oe,a.scope));else{const T=sa(P.reason);Ge.push(`${$} 设备资料：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}}}if(G!==qe)return;k=V,g=ue,F=ge,j=Ge,ae=Le+he===0?"loaded":W>0?"partial":he===0?"forbidden":"error",le=Ze+M===0?"loaded":ze>0?"partial":M===0?"forbidden":"error";const z=new Set(k.filter(ee=>ee.status==="active"&&!te.has(ee.id)).map(ee=>ee.id));for(const ee of Array.from(D))z.has(ee)||D.delete(ee);g.forEach(ee=>Fe(ee)),se()}function Pe(G){if(!G)return{name:"楼层通用",zone:"当前范围",dev:null};const B=F.find(ge=>ge.id===G)??null;if(!B)return{name:G,zone:"当前范围",dev:null};const V=B.logicalZoneId?l.zones.find(ge=>ge.id===B.logicalZoneId)?.name??xr[B.logicalZoneId]:void 0,ue=l.floors.find(ge=>ge.id===B.floorId)?.name??"当前楼层";return{name:B.name,zone:V??ue,dev:B}}async function Z(G){const B=Pe(G.deviceId).dev;if(!B){Ae.set(G.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${G.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),H=G.id,se();return}if(B.connectivity==="offline"){Ae.set(G.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${B.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),H=G.id,se();return}if(!e.runDeploymentDiagnostic||!a.scope.canEditDeployment){Ae.set(G.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),H=G.id,se();return}try{const V=await e.runDeploymentDiagnostic({requestId:`ftt-alm-${G.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:B.projectId,floorId:B.floorId,objectId:B.id,deviceIds:[B.id]}),ue=V.results.find(Ge=>Ge.targetId===B.id),ge=ue?.status==="confirmed";Ae.set(G.id,{verdict:ge?"pass":"fail",summary:ge?`自检通过（PASS）：「${B.name}」已收到网关诊断确认回执（${V.requestId}）。`:`自检未通过（FAIL）：「${B.name}」诊断状态 ${ue?.status??"failed"}（${ue?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${V.requestId}（模式：${V.mode}）`,`2. 设备回执状态：${ue?.status??"failed"}${ue?.message?` ｜ ${ue.message}`:""}`]})}catch(V){Ae.set(G.id,{verdict:"fail",summary:`单机自检请求失败：${V instanceof Error?V.message:String(V)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}H=G.id,se()}function se(){const G=k.filter(M=>M.status==="active"&&!te.has(M.id)),B=g.filter(M=>!Fe(M).cancelled&&(M.status==="open"||M.status==="assigned"||M.status==="in_progress")),V=k.filter(M=>M.status!=="active").length+me.size,ue=0,ge=te.size,Ge=K.trim().toLowerCase(),W=k.filter(M=>{const z=te.has(M.id);if(w==="snoozed"){if(!z)return!1}else if(w==="active"){if(M.status!=="active"||z)return!1}else if(w==="acknowledged"){if(M.status!=="acknowledged")return!1}else if(z)return!1;if(S!=="all"&&M.severity!==S)return!1;if(!Ge)return!0;const ee=Pe(M.deviceId);return`${M.title} ${M.message} ${ee.name} ${ee.zone} ${M.deviceId}`.toLowerCase().includes(Ge)}),Le=new Map;for(const M of W){const z=Pe(M.deviceId),ee=z.dev?.hardwareBinding?.gatewayId,Ee=ee?F.find(P=>P.id===ee&&P.floorId===M.floorId):void 0,oe=q?ee?`gw:${M.projectId}:${M.floorId}:${ee}`:`dev:${M.projectId}:${M.floorId}:${M.deviceId}`:M.id,xe=ee?`根因网关：${Ee?.name??ee}`:`根因设备：${z.name}`,y=Le.get(oe)??{rootLabel:xe,items:[]};y.items.push(M),Le.set(oe,y)}const he=Array.from(Le.values());x==="impact"&&he.sort((M,z)=>Wo(z.items[0]).costYuan-Wo(M.items[0]).costYuan);const ze=g.filter(M=>{const z=Fe(M);if(c==="cancelled"){if(!z.cancelled)return!1}else if(z.cancelled||c==="open"&&(M.status==="resolved"||M.status==="closed")||c==="resolved"&&M.status!=="resolved"||c==="closed"&&M.status!=="closed")return!1;if(!Ge)return!0;const ee=Pe(M.deviceId);return`${M.title} ${M.description} ${M.id} ${z.cmmsNo} ${ee.name}`.toLowerCase().includes(Ge)});Rn(t,"alarms",{scrollContext:[h,u],body:`
          <div class="pacom-workspace-tools">
            ${jo({placement:"content",tree:l,session:a,scope:u,alarmFloorIds:G.map(M=>M.floorId),isOpen:m,searchKeyword:v})}
            <div class="pacom-workspace-actions">
              ${h==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${q}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${ke("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${h==="alarms"}" data-main-tab="alarms">实时告警${ae==="loaded"?`（${k.length-ge}）`:ae==="partial"?`（${k.length-ge}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${h==="workorders"}" data-main-tab="workorders">运维工单${le==="loaded"?`（${g.length}）`:le==="partial"?`（${g.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${h==="alarms"&&w==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${ae==="forbidden"?"无权查看":ae==="error"?"加载失败":`${G.length}<span class="pacom-kpi-unit">条${ae==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${h==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${le==="forbidden"?"无权查看":le==="error"?"加载失败":`${B.length}<span class="pacom-kpi-unit">单${le==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${h==="alarms"&&w==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${ae==="loaded"||ae==="partial"?`${V}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${ae==="loaded"?`${ue}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${_?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(_)}</span></div>`:""}
          ${j.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${ae==="partial"||le==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${i(j.slice(0,3).join("；"))}${j.length>3?` 等 ${j.length} 项`:""}</div>`:""}
          ${X?`<div class="pacom-alert-banner">${i(X)}</div>`:""}

          ${h==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${i(K)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${S==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${S==="critical"?"selected":""}>严重</option>
                      <option value="major" ${S==="major"?"selected":""}>重要</option>
                      <option value="minor" ${S==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${x==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${x==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${w==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${w==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${w==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${w==="snoozed"}" data-status-pill="snoozed">已忽略（${ge}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${D.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${D.size}）</button>`:""}
                    <span class="pacom-row-sub">${ae==="forbidden"?"无权查看":ae==="error"?"加载失败":`共 ${he.length} 项${ae==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${ae==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':ae==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':fe(u).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':he.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${he.map(M=>{const z=M.items[0],ee=jr[z.severity]??{label:z.severity,cls:"pacom-badge--neutral"},Ee=Pe(z.deviceId),oe=Fr(z),xe=Wo(z),y=H===z.id,P=te.get(z.id),re=!!P,R=D.has(z.id),$=Ae.get(z.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${i(z.id)}" data-check-alarm="${i(z.id)}" ${R?"checked":""} ${!r||z.status!=="active"||re?"disabled":""} aria-label="选择 ${i(z.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ee.cls}">${i(ee.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${i(z.title)}</span>
                                      ${q?`<span class="pacom-badge pacom-badge--accent">${i(M.rootLabel)}${M.items.length>1?` ｜ 影响 ${M.items.length} 项`:""}</span>`:""}
                                      ${$?`<span class="pacom-badge ${$.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${i($.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${i(z.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${i(Ee.name)}</div>
                                    <div class="pacom-row-sub">${i(Ee.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${i(xe.costLabel)}</div>
                                    <div class="pacom-row-sub">${i(xe.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${i(oe.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${oe.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${i(oe.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${re?"pacom-badge--neutral":z.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${re?`忽略 ${i(P?.duration)}`:z.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${re?`<button class="pacom-btn" data-unsnooze="${i(z.id)}" ${r?"":"disabled"}>恢复监控</button>`:`
                                            ${z.status==="active"?`<button class="pacom-btn" data-mark-actioned="${i(z.id)}" ${r?"":"disabled"}>标记已处置</button>`:""}
                                            ${z.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${i(z.id)}" ${r?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${i(z.id)}">${y?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${y?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${i(Cr(z))}
                                            </div>
                                            ${P?`<div class="pacom-info-banner">忽略周期：${i(P.duration)} ｜ 原因备注：${i(P.reason)}</div>`:""}
                                            ${$?`
                                                <div class="pacom-banner ${$.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${i($.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${$.steps.map(L=>`<span>${i(L)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${i(z.id)}</code> ｜ 设备编号 <code>${i(z.deviceId)}</code> ｜ 关联工单 ${i(z.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${i(z.id)}">单机自检（FTT）</button>
                                              ${!re&&z.status==="active"?`<button class="pacom-btn" data-open-snooze="${i(z.id)}" ${r?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${i(z.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${i(z.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${ie===z.id?`
                                                <form data-snooze-form="${i(z.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const M=Y?g.find(z=>z.id===Y)??null:null;if(M){const z=Pe(M.deviceId),ee=Fe(M),Ee=!!(!r||ee.cancelled||M.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${i(M.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${i(M.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${i(ee.cmmsNo)}</span>
                        ${ee.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${i(M.id)}" data-wo-status="${i(M.id)}" aria-label="更新工单状态" ${Ee?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(oe=>`<option value="${oe}" ${M.status===oe?"selected":""}>${Ra[oe]}</option>`).join("")}
                          ${e.mode==="demo"?`<option value="cancelled" ${ee.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${U===M.id?`
                        <form data-close-wo-form="${i(M.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${Ra[ve]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${i(ee.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${i(ee.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${i(ee.actualCost==="--"?"":ee.actualCost)}" />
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
                          <div class="pacom-row-sub">${i(M.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${ee.tasks.map(oe=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${i(oe.id)}" data-wo-task="${i(M.id)}" data-task-id="${i(oe.id)}" ${oe.done?"checked":""} ${Ee?"disabled":""} />
                                    <span>${i(oe.label)}</span>
                                  </span>
                                  ${oe.unit?`<span class="pacom-row-sub">实测：${i(oe.reading??"--")} ${i(oe.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ee.history.map(oe=>`<span>• <span class="pacom-row-sub">${i(oe.at)}</span> — ${i(oe.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${i(M.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${i(ee.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${i(z.name)}（${i(z.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${i(ee.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${i(ee.estCost)} / 实际 ${i(ee.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${i(ee.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${i(ee.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${i(M.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${i(M.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${i(K)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${e.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ze.length} 条工单</span>
                  </div>
                  ${ze.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ze.map(z=>{const ee=Pe(z.deviceId),Ee=Fe(z),oe=!!(!r||Ee.cancelled||z.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${i(z.title)}</span>
                                        ${Ee.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${i(z.description)} ｜ <code>${i(z.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${i(ee.name)}</div>
                                      <div class="pacom-row-sub">${i(ee.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${i(Ee.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${i(Ee.assigneeGroup)} ｜ 预估 ${i(Ee.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${i(z.id)}" data-wo-status="${i(z.id)}" aria-label="更新工单状态" ${oe?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(xe=>`<option value="${xe}" ${z.status===xe?"selected":""}>${Ra[xe]}</option>`).join("")}
                                          ${e.mode==="demo"?`<option value="cancelled" ${Ee.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${i(z.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${U===z.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${i(z.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${Ra[ve]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${i(Ee.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${i(Ee.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${i(Ee.actualCost==="--"?"":Ee.actualCost)}" />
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
    `}),xo(t,{onToggle:()=>{m=!m,se(),m&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:M=>{v=M,se();const z=t.querySelector("[data-global-space-search]");z&&(z.focus(),z.setSelectionRange(M.length,M.length))},onPick:M=>{u=M,m=!1,D.clear(),H=null,Y=null,ie=null,U=null,_="",X="",Te()}}),t.querySelectorAll("[data-main-tab]").forEach(M=>{M.addEventListener("click",()=>{h=M.dataset.mainTab??"alarms",_="",se()})}),t.querySelectorAll("[data-kpi-filter]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.kpiFilter;_="",z==="workorders"?(h="workorders",c=c==="open"?"all":"open"):(z==="active"||z==="acknowledged")&&(h="alarms",w=w===z?"all":z),se()})}),t.querySelectorAll("[data-status-pill]").forEach(M=>{M.addEventListener("click",()=>{w=M.dataset.statusPill??"all",se()})}),t.querySelectorAll("[data-wo-pill]").forEach(M=>{M.addEventListener("click",()=>{c=M.dataset.woPill??"all",se()})}),t.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{_="",Te()}),t.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{q=!q,se()}),t.querySelector("[data-severity-filter]")?.addEventListener("change",M=>{S=M.currentTarget.value,se()}),t.querySelector("[data-alarm-sort]")?.addEventListener("change",M=>{x=M.currentTarget.value??"impact",se()}),t.querySelector("[data-alarm-search]")?.addEventListener("input",M=>{const z=M.currentTarget,ee=z.selectionStart??z.value.length;K=z.value,se();const Ee=t.querySelector("[data-alarm-search]");Ee&&(Ee.focus(),Ee.setSelectionRange(ee,ee))}),t.querySelectorAll("[data-check-alarm]").forEach(M=>{M.addEventListener("change",()=>{if(!r)return;const z=M.dataset.checkAlarm;z&&(M.checked?D.add(z):D.delete(z),se())})}),t.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!r)return;X="";const M=new Set(k.filter(ee=>ee.status==="active"&&!te.has(ee.id)).map(ee=>ee.id)),z=Array.from(D).filter(ee=>M.has(ee));if(z.length===0){D.clear(),se();return}try{for(const ee of z)await e.acknowledgeAlarm(ee,"告警中心批量确认"),me.set(ee,"批量确认处置");D.clear(),_=`已批量确认 ${z.length} 条告警，未来 24 小时持续校验无复发。`,await Te()}catch(ee){X=ee instanceof Error?ee.message:String(ee),se()}}),t.querySelectorAll("[data-expand-alarm]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.expandAlarm??null;H=H===z?null:z,ie=null,se(),z&&t.querySelector(`[data-expand-alarm="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-expand-wo]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.expandWo??null;Y=Y===z?null:z,se(),z&&t.querySelector(`[data-expand-wo="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-run-ftt]").forEach(M=>{M.addEventListener("click",()=>{const z=k.find(ee=>ee.id===M.dataset.runFtt);z&&Z(z)})}),t.querySelectorAll("[data-open-snooze]").forEach(M=>{M.addEventListener("click",()=>{r&&(ie=M.dataset.openSnooze??null,se())})}),t.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ie=null,se()}),t.querySelectorAll("[data-snooze-form]").forEach(M=>{M.addEventListener("submit",z=>{if(z.preventDefault(),!r)return;const ee=M.dataset.snoozeForm;if(!ee)return;const Ee=new FormData(M),oe=String(Ee.get("duration")??"24h"),xe=String(Ee.get("reason")??"").trim()||"现场核查中";te.set(ee,{duration:oe,reason:xe}),D.delete(ee),ie=null,_=`已限时忽略该告警（${oe} ｜ ${xe}），可在「已忽略」页签中随时恢复。`,se()})}),t.querySelectorAll("[data-unsnooze]").forEach(M=>{M.addEventListener("click",()=>{if(!r)return;const z=M.dataset.unsnooze;z&&(te.delete(z),_="已恢复该告警的实时监控。",se())})}),t.querySelectorAll("[data-go-ts]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(z)}`})}),t.querySelectorAll("[data-locate-home]").forEach(M=>{M.addEventListener("click",()=>{const z=M.dataset.locateHome??"";window.location.hash=z?`#home?device=${encodeURIComponent(z)}`:"#home"})}),t.querySelectorAll("[data-mark-actioned]").forEach(M=>{M.addEventListener("click",async()=>{if(!r)return;X="";const z=M.dataset.markActioned;try{await e.acknowledgeAlarm(z,"现场自处理完成（Mark Actioned）"),me.set(z,"现场自处理完成"),D.delete(z),_="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Te()}catch(ee){X=ee instanceof Error?ee.message:String(ee),se()}})}),t.querySelectorAll("[data-to-wo]").forEach(M=>{M.addEventListener("click",async()=>{if(!r)return;X="";const z=k.find(ee=>ee.id===M.dataset.toWo);if(z)try{await e.createWorkOrder({floorId:z.floorId,deviceId:z.deviceId,alarmId:z.id,title:`处置告警：${z.title}`,description:z.message}),_=`已将「${z.title}」转为运维工单并同步 CMMS。`,await Te()}catch(ee){X=ee instanceof Error?ee.message:String(ee),se()}})}),t.querySelectorAll("[data-wo-status]").forEach(M=>{M.addEventListener("change",async()=>{if(!r)return;const z=M.dataset.woStatus,ee=M.value;if(X="",ee==="cancelled"){if(e.mode!=="demo")return;const Ee=g.find(oe=>oe.id===z);if(Ee){const oe=Fe(Ee);oe.cancelled=!0,oe.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),_="工单已移入「已取消」分类并锁定编辑。",se()}return}if(ee==="resolved"||ee==="closed"){U=z,ve=ee,se();return}try{await e.updateWorkOrderStatus(z,ee);const Ee=g.find(oe=>oe.id===z);Ee&&Fe(Ee).history.unshift({at:"刚刚",text:`状态变更为「${Ra[ee]}」`}),_="工单状态已更新并写入审计日志。",await Te()}catch(Ee){X=Ee instanceof Error?Ee.message:String(Ee),await Te()}})}),t.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{U=null,se()}),t.querySelectorAll("[data-close-wo-form]").forEach(M=>{M.addEventListener("submit",async z=>{if(z.preventDefault(),!r)return;const ee=M.dataset.closeWoForm,Ee=new FormData(M),oe=String(Ee.get("cause")??"").trim(),xe=String(Ee.get("solution")??"").trim(),y=String(Ee.get("actualCost")??"").trim();try{await e.updateWorkOrderStatus(ee,ve);const P=g.find(re=>re.id===ee);if(P){const re=Fe(P);re.cause=oe,re.solution=xe,y&&(re.actualCost=y),re.history.unshift({at:"刚刚",text:`流转至「${Ra[ve]}」｜ 根因：${oe}`})}U=null,Y=ee,_=`工单已更新为「${Ra[ve]}」，根因与方案已沉淀归档。`,await Te()}catch(P){X=P instanceof Error?P.message:String(P),se()}})}),t.querySelectorAll("[data-wo-task]").forEach(M=>{M.addEventListener("change",()=>{if(!r)return;const z=g.find(oe=>oe.id===M.dataset.woTask);if(!z)return;const Ee=Fe(z).tasks.find(oe=>oe.id===M.dataset.taskId);Ee&&(Ee.done=M.checked),se()})})}await Te()}function Ar(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${ke("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${ke("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${ke("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${ke("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const Pa=t=>Math.log(Math.tan(Math.PI/4+t*Math.PI/360)),Lr=t=>(2*Math.atan(Math.exp(t))-Math.PI/2)*180/Math.PI;function jn(t,e){const a=t.bounds;return{lng:a.west+e.x*(a.east-a.west),lat:Lr(Pa(a.north)+e.y*(Pa(a.south)-Pa(a.north))),crs:t.crs}}function Ho(t,e){const a=t.bounds;return{x:(e.lng-a.west)/(a.east-a.west),y:(Pa(e.lat)-Pa(a.north))/(Pa(a.south)-Pa(a.north))}}function xn(t,e){if(!t||!vo(e)||e.crs!==t.crs)return!1;const{west:a,east:o,south:n,north:s}=t.bounds;return e.lng>=a&&e.lng<=o&&e.lat>=n&&e.lat<=s}function vo(t){return!!t&&Number.isFinite(t.lng)&&Math.abs(t.lng)<=180&&Number.isFinite(t.lat)&&Math.abs(t.lat)<85.1&&["GCJ02","WGS84","CGCS2000"].includes(t.crs)}function _r(t,e,a,o,n,s,r){const l=W=>t.querySelector(W),p=l("[name=pAddr]"),u=l("#reg-places"),m=l("#reg-map"),v=l("[data-map-canvas]"),k=l("[data-map-image]"),g=l(".reg-map-pin"),F=l("[data-map-attribution]"),h=l("[data-map-toggle]"),w=l("[data-map-status]"),c=l("[data-search-status]");let S,x=!1,q=e.needsReview,K,H=!1,Y=[],ie=-1,U,ve,D,te,me={x:.5,y:.5},Ae=1,Be=0,qe=0,ae=1,le=1;const j=(W,Le,he)=>Math.max(Le,Math.min(he,W)),_=W=>{c.textContent=W,c.hidden=!W};function X(){clearTimeout(U),ve?.abort(),Y=[],ie=-1,u.hidden=!0,p.setAttribute("aria-expanded","false"),p.removeAttribute("aria-activedescendant"),_("")}function fe(){if(!H||!K||!e.open||!v.clientWidth||!k.naturalWidth)return;const W=v.clientWidth,Le=v.clientHeight,he=Math.max(W/k.naturalWidth,Le/k.naturalHeight)*Ae;ae=k.naturalWidth*he,le=k.naturalHeight*he,Be=j(W/2-me.x*ae,W-ae,0),qe=j(Le/2-me.y*le,Le-le,0),me={x:(W/2-Be)/ae,y:(Le/2-qe)/le},Object.assign(k.style,{width:ae+"px",height:le+"px",left:Be+"px",top:qe+"px"});const ze=e.pending??e.location;if(g.hidden=!xn(K,ze),ze&&!g.hidden){const Ze=Ho(K,ze);g.style.left=Be+Ze.x*ae+"px",g.style.top=qe+Ze.y*le+"px"}}function Fe(){m.hidden=!e.open,h.setAttribute("aria-expanded",String(e.open)),l("[data-map-confirm]").disabled=!H||!xn(K,e.pending),l("[data-map-use-address]").hidden=!e.nearby||!xn(K,e.pending),e.open&&H&&e.pending&&!xn(K,e.pending)&&(w.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l(".reg-position").hidden=!e.needsReview&&!e.location&&!e.pending,l("[data-position-text]").textContent=e.needsReview?"地址已更改，请重新核对落点":e.pending?"落点待确认":e.location?"已确认项目落点":"",s()}async function Te(W){D?.abort(),te?.abort();const Le=D=new AbortController;K=void 0,H=!1,k.hidden=!0,g.hidden=!0,F.hidden=!0,w.textContent="正在读取底图…",Fe();try{if(!a)throw Error();const he=await a.frame({...o(),center:W,zoom:e.zoom},Le.signal);if(Le.signal.aborted||r.aborted)return;const ze=he.bounds;if(!vo({lng:ze.west,lat:ze.north,crs:he.crs})||!vo({lng:ze.east,lat:ze.south,crs:he.crs})||ze.west>=ze.east||ze.south>=ze.north)throw Error();const Ze=new URL(he.imageUrl,document.baseURI);if(Ze.origin!==location.origin||!/^https?:$/.test(Ze.protocol))throw Error();if(K=he,Ae=1,me=W?.crs===he.crs?Ho(he,W):{x:.5,y:.5},k.src=Ze.href,await k.decode(),Le.signal.aborted||r.aborted)return;H=!0,k.hidden=!1,F.replaceChildren();const M=document.createElement("a");M.textContent=he.attribution,/^https:\/\//.test(he.attributionUrl)&&(M.href=he.attributionUrl,M.target="_blank",M.rel="noopener noreferrer"),he.extentLabel&&F.append(he.extentLabel+" · "),F.append(M),F.hidden=!1,w.textContent=e.nearby||(e.pending?"请核对落点":"点击地图选择位置"),fe(),Fe()}catch{if(Le.signal.aborted||r.aborted)return;w.textContent="此范围的底图暂不可用，可保留手填地址。",Fe()}}function Pe(W){e.open||(q=e.needsReview),X(),e.open=!0,Fe(),Te(W??e.pending??e.location)}function Z(W){D?.abort(),te?.abort(),e.open=!1,W&&(S?.(),e.addressBeforeMap!==void 0&&(p.value=e.addressBeforeMap),e.needsReview=q),S=void 0,e.pending=void 0,e.nearby=void 0,e.addressBeforeMap=void 0,Fe(),h.focus({preventScroll:!0})}async function se(W,Le){e.pending=W,e.source=Le,e.nearby=void 0,w.textContent="落点待确认",fe(),Fe(),te?.abort();const he=te=new AbortController;try{const ze=await a?.reverse(W,he.signal);if(he.signal.aborted||r.aborted)return;e.nearby=ze?.address??ze?.label,w.textContent=e.nearby?"附近："+e.nearby:"落点待确认",Fe()}catch{!he.signal.aborted&&!r.aborted&&(w.textContent="附近地址暂不可用，仍可确认落点")}}function G(W){const Le=Y[W];if(!Le)return;X();const he=p.value,ze=e.needsReview;S=n(Le),e.needsReview=!!e.location,e.nearby=void 0,e.pending=void 0,e.addressBeforeMap=Le.point?he:void 0,vo(Le.point)?(Pe(Le.point),q=ze,se(Le.point,"search"),v.focus({preventScroll:!0})):(S=void 0,e.open&&Z(!1),Fe(),p.focus())}function B(){S=void 0,e.addressBeforeMap=void 0,X(),e.needsReview=!!e.location,e.pending=void 0,e.nearby=void 0,te?.abort(),e.open&&(D?.abort(),e.open=!1),Fe()}p.addEventListener("compositionstart",()=>{x=!0,X()}),p.addEventListener("compositionend",()=>{x=!1,V()}),p.addEventListener("input",V);function V(){B();const W=p.value.trim();if(x||W.length<2||!a)return;const Le=ve=new AbortController;U=setTimeout(async()=>{try{const he=await a.search(W,o(),Le.signal);if(Le.signal.aborted||r.aborted)return;Y=he.slice(0,8),u.replaceChildren(),ie=-1,Y.forEach((ze,Ze)=>{const M=document.createElement("div");M.id="reg-place-"+Ze,M.dataset.place=String(Ze),M.setAttribute("role","option"),M.setAttribute("aria-selected","false"),M.textContent=ze.label,u.append(M)}),u.hidden=!Y.length,p.setAttribute("aria-expanded",String(!!Y.length)),_(Y.length?"":"未找到候选，可保留手填地址。")}catch{!Le.signal.aborted&&!r.aborted&&_("地址检索暂不可用，可保留手填地址。")}},250)}u.addEventListener("pointerdown",W=>W.preventDefault()),u.addEventListener("click",W=>{const Le=W.target.closest("[data-place]");Le&&G(Number(Le.dataset.place))}),p.addEventListener("blur",()=>X()),p.addEventListener("keydown",W=>{if(x||W.isComposing||W.keyCode===229||!Y.length)return;if(W.key==="Enter"&&ie>=0){W.preventDefault(),G(ie);return}if(!["ArrowDown","ArrowUp"].includes(W.key))return;W.preventDefault(),ie=j(ie+(W.key==="ArrowDown"?1:-1),0,Y.length-1),Array.from(u.children).forEach((he,ze)=>he.setAttribute("aria-selected",String(ze===ie)));const Le=u.children[ie];p.setAttribute("aria-activedescendant",Le.id),Le.scrollIntoView({block:"nearest"})}),h.onclick=()=>{e.open?Z(!0):(Pe(),v.focus({preventScroll:!0}))},l("[data-map-confirm]").onclick=()=>{if(!H||!e.pending||!xn(K,e.pending))return;const W=e.pending,Le=e.location;(!Le||Le.crs!==W.crs||Le.lng!==W.lng||Le.lat!==W.lat)&&(e.location={...W,confirmed:!0,source:e.source,confirmedAt:new Date().toISOString()}),e.addressBeforeMap=void 0,e.needsReview=!1,Z(!1)},l("[data-map-cancel]").onclick=()=>Z(!0),l("[data-map-address-only]").onclick=()=>{e.location=void 0,e.addressBeforeMap=void 0,e.needsReview=!1,Z(!1),p.focus()},l("[data-map-use-address]").onclick=()=>{e.nearby&&(e.addressBeforeMap??=p.value,p.value=e.nearby,s())};function ue(W){!K||!H||(K.extentLabel?(Ae=j(Ae*2**W,1,8),fe()):(e.zoom=j(e.zoom+W,3,18),Te(jn(K,me))))}t.querySelectorAll("[data-map-zoom]").forEach(W=>W.onclick=()=>ue(Number(W.dataset.mapZoom)));let ge;v.addEventListener("pointerdown",W=>{!H||W.button!==0||W.target.closest("button,a")||(v.setPointerCapture(W.pointerId),ge={id:W.pointerId,x:W.clientX,y:W.clientY,start:{...me},moved:!1})}),v.addEventListener("pointermove",W=>{if(!ge||W.pointerId!==ge.id)return;const Le=W.clientX-ge.x,he=W.clientY-ge.y;Math.abs(Le)+Math.abs(he)>4&&(ge.moved=!0),ge.moved&&(me={x:ge.start.x-Le/ae,y:ge.start.y-he/le},fe())}),v.addEventListener("pointercancel",()=>{ge=void 0}),v.addEventListener("pointerup",W=>{if(!ge||W.pointerId!==ge.id||!K||!H)return;const Le=ge;if(ge=void 0,Le.moved){if(!K.extentLabel){const ze={x:Le.start.x-(W.clientX-Le.x)/ae,y:Le.start.y-(W.clientY-Le.y)/le};Te(jn(K,ze))}return}const he=v.getBoundingClientRect();se(jn(K,{x:j((W.clientX-he.left-Be)/ae,0,1),y:j((W.clientY-he.top-qe)/le,0,1)}),"map")}),v.addEventListener("keydown",W=>{if(W.target!==v||!K||!H)return;if(W.key==="Enter"||W.key===" "){W.preventDefault(),e.pending?l("[data-map-confirm]").focus():se(jn(K,me),"map");return}const Le=+(W.key==="ArrowRight")-+(W.key==="ArrowLeft"),he=+(W.key==="ArrowDown")-+(W.key==="ArrowUp");if(Le||he){W.preventDefault();const ze=e.pending??e.location,Ze=ze?.crs===K.crs?Ho(K,ze):me,M={x:j(Ze.x+Le*12/ae,0,1),y:j(Ze.y+he*12/le,0,1)};me=M,se(jn(K,M),"map")}else(W.key==="+"||W.key==="-")&&(W.preventDefault(),ue(W.key==="+"?1:-1))}),t.addEventListener("keydown",W=>{x||W.isComposing||W.keyCode===229||W.key!=="Escape"||u.hidden&&!e.open||(W.preventDefault(),W.stopPropagation(),u.hidden?Z(!0):X())});const Ge=new ResizeObserver(fe);return Ge.observe(v),r.addEventListener("abort",()=>{X(),D?.abort(),te?.abort(),Ge.disconnect()},{once:!0}),e.open?Pe():Fe(),{regionChanged:B}}function qr(t){return{spatial:!!(t.createProject&&t.upsertBuilding&&t.upsertFloor&&t.upsertZone),createBuilding:!!t.createBuildingWithFloors,createDevice:!!t.createDeploymentDevice,manageDevice:!!(t.updateDeploymentDevice&&t.deleteDeploymentDevice),lightMarkers:!!(t.addLightMarker&&t.deleteLightMarker),meshRoles:!!t.updateMeshRole,edgeSync:!!t.syncEdgeGateway,deviceParams:!!t.saveDeviceParams,deviceGroups:!!(t.upsertDeviceGroup&&t.deleteDeviceGroup),floorDocs:!!t.attachFloorDoc,manageDocs:!!(t.deleteFloorDoc&&t.updateFloorDocCategory),manageConnections:!!(t.upsertConnection&&t.deleteConnection),restartEdge:!!t.restartEdgeService,stageSnapshot:!!t.saveDeliveryStageSnapshot,signOffDelivery:!!t.signOffDeliveryBatch,rejectDelivery:!!t.rejectDeliveryBatch,deferredFloors:!!t.toggleFloorDeferred}}function Gt(t){return(t instanceof Error?t.message:String(t)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Cn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},go={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},On={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},sn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},as=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],ki=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],ns=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Mr=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ja(t){return!(t.category==="hvac"||t.category==="meter"||t.category!=="gateway"&&t.hardwareBinding&&Mr.has(t.hardwareBinding.protocol))}function ji(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Bn(t,e){return t==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:t==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:t==="unknown"||!e?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function ao(t){const e=t.trim().toUpperCase();if(e==="RF"||e==="R"||e==="ROOF"||e.includes("屋面")||e.includes("屋顶")||e.includes("天面"))return 999;const a=e.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return e.startsWith("B")||e.includes("地下")||e.includes("负")?-Math.abs(o):o}const Ts={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},os={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Or=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Rr(t){const e=t.toLowerCase();return e.endsWith(".xlsx")||e.endsWith(".xls")||e.endsWith(".csv")?"点位清单":e.endsWith(".doc")||e.endsWith(".docx")?"设备手册":e.endsWith(".dwg")||e.endsWith(".dxf")||e.endsWith(".png")||e.endsWith(".jpg")||e.endsWith(".jpeg")||e.endsWith(".webp")?"竣工图纸":e.endsWith(".pdf")?e.includes("手册")||e.includes("维保")?"设备手册":e.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Ba(t){const a=t.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const n=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(n)return`B${Number(n[1])}`;const s=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(s){const u=/^\d+$/.test(s[1])?Number(s[1]):Ts[s[1]];if(u)return`B${u}`}if(/首层|一层/.test(a))return"1F";const r=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const l=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(l)return`${Number(l[1])}F`;const p=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(p){const u=/^\d+$/.test(p[1])?Number(p[1]):Ts[p[1]];if(u)return`${u}F`}return null}function xi(t){return new Promise((e,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?e(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${t.name}」失败`)),o.readAsDataURL(t)})}async function bo(t,e=1600,a=.82){if(!t.size||t.type&&!t.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await xi(t);return typeof document>"u"?o:new Promise((n,s)=>{const r=new Image;r.onload=()=>{if(!r.naturalWidth||!r.naturalHeight){s(new Error("图片无法解码，请重新选择文件"));return}if(t.size<140*1024){n(o);return}try{const l=Math.min(1,e/Math.max(r.naturalWidth||1,r.naturalHeight||1)),p=Math.max(1,Math.round(r.naturalWidth*l)),u=Math.max(1,Math.round(r.naturalHeight*l)),m=document.createElement("canvas");m.width=p,m.height=u;const v=m.getContext("2d");if(!v){n(o);return}v.drawImage(r,0,0,p,u);const k=m.toDataURL("image/webp",a);n(k.length>0&&k.length<o.length?k:o)}catch{n(o)}},r.onerror=()=>s(new Error("图片无法解码，请移除后重新选择文件")),r.src=o})}function Bs(t){const e=t.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(e?.[1])return e[1].toUpperCase();const a=t.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||t.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Ci(t,e,a){return t.status!=="frozen"?!1:!t.deviceCount||t.verifiedCount!==t.deviceCount||!e?!0:e.snapshotSource==="legacy_missing"||!e.configSignature||!e.fttPassedAt||!ts(e.devices,t.deviceCount,a)}function Tr(t,e){if(e.status!=="frozen")return!1;if(t.buildingDeliveries.some(s=>s.floorId===e.floorId&&s.id!==e.id&&s.status!=="draft"&&s.frozenAt>e.frozenAt)||t.planChangeAlerts[e.floorId]||t.edgeSyncByFloor[e.floorId]?.dirty)return!0;const o=t.deliverySnapshotMetaMap[e.id],n=t.floorCurrentSignatures[e.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&n&&o.configSignature!==n)}function ls(t,e){const a=t.floorCurrentSignatures[e];if(!a||t.planChangeAlerts[e]||t.edgeSyncByFloor[e]?.dirty)return null;for(const o of t.buildingDeliveries){if(o.floorId!==e||o.status==="draft")continue;const n=t.deliverySnapshotMetaMap[o.id];if(n&&n.snapshotSource!=="legacy_missing"&&n.devices.length>0&&n.configSignature===a&&(o.status==="delivered"||!Ci(o,n,t.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function pn(t,e,a){const o=a??t.deliverySnapshotMetaMap[e.id]??null,n=Tr(t,e),s=!n&&Ci(e,o,t.isDemoMode?"demo":"live"),r=e.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),l=ls(t,e.floorId),p=l?.batch.versionTag??"—";return e.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:l?.batch.id===e.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:e.status==="draft"?{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:p}:n?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:s?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&t.floorCurrentSignatures[e.floorId]===o.configSignature&&t.session.scope.canReceiveDelivery&&t.session.scope.allowedFloorIds.includes(e.floorId)&&!t.deferredFloorIds.has(e.floorId)),latestEffectiveVersion:p}}function Fi(t,e,a){const o=a??un(t,e);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const n=t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]),s=o.deferred?null:ls(t,e),r=o.deferred?"本期不纳入":s?.status==="delivered"?"已交付":s?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":n.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===n.length&&o.boundVerifiedCount===n.length&&o.onlineCount===n.length?"待执行自检":"实施中":"待配置",l=o.deferred?"pacom-badge--neutral":s?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":s?.status==="frozen"?"pacom-badge--accent":n.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:r,cls:l,currentVersionTag:s?.batch.versionTag??"",curDelivery:s}}function un(t,e){const a=t.tree.floors.find(S=>S.id===e),o=t.floorDeviceLoadState?.[e],n=o?.state??"loaded",s=o?.message,r=n==="loaded"?t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]):[],l=t.deferredFloorIds.has(e),p=!!a?.plan,u=r.filter(S=>!!S.planPoint).length,m=r.filter(S=>S.physicalInstalled&&!!S.hardwareBinding).length,v=r.filter(S=>S.connectivity==="online").length,k=t.edgeSyncByFloor[e]??(e===t.activeFloorId?t.edgeSync:void 0),g=!k||k.dirty||!k.lastSyncedAt,F=t.planChangeAlerts[e]??null,h=ia(a),w=!g&&!F&&!h?t.floorFttRecords[e]??null:null,c=[];return l||(n==="forbidden"?c.push(s||"无权查看本层设备（403）"):n==="error"?c.push(s||"设备列表加载失败"):(p||c.push("待上传平面底图"),r.length===0&&c.push("本层尚无登记设备"),r.length>0&&u<r.length&&c.push(`未标记 ${r.length-u} 台`),r.length>0&&m<r.length&&c.push(`待绑定或复核 ${r.length-m} 台`),r.length>0&&v<r.length&&c.push(`待入网或离线 ${r.length-v} 台`),g&&c.push("待同步边缘配置"),F&&c.push("换图后待核对点位"),h&&c.push("管理边界待复核"),a&&t.tree.zones.some(S=>S.floorId===e&&Va(S,a))&&c.push("功能区轮廓待复核"),r.length>0&&!w&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:p,deviceLoadState:n,deviceLoadError:s,deviceCount:r.length,placedCount:u,boundVerifiedCount:m,onlineCount:v,syncDirty:g,planAlert:F,fttRecord:w,deferred:l,blockers:c,readyForFormalFreeze:!l&&n==="loaded"&&r.length>0&&c.length===0}}function Br(t,e){return(t.pointMappings??[]).map(a=>{const o=e.find(r=>r.id===a.deviceId&&r.projectId===t.projectId&&(!t.floorId||r.floorId===t.floorId)),n=o?.telemetry[a.pointKey],s=!!n&&n.value!=null&&Number.isFinite(Date.parse(n.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:n?.label??a.pointKey,value:s?`${n.value}${n.unit?" "+n.unit:""}`:"暂无采样",interval:"",lastSeen:s?n.collectedAt:"",quality:s?n.stale?"delayed":"online":"unknown"}})}function Co(t,e){if(t.managedFloorMode==="selected")return[];const a=new Set(e.map(n=>Ba(n.name)??n.name.toUpperCase())),o=[];for(let n=1;n<=t.aboveFloors;n+=1){const s=`${n}F`;a.has(s)||o.push({kind:"above",level:n,name:s})}for(let n=1;n<=t.belowFloors;n+=1){const s=`B${n}`;a.has(s)||o.push({kind:"below",level:-n,name:s})}return t.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function Wa(t,e){return`<button type="button" class="dep-info-btn" data-dep-info="${i(e)}" aria-label="${i(t)}" aria-expanded="false">${ke("info",14)}</button>`}function Ps(){return{requestId:crypto.randomUUID(),name:"",projectType:"",province:"",city:"",address:"",timezone:"Asia/Shanghai",description:"",manualTimezone:!1,position:{needsReview:!1,open:!1,zoom:15},imageRead:0}}function Pr(t){const e=t.name.trim();return!e||t.position.needsReview||t.position.pending?null:{name:e,requestId:t.requestId,projectType:t.projectType||void 0,province:t.province||void 0,city:t.city||void 0,address:t.address.trim()||void 0,timezone:t.timezone,description:t.description.trim()||void 0,imageUrl:t.imageUrl||void 0,location:t.position.location}}function aa(t,e,a,o=n=>n){const n=e&&!t.includes(e)?[e,...t]:t;return(a===void 0?"":`<option value="">${i(a)}</option>`)+n.map(s=>`<option value="${i(s)}"${s===e?" selected":""}>${i(o(s))}</option>`).join("")}function zr(t,e){return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="创建项目">
    <form class="dep-modal-card dep-object-form reg-form" data-create-project novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">创建项目</h3>
        ${e?`<p class="reg-org">所属机构　${i(e)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${ke("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error></div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${i(t.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${aa(ui,t.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${aa(Object.keys(Ua),t.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${t.province?"":"disabled"}>${aa(Ua[t.province]??[],t.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Ar()}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${aa(mi,t.timezone,void 0,rs)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${i(t.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        <div><span class="reg-label" id="reg-image-label">项目图片</span><div class="reg-drop" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="项目封面预览" ${t.imageUrl?`src="${i(t.imageUrl)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${i(t.filename||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${ke("upload",16)}<span data-upload-caption>${t.imageUrl?"更换图片":"上传图片"}</span>
          <input type="file" name="newProjCover" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="project" aria-label="${t.imageUrl?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${t.imageUrl?"":"hidden"}>移除图片</button></div></div>
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" aria-describedby="reg-submit-reason">创建项目</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Nr(t,e,a,o,n){const s=ae=>t.querySelector(ae),r=s("[name=pName]"),l=s("[name=pType]"),p=s("[name=pProvince]"),u=s("[name=pCity]"),m=s("[name=pAddr]"),v=s("[name=pTimezone]"),k=s("[name=pDescription]"),g=s("[type=submit]"),F=s(".dep-modal-body"),h=s("[data-object-error]"),w=s("[data-reg-drop]"),c=s("[data-object-image]"),S=s("[data-object-preview] img");let x=!1,q=!1,K=!1;m.value=e.address;function H(){Object.assign(e,{name:r.value,projectType:l.value,province:p.value,city:u.value,address:m.value,timezone:v.value,description:k.value});const ae=q?"正在创建项目":x?"正在读取图片":e.name.trim()?e.position.pending||e.position.needsReview?"请确认落点，或仅保留地址":"":"请先填写项目名称";g.setAttribute("aria-disabled",String(!!ae)),s("#reg-submit-reason").textContent=ae,g.textContent=q?"正在创建…":"创建项目";const le=K&&!e.name.trim();s("#reg-name-error").hidden=!le,r.setAttribute("aria-invalid",String(le))}function Y(ae,le){p.value=ae;const j=Ua[ae]??[];u.innerHTML=aa(j,j.includes(le)?le:j.length===1?j[0]:"","城市"),u.disabled=!ae,e.manualTimezone||(v.value=rr(ae))}function ie(ae){const le={province:p.value,city:u.value,address:m.value,timezone:v.value},j=e.manualTimezone;return ae.province&&Object.hasOwn(Ua,ae.province)&&Y(ae.province,ae.city??""),ae.point?m.value=ae.address??ae.label:m.value="",H(),()=>{Y(le.province,le.city),m.value=le.address,!j&&!e.manualTimezone&&(v.value=le.timezone)}}const U=_r(t,e.position,a,()=>({province:p.value,city:u.value}),ie,H,n);p.onchange=()=>{Y(p.value,""),U.regionChanged(),H()},u.onchange=()=>{U.regionChanged(),H()},v.onchange=()=>{e.manualTimezone=!0,H()},t.addEventListener("input",H),t.addEventListener("change",H),fi(t);function ve(){t.classList.toggle("reg-hidden-above",F.scrollTop>1),t.classList.toggle("reg-hidden-below",F.scrollHeight-F.clientHeight-F.scrollTop>1)}const D=new ResizeObserver(ve);D.observe(F),D.observe(s(".reg-fields")),F.addEventListener("scroll",ve,{passive:!0}),n.addEventListener("abort",()=>D.disconnect(),{once:!0});function te(){e.imageUrl?S.src=e.imageUrl:S.removeAttribute("src"),S.hidden=!e.imageUrl,s("[data-remove-photo]").hidden=!e.imageUrl,w.classList.toggle("reg-has-image",!!e.imageUrl);const ae=e.imageUrl?"更换图片":"上传图片";s("[data-upload-caption]").textContent=ae,c.setAttribute("aria-label",ae),s("[data-image-caption]").textContent=e.filename||"支持 JPG、PNG、WebP"}const me=s("[data-image-status]");async function Ae(ae){if(!ae||q)return;const le=++e.imageRead;x=!0,H();try{if(!["image/jpeg","image/png","image/webp"].includes(ae.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");me.textContent="正在读取图片…";const j=await bo(ae,1400,.82);if(le!==e.imageRead||n.aborted)return;e.imageUrl=j,e.filename=ae.name,te(),me.textContent=""}catch(j){le===e.imageRead&&!n.aborted&&(me.textContent=j instanceof Error?j.message:"无法读取图片，请重新选择。")}finally{le===e.imageRead&&!n.aborted&&(x=!1,H())}}c.oncancel=()=>c.focus({preventScroll:!0}),c.onchange=()=>{const ae=c.files?.[0];c.value="",c.focus({preventScroll:!0}),Ae(ae)},s("[data-remove-photo]").onclick=()=>{++e.imageRead,x=!1,e.imageUrl=e.filename=void 0,te(),me.textContent="",H(),c.focus({preventScroll:!0})},w.onclick=ae=>{!q&&!ae.target.closest("label,button,input")&&c.click()};let Be=0;const qe=()=>{Be=0,w.classList.remove("reg-drag-over"),me.textContent=""};w.ondragenter=ae=>{!ae.dataTransfer?.types.includes("Files")||q||(ae.preventDefault(),++Be,w.classList.add("reg-drag-over"),me.textContent="松开即可添加图片")},w.ondragover=ae=>{ae.dataTransfer?.types.includes("Files")&&(ae.preventDefault(),ae.dataTransfer.dropEffect=q?"none":"copy")},w.ondragleave=()=>{--Be<=0&&qe()},w.ondrop=ae=>{ae.preventDefault(),qe(),q||Ae(ae.dataTransfer?.files[0])},t.onsubmit=async ae=>{if(ae.preventDefault(),q||x)return;K=!0,H();const le=Pr(e);if(!le){e.name.trim()?s("[data-map-toggle]").focus():r.focus();return}q=!0,h.textContent="",H(),t.setAttribute("aria-busy","true");const j=[...t.querySelectorAll("input,select,textarea,button")].filter(_=>!_.disabled);j.forEach(_=>_.disabled=!0);try{await o(le)}catch(_){n.aborted||(h.textContent=_ instanceof Error?_.message:"创建失败，请重试。",h.scrollIntoView({block:"nearest"}))}finally{n.aborted||(q=!1,t.removeAttribute("aria-busy"),j.forEach(_=>_.disabled=!1),H())}},te(),H()}function Di(t){return t.connectivity==="unknown"||!t.hardwareBinding&&t.connectivity!=="offline"}function Ai(t){const e=t.listSearch.trim().toLowerCase();return t.floorDevices.filter(a=>{const o=t.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!Di(a)||o==="unverified"&&a.physicalInstalled||t.listCategoryFilter!=="all"&&a.category!==t.listCategoryFilter)return!1;const n=a.hardwareBinding;return[a.name,t.getZoneLabel(a.logicalZoneId),n?.protocol,n?.networkAddress,n?.portOrChannel].some(s=>s?.toLowerCase().includes(e))})}function Ur(t,e,a){if(e.mode!==a||e.requestId!==t.requestId||e.kind!==t.kind||e.objectId!==t.objectId||!Array.isArray(e.results))throw new Error("回执与请求不匹配");const o=t.kind==="connection_probe"?[t.objectId]:t.deviceIds;if(new Map(e.results.map(l=>[l.targetId,l])).size!==e.results.length||e.results.some(l=>!o.includes(l.targetId)||!Number.isFinite(Date.parse(l.recordedAt))||!["queued","confirmed","failed"].includes(l.status)))throw new Error("回执目标或时间无效");const s=e.results.filter(l=>l.status==="confirmed").length,r=e.results.filter(l=>l.status==="failed").length;return{confirmed:s,failed:r,waiting:o.length-s-r,total:o.length}}function Li(t,e){const a=new Set(e.map(r=>r.id)),o=new Map;let n=0;for(const{matchedFloorId:r}of t)!r||!a.has(r)?n++:o.set(r,(o.get(r)??0)+1);const s=new Set([...o].filter(([,r])=>r>1).map(([r])=>r));return{ready:t.length>0&&!n&&!s.size&&t.every(r=>!r.file.type||r.file.type.startsWith("image/")),counts:o,duplicates:s,missing:n}}function rn(t,e,a){return t.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:e.level==="all-projects"?!0:o.projectId!==e.projectId?!1:e.level==="project"?!0:o.buildingId===e.buildingId&&(e.level==="building"||o.floorId===e.floorId))}function So(t){return t.status==="degraded"||t.status==="disconnected"}function Vr(t,e){if(!e)return t.name;const a=t.name.split(/\s+/),o=e.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):t.name}function ha(t,e,a=""){if(e?.level==="all-projects"&&t.projects.length>1)return e;const o=e&&e.level!=="all-projects"?e.projectId:a,n=t.projects.find(s=>s.id===o)??t.projects.find(s=>s.id===a)??t.projects[0];if(!n)return{level:"all-projects"};if(e?.level==="building"||e?.level==="floor"){const s=t.buildings.find(r=>r.id===e.buildingId&&r.projectId===e.projectId&&r.projectId===n.id);if(s)return e.level==="floor"&&t.floors.some(r=>r.id===e.floorId&&r.buildingId===s.id)?e:{level:"building",projectId:n.id,buildingId:s.id}}return{level:"project",projectId:n.id}}function Fo(t,e){return t.buildings.filter(a=>e.level==="all-projects"||a.projectId===e.projectId&&(e.level==="project"||a.id===e.buildingId))}function ka(t,e,a=!1){const o=t.floors.find(r=>r.id===e);if(!o)return"";const n=t.buildings.find(r=>r.id===o.buildingId),s=a&&t.projects.find(r=>r.id===n?.projectId);return[s&&s.name,n?.name,o.name].filter(Boolean).join(" / ")}function _i(t,e){const a=t.viewScope.level==="all-projects"&&t.tree.projects.find(o=>o.id===e.projectId);return[a&&a.name,e.name].filter(Boolean).join(" / ")}function Wr(t,e){const a=e==="device"?"新增设备":"新建分组",o=Fo(t.tree,t.viewScope).map(n=>{const s=t.sortedBuildingFloors(n.id).reverse();return s.length?`<optgroup label="${i(_i(t,n))}">
      ${s.map(r=>`<option value="${i(r.id)}">${i(n.name+" / "+r.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${ke("x",16)}</button>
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
  </dialog>`}function Hr(t,e){const a=Fo(t.tree,t.viewScope),o=t.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":t.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function n(s){const r=t.buildingDevicesByFloor.get(s.id)??[];if(t.activeNav==="device_groups"){const l=e.get(s.id);return l===void 0?"分组信息未提供":`${l} 个分组`}if(t.activeNav==="device_network"){const l=r.filter(p=>p.category==="gateway").length;return r.length?`${l} 网关 · ${r.length-l} 末端`:"暂无设备"}return s.plan?r.length?`${r.filter(l=>l.planPoint).length} / ${r.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(s=>{const r=t.sortedBuildingFloors(s.id).reverse();return`<section class="dep-directory-building"><header><h4>${i(_i(t,s))}</h4><span>${r.length} 个楼层</span></header>
        ${r.length?`<div class="dep-directory-floors">${r.map(l=>{const p=n(l);return`<button type="button" data-deploy-floor="${i(l.id)}" aria-label="${i(ka(t.tree,l.id,!0))}，${i(p)}">
            <strong>${i(l.name)}</strong><small>${i(p)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const Zr={};function qi(t,e,a){const o=(n,s)=>`<button type="button" data-rail-scroll="${n}" aria-label="${s}">${ke("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${t.map(n=>`<button type="button" data-${a}="${i(n.id)}" data-rail-pick aria-label="${i(n.name)}" aria-pressed="${n.id===e}" tabindex="${n.id===e?0:-1}">${i(n.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Gr(t){const e=t.location;if(!e||!Number.isFinite(e.lng)||!Number.isFinite(e.lat)||Math.abs(e.lng)>180||Math.abs(e.lat)>90)return null;const a=e.crs;return`${e.lng.toFixed(6)}, ${e.lat.toFixed(6)} (${a})`}function Kr(t,e){const a=t.location;if(!a||!Number.isFinite(a.lng)||!Number.isFinite(a.lat)||Math.abs(a.lng)>180||Math.abs(a.lat)>90)return null;const o=(Zr?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const n=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(t.name)).replaceAll("{crs}",encodeURIComponent(n));const s=o.includes("?")?"&":"?",r=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:t.name,crs:n});return`${o}${s}${r}`}function zs(t,e,a=1){if(!t.naturalWidth||!t.naturalHeight||!e.clientHeight||!e.clientWidth)return;const o=.85*a*Math.min(e.clientWidth/t.naturalWidth,e.clientHeight/t.naturalHeight);t.style.width=`${t.naturalWidth*o}px`,t.style.height="auto",t.dataset.fitReady="true"}function Yr(t,e){const a=t.querySelector("[data-spatial-tree]"),o=a?.querySelector(".dep-tree-scene"),n=o?.querySelector("svg.dep-tree-edges"),s=t.querySelector(".dep-floor-workbench"),r=t.querySelector('[data-role="dep-stage"]'),l=t.querySelector(".dep-floor-rail"),p=l?.querySelector(".dep-rail-scroll"),u=Array.from(l?.querySelectorAll("[data-rail-pick]")??[]),m=u.find(x=>x.getAttribute("aria-pressed")==="true"),v=l?.querySelector(".dep-rail-slider");if(!o&&!s&&!r&&!l)return()=>{};v&&e.sliderY!==void 0&&(v.style.transition="none",v.style.transform=`translateY(${e.sliderY}px)`,v.getBoundingClientRect(),v.style.transition="");function k(){if(!o||!n)return;o.style.zoom=String(e.projectZoom);const x=o.querySelector(".dep-tree-root");if(!x)return;const q=o.getBoundingClientRect(),K=x.getBoundingClientRect(),H=e.projectZoom,Y=t.querySelector("[data-tree-zoom-label]");Y&&(Y.textContent=`${Math.round(100*H)}%`);const ie=Array.from(o.querySelectorAll(".dep-project-building-card")).map(U=>{const ve=U.getBoundingClientRect(),D=K.right<ve.left,te=((D?K.right:K.left+K.width/2)-q.left)/H,me=((D?K.top+K.height/2:K.bottom)-q.top)/H,Ae=((D?ve.left:ve.left+ve.width/2)-q.left)/H,Be=((D?ve.top+ve.height/2:ve.top)-q.top)/H;return`<path d="${D?`M${te} ${me} H${(te+Ae)/2} V${Be} H${Ae}`:`M${te} ${me} V${(me+Be)/2} H${Ae} V${Be}`}" class="${U.querySelector("[data-drill-building]")?.dataset.drillBuilding===e.activeBuilding?"is-active":""}"/>`}).join("");n.innerHTML!==ie&&(n.innerHTML=ie)}function g(){if(k(),m&&v&&(e.sliderY=m.offsetTop+(m.offsetHeight-32)/2,v.style.transform=`translateY(${e.sliderY}px)`),s){s.classList.toggle("is-detail-closed",!e.detail);const q=s.querySelector(".dep-fit-area");q&&s.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(K=>zs(K,q,e.floorZoom))}const x=r?.querySelector(".pacom-plan-img");x&&r&&zs(x,r)}function F(x){if(!p)return;const q=p.getBoundingClientRect(),K=x.getBoundingClientRect();K.top<q.top?p.scrollTop+=K.top-q.top:K.bottom>q.bottom&&(p.scrollTop+=K.bottom-q.bottom)}l?.addEventListener("keydown",x=>{if(!(x.target instanceof HTMLButtonElement))return;const q=u.indexOf(x.target);if(q<0)return;const K={ArrowUp:q-1,ArrowDown:q+1,Home:0,End:u.length-1}[x.key];if(K===void 0)return;x.preventDefault();const H=u[Math.max(0,Math.min(K,u.length-1))];u.forEach(Y=>{Y.tabIndex=Y===H?0:-1}),H.focus({preventScroll:!0}),F(H)}),l?.querySelectorAll("[data-rail-scroll]").forEach(x=>x.onclick=()=>p?.scrollBy({top:(x.dataset.railScroll==="up"?-1:1)*Math.max(44,(p?.clientHeight??88)-44),behavior:"smooth"})),t.querySelectorAll("[data-spatial-zoom]").forEach(x=>x.onclick=()=>{const q=o?"projectZoom":"floorZoom";e[q]=x.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((e[q]+Number(x.dataset.spatialZoom))*10)/10)),x.dataset.spatialZoom==="reset"&&a&&a.scrollTo(0,0),g()});const h=s?.querySelector("[data-floor-inspector]"),w=()=>{h&&(h.textContent=e.detail?"收起详情":"展开详情",h.setAttribute("aria-expanded",String(e.detail)))};h&&(h.onclick=()=>{e.detail=!e.detail,w(),g()},w());const c=new ResizeObserver(g);[o,s,s?.querySelector(".dep-fit-area"),r,p].forEach(x=>{x&&c.observe(x)});const S=new MutationObserver(()=>g());return s&&S.observe(s,{childList:!0,subtree:!0}),t.addEventListener("load",g,!0),a?.addEventListener("focusin",x=>{const q=x.target.closest(".dep-project-building-card");q&&(e.activeBuilding=q.querySelector("[data-drill-building]")?.dataset.drillBuilding),k()}),g(),m&&F(m),a?.scrollTo(e.scrollLeft??0,e.scrollTop??0),()=>{a&&(e.scrollLeft=a.scrollLeft,e.scrollTop=a.scrollTop),c.disconnect(),S.disconnect(),t.removeEventListener("load",g,!0)}}function Mi(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${ke("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${ke("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${ke("minus",16)}</button></div>`}function Oi(t,e=t.floorDevices){if(!e.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(t.floorDevices.map(s=>[s.id,s])),o=new Set(e.map(s=>s.category==="gateway"?s.id:s.hardwareBinding?.gatewayId??"")),n=s=>{const r=Bn(s.connectivity,!!s.hardwareBinding),l=s.hardwareBinding,p=[t.tree.projects.find(u=>u.id===s.projectId)?.name,t.tree.buildings.find(u=>u.id===s.buildingId)?.name,t.tree.floors.find(u=>u.id===s.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${i(s.id)}"><strong>${i(s.name)}</strong>${s.category==="gateway"?`<small>${i(p)}</small>`:""}<span>${i(t.getZoneLabel(s.logicalZoneId))} · ${i(r.label)}</span><small>${i(l?[l.protocol.toUpperCase(),l.networkAddress,l.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(s=>{const r=a.get(s),l=e.filter(p=>p.category!=="gateway"&&(p.hardwareBinding?.gatewayId??"")===s);return`<div class="dep-graph-branch"><div class="dep-graph-root">${r?n(r):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${l.map(p=>`<li data-binding-to="${i(p.id)}" class="${p.connectivity==="offline"?"is-offline":""}">${n(p)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Do(t,e,a,o){return`<div class="dep-review-switch" role="group" aria-label="${i(t)}">${a.map(([n,s])=>`<button type="button" data-${e}="${i(n)}" aria-pressed="${n===o}">${i(s)}</button>`).join("")}</div>`}function Ns(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Jr(t){const{tree:e,canEdit:a,caps:o,viewScope:n}=t;if(!e.projects.length)return Ha(a,o.spatial,"plug");const s=rn(t.connections,n,t.session.scope),r=n.level==="all-projects"?e.projects.length:1,l=r-t.unreadConnectionProjects,p=t.unreadConnectionProjects>0,u=p?`<div class="pacom-alert-banner" role="status">已读取 ${l} / ${r} 个项目的通道。${l?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",m=U=>[e.projects.find(ve=>ve.id===U.projectId)?.name,e.buildings.find(ve=>ve.id===U.buildingId)?.name,e.floors.find(ve=>ve.id===U.floorId)?.name].filter(Boolean).join(" / "),v=U=>i(Vr(U,n.level==="floor"?e.floors.find(ve=>ve.id===U.floorId)?.name:void 0)),k=t.connSearch.trim().toLowerCase(),g=s.filter(U=>(t.connStatusFilter==="all"||(t.connStatusFilter==="attention"?So(U):t.connStatusFilter===U.status))&&[U.name,U.protocol,U.endpoint,m(U)].some(ve=>ve.toLowerCase().includes(k))),F=s.filter(So),h=g.find(U=>U.id===t.expandedConnId),w=[...t.buildingDevicesByFloor.values()].flat(),c=Ns(a,o.manageConnections,"接入服务尚未提供编辑能力"),S=Ns(a,t.canDiagnose,"诊断服务尚未接通"),x=U=>{const ve=Br(U,w);return ve.length?ve.map(D=>`<div class="pacom-setting-row"><div><strong>${i(D.pointName)}</strong><div>${i(D.deviceName)} · ${i(D.value)} · ${i(D.lastSeen||"暂无采样时间")}${D.quality==="delayed"?" · 过期":""}</div></div>${D.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${i(D.deviceId)}" data-conn-jump-floor="${i(w.find(te=>te.id===D.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},q=U=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${i(U.id)}" ${S}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${i(U.id)}" aria-label="更多通道操作" aria-expanded="${t.connMenuOpenId===U.id}">更多</button>${t.connMenuOpenId===U.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${i(U.id)}" data-endpoint-val="${i(U.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${i(U.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${i(U.id)}" ${c}>删除</button></div>`:""}</div>`,K=U=>`<span class="pacom-badge ${go[U.status]?.cls}">${go[U.status]?.label??"未知"}</span>`,H=U=>s.reduce((ve,D)=>ve+D[U],0),Y=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(U=>`<tr><td><strong>${v(U)}</strong>${n.level!=="floor"?`<small>${i(m(U))}</small>`:""}</td><td>${i(U.protocol.toUpperCase())}</td><td>${i(U.endpoint)}</td><td>${U.collectedPoints} 采集 / ${U.calculatedPoints} 计算</td><td>${K(U)}</td><td><button class="pacom-btn" data-expand-conn="${i(U.id)}" aria-expanded="${h?.id===U.id}">点位</button>${q(U)}</td></tr>${h?.id===U.id?`<tr class="pacom-table-detail-row"><td colspan="6">${x(U)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ie=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(U=>{const ve=w.find(D=>D.id===U.gatewayId);return`<div class="dep-channel-path" data-channel="${i(U.id)}" data-state="${i(U.status)}"><span class="dep-graph-node ${ve?"":"is-unknown"}">${i(ve?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${i(U.id)}" aria-pressed="${h?.id===U.id}"><strong>${v(U)}</strong><small>${i(U.protocol.toUpperCase())} · ${i(U.endpoint)}</small>${K(U)}</button><i></i><span class="dep-graph-node ${U.pointMappings?.length?"":"is-unknown"}">${U.pointMappings?.length?`已映射 ${U.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${h?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${i(h.id)}" aria-label="关闭通道详情">×</button><h3>${v(h)}</h3><p>${i(m(h))}</p><p>端点　${i(h.endpoint)}</p><p>最近心跳　${i(h.lastHeartbeatAt||"暂无记录")}</p>${x(h)}${q(h)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${u}<div class="dep-summary-strip"><span>通道连通 <b>${l?`${s.filter(U=>U.status==="connected").length} / ${s.length}`:"未知"}</b></span><span>登记采集点 <b>${l?H("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${l?H("calculatedPoints"):"未知"}</b></span></div>
    ${F.length?`<div class="dep-issue-line">${F.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${i(F[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Do("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],t.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${i(t.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(U=>`<option value="${U}" ${t.connStatusFilter===U?"selected":""}>${U==="attention"?"异常（降级或断开）":go[U]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?t.connViewMode==="list"?Y:ie:`<div class="pacom-empty-state">${l?p?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function ln(t){const e=t.viewScope;return Fo(t.tree,e).flatMap(o=>t.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>t.session.scope.allowedFloorIds.includes(o.id)&&(e.level!=="floor"||o.id===e.floorId))}function Us(t){const e=t.viewScope;return e.level==="all-projects"?"全部授权项目":[t.tree.projects.find(a=>a.id===e.projectId)?.name,e.level!=="project"&&t.tree.buildings.find(a=>a.id===e.buildingId)?.name,e.level==="floor"&&t.tree.floors.find(a=>a.id===e.floorId)?.name].filter(Boolean).join(" / ")}function Qr(t){const{tree:e,canEdit:a,caps:o}=t;if(e.projects.length===0)return Ha(a,o.spatial,"clipboard-check");const n=ln(t),s=j=>ka(e,j,t.viewScope.level==="all-projects"),r=t.buildingDeliveries.filter(j=>n.some(_=>_.id===j.floorId)),l=new Map(n.map(j=>[j.id,un(t,j.id)])),p=n.filter(j=>!l.get(j.id)?.deferred),u=n.length-p.length,m=p.filter(j=>!!j.plan).length,v=p.filter(j=>l.get(j.id)?.deviceLoadState==="loaded"),k=p.length-v.length,g=v.flatMap(j=>t.buildingDevicesByFloor.get(j.id)??[]),F=g.filter(j=>!!j.planPoint).length,h=g.filter(j=>j.connectivity==="online").length,w=g.filter(j=>j.physicalInstalled&&!!j.hardwareBinding).length,c=v.filter(j=>l.get(j.id)?.deviceCount),S=c.filter(j=>t.edgeSyncByFloor[j.id]?.lastSyncedAt&&!t.edgeSyncByFloor[j.id]?.dirty).length,x=c.filter(j=>!!l.get(j.id)?.fttRecord).length,q=v.filter(j=>!l.get(j.id)?.deviceCount),K=`${c.length} 层已有登记设备 · ${q.length} 层待登记`,H=k?[v.length?`已读 ${v.length} 层中，${K}`:"设备登记状态待核实",`${k} 层读取失败/无权`].join(" · "):K,Y=new Map(n.map(j=>[j.id,Fi(t,j.id,l.get(j.id))])),ie=p.filter(j=>Y.get(j.id)?.curDelivery?.status==="delivered").length,U=p.filter(j=>Y.get(j.id)?.curDelivery?.status==="frozen").length,ve=p.filter(j=>l.get(j.id)?.readyForFormalFreeze&&!Y.get(j.id)?.curDelivery).length,D=[];ve>0&&D.push(`待冻结 ${ve} 层`),U>0&&D.push(`待签收 ${U} 层`),ie>0&&D.push(`已交付 ${ie} 层`);const te=t.acceptanceFilter,me=te==="active"?c:te==="pending"?q:n,Ae=[["底图",m,p.length,"层"],["设备标记",F,g.length,"台"],["现场核验",w,g.length,"台"],["设备在线",h,g.length,"台"],["边缘同步",S,c.length,"层"],["全层自检",x,c.length,"层"],["签收交付",ie,p.length,"层"]],Be=c.flatMap(j=>(t.buildingDevicesByFloor.get(j.id)??[]).flatMap(_=>{const X=_.planPoint?!_.hardwareBinding||!_.physicalInstalled?"待绑定或复核":_.connectivity!=="online"?"待恢复连接":"":"待标记";return X?[{floor:j,device:_,problem:X}]:[]})),qe=c.find(j=>!Y.get(j.id)?.curDelivery)??c.find(j=>Y.get(j.id)?.curDelivery?.status==="frozen")??p[0],ae=()=>{if(!qe)return"";const j=i(qe.id),_=(Te,Pe)=>`<div class="dep-issue-line"><span>下一步 · ${i(s(qe.id))}</span><button class="pacom-btn pacom-btn--primary" ${Pe}>${i(Te)}</button></div>`,X=l.get(qe.id),fe=Y.get(qe.id)?.curDelivery;if(X.deviceLoadState!=="loaded")return X.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':_("重新读取设备",'data-refresh-dep="1"');if(fe?.status==="delivered")return"";if(fe)return _("查看交付快照",`data-open-snapshot="${i(fe.batch.id)}"`);if(!a)return"";if(!X.hasPlan||X.blockers.some(Te=>Te.includes("边界")||Te.includes("轮廓")))return _("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${j}"`);if(X.planAlert)return _("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${j}"`);const Fe=Be.find(Te=>Te.floor.id===qe.id);return Fe?_(`处理 ${Fe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${j}" data-matrix-device="${i(Fe.device.id)}"`):X.deviceCount?X.syncDirty?_("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${j}"`):!X.fttRecord&&t.canDiagnose?_("执行全层自检",`data-floor-ftt="${j}"`):X.readyForFormalFreeze?_("冻结本层基线",`data-open-freeze-floor="${j}"`):"":_("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${j}"`)},le=t.batchFttResult&&n.some(j=>j.id===t.batchFttResult?.floorId)&&!t.planChangeAlerts[t.batchFttResult.floorId]&&!t.edgeSyncByFloor[t.batchFttResult.floorId]?.dirty&&(t.batchFttResult.failed>0||t.floorFttRecords[t.batchFttResult.floorId])?t.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(n.map(j=>j.buildingId)).size} 栋楼宇 · ${n.length} 个楼层</span>${Do("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],t.progressView)}</div>
    ${t.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${p.length} 层 · 暂缓 ${u} 层 · ${H}</p>
    <div class="dep-progress-steps">${Ae.map(([j,_,X,fe])=>{const Fe=k>0&&j!=="底图",Te=Fe?v.length&&X&&j!=="签收交付"?`已读 ${_} / ${X} ${fe} · 部分楼层未读取`:"数据未读全":X?`${_} / ${X} ${fe}`:"不适用";return`<div><span>${j}</span><strong>${Te}</strong>${X&&!Fe?`<progress aria-label="${j}" value="${_}" max="${X}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${t.viewScope.level==="floor"?ae():""}
    ${Be.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Be.length} 台</span></h3>${Be.map(({floor:j,device:_,problem:X})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${i(j.id)}" data-matrix-device="${i(_.id)}"><strong>${i(_.name)}</strong><span>${i(s(j.id))} · ${X}</span>${ke("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${le?`<div class="pacom-banner ${le.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${t.isDemoMode?"演示模拟回读":"FTT"} ｜ ${i(le.floorName)} ｜ ${le.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${le.passed}/${le.total} 台${le.failedNames.length?` ｜ 异常：${i(le.failedNames.join("、"))}`:t.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${ke("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${D.length>0?`当前验收进展：${D.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",n.length],["active","已登记设备",c.length],["pending","待登记设备",q.length]].map(([j,_,X])=>{const fe=j==="all"||!k?X:v.length?`已读 ${X}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${te===j}" id="dep-accept-tab-${j}" aria-controls="dep-accept-floor-panel" data-acc-filter="${j}">${_} ${fe}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${te}">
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
                  ${me.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${k&&te!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:me.map(j=>{const _=t.buildingDevicesByFloor.get(j.id)??[],X=e.zones.filter(ue=>ue.floorId===j.id),fe=l.get(j.id),Fe=_.some(ue=>ue.connectivity!=="online"&&!ja(ue)),Te=Fe?"device_list":"device_network",Pe=Y.get(j.id),Z=Pe.curDelivery,se=t.buildingDeliveries.find(ue=>ue.floorId===j.id&&ue.status!=="draft"),G=Pe.label,B=Pe.cls,V=o.deferredFloors&&!Z;return`
                              <tr style="${fe.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${i(s(j.id))}</strong>
                                    <span class="pacom-row-sub">${j.areaSqm?`${j.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Pe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${i(Pe.currentVersionTag)}</div>`:se?`<div class="pacom-row-sub dep-nowrap">历史 ${i(se.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${i(j.id)}">
                                    <span class="pacom-dot ${fe.planAlert?"pacom-dot--warning":fe.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${fe.planAlert?"换图待核对":fe.hasPlan?`已传图 ｜ ${X.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${fe.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${fe.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${i(j.id)}">
                                        <span class="pacom-dot ${_.length>0&&fe.placedCount===_.length&&!fe.planAlert?"pacom-dot--online":_.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${_.length>0?`${fe.placedCount}/${_.length}`:a?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${fe.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${_.length?"":"disabled"} data-matrix-nav="${Te}" data-matrix-floor="${i(j.id)}" ${Fe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${_.length>0&&fe.onlineCount===_.length?"pacom-dot--online":_.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${_.length>0?`${fe.onlineCount}/${_.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${fe.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${_.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${i(j.id)}">
                                        <span class="pacom-dot ${_.length>0&&fe.boundVerifiedCount===_.length?"pacom-dot--online":_.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${_.length>0?`${fe.boundVerifiedCount}/${_.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${B}" title="${i(fe.blockers.join("；"))}">${G}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${V?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${i(j.id)}" data-defer-next="${fe.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${fe.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!fe.deferred&&_.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${i(j.id)}" ${!a||!t.canDiagnose||fe.blockers.some(ue=>!ue.includes("FTT"))?`disabled title="${i(fe.blockers.filter(ue=>!ue.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Z?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${i(Z.batch.id)}">查看交付</button>`:Z?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${i(Z.batch.id)}">${pn(t,Z.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${i(j.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${fe.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Wa("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${r.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':r.map(j=>{const _=s(j.floorId),X=pn(t,j),fe=t.deliverySnapshotMetaMap[j.id];return`
                          <tr style="${X.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${i(j.versionTag)}</div>

                            </td>
                            <td>${i(_)}</td>
                            <td><strong>${j.verifiedCount}</strong> / ${j.deviceCount} 台</td>
                            <td>
                              <div>${i(j.frozenBy)}${X.isRejected&&fe?.rejectedBy?` → ${i(fe.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${i(j.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${X.badgeCls}">${X.badgeLabel}</span><div class="pacom-row-sub">${X.actionLabel} · ${i(X.validityLabel)}</div>${j.status==="frozen"&&(X.missingEvidence||X.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${X.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${i(j.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${i(j.id)}">${j.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Vs(t,e){if(!(e instanceof HTMLElement)||!t.contains(e))return;const a=[...e.attributes].find(n=>n.name==="name"||n.name.startsWith("data-"))??[...e.attributes].find(n=>["id","aria-label","type"].includes(n.name));if(!a)return;const o=`${e.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...t.querySelectorAll(o)].indexOf(e)}}function Zo(t,e){const a=e&&t.querySelectorAll(e.selector)[e.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Xr(t){const e=new Map,a=()=>[...t.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=n=>n?.getAttribute("aria-label")??"";return function(){const s=a().filter(g=>g.open),r=s.at(-1),l=document.activeElement,p=Vs(r??t,l),u=l?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),m=l?.closest("[popover]")?.id,v=m?t.querySelector(`[popovertarget="${CSS.escape(m)}"]`):l?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),k=Vs(t,v??null);return function(){if(!t.isConnected)return;const F=a(),h=F.at(-1),w=r&&!F.some(S=>o(S)===o(r)),c=w?e.get(o(r)):void 0;for(const S of s)F.some(x=>o(x)===o(S))||e.delete(o(S));h&&!s.some(S=>o(S)===o(h))&&e.set(o(h),k??p);for(const S of F)s.some(x=>o(x)===o(S))&&S.setAttribute("data-redrawn",""),S.showModal();if(h){if(w&&Zo(h,c)||o(h)===o(r)&&Zo(h,p))return;(h.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??h.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else w?Zo(t,c)||(t.querySelector("[data-open-new-proj]:not(:disabled)")??t.querySelector("[data-project-config-heading]")??t.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):u&&t.querySelector(`[role="tablist"][aria-label="${CSS.escape(u)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function el(t,e){const a=[...e.querySelectorAll("dialog:modal")].at(-1);if(!a||t.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(r=>r.tabIndex>=0&&!r.matches(":disabled")&&r.getClientRects().length&&getComputedStyle(r).visibility==="visible"),n=o[0],s=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(t.shiftKey?n:s))&&(t.preventDefault(),(t.shiftKey?s:n)?.focus())}function dn(t,e){return t==="roof"?{kind:t,level:jt.roofLevel,name:"RF"}:t==="below"?{kind:t,level:-e,name:`B${e}`}:{kind:t,level:e,name:`${e}F`}}function Ws(t){if(t==="RF")return dn("roof",jt.roofLevel);const e=/^(\d+)F$/.exec(t),a=/^B(\d+)$/.exec(t),o=e??a;if(!o)return null;const n=Number(o[1]),s=e?"above":"below";return!Number.isSafeInteger(n)||n<1||n>jt[s]?null:dn(s,n)}function Io(t){if(t.floorMode!=="whole"&&t.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const e=[];if(t.floorMode==="whole"){const a=t.above.trim(),o=t.below.trim();if(!/^\d+$/.test(a)||Number(a)>jt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${jt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>jt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${jt.below} 的整数，未填写表示无地下楼层。`};for(let n=1;n<=Number(a);n+=1)e.push(dn("above",n));for(let n=1;n<=Number(o);n+=1)e.push(dn("below",n));if(t.hasRoof&&e.push(dn("roof",jt.roofLevel)),!e.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=t.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const n=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(n.length>jt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${jt.total} 个楼层。`};const s=new Set;for(const r of n){const l=r.split("-"),p=Ws(l[0]??""),u=l.length===2?Ws(l[1]??""):null;if(!p||l.length>2||l.length===2&&(!u||p.kind!==u.kind||p.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${r}”不是有效楼层。支持 1F–${jt.above}F、B1–B${jt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const m=[];if(u){const v=Math.min(Math.abs(p.level),Math.abs(u.level)),k=Math.max(Math.abs(p.level),Math.abs(u.level));for(let g=v;g<=k;g+=1)m.push(dn(p.kind,g))}else m.push(p);for(const v of m){if(s.has(v.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${v.name} 重复，请删除重复项或重叠范围。`};s.add(v.name),e.push(v)}if(e.length>jt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${jt.total} 个楼层。`}}if(!e.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return e.sort((a,o)=>a.level-o.level),{ok:!0,floors:e,aboveFloors:Math.max(0,...e.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...e.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:e.some(a=>a.kind==="roof")}}function ya(t){return t?`<div class="dep-modal-error" role="alert">${i(t)}</div>`:""}function Go(t,e,a,o){const n=t==="project",s=n?"项目封面图":"楼宇外观 / 白模图",r=n?"项目封面预览":"楼宇外观预览",l=n?e?"projCoverUpload":"newProjCover":e?"bldImgUpload":"newBldImg",p=e?n?"更换封面":"替换图片":a?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${t}" data-object-preview>
      ${a?`<img src="${i(a)}" alt="${r}" />`:ke(n?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${s}${e?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${p}</span>
      <input name="${l}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${t}" aria-label="${p}，${s}" ${o?"":"disabled"} />
    </label>
  </div>`}function tl(t=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${t?"checked":""} /><span></span></label>`}function Hs(t,e){const a=t==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${t}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${t}="${i(e)}" aria-describedby="dep-delete-reason-${t}" disabled>删除${a}</button></div>
  </section>`}function Ri(t){if(!t.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const e=Io(t);return e.ok?`<span class="dep-field-label">将创建 ${e.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${i(e.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${i(e.error)}</span>`}const Zs=new WeakSet;function al(t){if(!t.matches("[data-create-bld]")||Zs.has(t))return;Zs.add(t);const e=n=>t.querySelector(`[name="${n}"]`)?.value??"",a=()=>{const n=t.querySelector('[name="bFloorMode"]:checked')?.value,s=n==="whole"||n==="selected"?n:"",r=t.dataset.floorPlanReadonly==="true",l={floorMode:s,above:e("bAbove"),below:e("bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:e("bSelectedFloors")};t.querySelectorAll("[data-project-floor-panel]").forEach(v=>{const k=v.dataset.projectFloorPanel===s;v.hidden=!k,v.querySelectorAll("input").forEach(g=>{g.disabled=r||!k,g.required=k&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const p=Io(l);if(!p.ok&&s){const v={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[p.field];t.querySelector(`[name="${v}"]`)?.setAttribute("aria-invalid","true")}const u=t.querySelector("[data-project-floor-preview]"),m=Ri(l);u&&u.innerHTML!==m&&(u.innerHTML=m)},o=n=>{n.target instanceof HTMLInputElement&&n.target.matches("[data-project-floor-input]")&&a()};t.addEventListener("input",o),t.addEventListener("change",o),a()}function nl(t){const{tree:e,canEdit:a,caps:o}=t,n=[];let s="";const r=e.projects.find(u=>u.id===t.activeProjectId)??e.projects[0]??null,l=e.buildings.find(u=>u.id===t.activeBuildingId)??(r?e.buildings.find(u=>u.projectId===r.id):null)??null;if(t.showNewProjectModal&&t.registration&&n.push(zr(t.registration,t.organizationName??t.session.orgName??"")),t.showEditProjectModal&&r){const u=t.projFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${i(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${i(r.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Go("project",!0,u?.imageUrl??r.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${i(u?.name??r.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">项目类型</span><select class="pacom-select" name="pType">${aa(ui,u?.projectType??r.projectType??"","选择主要用途")}</select></label>
              <label class="dep-field"><span class="dep-field-label">省级地区</span><select class="pacom-select" name="pProvince">${aa(Object.keys(Ua),u?.province??r.province??"","省级地区")}</select></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><select class="pacom-select" name="pCity" ${!a||!(u?.province??r.province)?"disabled":""}>${aa(Ua[u?.province??r.province??""]??[],u?.city??r.city??"","城市")}</select></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${i(u?.address??r.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${i(u?u.lng:r.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${i(u?u.lat:r.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
            ${r.location?"":`<label class="dep-field" data-manual-crs hidden><span class="dep-field-label">手工坐标来源</span><select class="pacom-select" name="pCrs">${aa(["CGCS2000","WGS84","GCJ02"],u?.crs??"","选择原始坐标系")}</select></label>`}
            ${tl(u?.confirmed)}
            <label class="dep-field"><span class="dep-field-label">项目时区</span><select name="pTimezone" class="pacom-select">${aa(mi,u?.timezone??r.timezone,void 0,rs)}</select></label>
            <label class="dep-field"><span class="dep-field-label">项目说明</span><textarea class="pacom-input dep-edit-description" name="pDescription" rows="3">${i(u?.description??r.description??"")}</textarea></label>
            ${Hs("proj",r.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewBuildingModal&&r){const u=t.bldFormDraft,m={floorMode:u?.floorMode??"",above:u?.above??"",below:u?.below??"",hasRoof:u?.hasRoof??!1,selectedFloors:u?.selectedFloors??""},v=a&&o.createBuilding,k=v?"":"disabled",g=v&&m.floorMode==="whole"?"":"disabled",F=v&&m.floorMode==="selected"?"":"disabled";n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${i(r.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${i(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Go("building",!1,u?.imageUrl,v)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${i(u?.name??"")}" required ${k} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${i(u?.area??"")}" ${k} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${m.floorMode==="whole"?"checked":""} required ${k} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${m.floorMode==="selected"?"checked":""} required ${k} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${m.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${jt.above}" step="1" placeholder="填写实际层数" value="${i(m.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${m.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${jt.below}" step="1" placeholder="留空表示无地下楼层" value="${i(m.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${m.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${m.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${i(m.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${m.floorMode==="selected"?"required":""} ${F} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Ri(m)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${i(u?.stdFloorArea??"")}" ${k} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const p=t.editingBuildingId?e.buildings.find(u=>u.id===t.editingBuildingId)??null:null;if(p){const u=t.bldFormDraft,m=t.sortedBuildingFloors(p.id),v=p.managedFloorMode==="selected",k=Co(p,m);n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${i(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${i(p.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Go("building",!0,u?.imageUrl??p.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${i(u?.name??p.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${i(u?.area??p.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${jt.above}" value="${i(u?.above??p.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${jt.below}" value="${i(u?.below??p.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${u?.hasRoof??p.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${k.length>0?`<span class="pacom-row-sub">已建 ${m.length} 个楼层，待补齐 ${k.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${m.length} 个楼层</span>`}
            </div>
            ${Hs("building",p.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewFloorModal&&l){const u=t.floorFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${i(l.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${i(l.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${i(u?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${i(u?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showBatchModal&&l){const u=t.sortedBuildingFloors(l.id),{counts:m,duplicates:v,missing:k,ready:g}=Li(t.pendingBatchUploads,u),F=m.size,h=v.size>0,w=Array.from(m.keys()).filter(c=>!!u.find(S=>S.id===c)?.plan).length;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${i(t.tree.projects.find(c=>c.id===l.projectId)?.name??"")} / ${i(l.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${i(l.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${t.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${i(l.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${t.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${h?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:w>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${w} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${t.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${F} 层 · 待选 ${k} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${t.pendingBatchUploads.map(c=>{const S=!!(c.matchedFloorId&&v.has(c.matchedFloorId)),x=c.matchedFloorId?!!u.find(q=>q.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${S?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${i(c.file.name)}">${i(c.file.name)}</div>
                              ${S?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':x?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${i(c.id)}" style="width:104px; flex:none;" ${t.batchBusy?"disabled":""} data-batch-override-floor="${i(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${u.map(q=>`<option value="${i(q.id)}" ${c.matchedFloorId===q.id?"selected":""}>${i(q.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${i(c.id)}" ${t.batchBusy?"disabled":""}>移除</button>
                            ${c.error?`<span role="alert">${i(c.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${t.batchBusy?"正在导入…":t.batchCompleted.map(i).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${t.batchBusy||t.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||t.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${F} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(t.copyZoneSourceFloorId&&l){const u=e.floors.find(v=>v.id===t.copyZoneSourceFloorId),m=t.sortedBuildingFloors(l.id).filter(v=>v.id!==t.copyZoneSourceFloorId);u&&m.length>0&&n.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${i(u.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ya(t.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${t.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(v=>{const k=t.copyTargetFloorIds.has(v.id),g=e.zones.filter(F=>F.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${k?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${i(v.id)}" data-copy-target-floor="${i(v.id)}" ${k?"checked":""} style="margin:0;" />
                        <span>${i(v.name)}${g>0?` (${g}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${i(u.id)}" ${t.copyTargetFloorIds.size===0||!a||!o.spatial?"disabled":""}>确认复制（${t.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(t.showNewDevModal){const u=e.zones.filter(m=>m.floorId===t.activeFloorId);n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${as.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${u.map(m=>`<option value="${i(m.id)}">${i(m.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <span class="pacom-row-sub">新增设备初始为「待入网 ｜ 未标记」状态，创建后将引导点图落点并完成硬件绑定。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.groupModal){const u=t.groupModal.mode==="edit"&&t.groupModal.groupId?t.groups.find(S=>S.id===t.groupModal.groupId)??null:null,m=t.groupModal.track,v=os[m],k=v.includes(t.groupModal.draftType)?t.groupModal.draftType:v[0],g=new Set(t.groupModal.draftMemberIds),F=m==="mesh_auto"?t.floorDevices.filter(S=>S.category==="gateway"):[],h=new Set(F.map(S=>S.id));m==="mesh_auto"&&h.forEach(S=>g.add(S));const w=m==="mesh_auto"?t.floorDevices.filter(S=>ja(S)&&S.category!=="gateway"):t.floorDevices,c=m==="mesh_auto"&&k.includes("灯")&&!w.some(S=>S.category==="lighting"&&g.has(S.id));n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${i(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${i(t.groupModal.draftName)}" required />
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
                  ${v.map(S=>`<option value="${S}" ${k===S?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${F.length>0?i(F.map(S=>S.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${F.map(S=>`<input type="hidden" name="gMemberIds" value="${i(S.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${w.length} 台）</span>
                  ${Wa("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&w.some(S=>S.category==="lighting"||S.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${w.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':w.map(S=>{const x=g.has(S.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${i(S.id)}" ${x?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${i(S.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${On[S.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.deviceGroups?"disabled":""}>${u?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.connModal){const u=t.connModal.mode==="edit"&&t.connModal.connectionId?t.connections.find(c=>c.id===t.connModal.connectionId)??null:null,m=t.connFormDraft,v=u?.projectId??m?.projectId??"",k=e.buildings.filter(c=>c.projectId===v),g=m?.buildingId??u?.buildingId??"",F=g?t.sortedBuildingFloors(g):[],h=m?.floorId??u?.floorId??"",w=m?.protocol??u?.protocol??"bacnet_ip";n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${i(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${u||t.viewScope.level!=="all-projects"?`<strong>${i(e.projects.find(c=>c.id===v)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${e.projects.map(c=>`<option value="${i(c.id)}" ${c.id===v?"selected":""}>${i(c.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${i(m?.name??u?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${k.map(c=>`<option value="${i(c.id)}" ${g===c.id?"selected":""}>${i(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${F.map(c=>`<option value="${i(c.id)}" ${h===c.id?"selected":""}>${i(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,S])=>`<option value="${c}" ${w===c?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${i(m?.endpoint??u?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.manageConnections?"disabled":""}>${u?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showFreezeModal){const m=e.floors.find(S=>S.id===t.freezeTargetFloorId&&t.session.scope.allowedFloorIds.includes(S.id))?.id??"",v=e.floors.find(S=>S.id===m),k=m?un(t,m):null,g=m&&!k?.deferred?ls(t,m):null,F=!k||k.deviceCount===0,h=!!k?.deferred,w=!!g,c=!!k?.readyForFormalFreeze&&!w;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${i(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Wa("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${i(ka(e,m,!0))}</strong></div>
            ${h?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${i(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:F?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:w&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${i(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${i(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${i(v?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${k.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${i(k.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${F||h||w?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${w&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${i(g.batch.id)}">${g.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!F&&!h&&!c&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${i(m)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!a||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(t.snapshotDetailModal){const{batch:u,meta:m}=t.snapshotDetailModal,v=pn(t,u,m),k=m.snapshotSource==="legacy_missing";s=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${i(u.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <p class="pacom-row-sub">${i(v.actionLabel)} · ${i(v.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${i(m.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${i(m.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${m.planVersion>0?`v${m.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${m.edgeSyncVersion?`v${m.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${u.verifiedCount} / ${u.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${i(u.frozenBy)} ｜ 时间：${i(u.frozenAt.replace("T"," ").slice(0,19))}${m.fttPassedAt?` ｜ 自检凭证：${i(m.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${k?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(g=>{const F=Bn(g.connectivity,g.bound),h=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${i(g.name)}</strong>
                                          <div class="pacom-row-sub">${i(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${h}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${i((g.protocol??"").toUpperCase())} ${i(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${i(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${i(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${i(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${i(g.diagnostic.recordedAt)} · ${i(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${F.cls}" style="margin-left:4px;">${F.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${u.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${i(m.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${m.signedOffAt?`签收时间：${i(m.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${i(m.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:v.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:v.missingEvidence?k?`<div class="pacom-row-sub">当前记录核验进度 ${u.verifiedCount}/${u.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${u.verifiedCount}/${u.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:v.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${i(u.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
                             <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                               <strong style="font-size:14px; font-weight:500;">接收方签收确认（待签收 → 正式交付）</strong>
                               <span class="pacom-row-sub">${t.isDemoMode?"演示签收会记录当前授权接收账号和签收人":"记录接收方账号与验收意见"}</span>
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
                               ${o.rejectDelivery&&a?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${t.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary">确认签收交付</button>
                             </div>
                           </form>
                           ${t.snapshotRejectOpen&&o.rejectDelivery&&a?`<form data-confirm-reject-delivery="${i(u.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong style="font-size:13px; font-weight:500; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${i(t.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:v.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${i(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${i(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${i(m.rejectReason??u.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${i(u.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(t.planSwapReviewFloorId){const u=e.floors.find(F=>F.id===t.planSwapReviewFloorId),m=t.planChangeAlerts[t.planSwapReviewFloorId],k=(t.planSwapReviewFloorId===t.activeFloorId?t.floorDevices:t.buildingDevicesByFloor.get(t.planSwapReviewFloorId)??[]).filter(F=>!!F.planPoint),g=t.lightMarkers.filter(F=>F.floorId===t.planSwapReviewFloorId);if(u&&m){const F=ia(u),h=a&&t.session.scope.allowedFloorIds.includes(u.id)&&!t.session.scope.allowedZoneIds?.length,w=F?"先回到该层配置，复核管理边界后再确认点位。":h?"":"确认全层点位需要该楼层的完整部署权限。",c=[...k.map(S=>({name:S.name,point:S.planPoint})),...g.map(S=>({name:S.label,point:S}))];n.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${i(u.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${k.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:S,point:x})=>`<div class="dep-check-item">
                  <span>${i(S)}</span>
                  <span class="pacom-row-sub">${Math.round(x.x*100)}%, ${Math.round(x.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${w?`<p class="pacom-row-sub">${i(w)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${i(u.id)}" ${w?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(t.confirmDialog){const u=t.confirmDialog;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${i(u.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${i(u.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${ke("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${i(u.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${u.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${i(u.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return t.lightboxPlan&&n.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${i(t.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${i(t.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${ke("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${i(t.lightboxPlan.imageUrl)}" alt="${i(t.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:n.join(""),evidenceDock:s}}function Gs(t,e,a,o,n,s,r){const l=a.buildings.filter(c=>t==="project"?c.projectId===e:c.id===e),p=new Set(l.map(c=>c.id)),u=t==="project"?e:l[0]?.projectId,m=a.floors.filter(c=>p.has(c.buildingId)),v=n&&o.canEditDeployment&&u!==void 0&&a.projects.some(c=>c.id===u)&&o.allowedProjectIds.includes(u)&&l.every(c=>o.allowedBuildingIds.includes(c.id))&&m.every(c=>o.allowedFloorIds.includes(c.id))&&!o.allowedZoneIds?.length,k=new Map;for(const c of m){const S=s.get(c.id);v&&S&&r[c.id]?.state==="loaded"&&S.every(x=>x.floorId===c.id)&&k.set(c.id,S)}const g=new Map;let F=!1;function h(){if(!v)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!F&&g.size)return{state:"retry",reason:[...g.values()].some(x=>x==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(k.size!==m.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const c=ci([...k.values()].flat());return{state:c?"blocked":"ready",reason:c}}async function w(c,S){if(F||!v)return;const x=m.filter(q=>!k.has(q.id));F=!0;try{for(let q=0;q<x.length&&S();q+=4)await Promise.all(x.slice(q,q+4).map(async K=>{try{const H=await c(K.id);if(H.some(Y=>Y.floorId!==K.id))throw new Error("设备清单与楼层不符");k.set(K.id,H),g.delete(K.id)}catch(H){g.set(K.id,sa(H).status)}}))}finally{F=!1}}return{kind:t,id:e,status:h,readMissing:w}}function ol(){let t=null,e=null;function a(){t&&(t.hasAttribute("data-dep-info")&&t.setAttribute("aria-expanded","false"),t.removeAttribute("aria-describedby"),t=null),e&&(e.remove(),e=null)}function o(p,u){const m=p.getBoundingClientRect(),v=u.getBoundingClientRect(),k=16,g=8;let F=m.left+m.width/2-v.width/2;F=Math.max(k,Math.min(window.innerWidth-v.width-k,F));let h=m.bottom+g;h+v.height+k>window.innerHeight&&(h=m.top-v.height-g),h=Math.max(k,Math.min(window.innerHeight-v.height-k,h)),p.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&m.right+g+v.width<=window.innerWidth-k&&(F=m.right+g,h=Math.max(k,Math.min(window.innerHeight-v.height-k,m.top+(m.height-v.height)/2))),u.style.left=`${Math.round(F)}px`,u.style.top=`${Math.round(h)}px`}function n(p){const u=p.hasAttribute("data-dep-hint"),m=(p.dataset.depHint??p.dataset.depInfo)?.trim();if(!m)return;if(t===p){u||a();return}a(),t=p,u||p.setAttribute("aria-expanded","true");const v=document.createElement("div");v.className="pacom-info-popover",u&&(v.dataset.passive=""),v.setAttribute("role","tooltip"),v.textContent=m,v.id="dep-active-info",p.setAttribute("aria-describedby",v.id),(p.closest("dialog:modal")??document.body).appendChild(v),e=v,o(p,v)}const s=p=>{const u=p.target;e&&(e.contains(u)||t?.contains(u))||a()},r=p=>{p.key==="Escape"&&e&&(p.preventDefault(),p.stopImmediatePropagation(),t?.hasAttribute("data-dep-info")&&t.focus({preventScroll:!0}),a())},l=()=>{t&&e&&(document.body.contains(t)?o(t,e):a())};return document.addEventListener("click",s),document.addEventListener("keydown",r),window.addEventListener("resize",l),window.addEventListener("scroll",l,!0),{bind(p){t&&!document.body.contains(t)&&a(),p.querySelectorAll("[data-dep-hint]").forEach(u=>{u.addEventListener("pointerenter",m=>{m.pointerType!=="touch"&&n(u)}),u.addEventListener("focus",()=>{u.matches(":focus-visible")&&n(u)}),u.addEventListener("pointerleave",()=>{t===u&&!u.matches(":focus-visible")&&a()}),u.addEventListener("blur",()=>{t===u&&a()})}),p.querySelectorAll("[data-dep-info]").forEach(u=>{u.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),n(u)})})},close:a,destroy(){a(),document.removeEventListener("click",s),document.removeEventListener("keydown",r),window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0)}}}function cn(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Ti(t,e,a){const o=i(t);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${i(e)}的更多操作">${ke("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${i(e)}的操作">${a}</div>`}function Bi(t,e=!1){if(!t.drawerOpen||t.activeNav!=="device_marking"&&t.activeNav!=="device_list")return"";const a=t.floorDevices.find(w=>w.id===t.selectedId)??null;if(!a)return"";const{canEdit:o,caps:n}=t,s=t.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:ji(t.activeFloorId)},r=t.lightMarkers.filter(w=>w.deviceId===a.id),l=t.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},p=Bn(a.connectivity,!!a.hardwareBinding),u=cn(o,n.lightMarkers,"待后端回路灯点接口对接"),m=cn(o,n.meshRoles,"待后端蓝牙 Mesh 接口对接"),v=cn(o,n.deviceParams,"待后端自治参数下发接口对接"),k=cn(o,n.manageDevice,"待后端设备管理接口对接"),g=t.tree.zones.filter(w=>w.floorId===t.activeFloorId),F=t.floorDevices.filter(w=>w.category==="gateway"),h=t.bindingDraft&&t.bindingDraft.deviceId===a.id?t.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:F[0]?.id??""),protocol:a.hardwareBinding?.protocol??ns[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${e?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${i(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${i(t.getZoneLabel(a.logicalZoneId))} ｜ ${i(On[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${k}>${t.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${ke("x",16)}</button>
        </div>
      </div>

      ${t.editingDeviceMeta?`
          <form data-save-dev-meta="${i(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${i(a.name)}" required ${k} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${k}>
                <option value="">暂不分配</option>
                ${g.map(w=>`<option value="${i(w.id)}" ${a.logicalZoneId===w.id?"selected":""}>${i(w.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${i(a.id)}" ${k}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${k}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${o?"":'disabled title="当前角色为只读权限"'}>${t.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${i(a.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${o?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
      </div>

      <div class="pacom-tabs" role="tablist" aria-label="设备配置分页" style="align-self:flex-start;">
        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.drawerTab==="binding"}" id="dep-tab-binding" aria-controls="dep-device-panel" data-drawer-tab="binding">绑定与安装</button>
        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.drawerTab==="params"}" id="dep-tab-params" aria-controls="dep-device-panel" data-drawer-tab="params">自治参数</button>
      </div>

      <div class="dep-device-tab-panel" role="tabpanel" id="dep-device-panel" aria-labelledby="dep-tab-${t.drawerTab}">
      ${t.drawerTab==="binding"?`
          ${a.category==="lighting"?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">回路可视化灯点（${r.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${i(a.id)}" ${u}>+ 添加灯点</button>
                </div>
                ${r.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':r.map(w=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${i(w.channel)}</strong> ｜ ${i(w.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${i(w.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ja(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Wa("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${i(s.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${s.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${i(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${s.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${i(a.id)}" ${m}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${F.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${F.map(w=>`<option value="${i(w.id)}" ${h.gatewayId===w.id?"selected":""}>${i(w.name)}${w.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${i(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${ns.map(w=>`<option value="${w}" ${h.protocol===w?"selected":""}>${w.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${i(h.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${i(h.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${h.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${i(h.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${h.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${t.bindingDraftVersion??a.version}）</button>
            ${t.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:`
          <form data-save-dev-params="${i(a.id)}" data-dev-cat="${i(a.category)}" class="dep-drawer-section">
            ${a.category==="hvac"?`
                <div>
                  <div class="dep-drawer-section-title">暖通温控与保护参数</div>
                  <div class="pacom-row-sub">设定温度安全边界与无人节能回退，保存后需重同步并复检</div>
                </div>
                <div class="dep-param-grid">
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${l.coolMinC??22}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${l.heatMaxC??26}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${l.unoccupiedDelayMin??20}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${l.minCycleMin??5}" ${v} /></label>
                </div>`:a.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${l.heartbeatSec??30}" ${v} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${l.offlineHoldMin??120}" ${v} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${l.cacheFlushSec??60}" ${v} /></label>
                  </div>`:a.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${l.pollSec??15}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${l.ctRatio??1}" ${v} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${l.demandWindowMin??15}" ${v} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${l.offDelayMin}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${l.restoreMin}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${l.luxOn}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${l.luxOff}" ${v} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${v}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function sl(t){const{tree:e,canEdit:a,caps:o}=t;if(e.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Ha(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const n=t.activeBuildingId?t.sortedBuildingFloors(t.activeBuildingId):[],s=n.find(c=>c.id===t.activeFloorId)??n[0],r=t.floorDevices,l=e.zones.filter(c=>c.floorId===t.activeFloorId),p=t.drawerOpen?r.find(c=>c.id===t.selectedId)??null:null,u=t.canvasSearch.trim().toLowerCase(),m=r.filter(c=>!(t.deviceFilter==="unverified"&&c.physicalInstalled||t.deviceFilter==="unplaced"&&c.planPoint||u&&!`${c.name} ${t.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(u))),v=r.filter(c=>!c.planPoint).length,k=t.planChangeAlerts[t.activeFloorId]??null,g=r.find(c=>c.category==="lighting")??null,F=t.canvasBrush==="light_marker"&&p?.category==="lighting"&&a&&o.lightMarkers,h=!!s?.plan,w=cn(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${h?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${t.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${ke("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${ke("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${i(t.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${t.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${r.length}${v>0?` ｜ 未标记 ${v}`:""}</button>
              </div>

              ${t.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${i(s?.name??"当前楼层")} 设备池（${m.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${ke("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="all"}" data-dev-filter="all">全部 ${r.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${r.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${r.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${m.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':m.map(c=>`
                                <div class="pacom-row ${c.id===t.selectedId&&t.drawerOpen?"is-selected":""}" data-pick-dev="${i(c.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px; font-weight:450;">${i(c.name)}</div>
                                    <div class="pacom-row-sub">${i(t.getZoneLabel(c.logicalZoneId))} ｜ ${c.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${c.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${c.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${t.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${i(t.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${ke("x",12)}</button>
               </div>`:""}

        ${t.placingMode&&p?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${i(p.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:F?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${i(p.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:t.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${i(g.id)}">选中 ${i(Bs(g))}</button>`:""}
                   </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${k.currentVersion}，请核对本层 ${r.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${i(t.activeFloorId)}">核对受影响点位</button>
                     </div>`:t.canvasBrush==="zone"&&s?.plan&&!l.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${i(s.id)}">前往楼层配置</button></div>`:s?.plan&&r.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${t.placingMode||F?"crosshair":"grab"};">
          ${s?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${t.panX}px, ${t.panY}px) scale(${t.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${i(s.plan.imageUrl)}" alt="${i(s.name)} 平面底图" />
                  ${vi(s,l,{labels:t.canvasBrush==="zone"})}
                  ${r.filter(c=>c.planPoint).map(c=>{const S=a&&t.canvasBrush==="device"&&!t.placingMode,x=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===t.selectedId&&t.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${S?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${i(c.id)}" ${S?`data-drag-pin="${i(c.id)}"`:""}
                          title="${i(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${S?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${x}"></span>
                          <span>${i(Bs(c))}</span>
                        </button>`}).join("")}
                  ${t.canvasBrush==="light_marker"?t.lightMarkers.filter(c=>r.some(S=>S.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${i(c.label)}（${i(c.channel)}）">
                              ${ke("sparkles",12)}<span>${i(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${i(t.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${ke("upload",20)}</div>
                    <strong class="dep-empty-title">${i(s?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${i(s?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${i(t.activeFloorId)}" accept="image/*" data-upload-floor="${i(t.activeFloorId)}" style="display:none;" ${w} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${i(t.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${qi(n,t.activeFloorId,"scrubber-floor")}

        ${h?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${ke("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(t.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${ke("plus",16)}</button>
            </div>`:""}
      </main>
      ${Bi(t,!1)}
    </div>
  `}function il(t){if(t.tree.projects.length===0)return Ha(t.canEdit,t.caps.spatial,"list");const e=t.viewScope.level!=="floor",a=t.floorDevices,o=Ai(t),n=a.filter(h=>h.connectivity==="online").length,s=a.filter(h=>h.connectivity==="offline").length,r=a.filter(Di).length,l=!!(t.listSearch.trim()||t.listStatusFilter!=="all"||t.listCategoryFilter!=="all"),p=t.floorDeviceLoadState??{},u=e?Object.entries(p).filter(([,h])=>h.state!=="loaded"):t.activeFloorId&&p[t.activeFloorId]&&p[t.activeFloorId].state!=="loaded"?[[t.activeFloorId,p[t.activeFloorId]]]:[],m=u.length>0,v=h=>m?"":`（${h}）`,k=e?Object.values(p).filter(h=>h.state==="loaded").length:m?0:1,g=m&&u.every(([,h])=>h.state==="forbidden"),F=m?k===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${k} 层，另有 ${u.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${n} 在线、${s} 离线${r?`、${r} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${t.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Do("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],t.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${i(t.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${t.listStatusFilter==="all"?"selected":""}>全部状态${v(a.length)}</option>
              <option value="online" ${t.listStatusFilter==="online"?"selected":""}>仅看在线${v(n)}</option>
              <option value="offline" ${t.listStatusFilter==="offline"?"selected":""}>仅看离线${v(s)}</option>
              ${r>0||t.listStatusFilter==="waiting"?`<option value="waiting" ${t.listStatusFilter==="waiting"?"selected":""}>待入网${v(r)}</option>`:""}
              <option value="unverified" ${t.listStatusFilter==="unverified"?"selected":""}>待物理复核${v(a.filter(h=>!h.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${t.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(On).map(h=>`<option value="${h}" ${t.listCategoryFilter===h?"selected":""}>${On[h]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${ke("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${i(F)}</span>
        </div>

        ${t.inventoryView==="topology"?Oi(t,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?m?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${i(u.map(([,h])=>h.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${e?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!e&&t.canEdit&&t.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${l?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(h=>`
                          <tr style="${e?"":"cursor:pointer;"} ${h.id===t.selectedId&&t.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${e?"":`data-open-dev-drawer="${i(h.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${i(h.name)}</div>
                              <div class="pacom-row-sub">${e?i(ka(t.tree,h.floorId,t.viewScope.level==="all-projects"))+" · ":""}${i(t.getZoneLabel(h.logicalZoneId))} ｜ ${i(On[h.category])} ｜ v${h.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${h.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${h.hardwareBinding?h.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${h.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${h.physicalInstalled?"已复核":"待复核"}</span>
                                ${h.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${h.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${h.planPoint?`${Math.round(h.planPoint.x*100)}%, ${Math.round(h.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${h.hardwareBinding?`<strong>${i(h.hardwareBinding.protocol.toUpperCase())} · ${i(h.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${i(h.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${h.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${h.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const w=Bn(h.connectivity,!!h.hardwareBinding);return`<span class="pacom-badge ${w.cls}">${w.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${e?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${i(h.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${i(h.id)}">查看绑定</button>
                                ${Ti("dep-device-"+h.id,h.name,`
                                ${h.hardwareBinding&&!h.physicalInstalled&&t.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${i(h.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${i(h.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${i(h.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${i(h.id)}" ${t.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Bi(t,!0)}
    </div>
  `}function rl(t){if(t.tree.projects.length===0)return Ha(t.canEdit,t.caps.spatial,"folder-kanban");const e=cn(t.canEdit,t.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(t.floorDevices.map(m=>[m.id,m])),o=t.groupSearch.trim().toLowerCase(),n=t.groups.filter(m=>[m.name,...m.deviceIds.map(v=>a.get(v)?.name??"")].some(v=>v.toLowerCase().includes(o))),s=n.filter(m=>m.track==="mesh_auto"),r=n.filter(m=>m.track==="cloud_biz"),l=n.find(m=>m.id===t.selectedGroupId)??n[0],p=m=>{const v=m.map(k=>a.get(k)?.name??k).slice(0,3);return v.length===0?"暂未编排成员设备":`${v.join("、")}${m.length>3?` 等 ${m.length} 台`:""}`},u=m=>{const v=m.deviceIds.map(g=>a.get(g)),k=m.track==="mesh_auto"&&m.groupType.includes("灯")&&!v.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${m.id===l?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${i(m.id)}" aria-expanded="${m.id===l?.id}">${i(m.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${i(m.groupType)}</span>
          ${k?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${m.deviceIds.length} 台成员 · ${v.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${i(p(m.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${i(m.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Ti("dep-group-"+m.id,m.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${i(m.id)}" ${e}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${i(m.id)}" ${e}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${i(t.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${s.length}）</span>
            ${Wa("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${s.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:s.map(u).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${r.length}）</span>
            ${Wa("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${r.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:r.map(u).join("")}
        </div>
      </section>
    </div>
    ${l?`<section class="dep-section-card"><h3>${i(l.name)} · 成员</h3>${l.deviceIds.map(m=>{const v=a.get(m);return v?`<div class="pacom-setting-row"><span>${i(v.name)} <small>${i(Bn(v.connectivity,!!v.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${i(m)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function ll(t){if(t.tree.projects.length===0)return Ha(t.canEdit,t.caps.spatial,"waypoints");const e=t.floorDevices,a=e.filter(n=>n.category==="gateway"),o=e.filter(n=>n.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding).length}</b></span><span>无线末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding&&ja(n)).length}</b> · 有线末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding&&!ja(n)).length}</b></span><span>在线 <b>${o.length} / ${e.length}</b></span><span>基线 ${t.edgeSync.version>0?`v${t.edgeSync.version}`:"待建立"} · ${t.edgeSync.dirty||!t.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${i(t.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Do("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],t.topoMode)}
    ${t.meshFindings.length?`<div class="dep-section-card">${t.meshFindings.map(n=>`<p>${i(n.title)} ${n.deviceId?`<button class="pacom-btn" data-topo-jump="${i(n.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${t.topoMode==="mesh"?Oi(t):`<div class="dep-binding-graph">${t.groups.map(n=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${i(n.name)}<small>${i(n.groupType)}</small></strong><ul class="dep-graph-targets">${n.deviceIds.map(s=>{const r=e.find(l=>l.id===s);return r?`<li><button class="dep-graph-node" data-topo-jump="${i(s)}">${i(r.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function za(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function dl(t,e,a){const{tree:o,canEdit:n,caps:s}=t;if(o.projects.length===0)return Ha(n,s.spatial,"layers");const r=o.projects.find(p=>p.id===t.activeProjectId)??o.projects[0],l=o.buildings.filter(p=>p.projectId===r.id);if(t.projectDrill==="building"||t.projectDrill==="floor"){const p=l.find(u=>u.id===t.activeBuildingId)??l[0]??null;if(!p)return Ks(t,r,l);if(t.projectDrill==="floor"){const u=t.sortedBuildingFloors(p.id),m=u.find(v=>v.id===t.activeFloorId)??u[0]??null;if(m)return pl(t,r,p,u,m,e,a)}return cl(t,r,l,p)}return Ks(t,r,l)}function Pi(t,e){return t.managedFloorMode==="selected"?e.length?`指定楼层 · ${e.length>6?`${e.length} 个已建楼层`:e.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":t.managedFloorMode?`整栋 · 地上 ${t.aboveFloors} 层${t.belowFloors>0?` · 地下 ${t.belowFloors} 层`:""}${t.hasRoof?" · 含 RF":""}`:`已建 ${e.length} 个楼层 · 管理范围待确认`}function zi(t,e,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${i(t)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${i(e)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${i(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${i(e)}</span>`}
  </nav>`}function Ks(t,e,a){const{canEdit:o,caps:n}=t,s=za(o,n.spatial,"待后端空间建档接口对接");za(o,n.createBuilding,"暂不支持创建楼宇与楼层");const r=a.flatMap(F=>t.sortedBuildingFloors(F.id)),l=Kr(e),p=Gr(e),u=r.filter(F=>!!F.plan).length,v=[[...new Set([e.province,e.city].filter(Boolean))].join(""),e.address].filter(Boolean).join(" · "),k=!o||!n.createBuilding,g=e.description?.trim();return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${i(e.imageUrl)}" alt="" />`:ke("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${i(e.name)}</strong>
            ${v||e.projectType?`<span class="pacom-row-sub">${i([e.projectType,v].filter(Boolean).join(" · "))}</span>`:""}
            <span class="pacom-row-sub">${a.length} 栋${o?"":"可见"}楼宇${r.length?` · ${r.length} 个已建楼层`:""}${e.location?.confirmed?" · 已确认项目落点":""}${r.length?` · 底图 ${u}/${r.length}`:""}</span>
            <details class="dep-project-record"><summary>项目资料</summary>
              ${g?`<p class="dep-project-description">${i(g)}</p>`:""}
              <p>项目时区　${i(rs(e.timezone||"Asia/Shanghai"))}</p>
              ${!a.length&&p?`<p>项目落点　${i(p)}</p>`:""}</details>
          </div>
        </div>
        ${o?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${s}>编辑项目</button>`:""}
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${ke("building-2",20)}</span>
            <h3>${k?"暂无可访问的楼宇":"尚无楼宇"}</h3>
            <p>${k?"请联系机构管理员核对楼宇访问范围。":"添加项目中的第一栋楼宇。"}</p>
            ${k?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${ke("plus",16)} 添加楼宇</button>`}
          </section>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Mi()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${i(e.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${ke("building-2",16)} ${i(e.name)}</div><ul class="dep-spatial-children">
              ${a.map(F=>{const h=t.sortedBuildingFloors(F.id),w=h.filter(S=>!!S.plan).length,c=F.managedFloorMode==="whole"?Co(F,h):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${i(F.id)}" aria-label="进入 ${i(F.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${F.imageUrl?`<img src="${i(F.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${ke("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${i(F.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${i(Pi(F,h))}</span>
                        <span class="pacom-row-sub">${h.length?`底图 ${w}/${h.length}${w===h.length?" · 已齐全":` · 待上传 ${h.length-w} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${ke("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${c.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${i(F.id)}" ${s}>补齐 ${c.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${i(F.id)}" ${s}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${l?`<a class="pacom-btn" href="${i(l)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${ke("map-pin",14)}</a>`:p?`<span class="pacom-row-sub" data-project-coords="${i(p)}">${ke("map-pin",14)} 坐标：${i(p)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function cl(t,e,a,o){const{canEdit:n,caps:s}=t,r=za(n,s.spatial,"待后端空间建档接口对接"),l=t.sortedBuildingFloors(o.id),p=l.filter(c=>!c.plan),u=p.length,m=u===1?p[0]:null,v=l.filter(c=>t.tree.zones.filter(S=>S.floorId===c.id).length===0).length,k=o.managedFloorMode==="whole"?Co(o,l):[],g=l.filter(c=>!c.areaSqm),F=g.filter(c=>c.kind==="above"?!0:c.kind==="below"?t.batchAreaIncludeBelow:c.kind==="roof"?t.batchAreaIncludeRoof:!1),h=t.floorListSearch.trim().toLowerCase(),w=l.filter(c=>{if(t.floorListFilter==="missing_plan"&&c.plan||t.floorListFilter==="missing_zone"&&t.tree.zones.filter(S=>S.floorId===c.id).length>0)return!1;if(h){const S=t.tree.zones.filter(x=>x.floorId===c.id).map(x=>x.name).join(" ");if(!`${c.name} ${S}`.toLowerCase().includes(h))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${zi(e.name,o.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(c=>`<option value="${i(c.id)}" ${c.id===o.id?"selected":""}>${i(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${i(Pi(o,l))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${t.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${ke("more-horizontal",16)}
          </button>
          ${t.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${i(o.id)}" ${r}>楼宇参数</button>
                   ${g.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${i(o.id)}" ${r}>批量填面积</button>`:""}
                   ${l.length>0&&k.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${i(o.id)}" ${r}>补齐缺失 ${k.length} 层</button>`:""}
                   ${l.length>0&&u===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${r}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${l.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${r}>新增楼层</button>`:""}
        ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${i(m.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${i(m.id)}" accept="image/*" data-upload-floor="${i(m.id)}" ${r} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${r}>批量上传底图</button>`:""}
      </div>
    </div>

    ${l.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${ke("layers",20)}</div>
          <strong class="dep-empty-title">${i(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${r}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${l.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${u}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${v}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${i(t.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${t.batchAreaOpen?`<form data-apply-batch-area="${i(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${r} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${t.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${t.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${F.length===0||!n||!s.spatial?"disabled":""}>应用至 ${F.length} 个空缺层</button>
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
                ${w.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':w.map(c=>{const S=t.tree.zones.filter(x=>x.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${i(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${i(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${i(c.managementBoundary.areaName)}</span>${ia(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${i(o.name)} ${i(c.name)} 平面底图" data-lb-src="${i(c.plan.imageUrl)}" title="查看大图"><img src="${i(c.plan.imageUrl)}" alt="${i(c.name)}" /></button>
                                         <span class="pacom-badge ${t.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${t.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${i(c.id)}" accept="image/*" data-upload-floor="${i(c.id)}" ${r} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${S.length>0?`<span>${S.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${i(S.slice(0,2).map(x=>x.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${S.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${i(c.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${w.length} / ${l.length} 层 ｜ 已传底图 ${l.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function pl(t,e,a,o,n,s,r){const{canEdit:l,caps:p}=t,u=za(l,p.spatial,"待后端空间建档接口对接"),m=za(l,p.floorDocs,"待后端工程资料接口对接"),v=t.tree.zones.filter(w=>w.floorId===n.id),k=t.floorDocs.filter(w=>w.floorId===n.id),g=t.floorDevices.filter(w=>w.floorId===n.id),F=o.filter(w=>w.id!==n.id),h=l&&p.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${zi(e.name,a.name,n.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${n.plan?`底图 v${n.plan.planVersion}`:"待上传底图"} · ${v.length} 个功能区</span>
        </div>
      </div>
      ${n.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${i(n.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${qi(o,n.id,"drill-floor-btn")}${n.plan?Mi():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${n.plan?s(n):""}
    <div class="dep-plan-preview-box" ${h?`data-single-floor-drop="${i(n.id)}"`:""}>
      ${n.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${i(a.name)} ${i(n.name)} 平面底图" data-lb-src="${i(n.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${h?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${i(n.id)}" accept="image/*" data-upload-floor="${i(n.id)}" ${u} />
        </label>
        ${n.managementBoundary?.mode==="partial"||v.some(w=>w.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${i(n.id)}" ${u}>移除底图</button>`}
      </div>`:""}
      ${n.plan?r(n):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${ke("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${i(n.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${h?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":l?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${h?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${i(n.id)}" accept="image/*" data-upload-floor="${i(n.id)}" ${u} />
               </label>`:""}
             </div>`}
    </div>

    ${n.plan?"":s(n)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${g.length} 台设备 ｜ ${v.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${i(n.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${i(n.name)}" required ${u} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${i(n.areaSqm??"")}" placeholder="选填" ${u} />
            </label>
            <button type="submit" class="pacom-btn" ${u}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${i(n.id)}" ${!l||!p.spatial||g.length>0?`disabled title="${g.length>0?`已关联 ${g.length} 台设备，请先解绑后再删除`:l?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${v.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${k.length}）</button>
            </div>
            ${Wa("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${t.floorDetailTab==="zones"?v.length>0&&F.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${i(n.id)}" ${u}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!l||!p.floorDocs?"not-allowed":"pointer"}; opacity:${!l||!p.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${i(n.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${i(n.id)}" style="display:none;" ${m} />
                 </label>`}
        </div>

        ${t.floorDetailTab==="zones"?`
              ${v.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${ki.map(w=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${i(w.key)}" data-tpl-floor="${i(n.id)}" ${u}>+ ${i(w.label)}</button>`).join("")}
                    </div>
                  </div>`:v.map(w=>t.editingZoneId===w.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${i(w.id)}" data-zone-floor="${i(n.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${i(w.name)}" required ${u} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${u}>
                                  ${Object.keys(sn).map(c=>`<option value="${c}" ${w.category===c?"selected":""}>${sn[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${u}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${i(w.name)} <span class="pacom-badge pacom-badge--neutral">${i(sn[w.category]??w.category)}</span></span><span class="pacom-row-sub">${w.outline?Va(w,n)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${n.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${i(w.id)}" ${ia(n)?'disabled title="请先复核管理边界"':u}>${w.outline?Va(w,n)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${i(w.id)}" ${u}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${i(w.id)}" ${u}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${i(n.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${i(n.name)} 东侧实验区" required ${u} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${u}>
                    ${Object.keys(sn).map(w=>`<option value="${w}">${sn[w]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${u}>+ 添加功能区</button>
              </form>`:k.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':k.map(w=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${i(w.name)}</span>
                        <span class="pacom-row-sub">${i(w.boundScope)} · ${w.planVersion?`关联底图 v${w.planVersion}`:"未记录底图版本"} ｜ ${i(w.size)} ｜ ${i(w.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${i(w.id)}" data-doc-category="${i(w.id)}" aria-label="资料分类" style="width:108px;" ${za(l,p.manageDocs,"待后端资料分类接口对接")}>
                          ${Or.map(c=>`<option value="${c}" ${w.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${i(w.id)}">${w.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${i(w.id)}" ${za(l,p.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function no(t,e,a){const o=t.projects.find(r=>r.id===e?.projectId);if(!o)return{level:"overview",projectId:(t.projects.find(l=>l.id===a)??t.projects[0])?.id??""};const n=t.buildings.find(r=>r.id===e?.buildingId&&r.projectId===o.id);if(!n||e?.level==="overview")return{level:"overview",projectId:o.id};const s=t.floors.find(r=>r.id===e?.floorId&&r.buildingId===n.id);return!s||e?.level!=="floor"?{level:"building",projectId:o.id,buildingId:n.id}:{level:"floor",projectId:o.id,buildingId:n.id,floorId:s.id}}function Nt(t,e){return t.querySelector(`[name="${e}"]`)?.value??""}function ul(t,e){return{projectType:Nt(t,"pType"),province:Nt(t,"pProvince"),description:Nt(t,"pDescription"),timezone:Nt(t,"pTimezone"),crs:Nt(t,"pCrs")||void 0,name:Nt(t,"pName"),city:Nt(t,"pCity"),address:Nt(t,"pAddr"),lng:Nt(t,"pLng"),lat:Nt(t,"pLat"),imageUrl:e,confirmed:t.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function ml(t,e){const a=t.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Nt(t,"bName"),area:Nt(t,"bArea"),stdFloorArea:Nt(t,"bStdFloorArea"),above:Nt(t,"bAbove"),below:Nt(t,"bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Nt(t,"bSelectedFloors"),imageUrl:e}}function Ni(t,e){const a=t.lng.trim(),o=t.lat.trim();if(!a&&!o)return{valid:!0,changed:!!e,point:null};const n={lng:Number(a),lat:Number(o)};return{valid:!!a&&!!o&&Number.isFinite(n.lng)&&Number.isFinite(n.lat)&&Math.abs(n.lng)<=180&&Math.abs(n.lat)<=90,changed:!e||n.lng!==e.lng||n.lat!==e.lat,point:n}}function Ys(t,e,a){const o=t.name.trim(),n=Ni(t,e?.location);if(!o||!n.valid||n.changed&&!t.confirmed)return null;const s={};o!==e?.name.trim()&&(s.name=o);for(const r of["city","address"]){const l=t[r].trim();l!==(e?.[r]??"").trim()&&(s[r]=l)}for(const r of["projectType","province","description","timezone"]){if(t[r]===void 0)continue;const l=t[r].trim();l!==(e?.[r]??"").trim()&&(s[r]=l)}return n.changed&&n.point&&!t.crs&&!e?.location?.crs?null:(t.imageUrl&&t.imageUrl!==e?.imageUrl&&(s.imageUrl=t.imageUrl),n.changed&&(s.location=n.point?{...n.point,crs:t.crs??e.location.crs,confirmed:!0,confirmedAt:a}:null),s)}function Js(t,e){const a=t.name.trim(),o=t.area.trim()?Number(t.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const n={};if(a!==e.name.trim()&&(n.name=a),o!==(e.areaSqm??null)&&(n.areaSqm=o),t.imageUrl&&t.imageUrl!==e.imageUrl&&(n.imageUrl=t.imageUrl),e.managedFloorMode!=="selected"&&(t.above!==String(e.aboveFloors)||t.below!==String(e.belowFloors)||t.hasRoof!==e.hasRoof)){const s=Number(t.above),r=Number(t.below);if(!t.above.trim()||!t.below.trim()||!Number.isInteger(s)||s<0||s>jt.above||!Number.isInteger(r)||r<0||r>jt.below||!(s||r||t.hasRoof))return null;s!==e.aboveFloors&&(n.aboveFloors=s),r!==e.belowFloors&&(n.belowFloors=r),t.hasRoof!==e.hasRoof&&(n.hasRoof=t.hasRoof)}return n}function Fn(t,e){t.selected=e,t.insertAfter=void 0;const a=t.vertices[e];a&&(t.cursor={...a})}function fl(t,{floor:e,zones:a}){const o=a.find(n=>n.id===t.id);return(!t.id||!!o)&&t.revision===(o?.revision??0)&&t.planVersion===e.plan?.planVersion&&t.boundaryRevision===(e.managementBoundary?.revision??0)}const tn=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4,vl={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},oo=t=>`left:${t.x*100}%;top:${t.y*100}%`;function gl(){const t=new Map,e=new Map;function a(s,r){if(!s.plan)return;const l=structuredClone(r?.outline?.vertices??[]);t.set(s.id,{id:r?.id,name:r?.name??"",category:r?.category??"office",revision:r?.revision??0,planVersion:s.plan.planVersion,boundaryRevision:s.managementBoundary?.revision??0,vertices:l,history:[],selected:-1,cursor:l.at(-1)??{x:.5,y:.5},saving:!1,error:""}),r&&e.set(s.id,r.id)}function o(s){const{floor:r,zones:l,devices:p,canWrite:u}=s;if(!r.plan)return"";const m=t.get(r.id),v=m&&u(m.id)?m:void 0,k=l.find(S=>S.id===e.get(r.id)),g=ia(r),F=!!(v&&(v.conflict||!fl(v,s))),h=!!v&&!F,w=l.filter(S=>S.outline).length,c=v?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${i(r.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${v?`<strong>${v.id?"编辑功能区":"绘制功能区"}</strong>`:`${l.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${l.length}）</option>
            ${l.map(S=>`<option value="${i(S.id)}"${S.id===k?.id?" selected":""}>${i(S.name)}${S.outline?Va(S,r)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${k&&u(k.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${k.outline?Va(k,r)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${u()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${h?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${i(v.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(sn).map(([S,x])=>`<option value="${S}"${v.category===S?" selected":""}>${x}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${i(r.plan.imageUrl)}" alt="${i(r.name)} 平面底图" draggable="false">
        ${vi(r,l,{selectedId:k?.id,omitId:h?v.id:void 0,action:v?void 0:"pick-zone",labels:!v})}
        ${p.filter(S=>S.floorId===r.id&&S.planPoint).map(S=>`<span class="dep-zone-device" data-zone-device="${i(S.id)}" style="${oo(S.planPoint)}" title="${i(S.name)}"></span>`).join("")}
        ${h?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${F?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${h?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${v.saving?"保存中…":"保存功能区"}</button></div>`:!F&&(g||w<l.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${l.length-w} 个功能区待绘制。`}</p>`:""}
    </section>`}function n(s,r,l){const{floor:p,zones:u}=r,m=s.querySelector("[data-zone-workspace]");if(!m||m.dataset.zoneWorkspace!==p.id)return;const v=_=>m.querySelector(_),k=_=>{m.isConnected&&(m.outerHTML=o(r),n(s,r,l),s.querySelector(_)?.focus())},g=_=>{e.set(p.id,_),k("[data-zone-choice]")};v("[data-zone-search]")?.addEventListener("input",_=>{const X=_.currentTarget.value.trim().toLowerCase();m.querySelectorAll("[data-zone-choice] option").forEach(fe=>{fe.hidden=!!fe.value&&!fe.text.toLowerCase().includes(X)})}),v("[data-zone-choice]")?.addEventListener("change",_=>g(_.currentTarget.value)),m.querySelectorAll("[data-pick-zone]").forEach(_=>_.addEventListener("click",()=>g(_.dataset.pickZone)));const F=u.find(_=>_.id===e.get(p.id));v("[data-zone-new]")?.addEventListener("click",()=>{a(p),k("[data-zone-name]")}),v("[data-zone-edit]")?.addEventListener("click",()=>{a(p,F),k("[data-zone-name]")}),v("[data-zone-remove]")?.addEventListener("click",()=>{F&&l.remove(F)}),v("[data-zone-cancel]")?.addEventListener("click",()=>{t.delete(p.id),k("[data-zone-choice]")}),v("[data-zone-reload]")?.addEventListener("click",async()=>{t.delete(p.id),await l.reload()});const h=t.get(p.id),w=v("[data-zone-canvas]");if(!h||!w)return;const c=h,S=v("[data-zone-vertex]"),x=v("[data-zone-save]"),q=v("[data-zone-name]"),K=v("[data-zone-type]"),H=v("[data-zone-drop-vertex]"),Y=v("[data-zone-insert]"),ie=v("[data-zone-undo]"),U=v("[data-zone-handles]"),ve=v("[data-zone-line]"),D=v("[data-zone-cursor]"),te=v("[data-zone-error]"),me=v("[data-zone-count]");function Ae(_){ve.setAttribute("points",lr(_)),U.innerHTML=_.map((X,fe)=>`<i class="dep-zone-handle${fe===c.selected?" is-selected":""}" style="${oo(X)}"></i>`).join(""),D.style.cssText=oo(c.cursor)}function Be(){Ae(c.vertices);const _=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;S.innerHTML=`<option value="-1">${_}</option>`+c.vertices.map((fe,Fe)=>`<option value="${Fe}">顶点 ${Fe+1}</option>`).join(""),S.value=String(c.selected),H.disabled=c.saving||c.selected<0,Y.disabled=H.disabled||c.vertices.length>=Mn,ie.disabled=c.saving||!c.history.length,me.textContent=`${c.vertices.length} 个顶点`;const X=Ii(p,u,c.vertices,c.id);te.textContent=c.error||(c.vertices.length>=3?X:""),te.hidden=!te.textContent,x.disabled=c.saving||!c.name.trim()||!!X}function qe(_,X){c.history.push(c.vertices),c.vertices=_,Fn(c,X),c.error="",Be()}function ae(_){if(!c.saving)if(c.cursor=_,c.selected>=0){const X=c.vertices[c.selected];(X.x!==_.x||X.y!==_.y)&&qe(c.vertices.map((fe,Fe)=>Fe===c.selected?_:fe),c.selected)}else if(c.vertices.length<Mn){const X=[...c.vertices];X.splice(c.insertAfter===void 0?X.length:c.insertAfter+1,0,_),qe(X,-1)}else c.error=`最多可绘制 ${Mn} 个顶点。`,Be()}const le=_=>{const X=w.getBoundingClientRect();return{x:tn((_.clientX-X.left)/X.width),y:tn((_.clientY-X.top)/X.height)}};let j;w.addEventListener("pointerdown",_=>{if(_.button!==0||c.saving||j)return;_.preventDefault(),w.focus({preventScroll:!0});const X=le(_),fe=w.getBoundingClientRect();let Fe=-1,Te=_.pointerType==="touch"?13:8;c.vertices.forEach((Pe,Z)=>{const se=Math.hypot((X.x-Pe.x)*fe.width,(X.y-Pe.y)*fe.height);se<Te&&(Fe=Z,Te=se)}),Fe>=0&&Fn(c,Fe),j={id:_.pointerId,vertex:Fe,x:_.clientX,y:_.clientY},w.setPointerCapture(_.pointerId),Be()}),w.addEventListener("pointermove",_=>{if(j?.id!==_.pointerId||j.vertex<0)return;const X=le(_);Ae(c.vertices.map((fe,Fe)=>Fe===j.vertex?X:fe))}),w.addEventListener("pointerup",_=>{if(j?.id!==_.pointerId)return;const X=Math.hypot(_.clientX-j.x,_.clientY-j.y)>2;j.vertex<0||X?ae(le(_)):Be(),j=void 0}),w.addEventListener("pointercancel",()=>{j=void 0,Be()}),w.addEventListener("keydown",_=>{if(c.saving)return;const X=vl[_.key];if(X){_.preventDefault();const fe=_.shiftKey?.05:.01;c.cursor={x:tn(c.cursor.x+X[0]*fe),y:tn(c.cursor.y+X[1]*fe)},D.style.cssText=oo(c.cursor)}else(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),ae({...c.cursor}))}),S.addEventListener("change",()=>{Fn(c,Number(S.value)),Be(),w.focus()}),q.addEventListener("input",()=>{c.name=q.value,Be()}),K.addEventListener("change",()=>{c.category=K.value}),Y.addEventListener("click",()=>{const _=c.selected,X=c.vertices[_],fe=c.vertices[(_+1)%c.vertices.length];Fn(c,-1),c.insertAfter=_,c.cursor={x:tn((X.x+fe.x)/2),y:tn((X.y+fe.y)/2)},Be(),w.focus()}),H.addEventListener("click",()=>{qe(c.vertices.filter((_,X)=>X!==c.selected),-1),w.focus()}),ie.addEventListener("click",()=>{c.vertices=c.history.pop(),Fn(c,-1),c.error="",Be(),w.focus()}),x.addEventListener("click",async()=>{if(!(x.disabled||c.saving)){c.saving=!0;for(const _ of m.querySelectorAll("input,select,button"))_.disabled=!0;x.textContent="保存中…";try{const _=await l.save({id:c.id,name:c.name.trim(),category:c.category,floorId:p.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});t.get(p.id)===c&&t.delete(p.id),e.set(p.id,_.id),l.saved(_)}catch(_){c.saving=!1,c.conflict=[404,409,412].includes(Number(_?.status))||/^(404|409|412) /.test(String(_ instanceof Error?_.message:_)),c.error=(_ instanceof Error?_.message:String(_)).replace(/^\d{3} [A-Z_]+: /,""),m.isConnected?k(c.conflict?"[data-zone-reload]":"[data-zone-name]"):s.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===p.id&&await l.reload()}}}),Be()}return{render:o,bind:n,open(s,r){t.has(s.id)||a(s,r)},removed(s,r){t.get(s)?.id===r&&t.delete(s),e.get(s)===r&&e.delete(s)}}}const so=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4;function Ui(t,e){const a=t.map(({x:r,y:l})=>`${r*1e3},${l*1e3}`).join(" "),o=t.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,n=t.map(({x:r,y:l})=>`<circle class="dep-boundary-vertex" cx="${r*1e3}" cy="${l*1e3}" r="7" />`).join(""),s=e?`<circle class="dep-boundary-cursor" cx="${e.x*1e3}" cy="${e.y*1e3}" r="12" />`:"";return o+n+s}function ho(t){return!t.saving&&(t.mode==="whole"||t.areaName.trim().length>0&&t.areaName.trim().length<=80&&$o(t.vertices))}function Qs(t){const e=t.managementBoundary,a=e?.mode==="partial"?structuredClone(e.vertices):[];return{expectedPlanVersion:t.plan?.planVersion??0,expectedBoundaryRevision:e?.revision??0,mode:t.plan?"partial":"whole",areaName:e?.mode==="partial"?e.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Vi(t,e){return e.expectedPlanVersion===(t.plan?.planVersion??0)&&e.expectedBoundaryRevision===(t.managementBoundary?.revision??0)}function bl(t,e){if(!Vi(t,e))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const o=e.mode==="partial",n=e.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${n}>
        <option value="whole"${o?"":" selected"}>整层</option>
        <option value="partial"${o?" selected":""}${t.plan?"":" disabled"}>部分区域</option>
      </select>
    </label>
    ${o&&t.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${i(e.areaName)}"${n} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${i(t.plan.imageUrl)}" alt="${i(t.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Ui(e.vertices)}</svg>
        </div>
      </div>
      <div class="dep-boundary-editor-tools">
        <span class="pacom-row-sub" data-boundary-count aria-live="polite">${e.vertices.length} 个顶点</span>
        <div>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-undo${e.vertices.length&&!e.saving?"":" disabled"}>撤销上一步</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-redraw${n}>重新绘制</button>
        </div>
      </div>
    `:""}
    <p class="dep-boundary-error" data-boundary-error role="alert"${e.error?"":" hidden"}>${i(e.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${n}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${ho(e)?"":" disabled"}>${e.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function hl(){const t=new Map;function e(o,n){const s=o.managementBoundary,r=n?t.get(o.id):void 0,l=ia(o),p=s?.mode==="partial"?`${s.areaName} · 部分区域${l?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${i(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${s?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${i(p)}</p>
        </div>
        ${!r&&n&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${l?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${l&&!r?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${r?bl(o,r):""}
    </section>`}function a(o,n,s,r){const l=o.querySelector("[data-floor-management-boundary]");if(!l||l.dataset.floorManagementBoundary!==n.id||!s)return;function p(q){l?.isConnected&&(l.outerHTML=e(n,s),a(o,n,s,r),q&&o.querySelector(q)?.focus())}l.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{t.set(n.id,Qs(n)),p("[data-boundary-mode]")}),l.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{t.set(n.id,Qs(n)),p("[data-boundary-mode]")}),l.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{t.delete(n.id),p("[data-boundary-open]")});const u=t.get(n.id);if(!u||!Vi(n,u))return;const m=u,v=l.querySelector("[data-boundary-canvas]"),k=l.querySelector("[data-boundary-save]"),g=l.querySelector("[data-boundary-undo]"),F=l.querySelector("[data-boundary-count]"),h=l.querySelector("[data-boundary-error]");let w=m.vertices.at(-1)??{x:.5,y:.5},c=!1;function S(){v&&(v.innerHTML=Ui(m.vertices,c?w:void 0)),k&&(k.disabled=!ho(m)),g&&(g.disabled=!m.vertices.length||m.saving),F&&(F.textContent=`${m.vertices.length} 个顶点`),h&&(h.textContent=m.error,h.hidden=!m.error)}function x(q){m.saving||(m.vertices.length>=Mn?m.error=`边界最多可添加 ${Mn} 个顶点。`:(m.vertices.push(q),m.error=m.vertices.length>=3&&!$o(m.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),S())}l.querySelector("[data-boundary-mode]")?.addEventListener("change",q=>{m.mode=q.currentTarget.value==="whole"?"whole":"partial",m.error="",p("[data-boundary-mode]")}),l.querySelector("[data-boundary-name]")?.addEventListener("input",q=>{m.areaName=q.currentTarget.value,k&&(k.disabled=!ho(m))}),l.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{m.vertices=[],m.error="",S(),v?.focus()}),g?.addEventListener("click",()=>{m.vertices.pop(),m.error=m.vertices.length>=3&&!$o(m.vertices)?"请继续调整边界顶点。":"",S(),g.disabled&&v?.focus()}),v?.addEventListener("click",q=>{const K=v.getBoundingClientRect();!K.width||!K.height||(w={x:so((q.clientX-K.left)/K.width),y:so((q.clientY-K.top)/K.height)},x(w))}),v?.addEventListener("focus",()=>{c=!0,S()}),v?.addEventListener("blur",()=>{c=!1,S()}),v?.addEventListener("keydown",q=>{if(m.saving)return;if(q.key==="Enter"||q.key===" "){q.preventDefault(),x({...w});return}const H={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[q.key];if(!H)return;q.preventDefault();const Y=q.shiftKey?.05:.01;w={x:so(w.x+H[0]*Y),y:so(w.y+H[1]*Y)},S()}),k?.addEventListener("click",async()=>{if(!ho(m))return;m.saving=!0,p();let q;try{q=await r({floorId:n.id,expectedPlanVersion:m.expectedPlanVersion,expectedBoundaryRevision:m.expectedBoundaryRevision,boundary:m.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:m.areaName.trim(),vertices:structuredClone(m.vertices)}}),t.get(n.id)===m&&t.delete(n.id)}catch(U){m.error=(U instanceof Error?U.message:String(U)).replace(/^\d{3} [A-Z_]+: /,""),m.saving=!1}const K=o.querySelector("[data-floor-management-boundary]");if(!K||K.dataset.floorManagementBoundary!==n.id)return;const H=Number(K.dataset.boundaryPlanVersion),Y=Number(K.dataset.boundaryRevision);if(H!==m.expectedPlanVersion||Y!==m.expectedBoundaryRevision&&Y!==q?.managementBoundary?.revision)return;const ie=q??n;K.outerHTML=e(ie,s),a(o,ie,s,r),o.querySelector(q?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:e,bind:a}}function Xs(t,e){const a=e?`${e}：`:"",{status:o,detail:n}=sa(t);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${n}`}}function ma(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Ko(){return{imageSequence:0,readingImage:!1,saving:!1}}const yl="pacom.web.deployState.v2";function wl(t){try{if(et.tab){const e=et.tab.getItem(t);if(e)return JSON.parse(e)}}catch{}return{}}async function $l(t,e,a,o,n){let s=a;const r=qr(e),l=ol(),p=hl(),u=gl(),m=[yl,e.mode,e.getActiveOrganizationId?.()??"",s.userId].map(encodeURIComponent).join(":"),v=wl(m),k=new URLSearchParams(window.location.hash.split("?")[1]??""),g=k.get("sec"),F=k.get("floor");let h=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":v.activeNav??"project_config",w=g==="floors"?"floor":!g&&v.projectDrill?v.projectDrill:"overview",c=Tn(),S=!1,x=!0,q=h,K="";const H=[m,s.orgId??"","created-project"].map(encodeURIComponent).join(":");let Y,ie=!1,U="";try{const E=JSON.parse(et.tab.getItem(H)??"null");typeof E?.id=="string"&&typeof E.name=="string"&&(Y=E)}catch{}let ve=Y?{projects:[],buildings:[],floors:[],zones:[]}:await e.getSpatialTree(),D=Na(ve,s.scope),te=[];const me=new Map;let Ae={};const Be=new Map;let qe=[],ae={};const le=()=>({version:0,dirty:!0,lastSyncedAt:null});let j=le(),_={};const X=new Map;let fe=[],Fe=[],Te=[],Pe=new Set,Z=[],se={},G={},B={},V={},ue=new Set;const ge=new Map;let Ge=0,W=!1;const Le=c.level==="all-projects"?v.activeProjectId:c.projectId;let he=ha(D,v.reviewScope,Le);c=ha(D,v.workScope,Le),(h==="connections"||h==="acceptance")&&(c=he);const ze=c.level!=="all-projects"?c.projectId:"",Ze=c.level==="building"||c.level==="floor"?c.buildingId:"",M=c.level==="floor"?c.floorId:"",z=F?D.floors.find(E=>E.id===F):null,ee=z?D.buildings.find(E=>E.id===z.buildingId):null,Ee=!!(F&&(!ee||!D.projects.some(E=>E.id===ee.projectId)));Ee&&(h="project_config",w="overview");let oe=(Ee?void 0:ee?.projectId)??(ze&&D.projects.some(E=>E.id===ze)?ze:v.activeProjectId&&D.projects.some(E=>E.id===v.activeProjectId)?v.activeProjectId:D.projects[0]?.id??""),xe=(Ee?void 0:ee?.id)??(Ze&&D.buildings.some(E=>E.id===Ze&&E.projectId===oe)?Ze:v.activeBuildingId&&D.buildings.some(E=>E.id===v.activeBuildingId&&E.projectId===oe)?v.activeBuildingId:D.buildings.find(E=>E.projectId===oe)?.id??""),y=(Ee?void 0:z?.id)??(M&&D.floors.some(E=>E.id===M&&E.buildingId===xe)?M:v.activeFloorId&&D.floors.some(E=>E.id===v.activeFloorId&&E.buildingId===xe)&&w==="floor"&&h==="project_config"?v.activeFloorId:"");z&&ee&&!Ee&&(c={level:"floor",projectId:ee.projectId,buildingId:ee.id,floorId:z.id},(h==="connections"||h==="acceptance")&&(he=c));let P="all",re="",R=v.projectLocation;const $=new Map;let L,T=!1,J=!1,ye=!1,je=!1,Je=k.get("tab")==="docs"?"docs":"zones",st=null,mt="device",Me="",at="",Ce="all",dt=!1,ft=!1,Ot="binding",Ye=null,gt=null;const Pt=new Map;let _t=!1,It=!1,qt=1,yt=0,Ut=0,xa="list",mn="",fn=null,Ca="",Fa="all",ra="all",Pn="mesh",vn=[],Da="list",Qt="",la="all",Vt=null,zt=null,gn=null,Et=!1,O="checks",de="all",Ie=null,pe="",De=null,pt=!Y&&k.get("new")==="project"&&s.scope.canEditDeployment&&r.spatial;if(k.has("new")){const E=new URL(window.location.href);k.delete("new");const C=k.toString();E.hash="deployment"+(C?"?"+C:""),history.replaceState(history.state,"",E)}let ut=pt?Ps():void 0,Ct;pt&&(h="project_config",w="overview");let ct=null,Oe=Ko(),Ue=!1,tt=!1,We=null,it=null,xt=!1,bn=null,Aa=!1,hn=!1,Kt=[],La=!1,yn=[];const wn=v.markingOrigin;if(h==="device_marking"&&(!g||F===v.activeFloorId)&&wn?.userId===s.userId&&wn.orgId===e.getActiveOrganizationId?.()&&wn.level==="floor"&&wn.projectId===oe){const E=no(D,wn,oe),C=D.floors.find(we=>we.id===E.floorId&&s.scope.allowedFloorIds.includes(we.id));C&&(De={nav:"project_config",label:`${C.name} 配置`,projectOrigin:E})}let $n=null,da=new Set,Za=null,zn=!1,Ft=null,Sn=null,Ga=null,Nn=!1,Un="",Mt=null,Ka=!1,In="",Vn=null,Tt=null,ca=null,nt="",Bt="",_a,ga=null;function Dt(E){Bt="",ga=null,h==="device_marking"?(at=E,nt=""):(nt=E,at="")}function rt(E,C=null){nt="",at="",Bt=Gt(E),ga=C}function Yi(){if(h==="project_config"&&(R=no(D,{level:w,projectId:oe,buildingId:xe,floorId:y},oe)),!Ee&&F&&window.location.hash.startsWith("#deployment?")){const E=h==="device_marking"?"floorplan":h==="project_config"&&w==="floor"?"floors":"",C=E&&y?`#deployment?sec=${E}&floor=${encodeURIComponent(y)}${E==="floors"&&Je==="docs"?"&tab=docs":""}`:"#deployment";C!==window.location.hash&&history.replaceState(history.state,"",C)}try{et.tab&&et.tab.setItem(m,JSON.stringify({activeNav:h,projectDrill:w,activeProjectId:oe,activeBuildingId:xe,activeFloorId:y,projectLocation:R,workScope:c,reviewScope:he,markingOrigin:h==="device_marking"&&De?.projectOrigin?{...De.projectOrigin,userId:s.userId,orgId:e.getActiveOrganizationId?.()}:void 0}))}catch{}}function Zt(E){if(!E){gt=null;return}const C=Pt.get(E.id);if(C){gt={...C.draft};return}const we=te.filter(Q=>Q.category==="gateway");gt={deviceId:E.id,gatewayId:E.hardwareBinding?.gatewayId??(E.category==="gateway"?E.id:we[0]?.id??""),protocol:E.hardwareBinding?.protocol??ns[0],networkAddress:E.hardwareBinding?.networkAddress??"",portOrChannel:E.hardwareBinding?.portOrChannel??"",modbusUnitId:String(E.hardwareBinding?.modbusUnitId??""),physicalInstalled:E.physicalInstalled}}function Xt(E){return[...D.floors.filter(C=>C.buildingId===E)].sort((C,we)=>ao(we.name)-ao(C.name))}function Ao(E){if(!E)return"未分配功能区";const C=D.zones.find(Q=>Q.id===E);if(!C)return E;const we=D.floors.find(Q=>Q.id===C.floorId);return we?C.name.replace(new RegExp(`^${we.name}\\s*`,"i"),""):C.name}function cs(){(t.querySelector("[data-open-batch-modal]")??t.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Wn(){Tt&&(Ue||it)?Tt=null:Qe()}function Qe(){if(!(La||Oe.saving)){if(Mt){const E=Mt.batch.id;queueMicrotask(()=>t.querySelector(`[data-open-snapshot="${CSS.escape(E)}"]`)?.focus({preventScroll:!0}))}Aa&&(Kt=[],yn=[],queueMicrotask(cs)),pe="",pt=!1,ut=void 0,ct=null,Oe=Ko(),Ue=!1,tt=!1,We=null,it=null,xt=!1,bn=null,Aa=!1,$n=null,Za=null,zn=!1,Ft=null,Sn=null,Ga=null,Nn=!1,Mt=null,Ka=!1,In="",Vn=null,Tt=null}}function Ji(){return!!(pt||Ue||tt||it||xt||Aa||$n||Za||zn||Ft||Sn||Nn||Mt||Vn||Tt)}function En(){if(h==="connections"||h==="acceptance"){c=he=ha(D,he,oe);return}if(h==="project_config"){const E=no(D,{level:w,projectId:oe,buildingId:xe,floorId:y},oe);E.level==="floor"?c={level:"floor",projectId:E.projectId,buildingId:E.buildingId,floorId:E.floorId}:E.level==="building"?c={level:"building",projectId:E.projectId,buildingId:E.buildingId}:c=ha(D,void 0,E.projectId)}else c=ha(D,c,oe)}function ea(E){const C=D.floors.find($e=>$e.id===E);if(!C)return;y&&y!==C.id&&(Ye?ge.set(y,{selectedId:Ye,drawerOpen:ft,drawerTab:Ot}):ge.delete(y)),y=C.id,xe=C.buildingId;const we=D.buildings.find($e=>$e.id===C.buildingId);we&&(oe=we.projectId,c={level:"floor",projectId:we.projectId,buildingId:we.id,floorId:C.id});const Q=ge.get(C.id);Q?(Ye=Q.selectedId,ft=Q.drawerOpen,Ot=Q.drawerTab):(Ye=null,ft=!1),It=!1,st=null,qt=1,yt=0,Ut=0}function Ya(){if(h!=="project_config")return;const E=w==="building"?xe:w==="overview"?oe:"",C=t.querySelector("#deployment-content");E&&C&&$.set(E,C.scrollTop)}function ps(E){const C=no(D,E,oe);oe=C.projectId,xe=C.buildingId??"",y=C.floorId??"",w=C.level,L=C.level==="floor"?{selector:"[data-jump-floor-marking]"}:C.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:$.get(xe)}:{selector:"[data-project-config-heading]",scrollTop:$.get(oe)}}async function lt(){const E=++Ge,C=y;if(!C){te=[],qe=[],ae={},j=le(),fe=[],Fe=[];return}let we=null;const Q=[],$e=(d,f)=>{const{status:b,detail:I}=sa(f);Q.push(b==="forbidden"?`无权查看${d}（403）`:`${d}加载失败：${I}`)},[Xe,ot,Ke,Ne,_e,Re,Se,Ve]=await Promise.all([e.getFloorDevices(C).catch(d=>(we=d,null)),e.listLightMarkers?e.listLightMarkers(C).catch(d=>($e("照明灯点",d),[])):Promise.resolve([]),e.listMeshRoles?e.listMeshRoles(C).catch(d=>($e("Mesh 角色",d),{})):Promise.resolve({}),e.getEdgeSyncState?e.getEdgeSyncState(C).catch(le):Promise.resolve(le()),e.listDeviceGroups?e.listDeviceGroups(C).catch(d=>($e("设备分组",d),[])):Promise.resolve([]),e.listFloorDocs?e.listFloorDocs(C).catch(d=>($e("工程资料",d),[])):Promise.resolve([]),e.getFloorFttRecord?e.getFloorFttRecord(C).catch(()=>null):Promise.resolve(null),e.getFloorCurrentSignature?e.getFloorCurrentSignature(C).catch(()=>""):Promise.resolve("")]);if(E!==Ge||C!==y)return;if(we!==null){const d=Xs(we,ka(D,C,!0));te=[],me.delete(C),Ae[C]=d,rt(d.message??"设备列表加载失败")}else te=Xe??[],me.set(C,te),Ae[C]={state:"loaded"},Q.length>0&&rt(Q.join("；"));if(qe=ot,ae=Ke,j=Ne,_[C]=Ne,fe=_e,Fe=Re,Ve?G[C]=Ve:delete G[C],Se?V[C]=Se:delete V[C],e.getDeviceParams&&te.length>0&&await Promise.all(te.map(async d=>{const f=await e.getDeviceParams(d.id).catch(()=>null);f&&E===Ge&&X.set(d.id,f)})),E!==Ge||C!==y)return;Ye&&!te.some(d=>d.id===Ye)&&(Ye=null,ft=!1,_t=!1,gt=null);const bt=te.find(d=>d.id===Ye);(!gt||gt.deviceId!==bt?.id)&&Zt(bt)}let Hn=0,Lo=0;async function qa(){const E=++Lo,C=c.level==="all-projects"?D.projects.map(Q=>Q.id):[c.projectId].filter(Boolean),we=await Promise.allSettled(C.map(Q=>e.listConnections(Q)));E===Lo&&(Te=[],Pe=new Set,we.forEach((Q,$e)=>{const Xe=C[$e];Q.status==="fulfilled"?Te.push(...Q.value.filter(ot=>ot.projectId===Xe)):Pe.add(Xe)}))}async function ta(){const E=++Hn,C=c,we=Fo(D,C),Q=we.flatMap(Se=>Xt(Se.id)).filter(Se=>C.level!=="floor"||Se.id===C.floorId),$e=h==="acceptance"||C.level==="floor",Xe=h==="device_groups"&&C.level!=="floor",ot=await Promise.all(we.map(async Se=>{const[Ve,bt,d]=await Promise.all([e.listPlanChangeAlerts?.(Se.id),$e?e.listDeferredFloorIds?.(Se.id):void 0,$e?e.listDeliverySnapshotMeta?.(Se.id):void 0]);return{alerts:Ve,deferred:bt??[],evidence:d}})),Ke=async Se=>{let Ve=null;const[bt,d,f,b,I,N]=await Promise.all([e.getFloorDevices(Se.id).catch(ne=>(Ve=ne,null)),$e?e.getEdgeSyncState?.(Se.id):void 0,$e?e.getFloorFttRecord?.(Se.id):void 0,$e?e.listDeliveryBatches(Se.id):void 0,$e?e.getFloorCurrentSignature?.(Se.id):void 0,Xe?e.listDeviceGroups?.(Se.id):void 0]);return{id:Se.id,devices:bt,deviceError:Ve,sync:d,ftt:f,deliveries:b??[],signature:I,floorGroups:N}},Ne=[];for(let Se=0;Se<Q.length;Se+=4){if(E!==Hn)return;Ne.push(...await Promise.all(Q.slice(Se,Se+4).map(Ke)))}if(E!==Hn)return;Be.clear(),me.clear(),Ae={},_={},V={},B={},ue=new Set,se={},G={};const _e=new Map;for(const Se of ot){Object.assign(B,Se.alerts),Object.assign(se,Se.evidence);for(const Ve of Se.deferred)ue.add(Ve)}const Re=[];for(const Se of Ne){if(Se.deviceError!==null||Se.devices===null){const Ve=Xs(Se.deviceError,ka(D,Se.id,!0));Ae[Se.id]=Ve,Re.push(Ve.message??"设备列表加载失败")}else me.set(Se.id,Se.devices),Ae[Se.id]={state:"loaded"};Se.floorGroups&&Be.set(Se.id,Se.floorGroups.length),Se.sync&&(_[Se.id]=Se.sync),Se.ftt&&(V[Se.id]=Se.ftt),Se.signature&&(G[Se.id]=Se.signature);for(const Ve of Se.deliveries)Ve.floorId===Se.id&&_e.set(Ve.id,Ve)}Re.length>0&&rt(Re.join("；")),Z=[..._e.values()].sort((Se,Ve)=>Ve.frozenAt.localeCompare(Se.frozenAt))}async function At(E,C,we=!1,Q=!1){Bt="",ga=null;const $e=C||Q?await e.getSession():await e.getSession().catch(()=>null);if((C||Q)&&!$e)throw Error("当前机构授权尚未同步");if($e&&($e.userId!==s.userId||$e.orgId!==s.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const Xe=await e.getSpatialTree(),ot=Na(Xe,($e??s).scope);if(C&&!ot.projects.some(Ke=>Ke.id===C.id))throw Error("当前授权空间尚未返回新项目");if($e&&(s=$e,(C||E||we||Q)&&n?.($e)),ve=Xe,D=ot,C?(h="project_config",w="overview",oe=C.id,xe=y="",c=he=yo({level:"project",projectId:C.id}),nt=`已创建项目「${C.name}」。`,L={selector:"[data-open-new-bld]"}):Q&&(h="project_config",w="overview",nt="",L={selector:D.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),E?.kind==="project")oe=D.projects[Math.min(E.index,D.projects.length-1)]?.id??"",L={selector:oe?".pacom-path-trigger":"[data-open-new-proj]"};else if(E?.kind==="building"){const Ke=D.buildings.filter(_e=>_e.projectId===oe),Ne=Ke[Math.min(E.index,Ke.length-1)];L={selector:Ne?`[data-drill-building="${CSS.escape(Ne.id)}"]`:"[data-open-new-bld]"}}if(D.projects.length===0)oe="",xe="",y="",w="overview";else{D.projects.some(_e=>_e.id===oe)||(oe=D.projects[0].id,w="overview");const Ke=D.buildings.filter(_e=>_e.projectId===oe);Ke.some(_e=>_e.id===xe)||(xe=Ke[0]?.id??"",w!=="overview"&&(w="overview"),y=""),(xe?Xt(xe):[]).some(_e=>_e.id===y)||(y="",w==="floor"&&(w=xe?"building":"overview"))}if(En(),await Promise.all([qa(),ta()]),await lt(),E&&(_a=void 0),C||Q){Y=void 0;try{et.tab.removeItem(H)}catch{}}A()}async function Zn(E,C=!1){if(!ie){ie=!0,Y={id:E.id,name:E.name},U="正在读取当前机构的授权项目…";try{et.tab.setItem(H,JSON.stringify(Y))}catch{}A();try{await At(void 0,C?void 0:E,!1,C)}catch{if(!t.isConnected)return;U=C?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{ie=!1,t.isConnected&&Y&&(nt="",L={selector:"[data-reload-created]"},A())}}}async function _o(E){try{await At(E)}catch{if(!t.isConnected)return;_a=E,L={selector:"[data-reload-after-deletion]"},A()}}const qo=E=>{if(!document.body.contains(t)){document.removeEventListener("keydown",qo),document.removeEventListener("click",Gn),Jn?.(),l.destroy();return}if(!(E.isComposing||E.keyCode===229)){if(E.key==="Escape"){const C=t.querySelector(".dep-action-popover:popover-open");if(C){E.preventDefault(),C.hidePopover(),t.querySelector(`[popovertarget="${CSS.escape(C.id)}"]`)?.focus();return}if(t.querySelector("dialog:modal")&&E.preventDefault(),Oe.saving)return;ca?(ca=null,A()):Ji()?(Wn(),A()):Et||zt||T?(Et=!1,zt=null,T=!1,A()):S?(S=!1,A(),t.querySelector(".pacom-path-trigger")?.focus()):It?(It=!1,A()):ft&&$s();return}el(E,t)}},Gn=E=>{if(!document.body.contains(t)){document.removeEventListener("click",Gn);return}const C=E.target;Et&&!C?.closest(".dep-more-wrap")&&(Et=!1,A()),zt&&!C?.closest(".dep-conn-ops")&&(zt=null,A()),T&&!C?.closest(".dep-l2-more-wrap")&&(T=!1,A()),S&&!C?.closest('[data-role="global-space-wrap"]')&&(S=!1,A())};document.addEventListener("keydown",qo),document.addEventListener("click",Gn);function Kn(){const E=t.querySelector('[data-role="dep-viewport"]');E&&(E.style.transform=`translate(${yt}px, ${Ut}px) scale(${qt})`);const C=t.querySelector('[data-role="dep-zoom-label"]');C&&(C.textContent=`${Math.round(qt*100)}%`)}let Ma,Mo=!1;function Yn(E){return E.kind==="connection_probe"?h==="connections"&&rn(Te,c,s.scope).some(C=>C.id===E.objectId&&C.projectId===E.projectId):E.kind==="floor_test"&&h==="acceptance"?ln(na()).some(C=>C.id===E.floorId):oe===E.projectId&&y===E.floorId}async function Ja(E,C,we,Q,$e=!1){if(Mo||!s.scope.canEditDeployment||!e.runDeploymentDiagnostic)return;const Xe=E==="connection_probe"?rn(Te,c,s.scope).find(Ne=>Ne.id===C):void 0;if(E==="connection_probe"&&!Xe)return;const ot=Xe?.projectId??D.buildings.find(Ne=>Ne.id===D.floors.find(_e=>_e.id===Q)?.buildingId)?.projectId;if(!ot||!s.scope.allowedProjectIds.includes(ot)||Q&&!s.scope.allowedFloorIds.includes(Q))return;const Ke=$e?Ma?.request:{requestId:crypto.randomUUID(),kind:E,objectId:C,projectId:ot,floorId:Q,deviceIds:we};if(!(!Ke||!Yn(Ke))){Mo=!0,$e||(Ma=void 0),Bt="",nt="",A();try{const Ne=E==="floor_test"&&Q?G[Q]:void 0,_e=$e&&e.getDeploymentDiagnostic?await e.getDeploymentDiagnostic(Ke.requestId,Ke):await e.runDeploymentDiagnostic(Ke),Re=Ur(Ke,_e,e.mode);if(Yn(Ke)){Ma={request:Ke,receipt:_e};const Ve=`${e.mode==="demo"?"演示回执":"设备回执"}：${Re.confirmed} 已确认、${Re.waiting} 待回读、${Re.failed} 失败。`;Re.failed?rt(Ve):Dt(Ve)}if(E==="floor_test"&&Q&&Re.total&&Re.confirmed===Re.total&&e.recordFloorFttPass){if(!Ne||!e.getFloorCurrentSignature||await e.getFloorCurrentSignature(Q)!==Ne)throw new Error("楼层配置已变化，请重新发起全层自检");const Se=await e.recordFloorFttPass(Q,Re.total,{requestId:Ke.requestId,configSignature:Ne});(ln(na()).some(Ve=>Ve.id===Q)||y===Q)&&(V[Q]=Se)}}catch(Ne){Yn(Ke)&&rt(`未取得有效设备回执。${Gt(Ne)}`)}finally{Mo=!1,A()}}}function us(E){Ja("device_test",E.id,[E.id],E.floorId)}async function ms(E){const C=me.get(E)??[],we=un(na(),E);if(we.deferred||we.blockers.some(Q=>!Q.includes("FTT"))||!C.length||_[E]?.dirty||C.some(Q=>!Q.planPoint||!Q.physicalInstalled||!Q.hardwareBinding||Q.connectivity!=="online")){rt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),A();return}await Ja("floor_test",E,C.map(Q=>Q.id),E)}function Qi(){const E=te.filter(ja),C=[],we=E.filter(Re=>Re.connectivity==="offline"),Q=E.filter(Re=>Re.connectivity==="unknown"||!Re.hardwareBinding&&Re.connectivity!=="offline"),$e=E.filter(Re=>Re.connectivity==="online"),Xe=E.filter(Re=>!Re.planPoint),ot=E.filter(Re=>ae[Re.id]?.proxy).length,Ke=E.filter(Re=>ae[Re.id]?.relay).length,Ne=E.length?Ke/E.length:0;E.length===0?C.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(we.length>0&&we.forEach(Re=>C.push({level:"fail",title:`无线节点不可达：${Re.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Re.id})),Q.length>0&&C.push({level:"warn",title:`尚有 ${Q.length} 台无线节点待绑定入网`,detail:`${Q.map(Re=>Re.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Q[0]?.id}),we.length===0&&Q.length===0&&$e.length>0&&C.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${$e.length} 台已绑定无线节点均正常响应心跳。`})),E.length>0&&ot<1?C.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):ot>0&&C.push({level:"ok",title:`代理节点配置合理（${ot} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ne>.25&&E.length>=4&&C.push({level:"warn",title:`中继比例偏高（${Math.round(Ne*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Xe.length>0&&C.push({level:"warn",title:`尚有 ${Xe.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),vn=C;const _e=C.filter(Re=>Re.level!=="ok").length;Dt(`已完成无线蓝牙 Mesh 网络体检（检测 ${E.length} 台节点，在线 ${$e.length} 台，待处理 ${_e} 项）。`),A()}function Xi(){const E=_e=>`"${String(_e).replaceAll('"','""')}"`,C=na(),we=_e=>ka(D,_e,!0);if(h==="acceptance"){const _e=ln(C).filter(f=>!C.deferredFloorIds.has(f.id)),Re=_e.filter(f=>Ae[f.id]&&Ae[f.id].state!=="loaded");if(Re.length>0){const f=Re.map(b=>Ae[b.id]?.message??`${we(b.id)}：设备读取失败`).join("；");rt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${f}）。`),A();return}const Se=[`[楼层部署汇总 - ${Us(C)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),..._e.map(f=>{const b=un(C,f.id),I=Fi(C,f.id,b);return[we(f.id),b.deferred?"本期不纳入（暂缓）":"纳入本期",b.planAlert?"换图待核对":b.hasPlan?`已就绪(v${f.plan?.planVersion??1})`:"待传底图",`${b.placedCount}/${b.deviceCount}`,`${b.boundVerifiedCount}/${b.deviceCount}`,`${b.onlineCount}/${b.deviceCount}`,b.deferred?"本期不纳入":b.deviceCount===0?"未部署":b.syncDirty?"待同步":"已同步",b.deferred?"不适用":b.deviceCount===0?"未部署":b.fttRecord?"已通过":"未自检",I.label,I.currentVersionTag||"—",b.blockers.join(" / ")||"无"].map(E).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),..._e.flatMap(f=>(me.get(f.id)??[]).map(b=>[we(f.id),b.name,b.category,Ao(b.logicalZoneId),b.planPoint?`${Math.round(b.planPoint.x*100)}%/${Math.round(b.planPoint.y*100)}%`:"未标记",b.hardwareBinding?`${b.hardwareBinding.protocol} ${b.hardwareBinding.networkAddress}`:"未绑定",b.physicalInstalled?"已复核":"待复核",b.connectivity==="online"?"在线":b.connectivity==="unknown"?"待入网":"离线"].map(E).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Z.filter(f=>_e.some(b=>b.id===f.floorId)).map(f=>{const b=pn(C,f),I=se[f.id],N=I?.signedOffBy?`签收:${I.signedOffBy}`:I?.rejectedBy?`退回:${I.rejectedBy}`:"—";return[f.versionTag,we(f.floorId),`${f.verifiedCount}/${f.deviceCount}`,b.actionLabel,b.validityLabel,b.latestEffectiveVersion,f.frozenBy,N,f.frozenAt,f.note??""].map(E).join(",")})],Ve=new Blob([`\uFEFF${Se.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),bt=URL.createObjectURL(Ve),d=document.createElement("a");d.href=bt,d.download=`pacom-deployment-checklist-${Us(C).replaceAll(" / ","-")}.csv`,d.click(),URL.revokeObjectURL(bt);return}const Q=h==="device_list"?Ai(C):te,$e=(h==="device_list"&&c.level!=="floor"?Object.entries(Ae):y&&Ae[y]?[[y,Ae[y]]]:[]).filter(([,_e])=>_e.state!=="loaded");if($e.length>0&&Q.length===0){rt(`当前范围设备列表读取失败或无权查看，无法导出：${$e.map(([,_e])=>_e.message).filter(Boolean).join("；")}`),A();return}const Xe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Q.map(_e=>[ka(D,_e.floorId,!0),_e.name,_e.category,Ao(_e.logicalZoneId),_e.planPoint?`${Math.round(_e.planPoint.x*100)}%/${Math.round(_e.planPoint.y*100)}%`:"未标记",_e.hardwareBinding?`${_e.hardwareBinding.protocol} ${_e.hardwareBinding.networkAddress}`:"未绑定",_e.physicalInstalled?"已复核":"待复核",_e.connectivity==="online"?"在线":_e.connectivity==="unknown"?"待入网":"离线"].map(E).join(",")),...$e.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...$e.map(([_e,Re])=>[we(_e),Re.state==="forbidden"?"无权查看（403）":"读取失败",Re.message??""].map(E).join(","))]:[]],ot=new Blob([`\uFEFF${Xe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ke=URL.createObjectURL(ot),Ne=document.createElement("a");Ne.href=Ke,Ne.download="pacom-device-list.csv",Ne.click(),URL.revokeObjectURL(Ke),$e.length>0&&(rt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${$e.map(([_e])=>we(_e)).join("、")}`),A())}async function er(E){const C=D.buildings.find(Q=>Q.id===E);if(!C||!e.upsertFloor)return 0;const we=Co(C,Xt(C.id));for(const Q of we)await e.upsertFloor({buildingId:C.id,kind:Q.kind,level:Q.level,name:Q.name});return we.length}function tr(E,C){const we=Ne=>`"${String(Ne).replaceAll('"','""')}"`,Q=pn(na(),E,C),$e=[`[PACOM Station 单批交付快照 - ${E.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[E.versionTag,Q.actionLabel,Q.validityLabel,Q.latestEffectiveVersion,C.floorName,C.planVersion>0?`v${C.planVersion}`:"无底图",`v${C.edgeSyncVersion}`,`${E.verifiedCount}/${E.deviceCount}`,E.frozenBy,E.frozenAt,C.signedOffBy??"—",C.signedOffAt??"—",C.rejectedBy??"—",C.rejectReason??"—",C.signOffNote??E.note??""].map(we).join(","),"","[逐设备核验快照]",...C.snapshotSource==="legacy_missing"?[we("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...C.devices.map(Ne=>[Ne.name,Ne.category,Ne.zoneLabel,Ne.placed&&Ne.planX!==void 0&&Ne.planY!==void 0?`${Math.round(Ne.planX*100)}%/${Math.round(Ne.planY*100)}%`:Ne.placed?"已标记":"未标记",Ne.gatewayName??"—",Ne.bound?`${(Ne.protocol??"").toUpperCase()} ${Ne.address??""}`:"未绑定",Ne.portOrChannel??"—",Ne.paramsSummary??"默认参数",Ne.physicalInstalled?"已复核":"待复核",Ne.connectivity==="online"?"在线":Ne.connectivity==="unknown"?"待入网":"离线"].map(we).join(","))]],Xe=new Blob([`\uFEFF${$e.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ot=URL.createObjectURL(Xe),Ke=document.createElement("a");Ke.href=ot,Ke.download=`pacom-snapshot-${E.versionTag}.csv`,Ke.click(),URL.revokeObjectURL(ot)}function fs(){return c.level==="all-projects"?Pe.size:Number(Pe.has(c.projectId))}function ar(){const E=rn(Te,c,s.scope).filter(So).length,C=fs(),Q=(E?`当前范围有 ${E} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(C?`${C} 个项目的通道未能读取。`:""),$e=(Xe,ot,Ke,Ne)=>`
      <button type="button" class="pacom-unified-item" aria-current="${h===Xe}" data-dep-nav="${Xe}" ${Ne&&Ke?`data-dep-hint="${i(Ne)}"`:""}>
        ${ot?ke(ot,16):""}
        <span>${Cn[Xe].title}</span>
        ${Ke?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Ke}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${_a||Y?'inert aria-disabled="true"':""}>
        ${$e("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${h.startsWith("device_")&&!x}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${x}" aria-controls="dep-device-children" aria-label="${x?"收起":"展开"}设备部署子菜单">${ke("network",16)}${ke("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${x?"":"hidden"}>
            ${$e("device_marking")}
            ${$e("device_list")}
            ${$e("device_groups")}
            ${$e("device_network",void 0,y&&c.level==="floor"&&j.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${$e("connections","plug",E?"crit":C?"warn":void 0,Q)}
        ${$e("acceptance","clipboard-check")}
      </nav>
    `}function vs(E){if(D.projects.length===0)return"";if(h==="project_config"){if(w!=="overview")return"";const C=ma(E,r.spatial,"待后端空间建档接口对接"),we=D.buildings.some(Q=>Q.projectId===oe);return`
        ${E?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${C}>${ke("plus",16)} 创建项目</button>`:""}
        ${we&&E?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${ma(E,r.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(h.startsWith("device_")&&c.level!=="floor"){const C=h==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(h==="device_network")return"";const we=h==="device_groups",Q=ln(na()).length?ma(E,we?r.deviceGroups:r.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return C+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(we?"group":"device")+'" '+Q+">"+(we?"+ 新建分组":"+ 新增设备")+"</button>"}if(h==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ma(E,r.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(h==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!E||te.length===0?`disabled title="${E?Ae[y]?.state!=="loaded"?i(Ae[y]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ma(E,r.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(h==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${ma(E,r.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(h==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ma(E,r.edgeSync,"待后端边缘同步接口对接")}>${j.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(h==="connections"){const C=ma(E,r.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Et}" aria-label="更多操作" title="更多操作">${ke("more-horizontal",16)}</button>
          ${Et?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${C}>
                     ${ke("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${ma(E,r.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Oo(E){return{floor:E,zones:D.zones.filter(C=>C.floorId===E.id),devices:te.filter(C=>C.floorId===E.id),canWrite:C=>!!e.upsertZone&&s.scope.canEditDeployment&&s.scope.allowedFloorIds.includes(E.id)&&(!s.scope.allowedZoneIds?.length||!!(C&&s.scope.allowedZoneIds.includes(C)))}}function gs(E){Qe(),Tt={title:`删除功能区「${E.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:E.id,revision:E.revision??0}},A()}function bs(E){return!!e.saveFloorManagementBoundary&&s.scope.canEditDeployment&&!s.scope.allowedZoneIds?.length&&s.scope.allowedFloorIds.includes(E)}function na(){return{session:s,canDiagnose:!!e.runDeploymentDiagnostic,canEdit:s.scope.canEditDeployment,isDemoMode:e.mode==="demo",caps:r,tree:D,activeNav:h,projectDrill:w,activeProjectId:oe,activeBuildingId:xe,activeFloorId:y,floorDevices:h==="device_list"&&c.level!=="floor"?[...me.values()].flat():te,buildingDevicesByFloor:me,floorDeviceLoadState:Ae,lightMarkers:qe,meshRoles:ae,edgeSync:j,edgeSyncByFloor:_,deviceParams:X,groups:fe,floorDocs:Fe,connections:Te,unreadConnectionProjects:fs(),buildingDeliveries:Z,deliverySnapshotMetaMap:se,floorCurrentSignatures:G,planChangeAlerts:B,floorFttRecords:V,deferredFloorIds:ue,floorListFilter:P,floorListSearch:re,l2MoreOpen:T,batchAreaOpen:J,batchAreaIncludeBelow:ye,batchAreaIncludeRoof:je,floorDetailTab:Je,editingZoneId:st,canvasBrush:mt,canvasSearch:Me,canvasNotice:at,deviceFilter:Ce,hudPoolOpen:dt,drawerOpen:ft,drawerTab:Ot,selectedId:Ye,bindingDraft:gt,bindingDraftVersion:Ye?Pt.get(Ye)?.version:void 0,editingDeviceMeta:_t,placingMode:It,zoom:qt,panX:yt,panY:Ut,listSearch:Ca,inventoryView:xa,groupSearch:mn,selectedGroupId:fn,listStatusFilter:Fa,listCategoryFilter:ra,topoMode:Pn,meshFindings:vn,connViewMode:Da,connSearch:Qt,connStatusFilter:la,expandedConnId:Vt,selectedTopoConnId:Vt,viewScope:c,connMenuOpenId:zt,copiedEndpointId:gn,connMoreOpen:Et,acceptanceFilter:de,progressView:O,batchFttResult:Ie,modalError:pe,returnTrail:De,showNewProjectModal:pt,registration:ut,organizationName:o,projFormDraft:ct,showEditProjectModal:Ue,showNewBuildingModal:tt,bldFormDraft:We,editingBuildingId:it,showNewFloorModal:xt,floorFormDraft:bn,showBatchModal:Aa,batchDropActive:hn,pendingBatchUploads:Kt,batchBusy:La,batchCompleted:yn,copyZoneSourceFloorId:$n,copyTargetFloorIds:da,showNewDevModal:zn,groupModal:Ft,connModal:Sn,connFormDraft:Ga,showFreezeModal:Nn,freezeTargetFloorId:Un,snapshotDetailModal:Mt,snapshotRejectOpen:Ka,snapshotRejectReason:In,planSwapReviewFloorId:Vn,confirmDialog:Tt,lightboxPlan:ca,sortedBuildingFloors:Xt,getZoneLabel:Ao}}const hs=new Map;let Jn;const nr=Xr(t);function or(E){const C=Oe;if(E.matches("[data-create-project]")&&ut){Ct=new AbortController,Nr(E,ut,e.projectMap,async Re=>{if(C!==Oe||!t.isConnected||C.saving||!s.scope.canEditDeployment||!e.createProject)throw Error("当前账号无法创建项目。");C.saving=!0;let Se;try{Se=await e.createProject(Re)}finally{C.saving=!1}C!==Oe||!t.isConnected||(Qe(),await Zn(Se))},Ct.signal);return}const we=E.matches("[data-save-project]"),Q=E.matches("[data-create-bld]"),$e=C.project,Xe=C.building,ot=()=>s.scope.canEditDeployment&&(we?!!e.updateProject&&!!$e&&s.scope.allowedProjectIds.includes($e.id):Q?!!e.createBuildingWithFloors&&s.scope.allowedProjectIds.includes(E.dataset.createBld??""):!!e.updateBuilding&&!!Xe&&s.scope.allowedBuildingIds.includes(Xe.id));if(!we&&Q&&al(E),we){const Re=E.querySelector("[name=pProvince]"),Se=E.querySelector("[name=pCity]");Re.addEventListener("change",()=>{const Ve=Ua[Re.value]??[];Se.innerHTML=aa(Ve,Ve.length===1?Ve[0]:"","城市"),Se.disabled=!Re.value})}C.deletion&&(kn(),E.querySelector("[data-retry-object-inventory]").onclick=()=>{Ro()});const Ke=Re=>{const Se=E.querySelector('button[type="submit"]');let Ve=!1;if(we){const bt=E.querySelector('[name="pConfirmLocation"]'),d=ul(E,ct?.imageUrl);Re instanceof HTMLInputElement&&["pLng","pLat"].includes(Re.name)&&(d.lng!==ct?.lng||d.lat!==ct?.lat)&&(bt.checked=d.confirmed=!1),Re instanceof HTMLSelectElement&&Re.name==="pCrs"&&(bt.checked=d.confirmed=!1);const f=Ni(d,$e?.location),b=E.querySelector("[data-manual-crs]");b&&(b.hidden=!(f.changed&&f.point&&f.valid));const I=bt.closest("label");I.hidden=!(f.changed&&f.valid),I.hidden&&(bt.checked=d.confirmed=!1),I.querySelector("span").textContent=f.point?"确认更新以上坐标"+(d.crs||$e?.location?.crs?`（${d.crs??$e?.location?.crs}）`:""):"确认清除项目坐标",E.querySelector("[data-coordinate-error]").hidden=f.valid,ct=d;const N=Ys(d,$e);Ve=!!N&&Object.keys(N).length>0}else{const bt=ml(E,We?.imageUrl);if(We=bt,Q)Ve=!!bt.name.trim()&&Io(bt).ok;else if(Xe){const d=Js(bt,Xe);Ve=!!d&&Object.keys(d).length>0}}Se.disabled=!ot()||C.saving||C.readingImage||!Ve||E.matches(":invalid")};E.addEventListener("input",Re=>Ke(Re.target)),E.addEventListener("change",Re=>Ke(Re.target)),Ke(),C.saving&&Ne();function Ne(){E.setAttribute("aria-busy","true"),E.querySelectorAll("input,button,select,textarea").forEach(Re=>{Re.disabled=!0})}const _e=E.querySelector("[data-object-image]");_e.addEventListener("cancel",()=>_e.focus({preventScroll:!0})),_e.addEventListener("change",async()=>{const Re=_e.files?.[0];if(!Re||!ot()||C.saving)return;const Se=++C.imageSequence;C.readingImage=!0,_e.value="",_e.focus({preventScroll:!0}),pe="",E.querySelector("[data-object-error]").textContent="",Ke();try{const Ve=await bo(Re,we?1400:1200,we?.82:.84);if(C!==Oe||Se!==C.imageSequence||!t.isConnected)return;we&&ct&&(ct.imageUrl=Ve),!we&&We&&(We.imageUrl=Ve)}catch(Ve){if(C!==Oe||Se!==C.imageSequence)return;pe=Gt(Ve)}finally{C===Oe&&Se===C.imageSequence&&t.isConnected&&(C.readingImage=!1,A())}}),E.addEventListener("submit",async Re=>{if(Re.preventDefault(),C!==Oe||C.saving||C.readingImage||!ot()||(Ke(),E.querySelector('button[type="submit"]').disabled||!E.reportValidity()))return;const Se=ct,Ve=We;C.saving=!0,Ne();let bt,d;try{if(we&&Se){const f=Ys(Se,$e,new Date().toISOString());await e.updateProject($e.id,f),d=`已保存项目「${Se.name.trim()}」信息。`}else if(Ve&&Q){const f=Io(Ve);if(!f.ok||!Ve.floorMode)throw new Error("请检查楼层范围。");const b={projectId:E.dataset.createBld,name:Ve.name.trim(),managedFloorMode:Ve.floorMode,aboveFloors:f.aboveFloors,belowFloors:f.belowFloors,hasRoof:f.hasRoof,areaSqm:Ve.area?Number(Ve.area):null,imageUrl:Ve.imageUrl,floors:f.floors.map(be=>({...be,areaSqm:be.kind==="above"&&Ve.stdFloorArea?Number(Ve.stdFloorArea):null}))},I=JSON.stringify(b);C.createRequest?.key!==I&&(C.createRequest={key:I,id:crypto.randomUUID()});const N=await e.createBuildingWithFloors({...b,requestId:C.createRequest.id});if(C!==Oe||!t.isConnected)return;Ya(),xe=N.building.id;const ne=N.floors.length===1?N.floors[0]:void 0;y=ne?.id??"",w=ne?"floor":"building",Je="zones",P="all",re="",bt={selector:"[data-project-location-current]"},d=ne?`已创建「${N.building.name}」，请上传 ${ne.name} 底图。`:`已创建「${N.building.name}」及 ${N.floors.length} 个楼层。`}else{const f=Js(Ve,Xe);await e.updateBuilding(Xe.id,f),d=`已保存楼宇「${Ve.name.trim()}」参数。`}}catch(f){C===Oe&&t.isConnected&&(C.saving=!1,pe=Gt(f),A());return}if(!(C!==Oe||!t.isConnected)){C.saving=!1,Qe(),nt=d,bt&&(L=bt);try{await At(void 0,void 0,!0)}catch{Bt="已保存。页面加载失败，请刷新后继续。",A()}}})}function A(){Ct?.abort();const E=nr();Jn?.(),h!==q&&h.startsWith("device_")&&(x=!0),q=h,Yi(),l.close();const C=na(),{canEdit:we}=C,Q=s.scope.activeOverrides.find(b=>b.module==="deployment"&&b.status==="active"),$e=Q?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Q.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${i(Q.approvedBy)} ｜ 到期自动收回：${i(Q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${i(Q.reason)}</span>
          </div>
        </div>`:"",Xe=Cn[h],ot=!!D.projects.length&&c.level!=="floor"&&["device_marking","device_groups","device_network"].includes(h),Ke=h==="device_marking"&&!ot,Ne=h==="project_config"&&w!=="overview",_e=D.projects.length&&!Ne?jo({tree:D,session:s,scope:c,maxGranularity:Xe.granularity,isOpen:S,searchKeyword:K,placement:"content"}):"",Re=Ma?.request,Se=Re&&Yn(Re)?Ma:void 0,Ve=Se?.request.kind==="connection_probe"?[Se.request.objectId]:Se?.request.deviceIds??[],bt=Se?`<details class="dep-receipts"><summary>逐对象回执（${Se.receipt.results.length} / ${Ve.length}）</summary>
      ${Ve.map(b=>{const I=Se.receipt.results.find(ne=>ne.targetId===b),N=te.find(ne=>ne.id===b)?.name??Te.find(ne=>ne.id===b)?.name??b;return`<p>${i(N)} · ${I?{queued:"已排队",confirmed:"已确认",failed:"失败"}[I.status]:"待回读"} ${I?`<time>${i(I.recordedAt)}</time> ${i(I.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",d=(Bt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${i(Bt)}</span>
           ${ga?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ga.nav}">${i(ga.label)}</button>`:""}
         </div>`:"")+bt,f=Za?{dialogs:Wr(C,Za),evidenceDock:""}:nl(C);if(Rn(t,"deployment",{scrollContext:[h,c,w,oe,xe,y,xa,Da,O],menu:ar(),status:we?Q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:f.evidenceDock,dialogs:f.dialogs,body:`
          ${Y?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title">项目配置</h2>
                <p role="status">已创建「${i(Y.name)}」，${i(U)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${ie?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${ie?"disabled":""}>返回可访问项目</button></div></section>`:_a?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${_a.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Ke?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Xe.title}</h2>
                        ${De?`<button type="button" class="dep-return-pill" data-return-trail="1">${ke("arrow-left",14)}<span>返回${i(De.label)}</span></button>`:""}
                      </div>
                      ${h==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${Xe.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${vs(we)}
                    </div>
                  </div>
                  ${_e}
                  ${$e}
                  ${d}
                  ${sl(C)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ne?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${h==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Xe.title}</h2>
                              ${De?`<button type="button" class="dep-return-pill" data-return-trail="1">${ke("arrow-left",14)}<span>返回${i(De.label)}</span></button>`:""}
                            </div>
                            ${h==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${Xe.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${vs(we)}
                          </div>
                        </div>`}
                  ${Ne&&De?`<button type="button" class="dep-return-pill" data-return-trail>${ke("arrow-left",14)} 返回${i(De.label)}</button>`:""}
                  ${_e}
                  ${$e}
                  ${nt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(nt)}</span></div>`:""}
                  ${d}
                  ${ot?Hr(C,Be):h==="project_config"?dl(C,b=>p.render(b,bs(b.id)),b=>u.render(Oo(b))):h==="device_list"?il(C):h==="device_groups"?rl(C):h==="device_network"?ll(C):h==="connections"?Jr(C):Qr(C)}
                </div>
              </div>`}
      `}),ir(),l.bind(t),E(),L){const{selector:b,scrollTop:I}=L;L=void 0;const N=t.querySelector("#deployment-content");N&&I!==void 0&&(N.scrollTop=I),(t.querySelector(b)??t.querySelector("[data-project-location-current]"))?.focus({preventScroll:I!==void 0})}}function ys(E,C){const we=E==="project"?!!e.deleteProject:!!e.deleteBuilding;Oe.deletion=Gs(E,C,ve,s.scope,we,me,Ae)}function kn(){const E=t.querySelector(".dep-object-danger"),C=Oe.deleteIssue??Oe.deletion?.status();if(!E||!C)return;const we=E.querySelector("[data-delete-reason]"),Q=E.querySelector("[data-retry-object-inventory]"),$e=E.querySelector("[data-delete-proj], [data-delete-building]");Q===document.activeElement&&C.state!=="retry"&&we.focus({preventScroll:!0}),Q.hidden=C.state!=="retry",Q.disabled=Oe.saving,$e.disabled=Oe.saving||C.state!=="ready",we.textContent=C.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Ro(){const E=Oe;if(!E.deletion||E.saving||E.deleteIssue&&E.deleteIssue.state!=="retry")return;const C=()=>Oe===E&&t.isConnected;if(E.deleteIssue){const{kind:Q,id:$e}=E.deletion;E.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},kn();try{const[Xe,ot]=await Promise.all([e.getSession(),e.getSpatialTree()]);if(!C())return;if(!Xe)throw new Error("无权继续删除，请重新登录。");E.deletion=Gs(Q,$e,ot,Xe.scope,!0,new Map,{}),E.deleteIssue=void 0}catch(Xe){C()&&ws(E,Xe);return}}const we=E.deletion.readMissing(Q=>e.getFloorDevices(Q),C);kn(),await we,C()&&kn()}function ws(E,C){const{status:we,detail:Q}=sa(C);E.deleteIssue={state:we==="forbidden"?"blocked":"retry",reason:Q||"删除未获确认，请重新核查。"},kn()}function Qn(E,C){const we=Oe.deletion;if(!s.scope.canEditDeployment||!we||we.id!==C||we.kind!==E)return"无法核实该对象的删除权限。";const Q=Oe.deleteIssue??we.status();return Q.state==="ready"?"":Q.reason}async function sr(E){if(Oe.saving)return;const C=Oe,we=E.kind==="delete_project"||E.kind==="delete_building";if(we){C.saving=!0;const Q=t.querySelector("[data-confirm-dialog-ok]");Q&&(Q.disabled=!0)}try{if(E.kind==="delete_project"){const Q=D.projects.find(ot=>ot.id===E.projectId);if(!Q||!e.deleteProject)throw new Error("当前对象不可删除。");const $e=Qn("project",Q.id);if($e)throw new Error($e);const Xe=D.projects.indexOf(Q);if(await e.deleteProject(Q.id),C!==Oe||!t.isConnected)return;C.saving=!1,Qe(),w="overview",nt=`已删除项目「${Q?.name??E.projectId}」。`,await _o({kind:"project",index:Xe})}else if(E.kind==="delete_building"){const Q=D.buildings.find(ot=>ot.id===E.buildingId);if(!Q||!e.deleteBuilding)throw new Error("当前对象不可删除。");const $e=Qn("building",Q.id);if($e)throw new Error($e);const Xe=D.buildings.filter(ot=>ot.projectId===Q.projectId).indexOf(Q);if(await e.deleteBuilding(Q.id),C!==Oe||!t.isConnected)return;C.saving=!1,Qe(),w="overview",nt=`已删除楼宇「${Q?.name??E.buildingId}」。`,await _o({kind:"building",index:Xe})}else if(E.kind==="delete_floor"){const Q=D.floors.find($e=>$e.id===E.floorId);await e.deleteFloor?.(E.floorId),Qe(),w="building",nt=`已删除楼层「${Q?.name??E.floorId}」。`,await At()}else if(E.kind==="clear_floor_plan"){const Q=D.floors.find($e=>$e.id===E.floorId);Q&&await e.upsertFloor?.({id:Q.id,buildingId:Q.buildingId,kind:Q.kind,level:Q.level,name:Q.name,areaSqm:Q.areaSqm,expectedPlanVersion:Q.plan?.planVersion??0,planImageUrl:null}),Qe(),nt=`已清空「${Q?.name??""}」平面底图。`,await At()}else if(E.kind==="delete_zone"){const Q=D.zones.find($e=>$e.id===E.zoneId);await e.deleteZone?.(E.zoneId,E.revision),Q&&u.removed(Q.floorId,Q.id),st===E.zoneId&&(st=null),L={selector:"[data-zone-choice]"},Qe(),nt=`已删除功能区「${Q?.name??""}」。`,await At()}else if(E.kind==="delete_doc"){const Q=Fe.find($e=>$e.id===E.docId);await e.deleteFloorDoc?.(E.docId),Qe(),nt=`已移除工程资料「${Q?.name??""}」。`,await lt(),A()}else if(E.kind==="delete_device"){const Q=te.find($e=>$e.id===E.deviceId);await e.deleteDeploymentDevice?.(E.deviceId),Ye===E.deviceId&&(Ye=null,ft=!1,_t=!1,gt=null),Qe(),nt=`已删除设备「${Q?.name??""}」（关联分组与灯点已同步清理）。`,await ta(),await lt(),A()}else if(E.kind==="delete_group"){const Q=fe.find($e=>$e.id===E.groupId);await e.deleteDeviceGroup?.(E.groupId),Qe(),nt=`已删除设备分组「${Q?.name??""}」。`,await lt(),A()}else if(E.kind==="delete_connection"){const Q=Te.find($e=>$e.id===E.connectionId);await e.deleteConnection?.(E.connectionId),Qe(),nt=`已删除接入通道「${Q?.name??""}」。`,await qa(),A()}else E.kind==="restart_edge"&&(await e.restartEdgeService?.(E.projectId),Qe(),nt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",A())}catch(Q){if(we&&C===Oe&&t.isConnected){C.saving=!1,Tt=null,ws(C,Q),A(),(t.querySelector("[data-retry-object-inventory]:not([hidden])")??t.querySelector("[data-delete-reason]"))?.focus();return}if(we)return;Qe(),rt(Q),A()}}let To="binding";function $s(){if(ft=!1,It=!1,_t=!1,A(),!Ye)return;const E=CSS.escape(Ye);(h==="device_list"?t.querySelector(To==="binding"?`[data-view-binding="${E}"]`:`[data-object-actions="dep-device-${E}"]`):t.querySelector(`button.pacom-pin[data-pick-dev="${E}"]`)??t.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ir(){t.querySelector("[data-reload-created]")?.addEventListener("click",()=>{Y&&Zn(Y)}),t.querySelector("[data-return-projects]")?.addEventListener("click",()=>{Y&&Zn(Y,!0)}),t.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{_a&&(d.currentTarget.disabled=!0,_o(_a))}),t.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const f=t.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(f){if(!CSS.supports("position-area","bottom span-left")){const b=f.getBoundingClientRect();d.style.left=Math.max(8,Math.min(b.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(b.bottom+d.offsetHeight+8<innerHeight?b.bottom+4:Math.max(8,b.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const E=w==="overview"&&h==="project_config"?oe:xe,C=hs.get(E)??{projectZoom:1,floorZoom:1,detail:!0};if(hs.set(E,C),Jn=Yr(t,C),t.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Ma){const d=Ma.request;Ja(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),h==="project_config"&&w==="floor"){const d=D.floors.find(f=>f.id===y&&f.buildingId===xe);d&&p.bind(t,d,bs(d.id),async f=>{if(!e.saveFloorManagementBoundary||f.floorId!==y||h!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const b=await e.saveFloorManagementBoundary(f);return D={...D,floors:D.floors.map(I=>I.id===b.id?b:I)},h==="project_config"&&w==="floor"&&y===b.id&&A(),b}),d&&u.bind(t,Oo(d),{save:f=>{if(!e.upsertZone||h!=="project_config"||w!=="floor"||y!==f.floorId)throw new Error("请返回原楼层后保存功能区。");return e.upsertZone(f)},saved:f=>{D={...D,zones:D.zones.some(b=>b.id===f.id)?D.zones.map(b=>b.id===f.id?f:b):[...D.zones,f]},h==="project_config"&&w==="floor"&&y===f.floorId&&(Dt(`已保存「${f.name}」的功能区轮廓。`),A(),t.querySelector("[data-zone-choice]")?.focus())},remove:gs,reload:At})}xo(t,{onToggle:()=>{S=!S,A(),t.querySelector(S?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:d=>{K=d,A();const f=t.querySelector("[data-global-space-search]");f&&(f.focus(),f.setSelectionRange(d.length,d.length))},onPick:async d=>{const f=ha(D,d,oe);S=!1,K="",nt="",Bt="",h==="project_config"&&Ya(),(h==="connections"||h==="acceptance"||f.level==="project")&&(he=f),h==="connections"&&(la="all",Qt="",Vt=null,zt=null),c=f,oe=f.level==="all-projects"?D.projects[0]?.id??"":f.projectId,f.level==="floor"?ea(f.floorId):(xe=f.level==="building"?f.buildingId:"",y="",Ye=null,ft=!1,It=!1),h==="project_config"&&(w="overview",L={selector:"[data-project-config-heading]",scrollTop:$.get(oe)}),De=null,await Promise.all([ta(),qa(),lt()]),A(),t.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const we=t.querySelector("[data-device-disclosure]");function Q(d){x=d,t.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(h.startsWith("device_")&&!d));const f=t.querySelector("#dep-device-children");f&&(f.hidden=!d),we?.setAttribute("aria-expanded",String(d)),we?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}we?.addEventListener("click",()=>Q(!x)),t.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Q(!0);const d=h.startsWith("device_")?h:"device_marking",f=t.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===h?f?.focus():f?.click()}),t.querySelector("[data-pick-target]")?.addEventListener("click",d=>{Qe(),Za=d.currentTarget.dataset.pickTarget==="group"?"group":"device",A()}),t.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const f=Za,b=String(new FormData(d.currentTarget).get("target")??"");if(!f||!s.scope.canEditDeployment||!ln(na()).some(N=>N.id===b))return;const I=c;Qe(),ea(b),De={nav:h,label:Cn[h].title,scope:I,floorId:b},await lt(),A(),t.querySelector(f==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),t.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const f=d.dataset.deployFloor,b=c;D.floors.some(I=>I.id===f)&&(ea(f),De={nav:h,label:"楼层列表",scope:b,floorId:f},await lt(),A(),t.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),t.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.depNav??"project_config",b=!!d.closest(".pacom-unified-rail"),I=f==="connections"&&b;if(!(h===f&&b&&!I)){if(I&&(he=c,la=rn(Te,c,s.scope).some(So)?"attention":"all",Qt="",Vt=null),f.startsWith("device_")&&(x=!0),Ya(),h=f,ft=!1,It=!1,Et=!1,zt=null,T=!1,De=null,nt="",at="",Bt="",ga=null,f==="project_config"){ps(R),await At();return}if((f==="acceptance"||f==="connections")&&(he.level!=="all-projects"&&he.projectId!==oe&&(he=ha(D,void 0,oe)),c=he),c.level==="floor"?ea(c.floorId):(y="",xe=c.level==="building"?c.buildingId:"",Ye=null),En(),await Promise.all([ta(),qa()]),await lt(),A(),b){const N=I&&la==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${f}"]`;t.querySelector(N)?.focus({preventScroll:!0})}}})}),t.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!De)return;const{nav:d,projectOrigin:f,scope:b,deviceId:I,floorId:N}=De;if(b&&(c=ha(D,b,oe),(d==="connections"||d==="acceptance")&&(he=c),y=c.level==="floor"?c.floorId:"",xe=c.level==="floor"||c.level==="building"?c.buildingId:"",c.level!=="all-projects"&&(oe=c.projectId),ft=!1,Ye=null),De=null,h=d,nt="",at="",Bt="",d==="project_config"){ps(f),await At();return}await ta(),d==="connections"&&await qa(),await lt(),A(),N&&t.querySelector(`[data-deploy-floor="${CSS.escape(N)}"], [data-matrix-floor="${CSS.escape(N)}"]`)?.focus(),I&&t.querySelector(`[data-open-scoped-device="${CSS.escape(I)}"], [data-topo-jump="${CSS.escape(I)}"], [data-matrix-device="${CSS.escape(I)}"]`)?.focus(),Ye&&t.querySelector(`[data-topo-jump="${CSS.escape(Ye)}"]`)?.focus({preventScroll:!0})}),t.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{at="",A()}),t.querySelector("[data-toggle-l2-more]")?.addEventListener("click",d=>{d.stopPropagation(),T=!T,A()}),t.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{T=!1,J=!J,A()}),t.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(ye=d.checked),d.dataset.batchAreaOpt==="roof"&&(je=d.checked),A()})}),t.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{J=!1,A()}),t.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const f=d.currentTarget,b=f.dataset.applyBatchArea,I=Number(new FormData(f).get("batchStdArea")??0);if(!Number.isFinite(I)||I<=0)return;const N=Xt(b).filter(ne=>ne.areaSqm?!1:ne.kind==="above"?!0:ne.kind==="below"?ye:ne.kind==="roof"?je:!1);if(N.length===0){rt("当前勾选范围内没有空缺面积的楼层。"),A();return}try{for(const ne of N)await e.upsertFloor?.({id:ne.id,buildingId:ne.buildingId,kind:ne.kind,level:ne.level,name:ne.name,areaSqm:I});J=!1,Dt(`已为 ${N.length} 个楼层（${N.map(ne=>ne.name).slice(0,4).join("、")}${N.length>4?" 等":""}）批量填入面积 ${I} m²。`),await At()}catch(ne){rt(ne),A()}}),t.querySelectorAll("[data-drill-building]").forEach(d=>{const f=async()=>{const b=d.dataset.drillBuilding;if(!b)return;const I=D.buildings.find(N=>N.id===b);I&&(Ya(),oe=I.projectId,xe=I.id,y="",Ye=null,ft=!1,It=!1,T=!1,P="all",re="",w="building",L={selector:"[data-project-location-current]",scrollTop:$.get(I.id)},En(),await ta(),await lt(),A())};d.addEventListener("click",b=>{const I=b.target?.closest("button, label, input");I&&I!==d||f()}),d.addEventListener("keydown",b=>{!(d instanceof HTMLButtonElement)&&(b.key==="Enter"||b.key===" ")&&b.target===d&&(b.preventDefault(),f())})}),t.querySelectorAll("[data-proj-drill]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.projDrill??"overview";L=f==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(y)}"]`,scrollTop:$.get(xe)}:{selector:`[data-drill-building="${CSS.escape(xe)}"]`,scrollTop:$.get(oe)},w=f,En(),st=null,T=!1,nt="",Bt="",ga=null,A()})}),t.querySelector("[data-switch-drill-building]")?.addEventListener("change",async d=>{const f=d.currentTarget.value,b=D.buildings.find(I=>I.id===f);!f||!b||(Ya(),oe=b.projectId,xe=b.id,y="",Ye=null,ft=!1,It=!1,T=!1,P="all",re="",L={selector:"[data-switch-drill-building]",scrollTop:$.get(b.id)},En(),await ta(),await lt(),A())});const $e=async d=>{D.floors.some(f=>f.id===d&&f.buildingId===xe)&&(Ya(),ea(d),w="floor",L={selector:"[data-rail-pick][aria-pressed=true]"},await lt(),A())};t.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",f=>{if(f.target?.closest("button, label, input, [data-stop-row]"))return;const b=d.dataset.drillFloor;b&&$e(b)})}),t.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation();const b=d.dataset.drillFloorBtn;b&&$e(b).then(()=>{d.hasAttribute("data-rail-pick")&&t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),t.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{P=d.dataset.floorListFilter??"all",A()})}),t.querySelector("[data-floor-list-search]")?.addEventListener("input",d=>{re=d.currentTarget.value,A();const f=t.querySelector("[data-floor-list-search]");f&&(f.focus(),f.setSelectionRange(re.length,re.length))}),t.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{Je=d.dataset.floorDetailTab??"zones",A()})}),t.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async f=>{f.stopPropagation();const b=d.dataset.jumpFloorMarking,I=D.floors.find(N=>N.id===b&&N.buildingId===xe);I&&(De={nav:"project_config",label:`${I.name} 配置`,projectOrigin:{level:"floor",projectId:oe,buildingId:xe,floorId:I.id}},ea(I.id),h="device_marking",await lt(),A())})}),t.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const f=d.currentTarget.dataset.jumpFloorConfig;f&&ea(f),h="project_config",w=f?"floor":"overview",De=null,await lt(),A()}),t.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",f=>{f.target===d&&(f.preventDefault(),!Oe.saving&&(ca?ca=null:Wn(),A()))})}),t.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{Oe.saving||(Wn(),A())})}),t.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",f=>{f.target===d&&!Oe.saving&&(Wn(),A())})}),t.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Tt&&sr(Tt.action)}),t.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{Qe(),pt=!0,ut=Ps(),d.focus({preventScroll:!0}),A()})}),t.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Qe(),Oe.project=D.projects.find(d=>d.id===oe),Ue=!0,ys("project",oe),A(),Ro()}),t.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{Qe(),tt=!0,A()})}),t.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation(),T=!1,Qe(),it=d.dataset.editBuilding??null,Oe.building=D.buildings.find(b=>b.id===it),it&&ys("building",it),d.focus({preventScroll:!0}),A(),Ro()})}),t.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Qe(),xt=!0,A()}),t.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Qe(),T=!1,Aa=!0,A()}),t.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{Qe(),zn=!0,A()})}),t.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Qe(),Ft={mode:"create",track:"mesh_auto",draftName:"",draftType:os.mesh_auto[0],draftMemberIds:[]},A()}),t.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const f=fe.find(b=>b.id===d.dataset.editGroup);f&&(Qe(),Ft={mode:"edit",groupId:f.id,track:f.track,draftName:f.name,draftType:f.groupType,draftMemberIds:[...f.deviceIds]},A())})}),t.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Ft&&(Ft.draftName=d.currentTarget.value)}),t.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Ft&&(Ft.draftType=d.currentTarget.value)}),t.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Ft)return;const f=new Set(Ft.draftMemberIds);d.checked?f.add(d.value):f.delete(d.value),Ft.draftMemberIds=Array.from(f),pe="",A()})}),t.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Ft)return;const f=d.currentTarget.value??"mesh_auto",b=os[f],I=b.includes(Ft.draftType)?Ft.draftType:b[0],N=new Set((f==="mesh_auto"?te.filter(ja):te).map(ne=>ne.id));Ft={...Ft,track:f,draftType:I,draftMemberIds:Ft.draftMemberIds.filter(ne=>N.has(ne))},A()}),t.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Qe(),Et=!1,zt=null,Sn={mode:"create"};const d=c;Ga={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},A()}),t.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.editConn;f&&(Qe(),zt=null,Sn={mode:"edit",connectionId:f},A())})}),t.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.openFreezeFloor??"";Qe(),Un=f||y,Nn=!0,A()})});const Xe=t.querySelector("form.dep-object-form");Xe&&or(Xe),t.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const f=d.currentTarget.dataset.deleteProj,b=D.projects.find(I=>I.id===f);!f||!b||Qn("project",f)||(Tt={title:`删除项目「${b.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:f}},A())}),t.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const f=d.currentTarget.dataset.deleteBuilding,b=D.buildings.find(I=>I.id===f);!f||!b||Qn("building",f)||(Tt={title:`删除楼宇「${b.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:f}},A())}),t.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async f=>{f.stopPropagation(),T=!1;const b=d.dataset.fillMissingFloors;if(b)try{const I=await er(b);Dt(I>0?`已自动补齐 ${I} 个楼层。`:"当前楼宇楼层已完整。"),await At()}catch(I){rt(I),A()}})}),t.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const f=d.currentTarget,b=f.dataset.createFloor,I=new FormData(f),N=String(I.get("fName")??"").trim().toUpperCase(),ne=String(I.get("fArea")??"").trim();if(bn={name:N,area:ne},!N)return;const be=Ba(N)??N;if(Xt(b).some(Wt=>(Ba(Wt.name)??Wt.name.toUpperCase())===be)){pe=`楼层「${N}」已存在，请使用其他名称。`,A(),t.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const kt=ao(N),ht=kt>=999?"roof":kt<0?"below":"above",vt=kt>=999?99:kt||1;try{const Wt=await e.upsertFloor?.({buildingId:b,kind:ht,level:vt,name:N,areaSqm:ne?Number(ne):null});Qe(),Wt&&(y=Wt.id),nt=`已新增楼层「${N}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await At()}catch(Wt){pe=Gt(Wt),A()}}),t.querySelector("[data-save-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const f=d.currentTarget,b=f.dataset.saveFloor,I=D.floors.find(Yt=>Yt.id===b);if(!I)return;const N=new FormData(f),ne=String(N.get("fName")??"").trim()||I.name,be=String(N.get("fArea")??"").trim(),St=Ba(ne)??ne.toUpperCase();if(Xt(I.buildingId).some(Yt=>Yt.id!==I.id&&(Ba(Yt.name)??Yt.name.toUpperCase())===St)){Bt=`楼层「${ne}」已存在，请避免重复命名。`,A();return}const ht=ao(ne),vt=ht>=999?"roof":ht<0?"below":"above",Wt=ht>=999?99:ht||I.level;try{await e.upsertFloor?.({id:I.id,buildingId:I.buildingId,kind:vt,level:Wt,name:ne,areaSqm:be?Number(be):null}),nt=`已保存楼层「${ne}」属性。`,await At()}catch(Yt){rt(Yt),A()}}),t.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const f=d.currentTarget.dataset.deleteFloor,b=D.floors.find(I=>I.id===f);!f||!b||(Qe(),Tt={title:`删除楼层「${b.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:f}},A())});async function ot(d,f){const b=D.floors.find(I=>I.id===d);if(b)try{const I=await bo(f,1800,.84);await e.upsertFloor?.({id:b.id,buildingId:b.buildingId,kind:b.kind,level:b.level,name:b.name,areaSqm:b.areaSqm,expectedPlanVersion:b.plan?.planVersion??0,planImageUrl:I}),Ie?.floorId===b.id&&(Ie=null),Dt(`已更新「${b.name}」平面底图（${f.name}）。`),await At()}catch(I){rt(I),A()}}t.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const f=d.dataset.uploadFloor,b=d.files?.[0];f&&b&&ot(f,b)})});const Ke=t.querySelector("[data-single-floor-drop]");Ke&&s.scope.canEditDeployment&&r.spatial&&(Ke.addEventListener("dragover",d=>{d.preventDefault(),Ke.classList.add("is-drop-active")}),Ke.addEventListener("dragleave",()=>{Ke.classList.remove("is-drop-active")}),Ke.addEventListener("drop",d=>{d.preventDefault(),Ke.classList.remove("is-drop-active");const f=Ke.dataset.singleFloorDrop,b=Array.from(d.dataTransfer?.files??[]).find(I=>I.type.startsWith("image/"));f&&b&&ot(f,b)})),t.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const f=d.currentTarget.dataset.clearFloorPlan,b=D.floors.find(I=>I.id===f);!f||!b||(Qe(),Tt={title:`清空「${b.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:f}},A())}),t.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation();const b=d.dataset.lbTitle??"平面底图预览",I=d.dataset.lbSrc??"";I&&(ca={title:b,imageUrl:I},A())})}),t.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{ca=null,A()}),t.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(ca=null,A())});function Ne(d,f){if(!d||f.length===0)return;const b=Xt(d),I=new Map;b.forEach(N=>{const ne=Ba(N.name)??N.name.toUpperCase();I.set(ne,I.has(ne)?null:N)}),!La&&(Kt.push(...f.map(N=>{const ne=Ba(N.name),be=ne?I.get(ne):void 0;return{id:crypto.randomUUID(),file:N,matchedFloorId:be?.id??null,error:N.type&&!N.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),pe="",Aa=!0,A())}t.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const f=d.currentTarget;Ne(f.dataset.batchUploadFloors??"",Array.from(f.files??[]))});const _e=t.querySelector("[data-batch-dropzone]");_e&&s.scope.canEditDeployment&&r.spatial&&(_e.addEventListener("dragover",d=>{d.preventDefault(),hn||(hn=!0,_e.style.borderColor="var(--pacom-accent-solid)",_e.style.background="var(--pacom-accent-soft)")}),_e.addEventListener("dragleave",()=>{hn=!1,_e.style.borderColor="",_e.style.background=""}),_e.addEventListener("drop",d=>{d.preventDefault(),hn=!1;const f=Array.from(d.dataTransfer?.files??[]);Ne(_e.dataset.batchDropzone??"",f)})),t.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const f=Kt.find(b=>b.id===d.dataset.batchOverrideFloor);f&&(f.matchedFloorId=d.value||null,A())})}),t.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Kt=[],A()}),t.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{La||(Kt=Kt.filter(f=>f.id!==d.dataset.removeBatchFile),A())}}),t.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(La||!s.scope.canEditDeployment||!e.upsertFloor)return;const d=Xt(xe);if(!Li(Kt,d).ready){pe="请逐张选择不同的目标楼层，或移除不需要的文件。",A();return}const f=[...Kt];La=!0,pe="",A();for(const b of f){const I=d.find(N=>N.id===b.matchedFloorId);try{if(!s.scope.allowedFloorIds.includes(I.id))throw new Error("当前账号无法更换该楼层图纸");const N=await bo(b.file,1800,.84);await e.upsertFloor({id:I.id,buildingId:I.buildingId,kind:I.kind,level:I.level,name:I.name,areaSqm:I.areaSqm,expectedPlanVersion:I.plan?.planVersion??0,planImageUrl:N}),Kt=Kt.filter(ne=>ne.id!==b.id),yn.push(`${b.file.name} → ${I.name}`),Ie?.floorId===I.id&&(Ie=null)}catch(N){b.error=Gt(N)}}La=!1,Kt.length?pe="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(nt=`已导入 ${yn.length} 张底图：${yn.join("、")}。`,Qe()),await At(),Aa||cs()}),t.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const f=ki.find(I=>I.key===d.dataset.applyZoneTpl),b=D.floors.find(I=>I.id===d.dataset.tplFloor);if(!(!f||!b))try{for(const I of f.items)await e.upsertZone?.({floorId:b.id,name:`${b.name} ${I.suffix}`,category:I.category});nt=`已按「${f.label}」模板为 ${b.name} 创建 ${f.items.length} 个功能区。`,await At()}catch(I){rt(I),A()}})}),t.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const f=d.currentTarget,b=f.dataset.attachDoc,I=f.files?.[0],N=D.floors.find(be=>be.id===b);if(!b||!I||!N||!e.attachFloorDoc)return;const ne=I.size>=1024*1024?`${(I.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(I.size/1024))} KB`;try{if(!I.size||I.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const be=await xi(I);await e.attachFloorDoc({floorId:b,name:I.name,category:Rr(I.name),boundScope:`${N.name} ｜ 工程资料`,planVersion:N.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:ne,fileUrl:be,mimeType:I.type||void 0}),nt=`已为 ${N.name} 关联文档「${I.name}」。`,await lt(),A()}catch(be){rt(be),A()}}),t.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const f=d.dataset.docCategory;if(!(!f||!e.updateFloorDocCategory))try{await e.updateFloorDocCategory(f,d.value),nt=`已更新资料分类为「${d.value}」。`,await lt(),A()}catch(b){rt(b),A()}})}),t.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.delDoc,b=Fe.find(I=>I.id===f);!f||!b||(Qe(),Tt={title:`移除工程资料「${b.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:f}},A())})}),t.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const f=Fe.find(I=>I.id===d.dataset.previewDoc);if(!f)return;let b=f.fileUrl;if(e.getFloorDocContent)try{if(b=(await e.getFloorDocContent(f.id)).fileUrl,!b||!/^data:[\w.+/-]*;base64,/i.test(b))throw new Error("附件内容不可用，请重新打开资料。");if(y!==f.floorId||!Fe.some(I=>I.id===f.id))return}catch(I){rt(I),A();return}if(b&&(f.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(f.name))){ca={title:f.name,imageUrl:b},A();return}if(b){const I=document.createElement("a");I.href=b,I.download=f.name,I.target="_blank",I.rel="noopener noreferrer",I.click(),nt=`已打开 / 下载工程附件「${f.name}」。`,A();return}nt=`「${f.name}」（${f.category} ｜ ${f.size} ｜ 更新于 ${f.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,A()})}),t.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const f=d.currentTarget.dataset.addZone,b=new FormData(d.currentTarget),I=String(b.get("zoneName")??"").trim(),N=String(b.get("zoneCat")??"office");if(I)try{await e.upsertZone?.({floorId:f,name:I,category:N}),nt=`已添加功能区「${I}」。`,await At()}catch(ne){rt(ne),A()}}),t.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const f=D.floors.find(I=>I.id===y),b=D.zones.find(I=>I.id===d.dataset.zoneListDraw&&I.floorId===y);!f||!b||!Oo(f).canWrite(b.id)||(u.open(f,b),A(),t.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),t.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{st=d.dataset.editZone??null,A()})}),t.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{st=null,A()}),t.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const f=d.currentTarget,b=new FormData(f),I=String(b.get("zName")??"").trim(),N=String(b.get("zCat")??"office");if(I)try{await e.upsertZone?.({id:f.dataset.saveEditZone,floorId:f.dataset.zoneFloor,name:I,category:N,expectedRevision:D.zones.find(ne=>ne.id===f.dataset.saveEditZone)?.revision??0}),st=null,nt=`已更新功能区「${I}」。`,await At()}catch(ne){rt(ne),A()}}),t.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.delZone,b=D.zones.find(I=>I.id===f);b&&gs(b)})}),t.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.openCopyZones??null;Qe(),$n=f,da=new Set,A()})}),t.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.copyPreset,b=Xt(xe).filter(I=>I.id!==$n);f==="empty"?da=new Set(b.filter(I=>I.kind==="above"&&D.zones.filter(N=>N.floorId===I.id).length===0).map(I=>I.id)):f==="above"?da=new Set(b.filter(I=>I.kind==="above").map(I=>I.id)):da.clear(),A()})}),t.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const f=d.dataset.copyTargetFloor;f&&(d.checked?da.add(f):da.delete(f),A())})}),t.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const f=d.currentTarget.dataset.confirmCopyZones,b=Array.from(da);if(!(!f||b.length===0))try{const I=await e.copyZonesToFloors?.(f,b)??0;Qe(),da.clear(),nt=`已将当前层功能区复用至 ${b.length} 个目标楼层（共新增 ${I} 个功能区）。`,await At()}catch(I){rt(I),A()}}),t.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.scrubberFloor;f&&(ea(f),await lt(),A(),t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),t.querySelector("[data-compact-search]")?.addEventListener("click",()=>{dt=!0,A(),t.querySelector("[data-dep-canvas-search]")?.focus()});const Re=t.querySelector("[data-dep-canvas-search]");Re?.addEventListener("focus",()=>{dt||(dt=!0,A(),t.querySelector("[data-dep-canvas-search]")?.focus())}),Re?.addEventListener("input",d=>{Me=d.currentTarget.value,dt=!0,A();const f=t.querySelector("[data-dep-canvas-search]");f&&(f.focus(),f.setSelectionRange(Me.length,Me.length))}),t.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{dt=!dt,A()}),t.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{dt=!1,A();const d=t.querySelector("[data-compact-search]");(d?.getClientRects().length?d:t.querySelector("[data-toggle-hud-pool]"))?.focus()}),t.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{Ce=d.dataset.devFilter??"all",A()})}),t.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{mt=d.dataset.brush??"device",A()})}),t.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.depZoom;f==="in"?qt=Math.min(2.6,Number((qt+.2).toFixed(2))):f==="out"?qt=Math.max(.6,Number((qt-.2).toFixed(2))):(qt=1,yt=0,Ut=0),Kn()})});const Se=t.querySelector('[data-role="dep-stage"]');if(Se&&!It){let d=!1,f=0,b=0,I=0,N=0;Se.addEventListener("pointerdown",be=>{be.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,f=be.clientX,b=be.clientY,I=yt,N=Ut,Se.classList.add("is-panning"),Se.setPointerCapture?.(be.pointerId))}),Se.addEventListener("pointermove",be=>{d&&(yt=I+(be.clientX-f),Ut=N+(be.clientY-b),Kn())});const ne=()=>{d&&(d=!1,Se.classList.remove("is-panning"))};Se.addEventListener("pointerup",ne),Se.addEventListener("pointercancel",ne),Se.addEventListener("wheel",be=>{be.preventDefault();const St=be.deltaY<0?.12:-.12;qt=Math.max(.6,Math.min(2.6,Number((qt+St).toFixed(2)))),Kn()},{passive:!1}),Se.addEventListener("dblclick",be=>{be.target?.closest("button")||(qt=1,yt=0,Ut=0,Kn())})}t.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",f=>{if(f.button!==0||It||mt!=="device"||!s.scope.canEditDeployment)return;const b=t.querySelector('[data-role="deploy-plan"]');if(!b)return;const I=d.dataset.dragPin,N=d.style.left,ne=d.style.top,be=f.clientX,St=f.clientY;let kt=!1,ht=.5,vt=.5;const Wt=Jt=>{const Oa=Math.hypot(Jt.clientX-be,Jt.clientY-St);if(!kt&&Oa<5)return;kt=!0,d.classList.add("is-dragging");const Qa=b.getBoundingClientRect();ht=Math.max(.02,Math.min(.98,(Jt.clientX-Qa.left)/Qa.width)),vt=Math.max(.02,Math.min(.98,(Jt.clientY-Qa.top)/Qa.height)),d.style.left=`${(ht*100).toFixed(2)}%`,d.style.top=`${(vt*100).toFixed(2)}%`},Yt=()=>{window.removeEventListener("pointermove",Wt),window.removeEventListener("pointerup",Ss),window.removeEventListener("pointercancel",ba),d.classList.remove("is-dragging")},ba=()=>{Yt(),d.style.left=N,d.style.top=ne},Ss=async()=>{if(Yt(),!kt)return;W=!0,window.setTimeout(()=>{W=!1},120);const Jt=te.find(Oa=>Oa.id===I);if(Jt){if(Jt.planPoint&&Math.abs(Jt.planPoint.x-ht)<.001&&Math.abs(Jt.planPoint.y-vt)<.001){d.style.left=N,d.style.top=ne;return}try{const Oa=D.floors.find(Qa=>Qa.id===y)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:Jt.id,floorId:y,planVersion:Oa,x:ht,y:vt,expectedVersion:Jt.version}),Dt(`已拖拽微调「${Jt.name}」坐标（硬件绑定与物理复核保持不变）。`),await lt(),A()}catch(Oa){d.style.left=N,d.style.top=ne,rt(Oa),A()}}};window.addEventListener("pointermove",Wt),window.addEventListener("pointerup",Ss),window.addEventListener("pointercancel",ba)})}),t.querySelector("[data-list-search]")?.addEventListener("input",d=>{Ca=d.currentTarget.value,A();const f=t.querySelector("[data-list-search]");f&&(f.focus(),f.setSelectionRange(Ca.length,Ca.length))}),t.querySelector("[data-list-filter]")?.addEventListener("change",d=>{Fa=d.currentTarget.value??"all",A()}),t.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{ra=d.currentTarget.value??"all",A()}),t.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Ca="",Fa="all",ra="all",A()}),t.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await At(),t.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),t.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.createDeploymentDevice)return;const f=new FormData(d.currentTarget),b=String(f.get("devName")??"").trim(),I=String(f.get("devPreset")??"sensor"),N=String(f.get("devZone")??"")||null,ne=as.find(be=>be.key===I)??as[0];if(!(!b||!y))try{const be=await e.createDeploymentDevice({projectId:oe,buildingId:xe,floorId:y,logicalZoneId:N,name:b,category:ne.category,defaultProxy:ne.defaultProxy,defaultRelay:ne.defaultRelay});Qe(),Ye=be.id,ft=!0,Ot="binding",_t=!1;const St=!!D.floors.find(kt=>kt.id===y)?.plan;It=h==="device_marking"&&St,!St&&h==="device_marking"&&(dt=!0),Dt(It?`已新增「${b}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${b}」（待入网 ｜ 未标记，${ne.hint}）。`),await lt(),Zt(te.find(kt=>kt.id===be.id)),A()}catch(be){pe=Gt(be),A()}}),t.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",f=>{if(f.stopPropagation(),W)return;Ye=d.dataset.pickDev??null,ft=!0,Ot="binding",_t=!1;const b=te.find(I=>I.id===Ye);Zt(b),A()})}),t.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",f=>{if(f.target?.closest("button"))return;Ye=d.dataset.openDevDrawer??null,ft=!0,Ot="binding",_t=!1;const b=te.find(I=>I.id===Ye);Zt(b),A()})}),t.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation(),To="more",Ye=d.dataset.openDevParams??null,ft=!0,Ot="params",_t=!1;const b=te.find(I=>I.id===Ye);Zt(b),A()})}),t.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async f=>{f.stopPropagation();const b=te.find(I=>I.id===d.dataset.quickVerifyDev);if(!(!b||!b.hardwareBinding))try{await e.updateDeviceHardwareBinding({deviceId:b.id,gatewayId:b.hardwareBinding.gatewayId,protocol:b.hardwareBinding.protocol,networkAddress:b.hardwareBinding.networkAddress,portOrChannel:b.hardwareBinding.portOrChannel,modbusUnitId:b.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:b.version}),nt=`已完成「${b.name}」现场物理安装一键复核。`,await lt(),Ye===b.id&&Zt(te.find(I=>I.id===b.id)),A()}catch(I){rt(I),A()}})}),t.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{_t=!_t,A()})}),t.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.updateDeploymentDevice)return;const f=d.currentTarget,b=f.dataset.saveDevMeta,I=new FormData(f),N=String(I.get("editDevName")??"").trim(),ne=String(I.get("editDevZone")??"")||null;if(N)try{await e.updateDeploymentDevice(b,{name:N,logicalZoneId:ne}),_t=!1,nt=`已更新设备基础信息「${N}」。`,await lt(),A()}catch(be){rt(be),A()}}),t.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const f=d.currentTarget.dataset.delDev,b=te.find(I=>I.id===f);!f||!b||(Qe(),Tt={title:`删除设备「${b.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:f}},A())}),t.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const f=d.currentTarget.dataset.openPlanSwapReview??y;Qe(),Vn=f,A()}),t.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const f=d.currentTarget.dataset.clearPlanAlert;if(!(!f||!e.clearPlanChangeAlert))try{const b=B[f];if(!b||f!==y)return;await e.clearPlanChangeAlert(f,{expectedPlanVersion:b.currentVersion,devices:te.filter(I=>I.floorId===f&&I.planPoint).map(I=>({deviceId:I.id,version:I.version})),lightMarkers:qe.filter(I=>I.floorId===f).map(({id:I,x:N,y:ne})=>({id:I,x:N,y:ne}))}),await lt(),delete B[f],Qe(),Dt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),A()}catch(b){rt(b),A()}}),t.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{Ot=d.dataset.drawerTab??"binding",A()})}),t.querySelector("[data-close-sel]")?.addEventListener("click",$s),t.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{h!=="device_marking"?(h="device_marking",It=!0):It=!It,A()})}),t.querySelectorAll("[data-binding-field]").forEach(d=>{const f=()=>{const b=te.find(N=>N.id===Ye);if(!b||((!gt||gt.deviceId!==b.id)&&Zt(b),!gt))return;const I=d.dataset.bindingField;if(I==="protocol"?gt.protocol=d.value:I==="gatewayId"?gt.gatewayId=d.value:I==="networkAddress"?gt.networkAddress=d.value:I==="portOrChannel"?gt.portOrChannel=d.value:I==="modbusUnitId"&&(gt.modbusUnitId=d.value),I==="protocol"){const N=t.querySelector("[data-modbus-unit]");N&&(N.hidden=!d.value.startsWith("modbus_"))}Pt.set(b.id,{draft:{...gt},version:Pt.get(b.id)?.version??b.version})};d.addEventListener("input",f),d.addEventListener("change",f)}),t.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=te.find(f=>f.id===Ye);d&&((!gt||gt.deviceId!==d.id)&&Zt(d),gt&&(gt.physicalInstalled=!gt.physicalInstalled,Pt.set(d.id,{draft:{...gt},version:Pt.get(d.id)?.version??d.version})),A())}),t.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation();const b=te.find(I=>I.id===d.dataset.pingDev);b&&Ja("identify",b.id,[b.id],b.floorId)})}),t.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!e.addLightMarker)return;const f=d.currentTarget.dataset.addLightMarker,b=qe.filter(I=>I.deviceId===f).length+1;try{await e.addLightMarker({deviceId:f,floorId:y,channel:`回路 ${b}`,label:`照明点位 ${b}`,x:Math.min(.86,.35+b*.1),y:.42}),mt="light_marker",Dt(`已新增「回路 ${b}」可视化灯点。`),await lt(),A()}catch(I){rt(I),A()}}),t.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!e.deleteLightMarker)return;const f=d.dataset.delLightMarker;if(f)try{await e.deleteLightMarker(f),await lt(),A()}catch(b){rt(b),A()}})}),t.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!e.updateMeshRole)return;const f=d.dataset.meshDev,b=d.dataset.toggleMeshRole,I=ae[f]??{proxy:!1,relay:!1,meshUuid:ji(y)};try{await e.updateMeshRole(f,y,{[b]:!I[b]}),Ie?.floorId===y&&(Ie=null),Dt(`已更新节点 ${b.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await lt(),A()}catch(N){rt(N),A()}})}),t.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(W)return;const f=te.find(ne=>ne.id===Ye),b=d.currentTarget.getBoundingClientRect(),I=Math.max(.02,Math.min(.98,(d.clientX-b.left)/b.width)),N=Math.max(.02,Math.min(.98,(d.clientY-b.top)/b.height));if(It&&f){try{const ne=D.floors.find(be=>be.id===y)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:f.id,floorId:y,planVersion:ne,x:I,y:N,expectedVersion:f.version}),It=!1,Dt(`已更新「${f.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await lt(),A()}catch(ne){rt(ne),A()}return}if(mt==="light_marker"&&f?.category==="lighting"&&s.scope.canEditDeployment&&e.addLightMarker){const ne=qe.filter(be=>be.deviceId===f.id).length+1;try{await e.addLightMarker({deviceId:f.id,floorId:y,channel:`回路 ${ne}`,label:`灯点 ${ne}`,x:Number(I.toFixed(4)),y:Number(N.toFixed(4))}),Dt(`已为「${f.name}」布置「回路 ${ne}」可视化灯点。`),await lt(),A()}catch(be){rt(be),A()}}}),t.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=Ye;d&&(Pt.delete(d),await lt(),Zt(te.find(f=>f.id===d)),A(),t.querySelector('[data-binding-field="networkAddress"]')?.focus())}),t.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const f=te.find(be=>be.id===Ye);if(!f)return;const b=new FormData(d.currentTarget),I=String(b.get("gatewayId")??"").trim(),N=String(b.get("networkAddress")??"").trim(),ne=String(b.get("portOrChannel")??"").trim();if(f.category!=="gateway"&&!I){Bt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",A();return}if(!N){Bt="请填写设备网络地址或通信主题后再保存硬件绑定。",A();return}try{await e.updateDeviceHardwareBinding({deviceId:f.id,gatewayId:f.category==="gateway"?f.id:I,protocol:String(b.get("protocol")),networkAddress:N,portOrChannel:ne,modbusUnitId:String(b.get("protocol")).startsWith("modbus_")&&b.get("modbusUnitId")?Number(b.get("modbusUnitId")):void 0,physicalInstalled:gt?.deviceId===f.id?gt.physicalInstalled:f.physicalInstalled,expectedVersion:Pt.get(f.id)?.version??f.version}),Pt.delete(f.id),Bt="",Ie?.floorId===y&&(Ie=null),Dt(`已保存「${f.name}」硬件绑定与物理复核状态。`),await lt(),Ye===f.id&&Zt(te.find(be=>be.id===f.id)),A()}catch(be){rt(be),A()}}),t.querySelector("[data-save-dev-params]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.saveDeviceParams)return;const f=d.currentTarget,b=f.dataset.saveDevParams,I=f.dataset.devCat??"sensor",N=new FormData(f),ne=X.get(b)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},be={...ne};I==="hvac"?(be.coolMinC=Number(N.get("coolMinC")??ne.coolMinC??22),be.heatMaxC=Number(N.get("heatMaxC")??ne.heatMaxC??26),be.unoccupiedDelayMin=Number(N.get("unoccupiedDelayMin")??ne.unoccupiedDelayMin??20),be.minCycleMin=Number(N.get("minCycleMin")??ne.minCycleMin??5)):I==="gateway"?(be.heartbeatSec=Number(N.get("heartbeatSec")??ne.heartbeatSec??30),be.offlineHoldMin=Number(N.get("offlineHoldMin")??ne.offlineHoldMin??120),be.cacheFlushSec=Number(N.get("cacheFlushSec")??ne.cacheFlushSec??60)):I==="meter"?(be.pollSec=Number(N.get("pollSec")??ne.pollSec??15),be.ctRatio=Number(N.get("ctRatio")??ne.ctRatio??1),be.demandWindowMin=Number(N.get("demandWindowMin")??ne.demandWindowMin??15)):(be.offDelayMin=Number(N.get("offDelayMin")??ne.offDelayMin),be.restoreMin=Number(N.get("restoreMin")??ne.restoreMin),be.luxOn=Number(N.get("luxOn")??ne.luxOn),be.luxOff=Number(N.get("luxOff")??ne.luxOff));try{await e.saveDeviceParams(b,y,be),Ie?.floorId===y&&(Ie=null),Dt("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await lt(),A()}catch(St){rt(St),A()}}),t.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=te.find(f=>f.id===Ye);d&&us(d)}),t.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation();const b=te.find(I=>I.id===d.dataset.fttDev);b&&us(b)})}),t.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void ms(y))}),t.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.floorFtt;f&&ms(f)})}),t.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Ie=null,A()}),t.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>Xi())}),t.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Ft)return;const d=te.filter(b=>ja(b)&&(b.category==="lighting"||b.category==="sensor")).map(b=>b.id),f=new Set([...Ft.draftMemberIds,...d]);Ft.draftMemberIds=Array.from(f),pe="",A()}),t.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.upsertDeviceGroup)return;const f=d.currentTarget,b=f.dataset.saveGroup||void 0,I=new FormData(f),N=String(I.get("gName")??"").trim(),ne=I.get("gTrack")??"mesh_auto",be=String(I.get("gType")??"灯光联动组"),St=Array.from(new Set(I.getAll("gMemberIds").map(ht=>String(ht)).filter(Boolean)));if(!N)return;const kt=St.map(ht=>te.find(vt=>vt.id===ht)).filter(ht=>!!(ht&&ht.category!=="gateway"));if(ne==="mesh_auto"&&be.includes("灯")&&!kt.some(ht=>ht.category==="lighting")){pe="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",A();return}if(kt.length===0){pe="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",A();return}try{await e.upsertDeviceGroup({id:b,track:ne,groupType:be,name:N,floorId:y,includesAdapter:ne==="mesh_auto",deviceIds:St}),Qe(),Dt(`${b?"已更新":"已新建"}${ne==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${N}」（${St.length} 台成员）。`),await lt(),A()}catch(ht){pe=Gt(ht),A()}}),t.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.delGroup,b=fe.find(I=>I.id===f);!f||!b||(Qe(),Tt={title:`删除设备分组「${b.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:f}},A())})}),t.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const f=fe.find(I=>I.id===d.dataset.testGroup);if(!f)return;const b=te.filter(I=>f.deviceIds.includes(I.id)&&I.category!=="gateway");b.length&&Ja("group_test",f.id,b.map(I=>I.id),y)})}),t.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Qi()),t.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{vn=[],A()}),t.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!e.syncEdgeGateway||!y){rt("当前未选中可同步的楼层或后端同步接口未就绪。"),A();return}const d=j.version,f=j.dirty;try{const b=await e.syncEdgeGateway(y);j=b,_[y]=b,!f&&b.version===d?Dt(`本层已是最新边缘基线 v${b.version}（无新增配置变更），已重新校验网关连通。`):(delete V[y],Ie?.floorId===y&&(Ie=null),Dt(`已将本层配置下发至边缘网关（基线 v${b.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),A()}catch(b){rt(b,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),A()}}),t.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{Pn=d.dataset.topoMode??"mesh",A()})}),t.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{xa=d.dataset.inventoryView==="topology"?"topology":"list",A(),t.querySelector(`[data-inventory-view="${xa}"]`)?.focus()}});const Ve=t.querySelector("[data-group-search]");Ve?.addEventListener("input",()=>{mn=Ve.value,A(),t.querySelector("[data-group-search]")?.focus()}),t.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{fn=d.dataset.selectGroup??null,A(),t.querySelector(`[data-select-group="${CSS.escape(fn??"")}"]`)?.focus()}}),t.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{To="binding",Ye=d.dataset.viewBinding??null,ft=!0,Ot="binding",Zt(te.find(f=>f.id===Ye)),A()}});async function bt(d,f){const b=[...me.values()].flat().find(ne=>ne.id===d);if(!b||!s.scope.allowedFloorIds.includes(b.floorId))return;const I=c,N=h;h=f,ea(b.floorId),await lt(),!(y!==b.floorId||!te.some(ne=>ne.id===d))&&(Ye=d,ft=!0,Ot="binding",De={nav:N,label:Cn[N].title,scope:I,deviceId:d},Zt(b),A(),t.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}t.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{bt(d.dataset.openScopedDevice,"device_list")}}),t.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(c.level!=="floor"){bt(d.dataset.topoJump,"device_marking");return}Ye=d.dataset.topoJump??null,ft=!0,Ot="binding",_t=!1,De={nav:h,label:Cn[h].title},h="device_marking";const f=te.find(b=>b.id===Ye);Zt(f),A()})}),t.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await qa(),A(),(t.querySelector("[data-retry-connections]")??t.querySelector("[data-conn-status-filter]"))?.focus()}),t.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{Vt=d.currentTarget.dataset.inspectConnection??null,la="attention",Qt="",A(),Vt&&t.querySelector(`[data-select-topo-conn="${CSS.escape(Vt)}"],[data-expand-conn="${CSS.escape(Vt)}"]`)?.focus()}),t.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),Et=!Et,zt=null,A()}),t.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",f=>{f.stopPropagation();const b=d.dataset.toggleConnRowMenu??null;zt=zt===b?null:b,Et=!1,A()})}),t.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{Vt=d.dataset.selectTopoConn??null,A()})}),t.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.connJumpDev??null,b=d.dataset.connJumpFloor??"",I=c;b&&ea(b),Ye=f,ft=!0,Ot="binding",De={nav:"connections",label:"系统接入",scope:I},h="device_list",await lt(),Zt(te.find(N=>N.id===f)),A()})}),t.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Et=!1,Qe(),Tt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:oe}},A()}),t.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{Da=d.dataset.connView??"list",A()})}),t.querySelector("[data-conn-search]")?.addEventListener("input",d=>{Qt=d.currentTarget.value,A();const f=t.querySelector("[data-conn-search]");f&&(f.focus(),f.setSelectionRange(Qt.length,Qt.length))}),t.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{la=d.currentTarget.value??"all",A()}),t.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const f=d.currentTarget.value,b=t.querySelector("[data-save-conn]"),I=new FormData(b);Ga={projectId:f,buildingId:"",floorId:"",name:String(I.get("cName")??""),protocol:String(I.get("cProto")??"bacnet_ip"),endpoint:String(I.get("cEndpoint")??"")},A(),t.querySelector("[data-conn-project]")?.focus()}),t.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const f=d.currentTarget.value,b=t.querySelector('[data-save-conn] select[name="cFloor"]');if(!b)return;if(!f){b.disabled=!0,b.innerHTML='<option value="">全项目不限楼层</option>';return}b.disabled=!1;const I=Xt(f);b.innerHTML=`<option value="">整栋 / 不限楼层</option>${I.map(N=>`<option value="${i(N.id)}">${i(N.name)}</option>`).join("")}`}),t.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.upsertConnection)return;const f=d.currentTarget,b=f.dataset.saveConn||void 0,I=new FormData(f),N=String(I.get("cName")??"").trim(),ne=String(I.get("cProto")??"bacnet_ip"),be=String(I.get("cEndpoint")??"").trim(),St=String(I.get("cBuilding")??"").trim(),kt=String(I.get("cFloor")??"").trim(),ht=Te.find(vt=>vt.id===b)?.projectId??String(I.get("cProject")??Ga?.projectId??"");if(Ga={projectId:ht,name:N,buildingId:St,floorId:kt,protocol:ne,endpoint:be},!N||!be||!D.projects.some(vt=>vt.id===ht)||St&&!D.buildings.some(vt=>vt.id===St&&vt.projectId===ht)||kt&&!D.floors.some(vt=>vt.id===kt&&vt.buildingId===St)){pe="请选择有效的项目和服务范围。",A();return}try{const vt=await e.upsertConnection({id:b,projectId:ht,buildingId:St,floorId:kt,name:N,protocol:ne,endpoint:be});Qe(),Bt="";const Wt=rn([vt],c,s.scope).length>0;if(nt=`已保存通道「${N}」。${go[vt.status]?.label??""}`,Wt)Qt="",la="all",Vt=vt.id;else{const Yt=[D.projects.find(ba=>ba.id===vt.projectId)?.name,D.buildings.find(ba=>ba.id===vt.buildingId)?.name,D.floors.find(ba=>ba.id===vt.floorId)?.name].filter(Boolean).join(" / ");nt+=` · 归属 ${Yt}，超出当前查看范围。`}await qa(),A(),Wt&&t.querySelector(`[data-expand-conn="${CSS.escape(vt.id)}"],[data-select-topo-conn="${CSS.escape(vt.id)}"]`)?.focus()}catch(vt){pe=Gt(vt),A(),t.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),t.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.delConn,b=Te.find(I=>I.id===f);!f||!b||(Qe(),zt=null,Tt={title:`删除接入通道「${b.name}」`,body:`删除后将停止对端点 ${b.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:f}},A())})}),t.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const f=d.dataset.expandConn??null;Vt=Vt===f?null:f,A()})}),t.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const f=Te.find(b=>b.id===d.dataset.pingConn);f&&Ja("connection_probe",f.id,[],f.floorId||void 0)})}),t.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.endpointVal??"",b=d.dataset.copyEndpoint??null;zt=null;try{await navigator.clipboard.writeText(f),gn=b,nt=`已复制接入端点：${f}`,A(),window.setTimeout(()=>{gn=null,A()},1600)}catch{}})}),t.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{de=d.dataset.accFilter??"all",A()})}),t.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.toggleDeferFloor,b=d.dataset.deferNext==="1";if(!(!f||!e.toggleFloorDeferred))try{const I=await e.toggleFloorDeferred(f,b);ue=new Set(I);const N=D.floors.find(ne=>ne.id===f)?.name??f;nt=b?`已将「${N}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${N}」恢复纳入本期交付范围。`,A()}catch(I){rt(I),A()}})}),t.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.openSnapshot,b=Z.find(N=>N.id===f);if(!f||!b)return;Qe();const I=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(f).catch(()=>null):null;if(I)Mt={batch:b,meta:I};else{const N=D.floors.find(ne=>ne.id===b.floorId)?.name??b.floorId;Mt={batch:b,meta:{batchId:b.id,floorId:b.floorId,floorName:N,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}A()})}),t.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.signOffDeliveryBatch||!s.scope.canReceiveDelivery)return;const f=d.currentTarget,b=f.dataset.signOffDelivery,I=new FormData(f),N=String(I.get("signRecipient")??"").trim(),ne=String(I.get("signNote")??"").trim();if(!N){pe="请填写接收方签收人姓名与部门后再确认签收。",A();return}try{const be=Mt?.meta;if(!be||be.batchId!==b||!be.configSignature||!Mt||!pn(na(),Mt.batch,be).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const St=await e.signOffDeliveryBatch(b,N,ne,be.configSignature);await ta();const kt=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(b).catch(()=>null):null;kt&&(Mt={batch:St,meta:kt}),pe="",Dt(`交付基线 ${St.versionTag} 已由「${N}」正式签收交付（状态：已交付）。`),A()}catch(be){pe=Gt(be),A()}}),t.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Ka=!Ka,pe="",A(),Ka&&t.querySelector("[data-reject-reason-input]")?.focus()}),t.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Ka=!1,In="",pe="",A()}),t.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{In=d.currentTarget.value}),t.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!e.rejectDeliveryBatch||!s.scope.canReceiveDelivery)return;const f=d.currentTarget,b=f.dataset.confirmRejectDelivery,I=String(new FormData(f).get("rejectReason")??"").trim();if(In=I,!I){pe="请填写具体退回整改原因后再确认退回。",A(),t.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!Mt||Mt.batch.id!==b||Mt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(f.inert)return;f.inert=!0;const N=Mt.batch,ne=Mt.meta?.configSignature;if(!ne)throw new Error("缺少冻结版本，请刷新交付记录。");const be=await e.rejectDeliveryBatch(b,I,ne);if(be.id!==N.id||be.floorId!==N.floorId||be.projectId!==N.projectId||be.versionTag!==N.versionTag||be.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(Mt?.batch.id!==b||!f.isConnected)return;await ta(),Qe(),Dt(`基线 ${be.versionTag} 已退回整改（原因：${I}）。`),A()}catch(N){pe=Gt(N),A()}}),t.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Mt&&tr(Mt.batch,Mt.meta)}),t.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{O=d.dataset.progressView==="history"?"history":"checks",A(),t.querySelector(`[data-progress-view="${O}"]`)?.focus({preventScroll:!0})}),t.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const f=d.dataset.matrixFloor,b=d.dataset.matrixNav??"device_marking",I=d.dataset.matrixOffline==="1",N=c;h=b,f&&ea(f),De={nav:"acceptance",label:"配置进度",scope:N,deviceId:d.dataset.matrixDevice,floorId:f},Ye=d.dataset.matrixDevice||null,ft=!!Ye,Ye&&(Ot="binding"),b==="project_config"&&(w=f?"floor":"overview"),b==="device_list"&&I&&(Fa="offline"),await lt(),A()})}),t.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async d=>{if(!e.saveDeliveryStageSnapshot)return;const f=d.currentTarget.dataset.submitStageSnapshot||Un;if(!f)return;const b=t.querySelector("[data-confirm-freeze]"),I=b?String(new FormData(b).get("freezeNote")??"").trim():"";try{const N=await e.saveDeliveryStageSnapshot(f,I||"阶段性施工留档");Qe(),Bt="",nt=`已保存阶段留档 ${N.versionTag}（已核验 ${N.verifiedCount}/${N.deviceCount} 台，状态：阶段留档）。`,await ta(),await lt(),A()}catch(N){pe=Gt(N),A()}}),t.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async d=>{d.preventDefault();const f=d.currentTarget,b=f.dataset.confirmFreeze||Un||y;if(!b)return;const I=new FormData(f),N=String(I.get("freezeNote")??"").trim();try{const ne=G[b];if(!ne||!un(na(),b).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const be=await e.freezeDeliveryBatch(b,N||"全层自检通过，正式交付冻结",ne);Qe(),Dt(`已生成正式交付冻结基线 ${be.versionTag}（核验 ${be.verifiedCount}/${be.deviceCount}），可在下方记录中执行「去签收」。`),await ta(),await lt(),A()}catch(ne){pe=Gt(ne),A()}})}return Y?await Zn(Y):await At(),Ee&&(Bt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",A()),()=>{Ge+=1,Hn+=1,Lo+=1,document.removeEventListener("keydown",qo),document.removeEventListener("click",Gn),Oe=Ko(),Ct?.abort(),Jn?.(),l.destroy()}}const Sl=new Set(["lighting","hvac","alarm_rules"]),ei={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},io=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Il(t){const e=new Set;for(const a of t.actions)a.command.startsWith("lighting")?e.add("照明"):a.command.startsWith("hvac")?e.add("暖通"):e.add("综合");return Array.from(e)}function El(t,e,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
    <div style="width:150px; display:flex; flex-direction:column; gap:3px;">
      <div style="position:relative; height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
        ${t<e?`<div style="position:absolute; left:${t/24*100}%; width:${(e-t)/24*100}%; top:0; bottom:0; border-radius:999px; background:${o};"></div>`:`
        <div style="position:absolute; left:${t/24*100}%; width:${(24-t)/24*100}%; top:0; bottom:0; border-radius:999px; background:${o};"></div>
        <div style="position:absolute; left:0; width:${e/24*100}%; top:0; bottom:0; border-radius:999px; background:${o};"></div>`}
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--pacom-text-muted);">
        <span>00</span><span>12</span><span>24</span>
      </div>
    </div>
  `}function ti(t,e){return t?e.startsWith("lighting.")&&t.category!=="lighting"?{ok:!1,error:`设备「${t.name}」不支持照明指令（${e}）。`}:e.startsWith("hvac.")&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」不支持暖通空调指令（${e}）。`}:t.category!=="lighting"&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Wi(t){return t?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:t?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function ro(t){const a=Wi(t)[0];return{deviceId:t?.id??"",command:a.value,targetValue:a.defaultVal}}function kl(t){return t.receipts.length?t.receipts.some(e=>e.status==="timeout"||e.status==="failed"||e.status==="rejected")?"timeout":t.receipts.every(e=>e.status==="verified_success")?"verified":"pending":"pending"}function jl(t,e){const a=e.trim();if(t==="lighting.power"){const n=a.toLowerCase();return n==="true"?{ok:!0,value:!0}:n==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(t==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const n=Number(a);return Number.isFinite(n)?n<0||n>100?{ok:!1,error:`照明调光目标值 ${n} 超出允许范围（0–100%）。`}:{ok:!0,value:n}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(t==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const n=Number(a);return Number.isFinite(n)?n<16||n>32?{ok:!1,error:`空调设定温度 ${n}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:n}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${t} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${t} 的目标值「${a}」无效。`}}function xl(t,e){const a=t.floors.find(s=>s.id===e);if(!a)return e;const o=t.buildings.find(s=>s.id===a.buildingId);return[(o?t.projects.find(s=>s.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function Hi(t,e){const a=t.floors.find(n=>n.id===e);return a?t.buildings.find(n=>n.id===a.buildingId)?.projectId??"":""}function ai(t,e){if(e.level==="floor"&&t.floors.some(s=>s.id===e.floorId)){const s=t.floors.find(p=>p.id===e.floorId),r=t.buildings.find(p=>p.id===s.buildingId);return{projectId:r?.projectId??"",scopeFloorIds:[s.id],defaultCreateFloorId:s.id,scopeLabel:[r?.name,s.name].filter(Boolean).join(" ")||s.name}}if(e.level==="building"&&t.buildings.some(s=>s.id===e.buildingId)){const s=t.buildings.find(l=>l.id===e.buildingId),r=t.floors.filter(l=>l.buildingId===s.id).map(l=>l.id);return{projectId:s.projectId,scopeFloorIds:r,defaultCreateFloorId:r[0]??"",scopeLabel:s.name}}if(e.level==="project"&&t.projects.some(s=>s.id===e.projectId)){const s=t.projects.find(p=>p.id===e.projectId),r=new Set(t.buildings.filter(p=>p.projectId===s.id).map(p=>p.id)),l=t.floors.filter(p=>r.has(p.buildingId)).map(p=>p.id);return{projectId:s.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:s.name}}const a=t.floors.map(s=>s.id),o=a[0]??"";return{projectId:o?Hi(t,o):t.projects[0]?.id??"",scopeFloorIds:a,defaultCreateFloorId:o,scopeLabel:t.projects.length>1?`全部项目（${t.projects.length}）`:t.projects[0]?.name??"当前范围"}}const lo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Cl(t,e,a){let o=Tn(),n=!1,s="";const r=await e.getSpatialTree(),l=Na(r,a.scope);let p=ai(l,o),u=p.projectId,m=p.scopeFloorIds,v=p.defaultCreateFloorId,k=p.scopeLabel,g=[],F=lo,h=[];const w=new Map;let c=[],S=0,x=!1,q=!1,K="",H="manual",Y="balanced",ie="all",U=null,ve="",D=!1,te="",me="",Ae=!1,Be=!1,qe="all",ae=null,le="",j="";const _=e.mode==="demo",X=new Set,fe=new Map;let Fe=0,Te="",Pe=_?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Z=_?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],se=_?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let G=[];function B(){return v?w.get(v)??[]:[]}function V(){return _?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${F.calendar.workdayStart} – ${F.calendar.workdayEnd}（节假日跳过）`,scope:`${k} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${k} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${F.calendar.nightGuardStart} – 次日 ${F.calendar.nightGuardEnd}`,scope:`${k} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let ue=[];function ge(he,ze){if(!he.batchId||he.floorId!==ze.floorId)throw new Error("场景回执范围不一致。");const Ze=[...ze.actions];for(const z of he.receipts){const ee=Ze.findIndex(Ee=>Ee.deviceId===z.deviceId&&Ee.command===z.command&&Ee.targetValue===z.targetValue);if(ee<0)throw new Error("场景回执的设备、指令或目标值不一致。");Ze.splice(ee,1)}const M=kl(he);return Ze.length&&M==="verified"?"pending":M}async function Ge(){const he=++S,ze=[...m],Ze=u;q=!0,c.forEach(re=>re()),c=[];let M=!1;const[z,ee,Ee]=await Promise.all([Promise.allSettled(ze.map(re=>e.listScenes(re))),Ze?e.getRuntimeSettings(Ze).catch(()=>(M=!0,lo)):Promise.resolve(lo),Promise.allSettled(ze.map(re=>e.getFloorDevices(re)))]);if(x||he!==S)return;X.clear();const oe=[];Ze&&(ee.projectId!==Ze||ee.rules.some(re=>re.projectId!==Ze))&&(M=!0),Fe=z.filter(re=>re.status==="rejected").length,M&&oe.push("项目策略读取失败");const xe=new Map;z.forEach((re,R)=>{const $=ze[R];re.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&Ee[R]?.status==="rejected"&&Fe++,re.status==="rejected"&&oe.push(`${l.floors.find(J=>J.id===$)?.name??$} 场景读取失败`);const L=Ee[R],T=new Set(Qo(L?.status==="fulfilled"?L.value:[],$,a.scope).map(J=>J.id));if(re.status==="fulfilled")for(const J of re.value)J.floorId!==$||a.scope.allowedZoneIds?.length&&!J.actions.every(ye=>T.has(ye.deviceId))||xe.has(J.id)||xe.set(J.id,J)}),g=Array.from(xe.values()),F=M?lo:ee,K=M?"":Ze,w.clear();const y=[];ze.forEach((re,R)=>{const $=Ee[R];$?.status!=="fulfilled"&&(X.add(re),oe.push(`${l.floors.find(T=>T.id===re)?.name??re} 设备读取失败`));const L=$?.status==="fulfilled"?Qo($.value,re,a.scope):[];w.set(re,L),y.push(...L)}),h=y,Te=oe.join("；"),(!v||!ze.includes(v))&&(v=ze[0]??"");const P=B();G=[ro(P[0])],ue=V(),q=!1;for(const re of ze){const R=e.subscribeFloorEvents(re,async $=>{if(x||he!==S||$.type!=="control.receipt.updated")return;const L=fe.get($.batchId);if(!L||L.scene.floorId!==re)return;const T=++L.revision;try{const J=await e.getControlBatch($.batchId);if(x||he!==S||T!==L.revision)return;if(J.batchId!==$.batchId)throw new Error("返回的回执批次不一致。");const ye=ge(J,L.scene),je=Z.find(Je=>Je.batchId===$.batchId);je&&(je.status=ye),U?.batchId===$.batchId&&(U=J)}catch(J){if(x||he!==S||T!==L.revision)return;j=J instanceof Error?J.message:"回执读取失败。"}W()});c.push(R)}}await Ge();function W(){const he=ve.trim().toLowerCase(),ze=he?g.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(he)):g,Ze=F.rules.filter($=>Sl.has($.category)),M=ie==="all"?Ze:ie==="cbm"?[]:Ze.filter($=>$.category===ie),z=ie==="all"||ie==="cbm",ee=qe==="issues"?Z.filter($=>$.status!=="verified"):Z,Ee=io.find($=>$.id===Y)??io[1],oe=a.scope.canControlDevices,xe=a.scope.canEditScenes,y=a.scope.canEditSettings,P=a.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");Rn(t,"scenes",{scrollContext:[H,o],body:`
          <div class="pacom-workspace-tools">
            ${jo({placement:"content",tree:l,session:a,scope:o,isOpen:n,searchKeyword:s})}
            <div class="pacom-workspace-actions">
              ${H==="rules"?y?P?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${_?`<button type="button" class="pacom-badge ${Pe.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${Pe.length>0?`人工覆盖中：${Pe.length} 台 ${ke("chevron-down",12)}`:`全部自动托管 ${ke("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Be?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Z.length}）</button>
              ${H==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${xe?"":"disabled"}>${D?"收起表单":"+ 新建场景"}</button>`:H==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Ae?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${Pe.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${ke("x",16)}</button>
              </div>
              ${Pe.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':Pe.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${i($.name)}</div>
                            <div class="pacom-row-sub">${i($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${i($.id)}" ${oe?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${Pe.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${oe?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${H==="manual"}" data-scene-tab="manual">快捷场景${Fe===0?`（${g.length}）`:Fe<m.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${H==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${H==="rules"}" data-scene-tab="rules">条件联动（${Ze.length+se.length}）</button>
          </nav>

        ${Be?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${ke("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${qe==="all"}" data-log-filter="all">全部（${Z.length}）</button>
                  <button class="pacom-tab" aria-selected="${qe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${ee.length} 条</span>
              </div>
              ${!_&&!ee.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${ee.map($=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${i($.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${i($.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${i($.action)} ｜ ${i($.at)}</span>
                      </div>
                      <span class="pacom-badge ${$.status==="verified"?"pacom-badge--online":$.status==="pending"?"pacom-badge--accent":$.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${$.status==="verified"?"回读确认":$.status==="pending"?"等待回读":$.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(le)}</span></div>`:""}
          ${Te?`<div class="pacom-alert-banner" role="status">${i(Te)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${j?`<div class="pacom-alert-banner">${i(j)}</div>`:""}

          ${H==="manual"?`
              ${U?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${i(U.batchId)}</span>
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
                            ${U.receipts.map($=>`
                                <tr>
                                  <td><code style="font-size:12px;">${i($.deviceId)}</code></td>
                                  <td>${i($.command)}</td>
                                  <td>${i(String($.targetValue))}${$.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${i($.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${$.status==="verified_success"?"pacom-badge--online":$.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${i($.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${D?(()=>{const $=B();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${q?"disabled":""}>
                                ${m.map(L=>`<option value="${i(L)}" ${L===v?"selected":""}>${i(xl(l,L))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${i(te)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${i(me)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${G.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${q||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':G.map((L,T)=>{const J=$.find(je=>je.id===L.deviceId)??$[0],ye=Wi(J);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${T}" data-draft-dev="${T}" aria-label="目标设备" ${q?"disabled":""}>
                                ${$.map(je=>`<option value="${i(je.id)}" ${je.id===L.deviceId?"selected":""}>${i(je.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${T}" data-draft-cmd="${T}" aria-label="执行指令" ${q?"disabled":""}>
                                ${ye.map(je=>`<option value="${je.value}" ${L.command===je.value?"selected":""}>${i(je.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${T}" data-draft-val="${T}" value="${i(L.targetValue)}" placeholder="目标值" aria-label="目标值" ${q?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${T}" ${G.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!xe||q||!v||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${i(ve)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Fe?"已读取的场景":`共 ${ze.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ze.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Fe?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ze.map($=>{const L=Il($),T=$.actions.slice(0,3).map(J=>{const ye=h.find(Je=>Je.id===J.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??J.deviceId,je=J.command==="lighting.dimming"?`亮度 ${J.targetValue}%`:J.command==="hvac.setpoint"?`设温 ${J.targetValue}°C`:J.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${i(ye)} → ${i(je)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${i($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${L.map(J=>`<span class="pacom-badge pacom-badge--accent">${i(J)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${i($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${T}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${i($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${i($.id)}" ${oe?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:H==="schedule_oss"?_?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Ee.title}</div>
                    <span class="pacom-kpi-delta">${Ee.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Ee.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${Ee.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${Pe.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${io.map($=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${Y===$.id}" data-oss-mode="${$.id}" ${oe?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${$.title}</strong>
                          <span class="pacom-badge ${Y===$.id?"pacom-badge--online":"pacom-badge--neutral"}">${Y===$.id?"当前生效":$.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${$.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${$.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${i(k)} 自动排程时间表</h2>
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
                          ${ue.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${i($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${i($.windowLabel)}</div>
                                </td>
                                <td>${El($.startHour,$.endHour,$.enabled)}</td>
                                <td><span class="pacom-row-sub">${i($.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${$.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${$.enabled}"
                                      aria-label="切换排程 ${i($.name)}"
                                      data-toggle-schedule="${i($.id)}"
                                      ${oe?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const L=$==="all"?"全部":ei[$]??$,T=$==="all"?Ze.length+se.length:$==="cbm"?se.length:Ze.filter(J=>J.category===$).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${ie===$}" data-rule-cat="${$}">
                              <span>${L}</span><span class="pacom-count-num">${T}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${M.map($=>{const L=ae===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${i(ei[$.category]??$.category)}</span>
                                  <span>${i($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${i($.summary)} ｜ 范围：${i($.scopeLabel)} ｜ 回执：${i($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${i($.id)}">${L?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${$.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${$.enabled?"true":"false"}"
                                  aria-label="切换 ${i($.name)}"
                                  data-toggle-strategy-rule="${i($.id)}"
                                  data-rule-ver="${$.version}"
                                  data-rule-next="${!$.enabled}"
                                  ${y?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${L?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${_?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${i($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${i($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${i($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${z?se.map($=>{const L=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${i($.name)}</span>
                                      <span class="pacom-badge ${L>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${L}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${L}%; background:${L>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${i($.equipment)} ｜ 上次重置：${i($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${i($.id)}" aria-label="切换 ${i($.name)}" ${y?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),xo(t,{onToggle:()=>{n=!n,W(),n&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:$=>{s=$,W();const L=t.querySelector("[data-global-space-search]");L&&(L.focus(),L.setSelectionRange($.length,$.length))},onPick:$=>{o=$,n=!1,p=ai(l,$),u=p.projectId,m=p.scopeFloorIds,v=p.defaultCreateFloorId,k=p.scopeLabel,U=null,_||(Z.length=0),fe.clear(),Te="",le="",j="",q=!0,W(),Ge().then(()=>W())}}),t.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{H=$.dataset.sceneTab??"manual",le="",W()})}),t.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{Ae=!Ae,W()})}),t.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{oe&&(Pe=[],le="已释放全部人工覆盖设备，自动节能策略已恢复托管。",W())}),t.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!oe)return;const L=$.dataset.releaseOne;Pe=Pe.filter(T=>T.id!==L),le="已恢复该设备的自动策略托管。",W()})}),t.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{Be=!Be,W()})}),t.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{qe=$.dataset.logFilter??"all",W()})}),t.querySelector("[data-close-batch]")?.addEventListener("click",()=>{U=null,W()}),t.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),t.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!oe)return;const L=$.dataset.ossMode;if(!L)return;Y=L;const T=io.find(J=>J.id===L);le=`已切换至「${T?.title??L}」模式（明日预测启动 ${T?.predictedStart??""}）。`,W()})}),t.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!oe)return;const L=$.dataset.toggleSchedule,T=ue.find(J=>J.id===L);T&&(T.enabled=!T.enabled,le=`排程「${T.name}」已${T.enabled?"恢复启用":"临时暂停"}。`,W())})}),t.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{ie=$.dataset.ruleCat??"all",W()})}),t.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.expandRule??null;ae=ae===L?null:L,W()})}),t.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!y)return;const L=se.find(T=>T.id===$.dataset.toggleCbm);L&&(L.enabled=!L.enabled,le=`工时维保规则「${L.name}」已${L.enabled?"启用":"停用"}。`,W())})}),t.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const L=u,T=S,J=$.dataset.toggleStrategyRule,ye=F.rules.find(je=>je.id===J&&je.projectId===L);if(!(!y||!ye||q||K!==L||o.level==="all-projects"&&l.projects.length!==1)){j="";try{if(await e.toggleRuntimeRule(ye.id,$.dataset.ruleNext==="true",ye.version),x||T!==S)return;const je=await e.getRuntimeSettings(L);if(x||T!==S)return;if(je.projectId!==L||je.rules.some(Je=>Je.projectId!==L))throw new Error("返回的规则范围与当前项目不一致。");F=je,le="条件联动规则已更新。"}catch(je){if(x||T!==S)return;j=je instanceof Error?je.message:String(je)}W()}})}),t.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!xe&&!D||(D=!D,W())})}),t.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const L=$.currentTarget.value;if(m.includes(L)){v=L;const T=B();G=[ro(T[0])],j="",W()}});const re=t.querySelector('[data-role="new-scene-form"]');re?.querySelector('input[name="name"]')?.addEventListener("input",$=>{te=$.currentTarget.value}),re?.querySelector('input[name="description"]')?.addEventListener("input",$=>{me=$.currentTarget.value}),t.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!xe||q)return;const $=B();G.push(ro($[0])),W()}),t.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!xe)return;const L=Number($.dataset.delDraftAction);G.length>1&&(G.splice(L,1),W())})}),t.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!xe)return;const L=G[Number($.dataset.draftDev)];if(!L)return;L.deviceId=$.value;const T=B().find(J=>J.id===$.value);if(T&&!ti(T,L.command).ok){const J=ro(T);L.command=J.command,L.targetValue=J.targetValue}W()})}),t.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!xe)return;const L=G[Number($.dataset.draftCmd)];L&&(L.command=$.value)})}),t.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!xe)return;const L=G[Number($.dataset.draftVal)];L&&(L.targetValue=$.value)})}),t.querySelector("[data-scene-search]")?.addEventListener("input",$=>{const L=$.currentTarget,T=L.selectionStart??L.value.length;ve=L.value,W();const J=t.querySelector("[data-scene-search]");J&&(J.focus(),J.setSelectionRange(T,T))}),t.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ge().then(W)),t.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!oe)return;j="";const L=g.find(J=>J.id===$.dataset.execScene),T=S;try{if(!L||q||X.has(L.floorId)||$.disabled)return;$.disabled=!0;const J=await e.executeScene(L.id);if(x||T!==S)return;const ye=ge(J,L);fe.set(J.batchId,{scene:L,revision:0}),U=J,L.lastExecutedAt=J.createdAt,Z.unshift({id:`cmd-${Date.now()}`,batchId:U.batchId,at:"刚刚",source:"快捷场景",device:L?.name??"快捷场景",action:`${U.receipts.length} 台设备联动下发`,status:ye}),W()}catch(J){if(x||T!==S)return;j=J instanceof Error?J.message:String(J),W()}})}),t.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!xe||q)return;const L=new FormData($.currentTarget);te=String(L.get("name")??te),me=String(L.get("description")??me),j="";const T=v,J=T?Hi(l,T):"";if(!J||!T||!m.includes(T)){j="当前无可用的已授权项目或楼层，无法创建场景。",W();return}const ye=B(),je=[];for(let Je=0;Je<G.length;Je++){const st=G[Je];if(!st.deviceId){j=`第 ${Je+1} 条动作未选择有效目标设备。`,W();return}const mt=ye.find(Ce=>Ce.id===st.deviceId);if(!mt||mt.floorId&&mt.floorId!==T){j=`第 ${Je+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,W();return}const Me=ti(mt,st.command);if(!Me.ok){j=`第 ${Je+1} 条动作指令与设备能力不匹配：${Me.error}`,W();return}const at=jl(st.command,st.targetValue);if(!at.ok){j=`第 ${Je+1} 条动作参数无效：${at.error}`,W();return}je.push({deviceId:st.deviceId,command:st.command,targetValue:at.value})}try{await e.createScene({projectId:J,floorId:T,name:te,description:me,actions:je}),te="",me="",await Ge(),D=!1,le=`快捷场景已保存（共绑定 ${je.length} 条联动动作）。`,W()}catch(Je){j=Je instanceof Error?Je.message:String(Je),W()}})}W();const Le=()=>{x||(x=!0,S+=1,c.forEach(he=>he()),c=[])};return window.addEventListener("hashchange",Le,{once:!0}),Le}const ni={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Dn(t,e){return t.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':t.map(a=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${i(a.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${a.version}</span>
            <span class="pacom-badge pacom-badge--accent">${i(a.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${i(a.summary)} ｜ 回执：${i(a.receiptSummary??"暂无回执")}</span>
        </div>
        <div class="pacom-setting-control">
          <span class="pacom-row-sub">${a.enabled?"已启用":"已停用"}</span>
          <button
            type="button"
            class="pacom-switch"
            role="switch"
            aria-checked="${a.enabled?"true":"false"}"
            aria-label="切换 ${i(a.name)}"
            data-toggle-rule="${i(a.id)}"
            data-rule-ver="${a.version}"
            data-rule-next="${!a.enabled}"
            ${e?"":"disabled"}
          >
            <span class="pacom-switch-thumb"></span>
          </button>
        </div>
      </div>`).join("")}async function Fl(t,e,a){let o="calendar",n=Tn(),s=!1,r="";const l=Na(await e.getSpatialTree(),a.scope);function p(le){return le.level!=="all-projects"&&l.projects.some(j=>j.id===le.projectId)?le.projectId:l.projects[0]?.id??""}function u(le=""){return{projectId:le,calendar:{projectId:le,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function m(le){const j=l.projects.find(Pe=>Pe.id===le)?.name??"当前项目",X=l.buildings.filter(Pe=>Pe.projectId===le)[0],fe=X?l.floors.find(Pe=>Pe.buildingId===X.id):void 0,Fe=X?`${j} / ${X.name}`:j,Te=X&&fe?`${X.name} ${fe.name}`:Fe;return[{id:"nr-1",groupName:"暖通运维组",scope:Fe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Te,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${j}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let v=p(n),k="",g=0,F=!1,h="",w=u(""),c=w.calendar.workdayStart,S=w.calendar.workdayEnd,x=!0,q=[];const K=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let H="flat";const Y=e.mode!=="demo",ie={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},U={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ve={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},D={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let te=m(v),me="",Ae="";async function Be(le,j=!0){const _=++g;if(v=le,k="",F=!!le,h="",q=[],me="",Ae="",te=m(le),!le){w=u(""),c=w.calendar.workdayStart,S=w.calendar.workdayEnd,F=!1,ae();return}j&&ae();try{const X=await e.getRuntimeSettings(le);if(_!==g||v!==le)return;w={...X,projectId:le,calendar:{...X.calendar,projectId:le}},k=le,c=w.calendar.workdayStart,S=w.calendar.workdayEnd,F=!1,ae()}catch(X){if(_!==g||v!==le)return;const fe=sa(X);k="",w=u(""),F=!1,h=fe.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${fe.detail}`,ae()}}function qe(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(j=>{const _=ni[j];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===j}" data-stab="${j}">
                  ${ke(_.icon,16)}
                  <span>${_.label}</span>
                </button>`}).join("")}
      </nav>
    `}function ae(){const le=!!v&&!F&&!h&&k===v&&w.projectId===v,j=a.scope.canEditSettings&&le,_=a.scope.activeOverrides.find(Z=>Z.module==="settings"&&Z.status==="active"),X=l.projects.find(Z=>Z.id===v)?.name??"当前项目",fe=le?w.rules.filter(Z=>Z.category==="weather_area"):[],Fe=le?w.rules.filter(Z=>Z.category==="metering_carbon"):[],Te=le?w.rules.filter(Z=>Z.category==="templates"):[],Pe=ni[o];Rn(t,"settings",{scrollContext:[o,v,n],menu:qe(),status:F?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?_?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Pe.label}</h2>
                <p class="pacom-unified-subtitle">${Pe.subtitle}</p>
              </div>
              ${jo({placement:"content",tree:l,session:a,scope:n,maxGranularity:"project",isOpen:s,searchKeyword:r})}
              ${_?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${_.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${i(_.approvedBy)} ｜ 到期自动收回：${i(_.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${i(_.reason)}</span>
                      </div>
                    </div>`:""}
              ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(me)}</span></div>`:""}
              ${h?`<div class="pacom-alert-banner">${i(h)}</div>`:""}
              ${Ae?`<div class="pacom-alert-banner">${i(Ae)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${le?`版本 v${w.calendar.version}`:F?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${i(c)}" aria-label="工作日上班时间" ${j?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${i(S)}" aria-label="工作日下班时间" ${j?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${i(w.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${i(w.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${Y?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${x?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${x}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${j?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${le?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${j?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Y?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${K.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${K.map(Z=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${i(Z.date)}</span><span class="pacom-badge pacom-badge--accent">${i(Z.mode)}</span></span>
                              <span class="pacom-setting-desc">${i(Z.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${i(Z.id)}" ${j?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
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

                  ${q.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${q.length} 条</span>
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
                                ${q.map(Z=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${i(Z.ruleName)}</div>
                                        ${Z.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${i(Z.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${i(Z.beforeWindow)}</td>
                                      <td><strong>${i(Z.afterWindow)}</strong></td>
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
                      </section>`:""}`:Y?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?Dn([...fe,...Fe],j):o==="guardrails"?Dn(Te,j):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!j||Y?"disabled":""}>
                              <option value="regional_station" ${ie.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ie.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${i(X)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${i(ie.billingArea)}" aria-label="计费面积" ${j?"":"disabled"} />
                          </div>
                        </div>
                        ${Dn(fe,j)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${H==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${H==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${H==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${i(ie.tariffYuan)}" aria-label="综合电价" ${j?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${i(ie.tariffPeak)}" aria-label="峰段电价" ${j?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${i(ie.tariffFlat)}" aria-label="平段电价" ${j?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${i(ie.tariffValley)}" aria-label="谷段电价" ${j?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${j?"":"disabled"}>
                              <option value="0.5271" ${ie.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ie.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Dn(Fe,j)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Y?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!j||Y?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${i(U.minTemp)}" aria-label="最低设定温度" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${i(U.maxTemp)}" aria-label="最高设定温度" ${j?"":"disabled"} />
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
                                <option value="2h" ${U.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${U.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${U.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${U.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${i(U.readbackTimeoutSec)}" aria-label="回读超时阈值" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Y?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!j||Y?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Dn(Te,j)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${i(D.dailyDigestTime)}" aria-label="每日简报发送时间" ${j?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${D.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${j?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${D.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${j?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${i(ve.delayMin)}" aria-label="自动派单延迟分钟数" ${j?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${j?"":"disabled"}>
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
                                <option value="暖通运维组" ${ve.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ve.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ve.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${j?"":"disabled"}>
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
                                ${te.map(Z=>`
                                    <tr>
                                      <td><strong>${i(Z.groupName)}</strong></td>
                                      <td>${i(Z.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${i(Z.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${i(Z.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Z.enabled}" data-toggle-nr="${i(Z.id)}" aria-label="切换 ${i(Z.groupName)} 通知规则" ${j?"":"disabled"}>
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
          </div>`}),xo(t,{onToggle:()=>{s=!s,ae(),s&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:Z=>{r=Z,ae();const se=t.querySelector("[data-global-space-search]");se&&(se.focus(),se.setSelectionRange(Z.length,Z.length))},onPick:Z=>{n=Z,s=!1;const se=p(Z);if(se!==v||!le){Be(se,!0);return}ae()}}),t.querySelectorAll("[data-stab]").forEach(Z=>{Z.addEventListener("click",()=>{o=Z.dataset.stab??"calendar",me="",Ae="",ae()})}),t.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!j||Y||(x=!x,me=`法定节假日自动跳过已${x?"开启":"关闭"}。`,ae())}),t.querySelector("[data-add-sd-form]")?.addEventListener("submit",Z=>{if(Z.preventDefault(),!j||Y)return;const se=new FormData(Z.currentTarget);K.push({id:`sd-${Date.now()}`,date:String(se.get("date")??""),label:String(se.get("label")??""),mode:String(se.get("mode")??"保持工作日工况")}),me="已添加特殊例外日期，当日自动覆盖默认节假日排程。",ae()}),t.querySelectorAll("[data-del-sd]").forEach(Z=>{Z.addEventListener("click",()=>{if(!j||Y)return;const se=K.findIndex(G=>G.id===Z.dataset.delSd);se>=0&&K.splice(se,1),ae()})}),t.querySelectorAll("[data-tariff-mode]").forEach(Z=>{Z.addEventListener("click",()=>{H=Z.dataset.tariffMode??"flat",ae()})}),t.querySelectorAll("[data-energy-field]").forEach(Z=>{Z.addEventListener("change",()=>{if(!j||Y)return;const se=Z.dataset.energyField;se&&(ie[se]=Z.value)})}),t.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!j||Y||(me=H==="flat"?`能耗计费与气象口径已保存（面积 ${ie.billingArea} m² ｜ 综合电价 ¥${ie.tariffYuan}/kWh ｜ 因子 ${ie.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ie.tariffPeak} / 平 ¥${ie.tariffFlat} / 谷 ¥${ie.tariffValley}）。`,ae())}),t.querySelectorAll("[data-guard-field]").forEach(Z=>{Z.addEventListener("change",()=>{if(!j||Y)return;const se=Z.dataset.guardField;se&&(U[se]=Z.value)})}),t.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!j||Y||(me=`控制保护参数已保存（温区 ${U.minTemp}–${U.maxTemp}°C ｜ 超时 ${U.readbackTimeoutSec}s）。`,ae())}),t.querySelectorAll("[data-auto-wo]").forEach(Z=>{Z.addEventListener("change",()=>{if(!j)return;const se=Z.dataset.autoWo;se&&(ve[se]=Z.value),me="超时自动派单配置已更新。",ae()})}),t.querySelectorAll("[data-toggle-autowo]").forEach(Z=>{Z.addEventListener("click",()=>{if(!j)return;const se=Z.dataset.toggleAutowo;se&&(ve[se]=!ve[se],me="自动派单保护策略已更新。",ae())})}),t.querySelector("[data-digest-time]")?.addEventListener("change",Z=>{j&&(D.dailyDigestTime=Z.currentTarget.value,me=`每日晨间简报发送时刻已更新为 ${D.dailyDigestTime}。`,ae())}),t.querySelectorAll("[data-notify-key]").forEach(Z=>{Z.addEventListener("click",()=>{if(!j)return;const se=Z.dataset.notifyKey;se&&(D[se]=!D[se],me="消息通知偏好已更新。",ae())})}),t.querySelectorAll("[data-toggle-nr]").forEach(Z=>{Z.addEventListener("click",()=>{if(!j)return;const se=te.find(G=>G.id===Z.dataset.toggleNr);se&&(se.enabled=!se.enabled,me=`工作组「${se.groupName}」的分流推送规则已${se.enabled?"启用":"停用"}。`,ae())})}),t.querySelector("[data-cal-start]")?.addEventListener("change",Z=>{j&&(c=Z.currentTarget.value)}),t.querySelector("[data-cal-end]")?.addEventListener("change",Z=>{j&&(S=Z.currentTarget.value)}),t.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!le||!v)return;const Z=g,se=v;Ae="";try{const G=await e.previewCalendarImpact(se,c,S);if(Z!==g||v!==se)return;q=G,ae()}catch(G){if(Z!==g||v!==se)return;Ae=G instanceof Error?G.message:String(G),ae()}}),t.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!j||!v||k!==v||w.projectId!==v)return;const Z=g,se=v,G=w.calendar.version;Ae="";try{const B=await e.saveWorkCalendar(se,c,S,G);if(Z!==g||v!==se)return;w={...w,calendar:{...B,projectId:se}},c=B.workdayStart,S=B.workdayEnd,me=`工作时间配置已保存至 v${B.version}（工作日 ${B.workdayStart}–${B.workdayEnd}）`,q=[],ae()}catch(B){if(Z!==g||v!==se)return;Ae=B instanceof Error?B.message:String(B),ae()}}),t.querySelectorAll("[data-toggle-rule]").forEach(Z=>{Z.addEventListener("click",async()=>{if(!j||!v||k!==v||w.projectId!==v)return;const se=Z.dataset.toggleRule,G=w.rules.find(ue=>ue.id===se);if(!G)return;const B=g,V=v;Ae="";try{if(await e.toggleRuntimeRule(se,Z.dataset.ruleNext==="true",G.version),B!==g||v!==V)return;const ue=await e.getRuntimeSettings(V);if(B!==g||v!==V)return;w={...ue,projectId:V,calendar:{...ue.calendar,projectId:V}},k=V,me="策略状态与版本回执已更新。",ae()}catch(ue){if(B!==g||v!==V)return;Ae=ue instanceof Error?ue.message:String(ue),ae()}})})}await Be(v,!1)}const oi="pacom.web.sidebar.collapsed",Dl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,si=[{id:"home",label:oa.home,icon:"building-2"},{id:"analysis",label:oa.analysis,icon:"chart-column"},{id:"alarms",label:oa.alarms,icon:"triangle-alert"},{id:"scenes",label:oa.scenes,icon:"sparkles"},{id:"settings",label:oa.settings,icon:"settings-2"},{id:"deployment",label:oa.deployment,icon:"network"}];function Yo(){const t=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(oa,t)?t:"home"}function $t(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Ln=new WeakMap;function Al(t){Ln.get(t)?.()}async function Ll(t,e,a,o,n,s){Ln.get(t)?.(),t.classList.remove("bare-login");const{adapter:r,clear:l}=Ir(e);let p=a,u=Yo(),m=et.persistent.getItem(oi)==="1";const v=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",k=window.matchMedia("(max-width: 850px)");let g=!1,F=!1,h=!1,w="",c=!1,S=!1,x=!1;function q(R){return p.orgId||p.orgName?[{id:p.orgId??"org-current",name:p.orgName??"当前机构",projectCount:R}]:R===0&&p.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:R}]}let K=r.listOrganizations?await r.listOrganizations().catch(()=>q(p.scope.allowedProjectIds.length)):q(p.scope.allowedProjectIds.length),H=r.getActiveOrganizationId?.()||K[0]?.id||"",Y="",ie=!1,U=null,ve=0,D={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function te(R){return p.scope.visibleModules.includes(R)}te(u)||(u="home",window.location.hash="#home");function me(){return K.find(R=>R.id===H)??K[0]??{id:p.orgId??"",name:p.orgName??"暂无机构信息",projectCount:0}}function Ae(R){if(r.mode==="demo"&&R.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const $=R.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${$t($)}</span>`}async function Be(R,$=qe){if(r.listOrganizations){const L=await r.listOrganizations().catch(()=>q(R??p.scope.allowedProjectIds.length));if($!==qe||S||x)return;K=L,H=r.getActiveOrganizationId?.()||K[0]?.id||""}else K=q(R??p.scope.allowedProjectIds.length),H=K[0]?.id??""}let qe=0,ae="loading",le=[],j=[],_=new Map;async function X(){if(S||x)return;const R=++qe;ae="loading";let $=!1;const L=T=>T.catch(()=>($=!0,[]));le=[],j=[],_=new Map,D={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const T=Na(await r.getSpatialTree(),p.scope);if(R!==qe)return;const J=new Map(T.projects.map(Ce=>[Ce.id,Ce.name])),ye=new Map(T.buildings.map(Ce=>[Ce.id,[J.get(Ce.projectId),Ce.name].join(" / ")]));j=[...T.projects.map(Ce=>({id:Ce.id,title:Ce.name,category:"项目",hash:"#home?project="+encodeURIComponent(Ce.id)})),...T.buildings.map(Ce=>({id:Ce.id,title:ye.get(Ce.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Ce.id)})),...T.floors.map(Ce=>({id:Ce.id,title:[ye.get(Ce.buildingId),Ce.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Ce.id)}))],Te(),await Be(T.projects.length,R);const je=[],Je=[],st=[],mt=[],Me=new Map,at=[];for(let Ce=0;Ce<T.floors.length;Ce+=6){if(R!==qe)return;await Promise.all(T.floors.slice(Ce,Ce+6).map(async dt=>{const[ft,Ot,Ye,gt]=await Promise.all([L(r.getFloorDevices(dt.id)),te("alarms")?L(r.listAlarms(dt.id)):[],te("alarms")?L(r.listWorkOrders(dt.id)):[],te("scenes")?L(r.listScenes(dt.id)):[]]),Pt=T.buildings.find(yt=>yt.id===dt.buildingId),_t=[T.projects.find(yt=>yt.id===Pt?.projectId)?.name,Pt?.name,dt.name].filter(Boolean).join(" / ");if(te("deployment")){const yt="#deployment?sec=floors&floor="+encodeURIComponent(dt.id);dt.plan&&at.push({id:dt.id,title:_t+" · 楼层图",category:"图纸",hash:yt});for(const Ut of r.listFloorDocs?await L(r.listFloorDocs(dt.id)):[])at.push({id:Ut.id,title:_t+" · "+Ut.name,category:Ut.category,hash:yt+"&tab=docs"})}for(const yt of ft)yt.floorId===dt.id&&(!p.scope.allowedZoneIds?.length||p.scope.allowedZoneIds.includes(yt.logicalZoneId??""))&&(je.push(yt),Me.set(yt.id,_t));const It=pi(dt.id,p.scope,ft,Ot,Ye);Je.push(...It.alarms),st.push(...It.orders);const qt=new Set(je.map(yt=>yt.id));mt.push(...gt.filter(yt=>yt.floorId===dt.id&&(!p.scope.allowedZoneIds?.length||yt.actions.every(Ut=>qt.has(Ut.deviceId)))))}))}if(R!==qe)return;le=at.sort((Ce,dt)=>Ce.title.localeCompare(dt.title,"zh-CN",{numeric:!0})),_=Me,D={devices:je,zones:T.zones,alarms:Je,workOrders:st,scenes:mt},ve=Je.filter(Ce=>Ce.status==="active").length,Ze()}catch{$=!0}finally{R===qe&&(ae=$?"partial":"ready",Te())}}function fe(){const R=si.filter(L=>te(L.id));let $=!1;return R.map(L=>`
        ${(L.id==="settings"||L.id==="deployment")&&!$?($=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${L.id}" data-route="${L.id}" aria-current="${u===L.id?"page":"false"}" aria-label="${L.label}" title="${L.label}">
          ${ke(L.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${L.label}</span>
          ${L.id==="alarms"&&ve>0?`<span class="pacom-nav-count" title="待处理告警 ${ve} 条">${ve}</span>`:""}
        </a>`).join("")}function Fe(){const R=Y.trim().toLowerCase(),$=si.filter(Me=>te(Me.id)),L=R?$.filter(Me=>Me.label.toLowerCase().includes(R)).slice(0,4):$,T=R?D.devices.filter(Me=>`${Me.name} ${Me.id} ${Me.category} ${_.get(Me.id)??""}`.toLowerCase().includes(R)).slice(0,5):D.devices.slice(0,3),J=R?D.zones.filter(Me=>Me.name.toLowerCase().includes(R)).slice(0,3):[],ye=te("alarms")?R?D.alarms.filter(Me=>`${Me.title} ${Me.message} ${Me.id}`.toLowerCase().includes(R)).slice(0,4):D.alarms.filter(Me=>Me.status==="active").slice(0,2):[],je=te("alarms")?R?D.workOrders.filter(Me=>`${Me.title} ${Me.id}`.toLowerCase().includes(R)).slice(0,3):[]:[],Je=te("scenes")?R?D.scenes.filter(Me=>`${Me.name} ${Me.description}`.toLowerCase().includes(R)).slice(0,3):[]:[],st=te("deployment")?R?le.filter(Me=>`${Me.title} ${Me.category}`.toLowerCase().includes(R)).slice(0,4):le.slice(0,2):[],mt=[];if(R){const Me=R.split(/\s+/),at=j.filter(Ce=>Me.every(dt=>Ce.title.toLowerCase().includes(dt))).slice(0,6);at.length&&mt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+at.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="${$t(Ce.hash)}"><span>${$t(Ce.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ce.category}</span></button>`).join(""))}return T.length&&mt.push(`<div class="pacom-search-group">${R?"设备（首页）":"常用设备直达"}</div>`+T.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Me.floorId)}&amp;device=${encodeURIComponent(Me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${$t(Me.name)}<small class="pacom-row-sub" style="display:block">${$t(_.get(Me.id)??"")}</small></span><span class="pacom-badge ${Me.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Me.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),J.length&&mt.push('<div class="pacom-search-group">功能区</div>'+J.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Me.floorId)}&amp;zone=${encodeURIComponent(Me.id)}"><span>${$t(Me.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ye.length&&mt.push(`<div class="pacom-search-group">${R?"告警":"待处理告警"}</div>`+ye.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${$t(Me.title)}</span><span class="pacom-badge pacom-badge--warning">${Me.status==="active"?"待处理":"已确认"}</span></button>`).join("")),je.length&&mt.push('<div class="pacom-search-group">运维工单</div>'+je.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${$t(Me.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Je.length&&mt.push('<div class="pacom-search-group">场景</div>'+Je.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${$t(Me.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),st.length&&mt.push('<div class="pacom-search-group">图纸与工程文档</div>'+st.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="${Me.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${$t(Me.title)}</span><span class="pacom-badge pacom-badge--neutral">${$t(Me.category)}</span></button>`).join("")),L.length&&mt.push('<div class="pacom-search-group">工作区</div>'+L.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Me.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${ke(Me.icon,14)}${$t(Me.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ae!=="ready"&&mt.push(`<div class="pacom-nav-empty" role="status">${ae==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),mt.length?mt.join(""):`<div class="pacom-nav-empty">未找到与「${$t(Y)}」匹配的设备、区域、告警、工单或图纸</div>`}function Te(){const R=t.querySelector('[data-role="cmd-body"]');if(!ie||!R)return;const $=document.activeElement,L=$&&R.contains($)?$.dataset.searchHash:void 0;R.innerHTML=Fe(),Pe(R),L&&(R.querySelector(`[data-search-hash="${CSS.escape(L)}"]`)??t.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Pe(R){R.querySelectorAll("[data-search-hash]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.searchHash||"#home";ie=!1,Y="",G(),g=!1,window.location.hash===L?(u=Yo(),Ee(!0)):window.location.hash=L})})}function Z(){ie=!1,G();const R=k.matches&&!g?"mobile-menu-btn":"open-cmd";(U?.isConnected?U:t.querySelector(`[data-role="${R}"]`))?.focus(),U=null}function se(){const R=document.activeElement;U=R instanceof HTMLElement&&R!==document.body?R:null,F=!1,M(),ie=!0,G()}function G(){if(t.querySelector('[data-role="cmd-scrim"]')?.remove(),!ie)return;const R=document.createElement("div");R.className="pacom-cmd-scrim",R.dataset.role="cmd-scrim",R.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${ke("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${$t(Y)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Fe()}
        </div>
      </div>
    `,t.appendChild(R),R.addEventListener("click",T=>{T.target===R&&Z()});const $=R.querySelector('[data-role="cmd-input"]'),L=R.querySelector('[data-role="cmd-body"]');L&&Pe(L),R.addEventListener("keydown",T=>{const J=Array.from(R.querySelectorAll("[data-search-hash]")),ye=J.indexOf(document.activeElement);if(J.length&&(T.key==="ArrowDown"||T.key==="ArrowUp"))T.preventDefault(),J[T.key==="ArrowDown"?(ye+1)%J.length:ye<=0?J.length-1:ye-1]?.focus();else if(T.key==="Tab"){const je=J.at(-1)??$;T.shiftKey&&document.activeElement===$?(T.preventDefault(),je?.focus()):!T.shiftKey&&document.activeElement===je&&(T.preventDefault(),$?.focus())}}),$?.focus(),$?.addEventListener("input",T=>{Y=T.currentTarget.value,Te()})}function B(){if(!F)return"";const R=p.displayName.slice(0,1)||"U",$=!!(r.createOrganization&&p.role==="org_admin");return`
      <div class="pacom-org-popover ${m?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${w?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${$t(w)}</div>`:""}
        ${K.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':K.map(L=>{const T=L.id===H;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${T}" data-pop-org="${$t(L.id)}" ${c?"disabled":""}>
                    ${Ae(L)}
                    <span class="pacom-pop-text">
                      <b>${$t(L.name)}</b>
                      <small>${L.projectCount>0?`${L.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${T?ke("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${$?h?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${ke("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${ke("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${$t(R)}</span>
          <span class="pacom-pop-text">
            <b>${$t(p.displayName)}</b>
            <small>${$t(p.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${ke("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let V=null,ue=0,ge=null;function Ge(){const R=t.querySelector(".pacom-skip-to-content");R&&(R.hidden=!ge);const $=k.matches&&ge?t.querySelector(".pacom-mobile-bar"):ge;s?.($)}function W(R){R.target instanceof HTMLElement&&(ge=R.target,Ge())}function Le(){ue++,ge=null,Ge(),V?.(),V=null}async function he(R){Le();const $=ue,L=new Proxy(r,{get(J,ye){const je=Reflect.get(J,ye);if(typeof je!="function")return je;const Je=()=>{if($!==ue)throw new DOMException("工作区已关闭","AbortError")};return(...st)=>{Je();const mt=je.apply(J,st);return mt instanceof Promise?mt.then(Me=>(Je(),Me)):mt}}}),T=J=>{$===ue?V=J??null:J?.()};te(u)||(u="home",window.location.hash="#home"),document.title=`${oa[u]} ｜ PACOM Station`;try{switch(u){case"home":T(await cr(R,L,p));return;case"analysis":await dr(R,L,p);return;case"alarms":await Dr(R,L,p);return;case"scenes":T(await Cl(R,L,p));return;case"settings":await Fl(R,L,p);return;case"deployment":T(await $l(R,L,p,me().name,J=>{$!==ue||x||S||(p=J,n?.(J),Ze(),X())}));return;case"account":await kr(R,L,p,J=>{$===ue&&(p=J,n?.(J),Ze(),M())},ze);return}}catch(J){if($===ue)throw J}}async function ze(){F=!1,g=!1,ie=!1,Is(),re();try{await r.logout()}finally{window.location.hash="#login",o()}}function Ze(){const R=t.querySelector('[data-role="nav-list"]');if(!R)return;const $=document.activeElement,L=$ instanceof HTMLElement&&R.contains($)?$.dataset.route:void 0;R.innerHTML=fe(),L&&R.querySelector(`[data-route="${CSS.escape(L)}"]`)?.focus({preventScroll:!0})}function M(){t.querySelector('[data-role="org-popover"]')?.remove();const R=t.querySelector('[data-role="org-menu-btn"]');if(R&&R.setAttribute("aria-expanded",String(F)),!F)return;const $=document.createElement("div");$.innerHTML=B().trim();const L=$.firstElementChild;L&&(t.appendChild(L),ee())}async function z(R){if(!r.switchOrganization||c)return;c=!0,w="";const $=Tn();let L=!1;S=!0,qe++,Le(),l(),F=!1,ie=!1,ve=0,le=[],j=[],_.clear(),D={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Is();const T=(ye,je=!1)=>{x||(t.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${$t(ye)}</p>${je?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,t.querySelector("[data-retry-session]")?.addEventListener("click",()=>void J()),t.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ze()))},J=async()=>{T("正在确认机构和访问范围…");try{const ye=await r.getSession();if(x)return;if(!ye){re(),window.location.hash="#login",o();return}if(L&&(ye.orgId??(r.mode==="demo"?r.getActiveOrganizationId?.():""))!==R)throw new Error("会话尚未确认目标机构，请重新读取。");const[je,Je]=await Promise.all([r.getSpatialTree(),r.listOrganizations?.()]);if(x)return;p=ye,n?.(ye),K=Je??q(je.projects.length),H=ye.orgId??r.getActiveOrganizationId?.()??"";const st=Na(je,ye.scope).projects;yo(st.length===1?{level:"project",projectId:st[0].id}:{level:"all-projects"}),S=!1,c=!1,g=!1,h=!1,u="home",history.replaceState(null,"","#home"),await Ee(!0),X()}catch(ye){T(ye instanceof Error?ye.message:"机构权限加载失败。",!0)}};T("正在切换机构…");try{await r.switchOrganization(R),L=!0,x||await J()}catch(ye){if(x)return;typeof ye=="object"&&ye!==null&&"status"in ye&&ye.status===403?(S=!1,c=!1,F=!0,w=ye instanceof Error?ye.message:"无权切换机构",yo($),await Ee(!0),X()):T(ye instanceof Error?ye.message:"未能确认机构切换结果。",!0)}}function ee(){t.querySelectorAll("[data-pop-org]").forEach(R=>{R.addEventListener("click",()=>{const $=R.dataset.popOrg;if($){if($===H){F=!1,w="",M();return}z($)}})}),t.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",R=>{R.stopPropagation(),w="",h=!h,M(),h&&t.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),t.querySelector("[data-create-org-form]")?.addEventListener("submit",async R=>{if(R.preventDefault(),!r.createOrganization||c)return;const $=new FormData(R.currentTarget),L=String($.get("orgName")??"").trim();if(!L)return;c=!0,w="",M();let T;try{T=await r.createOrganization(L)}catch(J){c=!1,w=J instanceof Error&&J.message.trim()?J.message.trim():"新建机构失败，请稍后重试。",M();return}c=!1,await z(T.id)}),t.querySelectorAll('[data-pop-act="go-account"]').forEach(R=>{R.addEventListener("click",()=>{F=!1,h=!1,g=!1,u="account",window.location.hash==="#account"?Ee(!0):window.location.hash="#account"})}),t.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ze()})}async function Ee(R){if(S||x)return;const $=t.querySelector('[data-role="main-stage"]');if(!R&&$){const T=t.querySelector(".pacom-nav-rail");T&&(T.classList.toggle("is-collapsed",m&&!k.matches),T.classList.toggle("is-mobile-open",g),T.inert=k.matches&&!g);const J=t.querySelector('[data-role="mobile-scrim"]');J&&J.classList.toggle("is-open",g),t.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),M();return}t.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${u}-content" hidden>跳至${u==="deployment"?"部署":oa[u]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${ke("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${oa[u]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${$t(p.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${m&&!k.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${k.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Dl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${m?"展开侧栏":"收起侧栏"}" aria-label="${m?"展开侧栏":"收起侧栏"}">
              ${ke("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${v}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${ke("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${v}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${fe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${u==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${F}" aria-label="${$t(me().name)}，机构与账户" title="${$t(me().name)} ｜ ${$t(p.displayName)}">
              ${Ae(me())}
              <span class="pacom-org-name">${$t(me().name)}</span>
              ${ke("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,t.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{m=!m,F=!1,et.persistent.setItem(oi,m?"1":"0");const T=t.querySelector(".pacom-nav-rail"),J=t.querySelector('[data-role="toggle-sidebar"]');T&&T.classList.toggle("is-collapsed",m),J&&(J.title=m?"展开侧栏":"收起侧栏",J.setAttribute("aria-label",J.title),J.innerHTML=ke("panel-left",16)),M()}),t.querySelector('[data-role="open-cmd"]')?.addEventListener("click",se),t.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,Ee(!1)}),t.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,F=!1,Ee(!1)}),t.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",T=>{T.stopPropagation(),F=!F,F||(w=""),M()}),t.querySelector('[data-role="nav-list"]')?.addEventListener("click",T=>{if(T.button!==0||T.ctrlKey||T.metaKey||T.shiftKey||T.altKey)return;const J=T.target instanceof Element?T.target.closest("a[data-route]"):null;J?.dataset.route===u&&(g&&J.hash!==window.location.hash||(T.preventDefault(),g&&(g=!1,Ee(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),t.querySelector(".pacom-skip-to-content")?.addEventListener("click",T=>{T.preventDefault(),g&&(g=!1,Ee(!1));const J=t.querySelector(".pacom-workspace-content");J&&(J.scrollTop=0,J.focus())}),M(),G();const L=t.querySelector('[data-role="main-stage"]');L&&await he(L)}const oe=R=>{const $=R.target;F&&!$?.closest('[data-role="org-popover"]')&&!$?.closest('[data-role="org-menu-btn"]')&&(F=!1,w="",M())},xe=R=>{if(R.isComposing||R.keyCode===229||S||x)return;const $=(R.metaKey||R.ctrlKey)&&R.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){$&&R.preventDefault();return}if($){R.preventDefault(),ie?Z():se();return}R.key==="Escape"&&(ie?(R.preventDefault(),R.stopImmediatePropagation(),Z()):F?(R.preventDefault(),R.stopImmediatePropagation(),F=!1,w="",M(),t.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(R.preventDefault(),R.stopImmediatePropagation(),g=!1,Ee(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},y=()=>{if(S||x)return;l(),u=Yo(),F=!1,g=!1,ie=!1,Ee(!0),X()},P=()=>{g=!1,Ge(),Ee(!1)};function re(){x=!0,qe++,Le(),l(),t.removeEventListener("pacom-workspace-header",W),document.removeEventListener("click",oe),document.removeEventListener("keydown",xe,!0),k.removeEventListener("change",P),window.removeEventListener("hashchange",y),Ln.get(t)===re&&Ln.delete(t)}Ln.set(t,re),t.addEventListener("pacom-workspace-header",W),document.addEventListener("click",oe),document.addEventListener("keydown",xe,!0),k.addEventListener("change",P),window.addEventListener("hashchange",y),await Ee(!0),X()}const fa=["password","sms"];function Jo(t){const e=pr(t);return e==="cn"||e==="phone"}const _n=new WeakMap;function ii(t){_n.get(t)?.()}function _l(t,e,a,o){_n.get(t)?.(),t.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let n=!1,s=!1,r=(o?.prefillAccount??"").trim(),l="",p=Jo(r)?r:"",u="",m=!1,v=(o?.notice??"").trim(),k={},g="",F=!1,h="",w=0,c=null,S=0,x=null,q=1,K="",H="",Y="",ie="",U=!1,ve=!1,D={},te="",me=0,Ae=null,Be=0,qe=null,ae=null,le=null,j=null,_=!1;const X=gi();function fe(y){if(y.key==="Escape"){if(X.isOpen()){y.preventDefault(),X.close(!0);return}x&&(y.preventDefault(),Ze())}}function Fe(y){const P=t.querySelector('[data-role="mode-seg"]'),re=P?.querySelector(".au-mode-indicator"),R=P?.querySelector('.au-mode-tab[aria-selected="true"]');!re||!R||(re.style.transition=y?"":"none",re.style.transform=`translateX(${R.offsetLeft}px)`,re.style.width=`${R.offsetWidth}px`,y||(re.offsetWidth,re.style.transition=""))}function Te(){Fe(!1)}function Pe(){w=0,c!==null&&(window.clearInterval(c),c=null)}function Z(){me=0,Ae!==null&&(window.clearInterval(Ae),Ae=null)}function se(){ae?.(),ae=null,le?.(),le=null}function G(){_=!0,j?.(),j=null,se(),X.destroy(),Pe(),Z(),document.removeEventListener("keydown",fe),window.removeEventListener("resize",Te),t.classList.remove("bare-login"),_n.get(t)===G&&_n.delete(t)}document.addEventListener("keydown",fe),window.addEventListener("resize",Te),_n.set(t,G);function B(y=60){Pe(),w=y,c=window.setInterval(()=>{w-=1,w<=0&&Pe();const P=t.querySelector('[data-act="send-sms"]');P&&(P.disabled=w>0,P.textContent=w>0?`${w} 秒后重发`:h?"重新获取":"获取验证码")},1e3)}function V(y=60){Z(),me=y,Ae=window.setInterval(()=>{me-=1,me<=0&&Z();const P=t.querySelector('[data-act="reset-resend"]');P&&(P.disabled=me>0||ve,P.textContent=me>0?`${me} 秒后重发`:"重新获取")},1e3)}function ue(y){v=y.trim();const P=t.querySelector('[data-role="login-notice"]');if(!v){P?.remove();return}if(P){const R=P.querySelector("span");R&&(R.textContent=v);return}const re=t.querySelector(".au-h1");re&&re.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${mo}<span>${i(v)}</span></div>`)}function ge(){const y=t.querySelector("#au-login-ferr");if(y)if(g){y.hidden=!1;const P=y.querySelector('[data-role="ferr-text"]');P&&(P.textContent=g)}else y.hidden=!0}function Ge(y){const P=t.querySelector(`.au-field[data-f="${y}"]`),re=t.querySelector(`#au-${y}`),R=t.querySelector(`#au-${y}-err`),$=k[y]??"";P?.classList.toggle("bad",!!$),re?.setAttribute("aria-invalid",$?"true":"false"),R&&(R.textContent=$)}function W(y,P){const re=y.querySelector(`.au-field[data-f="${P}"]`),R=y.querySelector(`#au-${P}`),$=y.querySelector(`#au-${P}-err`),L=D[P]??"";re?.classList.toggle("bad",!!L),R?.setAttribute("aria-invalid",L?"true":"false"),$&&($.textContent=L)}function Le(y){const P=y.querySelector("#au-rs-ferr");if(P)if(te){P.hidden=!1;const re=P.querySelector('[data-role="rs-ferr-text"]');re&&(re.textContent=te)}else P.hidden=!0}function he(){const y=t.querySelector('form[data-form="login"] fieldset'),P=t.querySelector('form[data-form="login"] button[type="submit"]');y&&(y.disabled=F),P&&(P.disabled=F,P.innerHTML=F?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function ze(y,P){X.close(!1),qe=P??(document.activeElement instanceof HTMLElement?document.activeElement:null),x=y,ee(),y==="reset"?t.querySelector(q===1?"#au-rs_id":"#au-rs_code")?.focus():t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ze(y=!0){if(!x)return;X.close(!1),x=null,Be+=1,ve=!1,Z(),se(),ee();const P=qe;qe=null,y&&P&&document.contains(P)&&P.focus({preventScroll:!0})}function M(y){const P=y?"au-account-scrim is-no-anim":"au-account-scrim";if(q===1){const R=K.trim().length>0&&!ve;return`
        <div class="${P}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${wo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${ve?"disabled":""}>
                  <div class="au-field ${D.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(K)}" aria-invalid="${D.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${i(D.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                    ${$a}
                    <span data-role="rs-ferr-text">${i(te)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${R?"":"disabled"}>
                ${ve?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${P}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${wo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${mo}<span>如该账户已注册，验证码已发送至 ${i(H)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${ve?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${ve?"disabled":""}>
                <div class="au-field ${D.rs_code?"bad":""}" data-f="rs_code">
                  <div class="au-lab">
                    <label for="au-rs_code">验证码</label>
                    <span>
                      <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-rs-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-rs-novcode-pop"><span>收不到验证码？</span></button>
                      <span id="au-rs-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                        <span class="ws-info-text">请确认邮箱或手机号码无误，并检查垃圾邮件或短信拦截记录；如仍未收到，请联系机构管理员或发送邮件至 support@pacom.cn。</span>
                      </span>
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Y)}" aria-invalid="${D.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${me>0||ve?"disabled":""}>
                      ${me>0?`${me} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${i(D.rs_code??"")}</p>
                </div>

                <div class="au-field ${D.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${nn("au-rs-pwd-info","设置新密码说明",es)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${U?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(ie)}" aria-invalid="${D.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${U?"隐藏密码":"显示密码"}">
                      ${U?Ea:Ia}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${i(D.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                  ${$a}
                  <span data-role="rs-ferr-text">${i(te)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${ve?"disabled":""}>
              ${ve?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function z(y){return x?x==="reset"?M(y):x==="contact"?Si():"":""}function ee(){const y=t.querySelector('[data-role="modal-host"]');if(!y)return;const P=y.childElementCount>0;if(se(),X.close(!1),y.innerHTML=z(P),!x)return;X.bind(y),ae=wi(y.querySelector(".au-account-dlg")),le=$i(y),y.querySelectorAll('[data-act="close-modal"]').forEach(T=>{T.addEventListener("click",()=>Ze())}),y.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",T=>{T.target===T.currentTarget&&Ze()});const re=y.querySelector("#au-rs_id"),R=y.querySelector('[data-role="reset-submit"]');re?.addEventListener("input",()=>{K=re.value,R&&(R.disabled=K.trim().length===0||ve),(D.rs_id||te)&&(delete D.rs_id,te="",W(y,"rs_id"),Le(y))}),y.querySelector("#au-reset-form")?.addEventListener("submit",async T=>{if(T.preventDefault(),ve)return;D={},te="";const J=Lt(re?.value??K);K=J;const ye=fo(J);if(ye){D.rs_id=ye,W(y,"rs_id"),re?.focus({preventScroll:!0});return}const je=++Be;ve=!0,ee();try{const Je=await e.sendVerificationCode({target:J,purpose:"reset"});if(_||x!=="reset"||je!==Be)return;ve=!1,H=Je.maskedTarget||Sa(J),Y="",ie="",D={},te="",q=2,V(Je.cooldownSeconds||60),ee(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Je){if(_||x!=="reset"||je!==Be)return;ve=!1,te=Je instanceof Error?Je.message:"暂时无法发送验证码，请稍后再试。",ee(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),y.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{ve||(Be+=1,Z(),q=1,Y="",ie="",D={},te="",ee(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const $=y.querySelector("#au-rs_code"),L=y.querySelector("#au-rs_pwd");$?.addEventListener("input",()=>{Y=$.value.replace(/\D/g,"").slice(0,6),$.value=Y,(D.rs_code||te)&&(delete D.rs_code,te="",W(y,"rs_code"),Le(y))}),L?.addEventListener("input",()=>{ie=L.value,(D.rs_pwd||te)&&(delete D.rs_pwd,te="",W(y,"rs_pwd"),Le(y))}),y.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",T=>{U=!U;const J=T.currentTarget;if(L){const ye=L.selectionStart,je=L.selectionEnd;L.type=U?"text":"password",L.focus({preventScroll:!0}),ye!==null&&je!==null&&L.setSelectionRange(ye,je)}J.setAttribute("aria-label",U?"隐藏密码":"显示密码"),J.innerHTML=U?Ea:Ia}),y.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(me>0||ve)return;const T=Lt(K),J=++Be,ye=y.querySelector('[data-act="reset-resend"]');ye&&(ye.disabled=!0,ye.textContent="发送中…"),te="",Le(y);try{const je=await e.sendVerificationCode({target:T,purpose:"reset"});if(_||x!=="reset"||q!==2||J!==Be)return;H=je.maskedTarget||Sa(T),V(je.cooldownSeconds||60),ye&&(ye.disabled=!0,ye.textContent=`${me} 秒后重发`),$?.focus({preventScroll:!0})}catch(je){if(_||x!=="reset"||q!==2||J!==Be)return;ye&&(ye.disabled=!1,ye.textContent="重新获取"),te=je instanceof Error?je.message:"暂时无法发送验证码，请稍后再试。",Le(y)}}),y.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async T=>{if(T.preventDefault(),ve)return;D={},te="",/^\d{6}$/.test(Y.trim())||(D.rs_code="请输入 6 位验证码");const J=Xo(ie);if(J&&(D.rs_pwd=J),W(y,"rs_code"),W(y,"rs_pwd"),Le(y),Object.keys(D).length>0){const je=Object.keys(D)[0];y.querySelector(`#au-${je}`)?.focus({preventScroll:!0});return}const ye=Lt(K);ve=!0,ee();try{if(await e.confirmPasswordReset({account:ye,verificationCode:Y.trim(),newPassword:ie}),_)return;Ze(!1),r=ye,l="",Jo(ye)&&(p=ye),g="",k={},n?oe("password",!1):(Ee(),ge()),ue("密码已重置，请使用新密码登录"),t.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(je){if(_||x!=="reset")return;ve=!1,te=je instanceof Error?je.message:"验证码不正确或已过期，请检查后重试。",ee(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function Ee(){X.close(!1);const y=`
      <span data-role="login-novcode-wrap" ${h?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,P=n?`
        <div class="au-field ${k.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(p)}" aria-invalid="${k.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${w>0?"disabled":""}>
              ${w>0?`${w} 秒后重发`:h?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${i(k.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${h?`验证码已发送至 ${i(h)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${k.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(r)}" aria-invalid="${k.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${i(k.id??"")}</p>
        </div>
      `,re=n?`
        <div class="au-field ${k.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${y}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(u)}" aria-invalid="${k.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${i(k.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${k.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${s?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(l)}" aria-invalid="${k.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${s?"隐藏密码":"显示密码"}">
              ${s?Ea:Ia}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${i(k.pwd??"")}</p>
        </div>
      `,R=t.querySelector('[data-role="fields-host"]');R&&(R.innerHTML=`${P}${re}`,xe(R))}function oe(y,P=!1){const re=y==="sms";n===re||F||(re&&!p.trim()&&Jo(r)?p=r.trim():!re&&!r.trim()&&p.trim()&&(r=p.trim()),n=re,k={},g="",t.querySelectorAll('[data-act="switch-mode"]').forEach(R=>{const $=R.dataset.mode===y;R.setAttribute("aria-selected",String($)),R.tabIndex=$?0:-1,$&&P&&R.focus({preventScroll:!0})}),Fe(!0),Ee(),ge(),P||(n?h?t.querySelector("#au-scode")?.focus({preventScroll:!0}):p.trim()?t.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):t.querySelector("#au-sphone")?.focus({preventScroll:!0}):t.querySelector(r.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function xe(y){X.bind(y);const P=y.querySelector("#au-id"),re=y.querySelector("#au-pwd"),R=y.querySelector("#au-sphone"),$=y.querySelector("#au-scode");P?.addEventListener("input",()=>{r=P.value,(k.id||g)&&(delete k.id,g="",Ge("id"),ge())}),re?.addEventListener("input",()=>{l=re.value,(k.pwd||g)&&(delete k.pwd,g="",Ge("pwd"),ge())}),R?.addEventListener("input",()=>{if(p=R.value,S+=1,h||w>0){h="",Pe();const L=y.querySelector("#au-sphone-hint");L&&(L.textContent="");const T=y.querySelector('[data-role="login-novcode-wrap"]');T&&(T.hidden=!0),X.close(!1);const J=y.querySelector('[data-act="send-sms"]');J&&(J.disabled=!1,J.textContent="获取验证码")}(k.sphone||g)&&(delete k.sphone,g="",Ge("sphone"),ge())}),$?.addEventListener("input",()=>{u=$.value.replace(/\D/g,"").slice(0,6),$.value=u,(k.scode||g)&&(delete k.scode,g="",Ge("scode"),ge())}),y.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",L=>{s=!s;const T=L.currentTarget,J=y.querySelector("#au-pwd");if(J){const ye=J.selectionStart,je=J.selectionEnd;J.type=s?"text":"password",J.focus({preventScroll:!0}),ye!==null&&je!==null&&J.setSelectionRange(ye,je)}T.setAttribute("aria-label",s?"隐藏密码":"显示密码"),T.innerHTML=s?Ea:Ia}),y.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const L=wa(p);if(L){k={...k,sphone:L},Ge("sphone"),y.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete k.sphone,Ge("sphone");const T=Lt(p),J=++S,ye=y.querySelector('[data-act="send-sms"]');ye&&(ye.disabled=!0,ye.textContent="发送中…");try{const je=await e.sendVerificationCode({target:T,purpose:"login"});if(_||J!==S||Lt(p)!==T)return;h=je.maskedTarget||Sa(T);const Je=y.querySelector("#au-sphone-hint");Je&&(Je.textContent=`验证码已发送至 ${h}`);const st=y.querySelector('[data-role="login-novcode-wrap"]');st&&(st.hidden=!1),B(je.cooldownSeconds||60),ye&&(ye.disabled=!0,ye.textContent=`${w} 秒后重发`),y.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(je){if(_||J!==S||Lt(p)!==T)return;ye&&(ye.disabled=!1,ye.textContent=h?"重新获取":"获取验证码"),g=je instanceof Error?je.message:"暂时无法发送验证码，请稍后再试。",ge()}}),y.querySelector('[data-act="open-reset"]')?.addEventListener("click",L=>{q=1,K=(n?p:r).trim(),H="",Y="",ie="",U=!1,ve=!1,D={},te="",Z(),ze("reset",L.currentTarget)})}t.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${bi}</div>
            <h1 class="au-h1">登录</h1>
            ${v?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${mo}<span>${i(v)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${$a}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary">
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register">注册</button>
              </p>
            </div>
          </main>
        </div>
        ${hi()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,t.querySelector('input[name="keep"]')?.addEventListener("change",y=>{m=y.currentTarget.checked}),t.querySelector('form[data-form="login"]')?.addEventListener("submit",async y=>{if(y.preventDefault(),!F){if(k={},g="",n){const P=wa(p);P&&(k.sphone=P),/^\d{6}$/.test(u.trim())||(k.scode="请输入 6 位验证码"),Ge("sphone"),Ge("scode")}else r.trim()||(k.id="请输入电子邮箱或手机号码"),l||(k.pwd="请输入密码"),Ge("id"),Ge("pwd");if(ge(),Object.keys(k).length>0){const P=Object.keys(k)[0];t.querySelector(`#au-${P}`)?.focus({preventScroll:!0});return}F=!0,he();try{const P=await e.login({method:n?"sms":"password",account:Lt(n?p:r),...n?{smsCode:u.trim()}:{password:l},rememberMe:m});if(_)return;G(),a(P)}catch(P){if(_)return;F=!1,g=P instanceof Error?P.message:n?"验证码不正确或已过期":"账户或密码不正确",he(),ge()}}}),t.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{o?.onOpenRegister?(G(),o.onOpenRegister()):window.location.hash="#register"}),t.querySelectorAll('[data-act="switch-mode"]').forEach(y=>{y.addEventListener("click",()=>{const P=y.dataset.mode;P&&oe(P,!1)}),y.addEventListener("keydown",P=>{const re=n?"sms":"password",R=fa.indexOf(re);P.key==="ArrowRight"?(P.preventDefault(),oe(fa[(R+1)%fa.length],!0)):P.key==="ArrowLeft"?(P.preventDefault(),oe(fa[(R-1+fa.length)%fa.length],!0)):P.key==="Home"?(P.preventDefault(),oe(fa[0],!0)):P.key==="End"&&(P.preventDefault(),oe(fa[fa.length-1],!0))})}),t.querySelector('[data-act="open-contact"]')?.addEventListener("click",y=>{ze("contact",y.currentTarget)}),Ee(),Fe(!1),j=yi(t),r.trim()&&t.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{_||Fe(!1)})}const va=["join","apply"],Ta=1e3,an=50,co=60,ri=110,qn=new WeakMap;function li(t){qn.get(t)?.()}function ql(t,e,a){qn.get(t)?.(),t.classList.add("bare-login");let o=!1,n=a.initialMode??"join",s=null,r=null,l=null,p=null,u=null,m=a.initialJoinReceipt??null,v=a.initialApplyReceipt??null,k="",g=!1,F=null;const h=(a.inviteToken??"").trim(),w=!!(a.isInviteRoute||h),c=a.currentSession??null;let S=!!(w&&h),x=null,q="",K="",H="",Y="",ie="",U=0,ve=null,D=0,te="",me=!1,Ae=!1,Be=Es(a.prefillCode??""),qe="",ae=!1,le=0,j="",_="",X="",fe="",Fe="",Te=!1,Pe=!1,Z="",se=0,G=null,B=0,V="",ue="",ge="",Ge="",W="",Le="",he="",ze="",Ze="",M=!1,z="",ee=0,Ee=null,oe=0,xe=null,y={},P="",re=!1;const R=gi();function $(O){if(O.key==="Escape"){if(R.isOpen()){O.preventDefault(),R.close(!0);return}s&&(O.preventDefault(),Ot())}}function L(O){const de=t.querySelector('[data-role="reg-seg"]'),Ie=de?.querySelector(".au-mode-indicator"),pe=de?.querySelector('.au-mode-tab[aria-selected="true"]');!Ie||!pe||(Ie.style.transition=O?"":"none",Ie.style.transform=`translateX(${pe.offsetLeft}px)`,Ie.style.width=`${pe.offsetWidth}px`,O||(Ie.offsetWidth,Ie.style.transition=""))}function T(){L(!1)}function J(){se=0,G!==null&&(window.clearInterval(G),G=null)}function ye(){ee=0,Ee!==null&&(window.clearInterval(Ee),Ee=null)}function je(){U=0,ve!==null&&(window.clearInterval(ve),ve=null)}function Je(){p?.(),p=null,u?.(),u=null}function st(){o=!0,F?.(),F=null,Je(),R.destroy(),J(),ye(),je(),xe!==null&&(window.clearTimeout(xe),xe=null),document.removeEventListener("keydown",$),window.removeEventListener("resize",T),t.classList.remove("bare-login"),qn.get(t)===st&&qn.delete(t)}document.addEventListener("keydown",$),window.addEventListener("resize",T),qn.set(t,st);function mt(O){J(),se=O,G=window.setInterval(()=>{se-=1,se<=0&&J();const de=t.querySelector('[data-act="jn-send-code"]');de&&(de.disabled=se>0,de.textContent=se>0?`${se} 秒后重发`:Z?"重新获取":"获取验证码")},1e3)}function Me(O){ye(),ee=O,Ee=window.setInterval(()=>{ee-=1,ee<=0&&ye();const de=t.querySelector('[data-act="ap-send-code"]');de&&(de.disabled=ee>0,de.textContent=ee>0?`${ee} 秒后重发`:z?"重新获取":"获取验证码")},1e3)}function at(){const O=t.querySelector("#au-reg-ferr");if(O)if(P){O.hidden=!1;const de=O.querySelector('[data-role="ferr-text"]');de&&(de.textContent=P)}else O.hidden=!0}function Ce(O){const de=t.querySelector(`.au-field[data-f="${O}"]`),Ie=t.querySelector(`#au-${O}`),pe=t.querySelector(`#au-${O}-err`),De=y[O]??"";de?.classList.toggle("bad",!!De),Ie?.setAttribute("aria-invalid",De?"true":"false"),pe&&(pe.textContent=De)}function dt(O,de){const Ie=t.querySelector("form[data-reg-form] fieldset"),pe=t.querySelector('form[data-reg-form] button[type="submit"]');Ie&&(Ie.disabled=re),pe&&(pe.disabled=re,pe.innerHTML=re?`<span class="au-spinner" aria-hidden="true"></span><span>${i(O)}</span>`:`<span>${i(de)}</span>`)}function ft(O,de){R.close(!1),r=de??(document.activeElement instanceof HTMLElement?document.activeElement:null),s=O,Pt(),t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ot(){if(!s)return;s=null,l=null,Je(),Pt();const O=r;r=null,O&&document.contains(O)&&O.focus({preventScroll:!0})}function Ye(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${wo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Xa?`<a class="au-consent-link" href="${i(Xa)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${i(Xa)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function gt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${wo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">撤回后本次申请将作废，你可以修改信息后重新提交。</p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="withdraw-confirm">确认撤回</button>
          </div>
        </section>
      </div>
    `}function Pt(){const O=t.querySelector('[data-role="modal-host"]');if(O){if(Je(),!s){O.innerHTML="";return}O.innerHTML=s==="contact"?Si():s==="withdraw_confirm"?gt():Ye(),p=wi(O.querySelector(".au-account-dlg")),u=$i(O),O.querySelectorAll('[data-act="close-modal"]').forEach(de=>{de.addEventListener("click",()=>Ot())}),O.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",de=>{de.target===de.currentTarget&&Ot()}),O.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const de=l;l=null,s=null,Je(),Pt(),de?.()}),O.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!m||!e.withdrawJoinApplication||g)){s=null,Je(),Pt(),g=!0,P="",Et();try{if(await e.withdrawJoinApplication(m.requestId,m.withdrawToken),o)return;g=!1,m=null,fe="",Z="",B+=1,J(),k="申请已撤回，修改信息并重新验证后即可再次提交。",Et()}catch(de){if(o)return;g=!1,P=de instanceof Error?de.message:"暂时无法撤回申请，请稍后再试。",Et()}}})}}function _t(O,de,Ie,pe){return`
      <div class="au-field au-consent-field ${y[pe]?"bad":""}" data-f="${pe}">
        <div class="au-check au-consent-row">
          <input id="${O}" type="checkbox" name="${de}" ${Ie?"checked":""} aria-invalid="${y[pe]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${O}">我已阅读并同意 PACOM </label>${Xa?`<a class="au-consent-link" href="${i(Xa)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${O}">和</label><a class="au-consent-link" href="${i(Xa)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${O}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${pe}-err" aria-live="polite">${i(y[pe]??"")}</p>
      </div>
    `}async function It(O){const de=O.replace(/\D/g,"");if(de.length!==9){qe="",ae=!1,qt();return}const Ie=++le;ae=!0,qe="",qt();try{const pe=await e.resolveInviteCode(de);if(o||Ie!==le)return;ae=!1,pe.valid&&pe.organizationName?(qe=pe.organizationName,delete y.jn_code):(qe="",y.jn_code=pe.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ce("jn_code"),qt()}catch(pe){if(o||Ie!==le)return;ae=!1,qe="",y.jn_code=pe instanceof Error?pe.message:"暂时无法核验邀请码，请稍后再试。",Ce("jn_code"),qt()}}function qt(){const O=t.querySelector('[data-role="jn-code-match"]'),de=t.querySelector('[data-role="jn-nocode-wrap"]');O&&(qe?(O.hidden=!1,O.innerHTML=`${xs}<span>目标机构：${i(qe)}</span>`):(O.hidden=!0,O.innerHTML="")),de&&(de.hidden=!!qe)}function yt(){const O=`
      <span data-role="jn-nocode-wrap" ${qe?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,de=`
      <span data-role="jn-novcode-wrap" ${Z?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${k?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${mo}<span>${i(k)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${re?"disabled":""}>
          <div class="au-field ${y.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${O}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Be)}" aria-invalid="${y.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${qe?"":"hidden"}>
              ${qe?`${xs}<span>目标机构：${i(qe)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${i(y.jn_code??"")}</p>
          </div>

          <div class="au-field ${y.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${i(j)}" aria-invalid="${y.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${i(y.jn_name??"")}</p>
          </div>

          <div class="au-field ${y.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${i(_)}" aria-invalid="${y.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${i(y.jn_dept??"")}</p>
          </div>

          <div class="au-field ${y.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(X)}" aria-invalid="${y.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${se>0?"disabled":""}>
                ${se>0?`${se} 秒后重发`:Z?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${i(y.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${Z?`验证码已发送至 ${i(Z)}`:""}</p>
          </div>

          <div class="au-field ${y.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${de}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(fe)}" aria-invalid="${y.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${i(y.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${y.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${nn("au-jn-pwd-info","设置密码说明",es)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Te?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Fe)}" aria-invalid="${y.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Te?"隐藏密码":"显示密码"}">
                ${Te?Ea:Ia}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${i(y.jn_pwd??"")}</p>
          </div>

          ${_t("au-jn_consent","jn_consent",Pe,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
            ${$a}
            <span data-role="ferr-text">${i(P)}</span>
          </div>

          <button type="submit" class="au-primary" ${re?"disabled":""}>
            ${re?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Ut(){const O=Cs(ue),de=pa(Ze),Ie=de>=Ta*.8?`${de} / ${Ta}`:"",pe=`
      <span data-role="ap-novcode-wrap" ${z?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${re?"disabled":""}>
          <div class="au-field ${y.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${nn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${i(V)}" aria-invalid="${y.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${i(y.ap_org??"")}</p>
          </div>

          <div class="au-field ${y.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${ue?"":"is-placeholder"}" aria-label="省份" aria-invalid="${y.ap_region?"true":"false"}">
                  <option value="" ${ue?"":"selected"}>省份</option>
                  ${mr.map(([De])=>`<option value="${i(De)}" ${ue===De?"selected":""}>${i(De)}</option>`).join("")}
                </select>
                ${Fs}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ge?"":"is-placeholder"}" aria-label="城市" ${ue?"":"disabled"} aria-invalid="${y.ap_region?"true":"false"}">
                  <option value="" ${ge?"":"selected"}>城市</option>
                  ${O.map(De=>`<option value="${i(De)}" ${ge===De?"selected":""}>${i(De)}</option>`).join("")}
                </select>
                ${Fs}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${i(y.ap_region??"")}</p>
          </div>

          <div class="au-field ${y.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${i(Ge)}" aria-invalid="${y.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${i(y.ap_name??"")}</p>
          </div>

          <div class="au-field ${y.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${i(W)}" aria-invalid="${y.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${i(y.ap_dept??"")}</p>
          </div>

          <div class="au-field ${y.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${nn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Le)}" aria-invalid="${y.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${i(y.ap_email??"")}</p>
          </div>

          <div class="au-field ${y.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(he)}" aria-invalid="${y.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${ee>0?"disabled":""}>
                ${ee>0?`${ee} 秒后重发`:z?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${i(y.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${z?`验证码已发送至 ${i(z)}`:""}</p>
          </div>

          <div class="au-field ${y.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${pe}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(ze)}" aria-invalid="${y.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${i(y.ap_sms??"")}</p>
          </div>

          <div class="au-field ${y.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${y.ap_overview?"true":"false"}">${i(Ze)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${i(y.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${Ie?"":"hidden"}>${i(Ie)}</p>
          </div>

          ${_t("au-ap_consent","ap_consent",M,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
            ${$a}
            <span data-role="ferr-text">${i(P)}</span>
          </div>

          <button type="submit" class="au-primary" ${re?"disabled":""}>
            ${re?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function xa(){const O=fo(X);if(O){y.jn_account=O,Ce("jn_account"),t.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete y.jn_account,Ce("jn_account");const de=Lt(X),Ie=++B,pe=t.querySelector('[data-act="jn-send-code"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const De=await e.sendVerificationCode({target:de,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||Ie!==B||Lt(X)!==de)return;Z=De.maskedTarget||Sa(de);const pt=t.querySelector("#au-jn_account-hint");pt&&(pt.textContent=`验证码已发送至 ${Z}`);const ut=t.querySelector('[data-role="jn-novcode-wrap"]');ut&&(ut.hidden=!1),mt(De.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${se} 秒后重发`),t.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(De){if(o||Ie!==B||Lt(X)!==de)return;pe&&(pe.disabled=!1,pe.textContent=Z?"重新获取":"获取验证码"),P=De instanceof Error?De.message:"暂时无法发送验证码，请稍后再试。",at()}}async function mn(){const O=wa(he);if(O){y.ap_phone=O,Ce("ap_phone"),t.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete y.ap_phone,Ce("ap_phone");const de=Lt(he),Ie=++oe,pe=t.querySelector('[data-act="ap-send-code"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const De=await e.sendVerificationCode({target:de,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||Ie!==oe||Lt(he)!==de)return;z=De.maskedTarget||Sa(de);const pt=t.querySelector("#au-ap_phone-hint");pt&&(pt.textContent=`验证码已发送至 ${z}`);const ut=t.querySelector('[data-role="ap-novcode-wrap"]');ut&&(ut.hidden=!1),Me(De.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${ee} 秒后重发`),t.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(De){if(o||Ie!==oe||Lt(he)!==de)return;pe&&(pe.disabled=!1,pe.textContent=z?"重新获取":"获取验证码"),P=De instanceof Error?De.message:"暂时无法发送验证码，请稍后再试。",at()}}function fn(O){R.bind(O);const de=O.querySelector("#au-jn_code"),Ie=O.querySelector("#au-jn_name"),pe=O.querySelector("#au-jn_dept"),De=O.querySelector("#au-jn_account"),pt=O.querySelector("#au-jn_vcode"),ut=O.querySelector("#au-jn_pwd"),Ct=O.querySelector("#au-jn_consent");de?.addEventListener("input",()=>{Be=Es(de.value),de.value=Be,(y.jn_code||P)&&(delete y.jn_code,P="",Ce("jn_code"),at()),It(Be)}),Ie?.addEventListener("input",()=>{j=Ie.value,(y.jn_name||P)&&(delete y.jn_name,P="",Ce("jn_name"),at())}),pe?.addEventListener("input",()=>{_=pe.value,y.jn_dept&&(delete y.jn_dept,Ce("jn_dept"))}),De?.addEventListener("input",()=>{if(X=De.value,B+=1,Z||se>0){Z="",J();const ct=O.querySelector("#au-jn_account-hint");ct&&(ct.textContent="");const Oe=O.querySelector('[data-role="jn-novcode-wrap"]');Oe&&(Oe.hidden=!0),R.close(!1);const Ue=O.querySelector('[data-act="jn-send-code"]');Ue&&(Ue.disabled=!1,Ue.textContent="获取验证码")}(y.jn_account||P)&&(delete y.jn_account,P="",Ce("jn_account"),at())}),pt?.addEventListener("input",()=>{fe=pt.value.replace(/\D/g,"").slice(0,6),pt.value=fe,(y.jn_vcode||P)&&(delete y.jn_vcode,P="",Ce("jn_vcode"),at())}),ut?.addEventListener("input",()=>{Fe=ut.value,(y.jn_pwd||P)&&(delete y.jn_pwd,P="",Ce("jn_pwd"),at())}),Ct?.addEventListener("change",()=>{Pe=Ct.checked,Pe&&y.jn_consent&&(delete y.jn_consent,Ce("jn_consent"))}),O.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ct=>{Te=!Te;const Oe=ct.currentTarget;if(ut){const Ue=ut.selectionStart,tt=ut.selectionEnd;ut.type=Te?"text":"password",ut.focus({preventScroll:!0}),Ue!==null&&tt!==null&&ut.setSelectionRange(Ue,tt)}Oe.setAttribute("aria-label",Te?"隐藏密码":"显示密码"),Oe.innerHTML=Te?Ea:Ia}),O.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ct=>{const Oe=fo(X);if(Oe){y.jn_account=Oe,Ce("jn_account"),De?.focus({preventScroll:!0});return}if(!Pe){l=()=>{Pe=!0,Ct&&(Ct.checked=!0),delete y.jn_consent,Ce("jn_consent"),xa()},ft("consent_ask",ct.currentTarget);return}xa()}),O.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ct=>{if(ct.preventDefault(),re)return;y={},P="",k&&(k="",O.querySelector('[data-role="jn-form-notice"]')?.remove());const Oe=Be.replace(/\D/g,"");if(Oe.length!==9)y.jn_code="请输入 9 位机构邀请码";else if(!qe){const We=++le;ae=!0;try{const it=await e.resolveInviteCode(Oe);if(o||We!==le)return;ae=!1,it.valid&&it.organizationName?(qe=it.organizationName,qt()):y.jn_code=it.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(it){if(o||We!==le)return;ae=!1,y.jn_code=it instanceof Error?it.message:"暂时无法核验邀请码，请稍后再试。"}}j.trim()?pa(j.trim())>an&&(y.jn_name=`姓名不超过 ${an} 个字`):y.jn_name="请输入姓名",pa(_.trim())>co&&(y.jn_dept=`部门 / 职务不超过 ${co} 个字`);const Ue=fo(X);Ue&&(y.jn_account=Ue),/^\d{6}$/.test(fe.trim())||(y.jn_vcode="请输入 6 位验证码");const tt=Xo(Fe);tt&&(y.jn_pwd=tt),Pe||(y.jn_consent="请阅读并同意隐私政策和使用条款");for(const We of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ce(We);if(at(),Object.keys(y).length>0){const We=Object.keys(y)[0];O.querySelector(`#au-${We}`)?.focus({preventScroll:!0});return}re=!0,dt("正在提交…","注册并申请加入");try{if(m=await e.registerAndJoin({inviteCode:Oe,displayName:j.trim(),departmentTitle:_.trim()||void 0,account:Lt(X),verificationCode:fe.trim(),password:Fe,consentAcceptedAt:new Date().toISOString()}),o)return;re=!1,Et()}catch(We){if(o)return;re=!1,P=We instanceof Error?We.message:"暂时无法提交申请，请稍后再试。",dt("正在提交…","注册并申请加入"),at()}})}function Ca(O){R.bind(O),fi(O);const de=O.querySelector("#au-ap_org"),Ie=O.querySelector("#au-ap_prov"),pe=O.querySelector("#au-ap_city"),De=O.querySelector("#au-ap_name"),pt=O.querySelector("#au-ap_dept"),ut=O.querySelector("#au-ap_email"),Ct=O.querySelector("#au-ap_phone"),ct=O.querySelector("#au-ap_sms"),Oe=O.querySelector("#au-ap_overview"),Ue=O.querySelector("#au-ap_overview-count"),tt=O.querySelector("#au-ap_consent");de?.addEventListener("input",()=>{V=de.value,(y.ap_org||P)&&(delete y.ap_org,P="",Ce("ap_org"),at())}),Ie?.addEventListener("change",()=>{ue=Ie.value,Ie.classList.toggle("is-placeholder",!ue);const We=Cs(ue);ge=We.length===1?We[0]:"",pe&&(pe.disabled=!ue,pe.innerHTML=`<option value="" ${ge?"":"selected"}>城市</option>`+We.map(it=>`<option value="${i(it)}" ${ge===it?"selected":""}>${i(it)}</option>`).join(""),pe.classList.toggle("is-placeholder",!ge)),ue&&ge&&y.ap_region&&(delete y.ap_region,Ce("ap_region"))}),pe?.addEventListener("change",()=>{ge=pe.value,pe.classList.toggle("is-placeholder",!ge),ue&&ge&&y.ap_region&&(delete y.ap_region,Ce("ap_region"))}),De?.addEventListener("input",()=>{Ge=De.value,(y.ap_name||P)&&(delete y.ap_name,P="",Ce("ap_name"),at())}),pt?.addEventListener("input",()=>{W=pt.value,y.ap_dept&&(delete y.ap_dept,Ce("ap_dept"))}),ut?.addEventListener("input",()=>{Le=ut.value,(y.ap_email||P)&&(delete y.ap_email,P="",Ce("ap_email"),at())}),Ct?.addEventListener("input",()=>{if(he=Ct.value,oe+=1,z||ee>0){z="",ye();const We=O.querySelector("#au-ap_phone-hint");We&&(We.textContent="");const it=O.querySelector('[data-role="ap-novcode-wrap"]');it&&(it.hidden=!0),R.close(!1);const xt=O.querySelector('[data-act="ap-send-code"]');xt&&(xt.disabled=!1,xt.textContent="获取验证码")}(y.ap_phone||P)&&(delete y.ap_phone,P="",Ce("ap_phone"),at())}),ct?.addEventListener("input",()=>{ze=ct.value.replace(/\D/g,"").slice(0,6),ct.value=ze,(y.ap_sms||P)&&(delete y.ap_sms,P="",Ce("ap_sms"),at())}),Oe?.addEventListener("input",()=>{Ze=Oe.value;const We=pa(Ze);Ue&&(We>=Ta*.8?(Ue.textContent=`${We} / ${Ta}`,Ue.hidden=!1):Ue.hidden=!0),y.ap_overview&&We<=Ta&&(delete y.ap_overview,Ce("ap_overview"))}),tt?.addEventListener("change",()=>{M=tt.checked,M&&y.ap_consent&&(delete y.ap_consent,Ce("ap_consent"))}),O.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",We=>{const it=wa(he);if(it){y.ap_phone=it,Ce("ap_phone"),Ct?.focus({preventScroll:!0});return}if(!M){l=()=>{M=!0,tt&&(tt.checked=!0),delete y.ap_consent,Ce("ap_consent"),mn()},ft("consent_ask",We.currentTarget);return}mn()}),O.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async We=>{if(We.preventDefault(),re)return;y={},P="",V.trim()?pa(V.trim())>ri&&(y.ap_org=`机构名称不超过 ${ri} 个字`):y.ap_org="请输入机构名称",(!ue||!ge)&&(y.ap_region="请选择所在地区"),Ge.trim()?pa(Ge.trim())>an&&(y.ap_name=`姓名不超过 ${an} 个字`):y.ap_name="请输入姓名",pa(W.trim())>co&&(y.ap_dept=`部门 / 职务不超过 ${co} 个字`),Xn(Le)||(y.ap_email="请输入有效的电子邮箱");const it=wa(he);it&&(y.ap_phone=it),/^\d{6}$/.test(ze.trim())||(y.ap_sms="请输入 6 位短信验证码"),pa(Ze)>Ta&&(y.ap_overview=`项目概况不超过 ${Ta} 个字`),M||(y.ap_consent="请阅读并同意隐私政策和使用条款");for(const xt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ce(xt);if(at(),Object.keys(y).length>0){const xt=Object.keys(y)[0],bn=xt==="ap_region"?ue?"au-ap_city":"au-ap_prov":`au-${xt}`;O.querySelector(`#${bn}`)?.focus({preventScroll:!0});return}re=!0,dt("正在提交…","提交开通申请");try{if(v=await e.submitOrgApplication({organizationName:V.trim(),province:ue,city:ge,contactName:Ge.trim(),departmentTitle:W.trim()||void 0,email:Lt(Le),phone:Lt(he),smsCode:ze.trim(),projectOverview:Ze.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;re=!1,Et()}catch(xt){if(o)return;re=!1,P=xt instanceof Error?xt.message:"暂时无法提交开通申请，请稍后再试。",dt("正在提交…","提交开通申请"),at()}})}function Fa(){R.close(!1);const O=t.querySelector('[data-role="reg-body-host"]');O&&(n==="join"?(O.innerHTML=yt(),fn(O)):(O.innerHTML=Ut(),Ca(O)))}function ra(O,de=!1){n===O||re||(n=O,y={},P="",k="",t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(Ie=>{const pe=Ie.dataset.tab===O;Ie.setAttribute("aria-selected",String(pe)),Ie.tabIndex=pe?0:-1,pe&&de&&Ie.focus({preventScroll:!0})}),L(!0),Fa(),t.querySelector(".au-left")?.scrollTo({top:0}))}function Pn(){if(v)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${i(v.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${i(v.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Bo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${i(v.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${i(v.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const O=m;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${i(O.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${i(O.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${i(O.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Bo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(O.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${i(O.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
          ${$a}
          <span data-role="ferr-text">${i(P)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${e.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function vn(O){je(),U=O,ve=window.setInterval(()=>{U-=1,U<=0&&je();const de=t.querySelector('[data-act="iv-send-sec"]');de&&(de.disabled=U>0,de.textContent=U>0?`${U} 秒后重发`:ie?"重新获取":"获取验证码")},1e3)}function Da(O){return O.requiredSecondaryChannel!==void 0?O.requiredSecondaryChannel:on(O.kind,O.role,O.targetChannel)}function Qt(O){return Lt(O).toLowerCase().replace(/[\s\-()]/g,"")}function la(O,de){if(!O)return!1;const Ie=Qt(de.targetValue);if(!Ie)return!1;const pe=de.targetChannel==="email"?O.email:O.phone;return!!pe&&Qt(pe)===Ie}async function Vt(O){const de=O==="phone"?wa(H):Xn(H)?"":"请输入有效的电子邮箱";if(de){y.iv_sec=de,Ce("iv_sec"),t.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete y.iv_sec,Ce("iv_sec");const Ie=Lt(H),pe=++D,De=t.querySelector('[data-act="iv-send-sec"]');De&&(De.disabled=!0,De.textContent="发送中…");try{const pt=await e.sendVerificationCode({target:Ie,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||pe!==D||Lt(H)!==Ie)return;ie=pt.maskedTarget||Sa(Ie);const ut=t.querySelector("#au-iv_sec-hint");ut&&(ut.textContent=`验证码已发送至 ${ie}`);const Ct=t.querySelector('[data-role="iv-novcode-wrap"]');Ct&&(Ct.hidden=!1),vn(pt.cooldownSeconds||60),De&&(De.disabled=!0,De.textContent=`${U} 秒后重发`),t.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(pt){if(o||pe!==D||Lt(H)!==Ie)return;De&&(De.disabled=!1,De.textContent=ie?"重新获取":"获取验证码"),P=pt instanceof Error?pt.message:"暂时无法发送验证码，请稍后再试。",at()}}function zt(){if(S)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(x&&x.status==="accepted"){const Ue=x.kind==="owner",tt=Ue?"机构已完成开通":"邀请已被接受",We=c?`该${Ue?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${i(x.organizationName)}</b>。`:`该${Ue?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${i(x.organizationName)}</b>。`;return{title:`${tt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${tt}</h1>
          <p class="au-lead">${We}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"进入工作区":"前往登录"}</span></button>
        `}}if(q||!x||x.status!=="pending"){const Ue=x?.kind==="owner",tt=x?.organizationName?i(x.organizationName):"",We=x?.inviterName?i(x.inviterName):"机构管理员";let it="邀请链接已失效",xt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return q?xt=i(q):x?.status==="expired"?(it=Ue?"开通链接已过期":"邀请链接已过期",xt=Ue?`开通${tt?`<b>${tt}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${tt?`<b>${tt}</b>的`:""}邀请链接已过期，请联系${We}重新发送。`):x?.status==="revoked"&&(it=Ue?"开通链接已撤销":"邀请已撤销",xt=Ue?`开通${tt?`<b>${tt}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${tt?`<b>${tt}</b>的`:""}邀请已被撤销，如需加入请联系${We}重新发送。`),{title:`${it} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${it}</h1>
          <p class="au-lead">${xt}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"返回工作区":"返回登录"}</span></button>
        `}}const O=x,de=O.kind==="owner",Ie=de?"开通机构":"加入机构",pe=O.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",De=O.targetChannel==="phone"?ks(O.targetValue):O.targetValue;if(c){if(la(c,O)){const it=de?`<b>${i(O.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${i(O.expiresAt)}</span>`:`${i(O.inviterName||"机构管理员")}邀请你以${i(O.roleLabel||"成员")}身份加入<b>${i(O.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${i(O.expiresAt)}</span>`;return{title:`${Ie} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${Ie}</h1>
            <p class="au-lead">${it}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(O.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${i(O.roleLabel||(de?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${i(c.displayName)} ｜ ${i(De)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
              ${$a}
              <span data-role="ferr-text">${i(P)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${re?"disabled":""}>
              ${re?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${de?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ue=Sa(O.targetValue),tt=c.email||(c.phone?ks(c.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${de?`该开通链接面向 <b>${i(Ue)}</b> 开通${i(O.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${i(Ue)}</b> 加入${i(O.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${i(c.displayName)}${tt?` ｜ ${i(tt)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${i(Ue)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(O.accountExists){const Ue=de?`<b>${i(O.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${i(O.expiresAt)}</span>`:`${i(O.inviterName||"机构管理员")}邀请你以${i(O.roleLabel||"成员")}身份加入<b>${i(O.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${i(O.expiresAt)}</span>`;return{title:`${Ie} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Ie}</h1>
          <p class="au-lead">${Ue}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(O.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${i(O.roleLabel||(de?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${i(De)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${de?"登录并开通":"登录并加入"}</span></button>
        `}}const pt=de?`<b>${i(O.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${i(O.expiresAt)}</span>`:`${i(O.inviterName||"机构管理员")}邀请你以${i(O.roleLabel||"成员")}身份加入<b>${i(O.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${i(O.expiresAt)}</span>`,ut=de?"完成开通":"注册并加入",Ct=Da(O),ct=de?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${js}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${O.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${i(De)}</span>
            </div>
            ${O.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${O.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${i(O.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${pe}</span>
            <span class="au-lab-status">${js}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${i(De)}</span>
          </div>
        </div>`,Oe=Ct?(()=>{const Ue=Ct==="phone",tt=Ue?"手机号码":"电子邮箱",We=Ue?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",it=Ue?"短信验证码":"邮件验证码",xt=Ue?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${y.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${tt}</label>
                  ${nn("au-iv-sec-info",`${tt}说明`,[We])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ue?"tel":"email"}" inputmode="${Ue?"tel":"email"}" autocomplete="${Ue?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(H)}" aria-invalid="${y.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${U>0?"disabled":""}>
                  ${U>0?`${U} 秒后重发`:ie?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${i(y.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ie?`验证码已发送至 ${i(ie)}`:""}</p>
            </div>

            <div class="au-field ${y.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${it}</label>
                <span data-role="iv-novcode-wrap" ${ie?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${xt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Y)}" aria-invalid="${y.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${i(y.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${Ie} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${Ie}</h1>
        <p class="au-lead">${pt}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${re?"disabled":""}>
            ${ct}

            <div class="au-field ${y.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${i(K)}" aria-invalid="${y.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${i(y.iv_name??"")}</p>
            </div>

            ${Oe}

            <div class="au-field ${y.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${nn("au-iv-pwd-info","设置密码说明",es)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${me?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(te)}" aria-invalid="${y.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${me?"隐藏密码":"显示密码"}">
                  ${me?Ea:Ia}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${i(y.iv_pwd??"")}</p>
            </div>

            ${_t("au-iv_consent","iv_consent",Ae,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
              ${$a}
              <span data-role="ferr-text">${i(P)}</span>
            </div>

            <button type="submit" class="au-primary" ${re?"disabled":""}>
              ${re?`<span class="au-spinner" aria-hidden="true"></span><span>${de?"正在开通…":"正在提交…"}</span>`:`<span>${ut}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function gn(){R.bind(t),t.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{st(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),t.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!x)return;const Oe=`#invite?token=${encodeURIComponent(x.token)}`,Ue=x.kind==="owner"?`登录后即可开通${x.organizationName}`:`登录后即可加入${x.organizationName}`;st(),a.onGoLoginForInvite?a.onGoLoginForInvite(x.targetValue,Ue,Oe):a.onBackToLogin()}),t.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!x)return;const Oe=`#invite?token=${encodeURIComponent(x.token)}`,tt=`请使用 ${Sa(x.targetValue)} 登录以${x.kind==="owner"?"开通机构":"接受邀请"}`;st(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(Oe,tt):a.onBackToLogin()}),t.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(re||!x)){re=!0,P="",Et();try{const Oe=await e.acceptInvitation({token:x.token});if(o)return;st(),a.onAuthenticated(Oe)}catch(Oe){if(o)return;re=!1,P=Oe instanceof Error?Oe.message:"暂时无法确认加入，请稍后再试。",Et()}}});const O=t.querySelector('form[data-reg-form="invite"]');if(!O||!x)return;const de=t.querySelector("#au-iv_name"),Ie=t.querySelector("#au-iv_sec"),pe=t.querySelector("#au-iv_seccode"),De=t.querySelector("#au-iv_pwd"),pt=t.querySelector("#au-iv_consent"),ut=x.kind==="owner",Ct=ut?"完成开通":"注册并加入",ct=Da(x);de?.addEventListener("input",()=>{K=de.value,(y.iv_name||P)&&(delete y.iv_name,P="",Ce("iv_name"),at())}),Ie?.addEventListener("input",()=>{if(H=Ie.value,D+=1,ie||U>0){ie="",je();const Oe=t.querySelector("#au-iv_sec-hint");Oe&&(Oe.textContent="");const Ue=t.querySelector('[data-role="iv-novcode-wrap"]');Ue&&(Ue.hidden=!0),R.close(!1);const tt=t.querySelector('[data-act="iv-send-sec"]');tt&&(tt.disabled=!1,tt.textContent="获取验证码")}(y.iv_sec||P)&&(delete y.iv_sec,P="",Ce("iv_sec"),at())}),pe?.addEventListener("input",()=>{Y=pe.value.replace(/\D/g,"").slice(0,6),pe.value=Y,(y.iv_seccode||P)&&(delete y.iv_seccode,P="",Ce("iv_seccode"),at())}),De?.addEventListener("input",()=>{te=De.value,(y.iv_pwd||P)&&(delete y.iv_pwd,P="",Ce("iv_pwd"),at())}),pt?.addEventListener("change",()=>{Ae=pt.checked,Ae&&y.iv_consent&&(delete y.iv_consent,Ce("iv_consent"))}),t.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",Oe=>{if(!ct)return;const Ue=ct==="phone"?wa(H):Xn(H)?"":"请输入有效的电子邮箱";if(Ue){y.iv_sec=Ue,Ce("iv_sec"),Ie?.focus({preventScroll:!0});return}if(!Ae){l=()=>{Ae=!0,pt&&(pt.checked=!0),delete y.iv_consent,Ce("iv_consent"),Vt(ct)},ft("consent_ask",Oe.currentTarget);return}Vt(ct)}),t.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",Oe=>{me=!me;const Ue=Oe.currentTarget;if(De){const tt=De.selectionStart,We=De.selectionEnd;De.type=me?"text":"password",De.focus({preventScroll:!0}),tt!==null&&We!==null&&De.setSelectionRange(tt,We)}Ue.setAttribute("aria-label",me?"隐藏密码":"显示密码"),Ue.innerHTML=me?Ea:Ia}),O.addEventListener("submit",async Oe=>{if(Oe.preventDefault(),re||!x)return;if(y={},P="",K.trim()?pa(K.trim())>an&&(y.iv_name=`姓名不超过 ${an} 个字`):y.iv_name="请输入姓名",ct){const We=ct==="phone"?wa(H):Xn(H)?"":"请输入有效的电子邮箱";We&&(y.iv_sec=We),/^\d{6}$/.test(Y.trim())||(y.iv_seccode=ct==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ue=Xo(te);Ue&&(y.iv_pwd=Ue),Ae||(y.iv_consent="请阅读并同意隐私政策和使用条款");const tt=ct?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const We of tt)Ce(We);if(at(),Object.keys(y).length>0){const We=Object.keys(y)[0];t.querySelector(`#au-${We}`)?.focus({preventScroll:!0});return}re=!0,dt(ut?"正在开通…":"正在提交…",Ct);try{const We=await e.acceptInvitation({token:x.token,displayName:K.trim(),password:te,consentAcceptedAt:new Date().toISOString(),...ct?{secondaryContact:Lt(H),secondaryVerificationCode:Y.trim()}:{}});if(o)return;st(),a.onAuthenticated(We)}catch(We){if(o)return;re=!1,P=We instanceof Error?We.message:"暂时无法完成激活，请稍后再试。",dt(ut?"正在开通…":"正在提交…",Ct),at()}})}function Et(){F?.(),F=null,R.close(!1);let O="";if(m||v){const de=Pn();document.title=de.title,O=de.bodyHtml}else if(w){const de=zt();document.title=de.title,O=de.bodyHtml}else document.title="注册 ｜ PACOM Station",O=`
        <h1 class="au-h1">注册</h1>
        <div class="au-mode-seg" role="tablist" aria-label="注册方式" data-role="reg-seg">
          <span class="au-mode-indicator" aria-hidden="true"></span>
          <button type="button" role="tab" aria-selected="${n==="join"}" tabindex="${n==="join"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="join">加入已有机构</button>
          <button type="button" role="tab" aria-selected="${n==="apply"}" tabindex="${n==="apply"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="apply">申请开通机构</button>
        </div>
        <div data-role="reg-body-host"></div>
        <div class="au-login-actions">
          <div class="au-login-divider" aria-hidden="true"></div>
          <p class="au-noacct">
            已有账户？<button type="button" class="au-inline" data-act="back-login">登录</button>
          </p>
        </div>
      `;t.innerHTML=`
      <div class="au au-split au-reg-shell">
        <section class="au-left">
          <div class="au-center">
            <main class="au-group">
              <div class="au-logo">${bi}</div>
              ${O}
            </main>
          </div>
          ${hi()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,t.querySelectorAll('[data-act="back-login"]').forEach(de=>{de.addEventListener("click",()=>{st(),a.onBackToLogin()})}),t.querySelectorAll('[data-act="open-contact"]').forEach(de=>{de.addEventListener("click",Ie=>{ft("contact",Ie.currentTarget)})}),t.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",de=>{!m||!e.withdrawJoinApplication||g||ft("withdraw_confirm",de.currentTarget)}),t.querySelectorAll('[data-act="copy-receipt"]').forEach(de=>{de.addEventListener("click",()=>{const Ie=de.dataset.copyVal??"";Ie&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(Ie).catch(()=>{}),de.classList.add("is-copied"),de.setAttribute("aria-label","已复制申请单号"),de.innerHTML=ur,xe!==null&&window.clearTimeout(xe),xe=window.setTimeout(()=>{xe=null,de.classList.remove("is-copied"),de.setAttribute("aria-label","复制申请单号"),de.innerHTML=Bo},1800))})}),!m&&!v&&!w?(t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(de=>{de.addEventListener("click",()=>{const Ie=de.dataset.tab;Ie&&ra(Ie,!1)}),de.addEventListener("keydown",Ie=>{const pe=va.indexOf(n);Ie.key==="ArrowRight"?(Ie.preventDefault(),ra(va[(pe+1)%va.length],!0)):Ie.key==="ArrowLeft"?(Ie.preventDefault(),ra(va[(pe-1+va.length)%va.length],!0)):Ie.key==="Home"?(Ie.preventDefault(),ra(va[0],!0)):Ie.key==="End"&&(Ie.preventDefault(),ra(va[va.length-1],!0))})}),Fa(),L(!1),document.fonts?.ready.then(()=>{o||L(!1)})):w&&!S&&gn(),F=yi(t)}Et(),w&&h&&!m&&!v?(async()=>{try{const O=await e.getInvitationPreview(h);if(o)return;if(x=O,K=O.prefillName??"",S=!1,Et(),!c&&O.status==="pending"&&!O.accountExists){const de=Da(O),Ie=K.trim()?de?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";t.querySelector(Ie)?.focus({preventScroll:!0})}}catch(O){if(o)return;S=!1,q=O instanceof Error?O.message:"暂时无法读取邀请信息，请稍后再试。",Et()}})():!w&&!m&&!v&&Be.replace(/\D/g,"").length===9&&(It(Be),t.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function An(t){const e=t.replace(/^#\/?/,"").split("?")[0]??"";return e==="login"||e==="register"||e==="join"||e==="apply"||e==="invite"}function po(t){const e=t.replace(/^#\/?/,""),[a="",o=""]=e.split("?"),n=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(n.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const s=n.get("tab");return{kind:"register",initialMode:a==="apply"||s==="apply"?"apply":"join",prefillCode:n.get("code")??void 0}}return{kind:"login"}}const ss=[{key:"home-no-projects",label:"首页 · 尚无项目",route:"#home"},{key:"no-projects",label:"项目配置 · 尚无项目",route:"#deployment?sec=projects"},{key:"no-buildings",label:"项目配置 · 尚无楼宇",route:"#deployment?sec=projects"}],ds="pacom.web.demo.example.",is=ds+"data.",Eo=ds+"current",ko=ds+"opened",Zi="example-first-project";function Ml(t){return ss.find(e=>e.key===t.searchParams.get("example"))}function di(t){return{getItem:e=>sessionStorage.getItem(t+e),setItem:(e,a)=>sessionStorage.setItem(t+e,a),removeItem:e=>sessionStorage.removeItem(t+e)}}function Gi(){for(let t=sessionStorage.length-1;t>=0;t--){const e=sessionStorage.key(t);e?.startsWith(is)&&sessionStorage.removeItem(e)}sessionStorage.removeItem(Eo)}function Ki(t,e){const a=new URL(location.href);return a.searchParams.set("example",t.key),e&&a.searchParams.set("launch","menu"),a.hash=t.route,a.href}function Ol(t){const e=new URL(Ki(t,!1));sessionStorage.removeItem(Eo),e.search===location.search?(history.replaceState(null,"",e),location.reload()):location.replace(e.href)}function Rl(){const t=sessionStorage.getItem(ko)==="1";Gi(),sessionStorage.removeItem(ko),t&&window.close(),window.setTimeout(()=>{const e=new URL(location.href);e.searchParams.delete("example"),e.searchParams.delete("launch"),e.hash="#home",location.replace(e.href)},0)}function Tl(){const t=new URL(location.href),e=Ml(t);if(!e)return;const a=t.searchParams.get("launch")==="menu";a&&(sessionStorage.setItem(ko,"1"),t.searchParams.delete("launch"),history.replaceState(null,"",t));const o=a||!t.hash||sessionStorage.getItem(Eo)!==e.key;o&&(Gi(),sessionStorage.setItem(Eo,e.key)),fr({persistent:di(is+"local."),tab:di(is+"tab.")}),(o||!t.hash)&&(t.hash=e.route,history.replaceState(null,"",t));const n={projects:[],buildings:[],floors:[],zones:[]};return e.key==="no-buildings"&&n.projects.push({id:Zi,name:"示例园区",timezone:"Asia/Shanghai"}),{example:e,fresh:o,fromMenu:sessionStorage.getItem(ko)==="1",organization:{id:"org-first-setup",name:"首次建档示例",spatial:n}}}const Bl=["org_admin","project_admin","operator","space_user"],uo=[{key:"login",label:"登录",group:"auth",hash:"#login",sessionRole:null},{key:"reg-join",label:"加入已有机构",group:"auth",hash:"#register",sessionRole:null},{key:"status-join",label:"加入申请已提交",group:"auth",hash:"#register",sessionRole:null,joinReceipt:{requestId:"JR-20261127-8421",organizationName:"广州国家实验室",maskedAccount:"138 •••• 8000",status:"pending_approval",submittedAt:"2026-11-27T09:30:00Z",withdrawToken:"demo-preset-wt-8421"}},{key:"reg-apply",label:"申请开通机构",group:"auth",hash:"#apply",sessionRole:null},{key:"status-apply",label:"开通申请已提交",group:"auth",hash:"#apply",sessionRole:null,applyReceipt:{applicationId:"APP-20261127-3902",organizationName:"广州天环智能科技有限公司",region:"广东省 广州市",maskedEmail:"c•••@company.com",status:"pending_review",submittedAt:"2026-11-27T09:35:00Z"}},{key:"inv-member",label:"成员邀请 ｜ 新账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:null},{key:"inv-admin-email",label:"机构管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=admin-email",sessionRole:null},{key:"inv-admin-phone",label:"机构管理员邀请 ｜ 补绑邮箱",group:"invite",hash:"#invite?token=admin-phone",sessionRole:null},{key:"inv-proj-email",label:"项目管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=project-admin-email",sessionRole:null},{key:"inv-owner",label:"机构审核通过 ｜ 开通机构",group:"invite",hash:"#invite?token=owner-demo",sessionRole:null},{key:"inv-existing",label:"已有账户受邀 ｜ 引导登录",group:"invite",hash:"#invite?token=existing-demo",sessionRole:null},{key:"inv-signed-match",label:"已登录 ｜ 确认加入",group:"invite",hash:"#invite?token=existing-demo",sessionRole:"operator"},{key:"inv-signed-mismatch",label:"已登录 ｜ 切换受邀账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:"org_admin"},{key:"inv-expired",label:"邀请链接已过期",group:"terminal",hash:"#invite?token=expired",sessionRole:null},{key:"inv-revoked",label:"邀请已撤销",group:"terminal",hash:"#invite?token=revoked",sessionRole:null},{key:"inv-accepted",label:"邀请已被接受",group:"terminal",hash:"#invite?token=accepted",sessionRole:null},{key:"inv-invalid",label:"邀请链接已失效",group:"terminal",hash:"#invite",sessionRole:null}];async function Pl(t){const e=Tl(),a=new Sr(e?.organization);let o=e?.fresh?await a.switchDemoRole("org_admin"):await a.getSession();e?.fresh&&e.example.key==="no-buildings"&&yo({level:"project",projectId:Zi});let n="login",s="",r="",l="",p=window.location.hash&&!An(window.location.hash)?window.location.hash:"",u=!1;document.querySelector("[data-demo-fab-root]")?.remove();const m=document.createElement("div");m.className="pacom-demo-fab-wrap",m.dataset.demoFabRoot="1",document.body.appendChild(m);function v(w){const c=w??document.body;m.parentElement!==c&&c.appendChild(m),m.classList.toggle("is-docked",!!w)}function k(w,c){const S=w.trim();if(S==="#login")return"login";if(S==="#apply"||S==="#register?tab=apply")return"reg-apply";if(S.startsWith("#register")||S.startsWith("#join"))return"reg-join";if(S.startsWith("#invite")){const q=po(S).inviteToken??"";return q?q==="expired"?"inv-expired":q==="revoked"?"inv-revoked":q==="accepted"?"inv-accepted":q.startsWith("owner")?"inv-owner":q==="admin-email"?"inv-admin-email":q==="admin-phone"?"inv-admin-phone":q==="project-admin-email"?"inv-proj-email":q==="existing-demo"?c?"inv-signed-match":"inv-existing":c?"inv-signed-mismatch":"inv-member":"inv-invalid"}return""}function g(){const w=uo.filter(q=>q.group==="auth"),c=uo.filter(q=>q.group==="invite"),S=uo.filter(q=>q.group==="terminal"),x=q=>{const K=n!=="app"&&r===q.key;return`
        <button type="button" class="pacom-demo-role-btn" aria-pressed="${K}" data-demo-preset="${q.key}">
          <span>${q.label}</span>
          ${K?ke("check",14):"<span>→</span>"}
        </button>`};m.innerHTML=`
      ${u?`
          <div class="pacom-demo-fab-panel" id="demo-view-options" role="dialog" aria-label="演示视角切换">
            <div class="pacom-demo-fab-head">
              <span class="pacom-demo-fab-title">演示视角</span>
              <span class="pacom-badge pacom-badge--neutral">模拟数据</span>
            </div>
            ${e?`<button type="button" class="pacom-demo-role-btn" data-demo-example-return>${ke("arrow-left",14)}<span>${e.fromMenu?"返回原演示":"进入常规演示"}</span></button>`:""}
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">首次建档</span>
              ${ss.map(q=>`<a class="pacom-demo-role-btn" data-demo-example="${q.key}" ${e?"":'target="_blank" rel="noopener" aria-describedby="demo-example-note"'}>
                <span>${q.label}</span><span aria-hidden="true">${e?"→":"↗"}</span>
              </a>`).join("")}
              <span class="pacom-demo-fab-sub" id="demo-example-note">${e?"重新选择示例会从空状态开始。":"在新标签页打开，保留当前页面。"}</span>
            </div>
            ${e?"":`
            <div class="pacom-demo-fab-roles">
              <span class="pacom-demo-fab-sec-title">工作区角色</span>
              ${Bl.map(q=>`
                  <button type="button" class="pacom-demo-role-btn" aria-pressed="${n==="app"&&o?.role===q}" data-demo-pick="${q}">
                    <span>${Rt[q]}</span>
                    ${n==="app"&&o?.role===q?ke("check",14):""}
                  </button>`).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">登录与注册</span>
              <span class="pacom-demo-fab-sub">测试邀请码 482 916 305 ｜ 验证码任意 6 位数字</span>
              ${w.map(x).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">邀请与开通激活</span>
              ${c.map(x).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">链接异常与终态</span>
              ${S.map(x).join("")}
            </div>`}
            <div class="pacom-demo-fab-foot">
              <a class="pacom-demo-link" href="./index.html">
                <span>进入生产入口（index.html）</span>
                <span>→</span>
              </a>
            </div>
          </div>`:""}
      <button type="button" class="pacom-demo-fab-pill" aria-haspopup="dialog" aria-expanded="${u}" ${u?'aria-controls="demo-view-options"':""} data-demo-fab-toggle="1" title="切换演示视角">
        <span class="pacom-demo-fab-dot" aria-hidden="true"></span>
        <span>${e?"演示 · 首次建档":"演示"}</span>
      </button>
    `,m.querySelector("[data-demo-fab-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),u=!u,g(),(u?m.querySelector("[data-demo-example-return], [aria-pressed=true]")??m.querySelector("[data-demo-example]"):m.querySelector("[data-demo-fab-toggle]"))?.focus({preventScroll:q.detail>0})}),m.querySelector("[data-demo-example-return]")?.addEventListener("click",Rl),m.querySelectorAll("[data-demo-example]").forEach(q=>{const K=ss.find(H=>H.key===q.dataset.demoExample);K&&(q.href=Ki(K,!e),q.addEventListener("click",H=>{H.ctrlKey||H.metaKey||H.altKey||H.shiftKey||(e?(H.preventDefault(),Ol(K)):window.setTimeout(()=>{u=!1,g(),m.querySelector("[data-demo-fab-toggle]")?.focus({preventScroll:!0})},0))}))}),m.querySelectorAll("[data-demo-pick]").forEach(q=>{q.addEventListener("click",async()=>{const K=q.dataset.demoPick;K&&(u=!1,o=await a.switchDemoRole(K),await h(o))})}),m.querySelectorAll("[data-demo-preset]").forEach(q=>{q.addEventListener("click",async()=>{const K=q.dataset.demoPreset,H=uo.find(Y=>Y.key===K);H&&(u=!1,l="",H.sessionRole&&(o=await a.switchDemoRole(H.sessionRole)),await F(H.hash,H.sessionRole===null,{presetKey:H.key,initialJoinReceipt:H.joinReceipt??null,initialApplyReceipt:H.applyReceipt??null}))})})}document.addEventListener("click",w=>{u&&(w.target?.closest("[data-demo-fab-root]")||(u=!1,g()))}),m.addEventListener("keydown",w=>{w.key==="Escape"&&u&&(w.preventDefault(),w.stopPropagation(),u=!1,g(),m.querySelector("[data-demo-fab-toggle]")?.focus())}),m.addEventListener("focusout",w=>{u&&w.relatedTarget instanceof HTMLElement&&!m.contains(w.relatedTarget)&&(u=!1,g())});async function F(w,c,S){Al(t),ii(t),li(t),c&&o&&(await a.logout(),o=null);const x=po(w);if(n=x.kind,s=w,r=S?.presetKey??k(w,!!o),window.location.hash!==w&&(window.location.hash=w),g(),x.kind==="register"||x.kind==="invite"){ql(t,a,{initialMode:x.initialMode,prefillCode:x.prefillCode,isInviteRoute:x.kind==="invite",inviteToken:x.inviteToken,currentSession:x.kind==="invite"?o:null,initialJoinReceipt:S?.initialJoinReceipt??null,initialApplyReceipt:S?.initialApplyReceipt??null,onBackToLogin:()=>{l="",F("#login",!1)},onGoLoginForInvite:(q,K,H)=>{l=H,F("#login",!1,{prefillAccount:q,notice:K})},onSwitchAccountForInvite:(q,K)=>{l=q,F("#login",!0,{notice:K})},onBackToWorkspace:()=>{o?h(o):F("#login",!1)},onAuthenticated:q=>{l="",h(q)}});return}_l(t,a,q=>{if(o=q,l){const K=l;l="",F(K,!1);return}h(q)},{prefillAccount:S?.prefillAccount,notice:S?.notice,onOpenRegister:()=>{l="",F("#register",!1)}})}async function h(w){ii(t),li(t),o=w,n="app",s="",r="",g(),(!window.location.hash||An(window.location.hash))&&(window.location.hash=p||"#home"),p="",await Ll(t,a,w,()=>{l="",p="",F("#login",!0)},void 0,v)}if(window.addEventListener("hashchange",()=>{if(An(window.location.hash)){if(window.location.hash===s)return;const w=po(window.location.hash);(n!==w.kind||window.location.hash!==s)&&F(window.location.hash,n==="app"&&w.kind!=="invite")}}),!o||An(window.location.hash)){const w=An(window.location.hash)?window.location.hash:"#login",c=po(w);await F(w,!!(o&&c.kind!=="invite"));return}await h(o)}async function zl(){const t=document.getElementById("app");if(t)try{await Pl(t)}catch(e){t.innerHTML=`<div class="pacom-shell"><div class="pacom-alert-banner">演示环境初始化失败：${String(e)}</div></div>`}}zl();
