import{r as Rs,a as In,c as la,b as xe,d as Ma,e as Ts,f as Do,g as io,h as s,i as lo,j as En,k as Bs,s as Fi,l as Ao,W as ia,m as Ci,n as Di,o as Qo,p as Ps,P as Ns,I as Qn,A as wa,q as zs,t as Ft,u as Us,v as Ai,E as Ia,w as Vs,x as Ws,y as Xn,z as Sa,B as Ea,C as Lo,D as $a,F as Hs,G as ao,H as Ja,J as _o,K as Xo,L as Li,M as $o,N as es,O as ts,Q as Tn,R as pa,S as as,T as Za,U as ns,V as os,X as _i,Y as qi}from"./auth-shared-VhIx45Gq.js";import{R as At,g as Qa,n as ra,i as ss,c as wo,a as no,b as Oi,z as Zs,d as Ra,h as qo,B as It,e as is,M as wn}from"./contracts-C5-AyxBQ.js";const oe={projectId:"project-3989b2e6-da39-4723-aff1-f1618e396cc5",project1Id:"project-6fb7b56d-2ac3-4301-97c2-9c0a18cc5d58",buildingId:"building-455b8ac0-d092-47f8-a293-ea0b74765773",buildingFId:"building-a5c34dec-5fa3-455a-a49b-3c7c68288277",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-7",lockedFloor8Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-8",lockedFloor6Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-6"};function Mi(){const t="2026-11-25T09:00:00Z",e=[];for(let i=1;i<=22;i+=1){const l=i===7?oe.floorId:i===8?oe.lockedFloor8Id:i===6?oe.lockedFloor6Id:`structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-${i}`,d=String(i).padStart(2,"0");e.push({id:l,buildingId:oe.buildingId,kind:"above",level:i,name:`${i}F`,areaSqm:i===7?1383.1:i===1?2680:i<=4?1920:1480,plan:{floorId:l,imageUrl:`./media/floors/e/${d}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const a="structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-roof-1";e.push({id:a,buildingId:oe.buildingId,kind:"roof",level:99,name:"RF",areaSqm:1260,plan:{floorId:a,imageUrl:"./media/floors/e/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}});const o=[];for(let i=1;i<=12;i+=1){const l=`structure-f-above-${i}`,d=String(i).padStart(2,"0");o.push({id:l,buildingId:oe.buildingFId,kind:"above",level:i,name:`${i}F`,areaSqm:i===1?2450:i<=3?2100:1580,plan:{floorId:l,imageUrl:`./media/floors/f/${d}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const n="structure-f-roof-1";return o.push({id:n,buildingId:oe.buildingFId,kind:"roof",level:99,name:"RF",areaSqm:960,plan:{floorId:n,imageUrl:"./media/floors/f/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}}),{projects:[{id:oe.projectId,name:"广实2号园",city:"广州市",address:"官洲街道星际四路",timezone:"Asia/Shanghai",location:{lat:23.0652,lng:113.3824,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"},{id:oe.project1Id,name:"广实1号园",city:"广州市",address:"官洲街道寰宇一路",timezone:"Asia/Shanghai",location:{lat:23.0681,lng:113.3792,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"}],buildings:[{id:oe.buildingId,projectId:oe.projectId,name:"E栋",aboveFloors:22,belowFloors:0,hasRoof:!0,areaSqm:34656.3,imageUrl:"./media/building-e.webp"},{id:oe.buildingFId,projectId:oe.projectId,name:"F栋",aboveFloors:12,belowFloors:0,hasRoof:!0,areaSqm:21400,imageUrl:"./media/building-f.webp"}],floors:[...e,...o],zones:[{id:"zone-e1f-lobby",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 首层大堂与庭院入口",category:"corridor"},{id:"zone-e1f-power",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 配电房与后勤区",category:"utility"},{id:"zone-e7f-lab-east",floorId:oe.floorId,name:"7F 东侧实验区",category:"lab"},{id:"zone-e7f-office-west",floorId:oe.floorId,name:"7F 西侧办公区",category:"office"},{id:"zone-e7f-meeting-702",floorId:oe.floorId,name:"702 会议室",category:"meeting"},{id:"zone-e7f-corridor",floorId:oe.floorId,name:"核心走廊与弱电井",category:"corridor"},{id:"zone-erf-hvac",floorId:a,name:"RF 屋面空调主机与稳压泵区",category:"utility"},{id:"zone-f1f-lobby",floorId:"structure-f-above-1",name:"1F 南入口大堂与弧形展示翼",category:"corridor"},{id:"zone-f8f-office",floorId:"structure-f-above-8",name:"8F 会议与行政办公区",category:"office"},{id:"zone-f11f-sports",floorId:"structure-f-above-11",name:"11F 体育活动与茶歇区",category:"outdoor"},{id:"zone-f12f-lounge",floorId:"structure-f-above-12",name:"12F 休息区、母婴室与桌球室",category:"office"},{id:"zone-frf-plant",floorId:n,name:"RF 屋面设备基础与机房区",category:"utility"}]}}const Gs=Mi(),ls=Gs.floors.map(t=>t.id),Nt={org_admin:{userId:"demo-org-admin",displayName:"林致远",email:"lin.zhiyuan@pacom.cn",phone:"13800138001",role:"org_admin",roleLabel:At.org_admin,authMode:"demo",scope:{canReceiveDelivery:!0,allowedProjectIds:[oe.projectId,oe.project1Id],allowedBuildingIds:[oe.buildingId,oe.buildingFId],allowedFloorIds:[...ls],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},project_admin:{userId:"demo-project-admin",displayName:"陈明轩",email:"chen.mingxuan@pacom.cn",phone:"13800138002",role:"project_admin",roleLabel:At.project_admin,authMode:"demo",scope:{allowedProjectIds:[oe.projectId],allowedBuildingIds:[oe.buildingId,oe.buildingFId],allowedFloorIds:[...ls],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},operator:{userId:"demo-operator-e7f",displayName:"周宁",email:"zhou.ning@pacom.cn",phone:"13800138003",role:"operator",roleLabel:At.operator,authMode:"demo",scope:{allowedProjectIds:[oe.projectId],allowedBuildingIds:[oe.buildingId],allowedFloorIds:[oe.floorId],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}},space_user:{userId:"demo-space-user-e7f",displayName:"沈嘉",email:"shen.jia@pacom.cn",phone:"13800138004",role:"space_user",roleLabel:At.space_user,authMode:"demo",scope:{allowedProjectIds:[oe.projectId],allowedBuildingIds:[oe.buildingId],allowedFloorIds:[oe.floorId],allowedZoneIds:["zone-e7f-lab-east","zone-e7f-meeting-702"],visibleModules:["home","account"],canControlDevices:!0,canManageAlarms:!1,canEditScenes:!1,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}}},Ga="pacom.web.demo.role",rs="pacom.web.demo.spatial.v5",ua="pacom.web.demo.orgs.v1",ds="pacom.web.demo.activeOrg.v1",Bn="pacom.web.demo.deployExt.v1",bt="org-gzlab";function cs(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ps(){return{extraDevices:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{[oe.floorId]:1},layoutRevisionByFloor:{[oe.floorId]:1},deliverySnapshotMeta:{},deferredFloorIds:[],lightMarkers:[{id:"lm-1",deviceId:"dev-e7f-lt-01",floorId:oe.floorId,channel:"回路 1",label:"东侧实验台主灯",x:.68,y:.28},{id:"lm-2",deviceId:"dev-e7f-lt-01",floorId:oe.floorId,channel:"回路 2",label:"东侧靠窗辅灯",x:.78,y:.36},{id:"lm-3",deviceId:"dev-e7f-lt-02",floorId:oe.floorId,channel:"回路 1",label:"702 会议室主灯",x:.24,y:.34}],meshRoles:{"dev-e7f-gw-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-02":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-env-01":{proxy:!0,relay:!0,meshUuid:"mesh-e7f-01"}},edgeSyncByFloor:{[oe.floorId]:{version:3,dirty:!1,lastSyncedAt:"2026-11-25T09:00:00Z"}},deviceParams:{},groups:[{id:"grp-mesh-auto-1",track:"mesh_auto",groupType:"灯光联动组（传感-面板）",name:"7F 东侧实验区人感自治联动",floorId:oe.floorId,includesAdapter:!0,deviceIds:["dev-e7f-env-01","dev-e7f-lt-01","dev-e7f-gw-01"]},{id:"grp-mesh-dim-1",track:"mesh_auto",groupType:"调光器群控组",name:"7F 照明统一节能群控",floorId:oe.floorId,includesAdapter:!0,deviceIds:["dev-e7f-lt-01","dev-e7f-lt-02","dev-e7f-gw-01"]},{id:"grp-cloud-hvac-1",track:"cloud_biz",groupType:"空调业务组",name:"7F 暖通末端统调组",floorId:oe.floorId,includesAdapter:!1,deviceIds:["dev-e7f-hvac-01","dev-e7f-hvac-02"]},{id:"grp-cloud-dept-1",track:"cloud_biz",groupType:"行政 / 标牌管控组",name:"702 会议室标牌管控集",floorId:oe.floorId,includesAdapter:!1,deviceIds:["dev-e7f-lt-02","dev-e7f-hvac-01"]}],docs:[{id:"doc-hvac-7f",floorId:oe.floorId,name:"E7F_暖通空调与末端竣工图_v2.3.pdf",category:"竣工图纸",boundScope:"E栋 7F ｜ 空调末端",updatedAt:"2026-09-12",size:"4.8 MB"},{id:"doc-light-7f",floorId:oe.floorId,name:"E7F_强电照明与调光回路拓扑.pdf",category:"回路图纸",boundScope:"E栋 7F ｜ 东侧实验区 / 702 会议室",updatedAt:"2026-09-10",size:"2.6 MB"},{id:"doc-point-map",floorId:oe.floorId,name:"E7F_协议点位与蓝牙Mesh映射表.xlsx",category:"点位清单",boundScope:"E栋 7F ｜ 主控网关",updatedAt:"2026-10-04",size:"640 KB"},{id:"doc-fcu-manual",floorId:oe.floorId,name:"风机盘管维保与排障手册.pdf",category:"设备手册",boundScope:"东侧实验区 ｜ FCU-01",updatedAt:"2026-08-21",size:"3.1 MB"}]}}class Ri{mode="demo";batches=new Map;listeners=new Set;traces=[];activeSession=null;inviteMissTimestamps=[];inviteLockedUntil=0;sentCodeTargets=new Set;joinReceipts=new Map;joinWithdrawTokens=new Map;joinAccountByRequestId=new Map;pendingApprovalAccounts=new Set;orgs;activeOrgId;spatial;devices;alarms;workOrders;connections;deliveryBatches;scenes;calendarsByProject;rules;members;auditLogs;overrides;deployExt;constructor(){this.orgs=this.loadOrgs();const e=typeof localStorage<"u"?localStorage.getItem(ds):null,a=this.orgs.find(i=>i.id===e)??this.orgs[0];this.activeOrgId=a.id,this.spatial=a.spatial,this.overrides=[],this.syncAdminScopesFromSpatial();const o=typeof sessionStorage<"u"?sessionStorage.getItem(Ga):null;o&&Nt[o]&&(this.activeSession=this.sessionForDemoRole(o),this.applyOverridesToSession());const n=new Date().toISOString();this.devices=[{id:"dev-e7f-gw-01",name:"E7F 主控网关-01",category:"gateway",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,logicalZoneId:"zone-e7f-corridor",planPoint:{floorId:oe.floorId,planVersion:1,x:.48,y:.52},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.10",portOrChannel:"UDP/47808",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:3,telemetry:{cpuLoad:{key:"cpuLoad",label:"网关负载",value:24,unit:"%",writable:!1,collectedAt:n,stale:!1},subDevicesOnline:{key:"subDevicesOnline",label:"在线子设备",value:"5 / 6",writable:!1,collectedAt:n,stale:!1}}},{id:"dev-e7f-lt-01",name:"东侧实验区主照明回路",category:"lighting",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:oe.floorId,planVersion:1,x:.72,y:.34},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G01",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:5,telemetry:{power:{key:"power",label:"开关状态",value:!0,writable:!0,collectedAt:n,stale:!1},dimming:{key:"dimming",label:"亮度",value:80,unit:"%",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-lt-02",name:"702 会议室调光回路",category:"lighting",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,logicalZoneId:"zone-e7f-meeting-702",planPoint:{floorId:oe.floorId,planVersion:1,x:.28,y:.38},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G04",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{power:{key:"power",label:"开关状态",value:!1,writable:!0,collectedAt:n,stale:!1},dimming:{key:"dimming",label:"亮度",value:0,unit:"%",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",category:"hvac",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:oe.floorId,planVersion:1,x:.66,y:.62},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.21",portOrChannel:"AI-1 / AO-1",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:4,telemetry:{power:{key:"power",label:"运行状态",value:!0,writable:!0,collectedAt:n,stale:!1},mode:{key:"mode",label:"模式",value:"cooling",writable:!0,collectedAt:n,stale:!1},temp:{key:"temp",label:"室内温度",value:23.4,unit:"°C",writable:!1,collectedAt:n,stale:!1},setpoint:{key:"setpoint",label:"设定温度",value:24,unit:"°C",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-hvac-02",name:"西侧办公区 VAV-02",category:"hvac",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,logicalZoneId:"zone-e7f-office-west",planPoint:{floorId:oe.floorId,planVersion:1,x:.24,y:.68},physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"modbus_tcp",networkAddress:"10.7.1.32",portOrChannel:"Slave 12",boundAt:n,boundBy:"commissioning-lead"},connectivity:"offline",version:1,telemetry:{power:{key:"power",label:"运行状态",value:!1,writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0},setpoint:{key:"setpoint",label:"设定温度",value:25,unit:"°C",writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0}}},{id:"dev-e7f-env-01",name:"东侧环境传感（温湿/CO₂）",category:"sensor",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:oe.floorId,planVersion:1,x:.78,y:.54},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"mqtt",networkAddress:"pacom/e7f/env-01",portOrChannel:"QoS1",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{temp:{key:"temp",label:"温度",value:23.2,unit:"°C",writable:!1,collectedAt:n,stale:!1},humidity:{key:"humidity",label:"湿度",value:52,unit:"%RH",writable:!1,collectedAt:n,stale:!1},co2:{key:"co2",label:"CO₂",value:640,unit:"ppm",writable:!1,collectedAt:n,stale:!1}}}],this.alarms=[{id:"alm-e7f-001",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,deviceId:"dev-e7f-hvac-02",severity:"major",status:"active",title:"西侧办公区 VAV-02 通讯离线",message:"Modbus TCP (10.7.1.32 / Slave 12) 超过 3 个采集周期无心跳响应。",triggeredAt:"2026-11-22T13:15:00Z",workOrderId:"wo-e7f-101"},{id:"alm-e7f-002",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,deviceId:"dev-e7f-env-01",severity:"minor",status:"active",title:"东侧实验区 CO₂ 接近提示阈值",message:"当前 CO₂ 为 640 ppm，建议检查新风联动策略。",triggeredAt:"2026-11-22T13:42:00Z",workOrderId:null}],this.workOrders=[{id:"wo-e7f-101",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,deviceId:"dev-e7f-hvac-02",alarmId:"alm-e7f-001",title:"排查 E7F 西侧 VAV-02 网关链路与物理安装状态",description:"现场确认设备已接线但未完成物理安装复核，需排查终端电阻与地址冲突。",status:"assigned",assigneeId:"eng-field-02",createdAt:"2026-11-22T13:20:00Z",updatedAt:"2026-11-22T13:25:00Z"}],this.connections=[{id:"conn-e7f-bacnet",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,name:"E7F BACnet/IP 暖通采集通道",protocol:"bacnet_ip",endpoint:"10.7.1.10:47808",status:"connected",collectedPoints:48,calculatedPoints:12,lastHeartbeatAt:n},{id:"conn-e7f-dali",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,name:"E7F DALI-2 照明总线",protocol:"dali",endpoint:"DALI-BUS-1 (GW-01)",status:"connected",collectedPoints:24,calculatedPoints:4,lastHeartbeatAt:n},{id:"conn-e7f-modbus",projectId:oe.projectId,buildingId:oe.buildingId,floorId:oe.floorId,name:"E7F 西侧 VAV Modbus TCP",protocol:"modbus_tcp",endpoint:"10.7.1.32:502",status:"degraded",collectedPoints:16,calculatedPoints:2,lastHeartbeatAt:"2026-11-22T12:10:00Z"}],this.deployExt=this.loadDeployExtensions(),this.deployExt.seedDevicesOverride&&this.activeOrgId===bt&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),this.deployExt.connectionsOverride&&(this.connections=structuredClone(this.deployExt.connectionsOverride)),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):[{id:"dlv-e7f-20261120",projectId:oe.projectId,floorId:oe.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}],this.scenes=[{id:"scn-e7f-morning",projectId:oe.projectId,floorId:oe.floorId,name:"E7F 晨间科研开启",description:"开启东侧实验区主照明至 80%，并将 FCU-01 设定为 24.0°C 制冷",enabled:!0,scheduleSummary:"工作日 08:30 自动触发",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.dimming",targetValue:80},{deviceId:"dev-e7f-hvac-01",command:"hvac.setpoint",targetValue:24}],lastExecutedAt:"2026-11-22T00:30:00Z"},{id:"scn-e7f-meeting",projectId:oe.projectId,floorId:oe.floorId,name:"702 会议投影模式",description:"将 702 会议室调光降至 30% 柔光",enabled:!0,scheduleSummary:"手动触发",actions:[{deviceId:"dev-e7f-lt-02",command:"lighting.dimming",targetValue:30}],lastExecutedAt:null},{id:"scn-e7f-night",projectId:oe.projectId,floorId:oe.floorId,name:"E7F 夜间节能全关",description:"关闭实验区与会议室照明并关闭空调机组",enabled:!0,scheduleSummary:"每日 21:30 夜间巡检",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-lt-02",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-hvac-01",command:"hvac.power",targetValue:!1},{deviceId:"dev-e7f-hvac-02",command:"hvac.power",targetValue:!1}],lastExecutedAt:null}],this.calendarsByProject=new Map([[oe.projectId,{projectId:oe.projectId,version:3,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:"2026-11-20T08:00:00Z"}]]),this.rules=[{id:"rule-lt-01",projectId:oe.projectId,category:"lighting",name:"工作日照明定时开启",scopeLabel:"广实2号园 / E栋 7F",summary:"随运行日历上班前 15 分钟开启主照明",enabled:!0,version:2,lastAppliedAt:n,receiptSummary:"2/2 设备回读确认"},{id:"rule-hvac-01",projectId:oe.projectId,category:"hvac",name:"实验区暖通预冷与下班关闭",scopeLabel:"广实2号园 / E栋 7F",summary:"上班前 30 分钟预冷至 24°C，下班后 30 分钟关闭",enabled:!0,version:4,lastAppliedAt:n,receiptSummary:"1/2 确认，1 离线待重试"},{id:"rule-wx-01",projectId:oe.projectId,category:"weather_area",name:"广州官洲气象源与计费面积口径",scopeLabel:"广实2号园",summary:"采用官洲气象站实况；E栋 34,656.3 m²",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"已同步报表引擎"},{id:"rule-mtr-01",projectId:oe.projectId,category:"metering_carbon",name:"电网碳排放因子（南方电网）",scopeLabel:"广实2号园",summary:"0.5271 kgCO₂/kWh ｜ 计量支路自动去重",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"生效中"},{id:"rule-alm-01",projectId:oe.projectId,category:"alarm_rules",name:"关键暖通离线 5 分钟升级工单",scopeLabel:"广实2号园 / E栋 7F",summary:"连续 3 周期无心跳触发重要告警，响应 SLA 30 分钟",enabled:!0,version:2,lastAppliedAt:n,receiptSummary:"已生效"},{id:"rule-tpl-01",projectId:oe.projectId,category:"templates",name:"实验室标准 FCU 参数模板",scopeLabel:"项目模板库",summary:"制冷 23–25°C，防冻保护 6°C，回读超时 10s",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"已绑定 2 台设备"}],this.members=Object.values(Nt).map((i,l)=>({userId:i.userId,displayName:i.displayName,email:`${i.role.replaceAll("_",".")}@gzlab.ac.cn`,role:i.role,roleLabel:i.roleLabel,scopeSummary:i.scope.allowedZoneIds?.length?`E栋 7F（${i.scope.allowedZoneIds.length} 个授权功能区）`:`${i.scope.allowedProjectIds.length} 项目 / ${i.scope.allowedFloorIds.length} 授权楼层`,status:"active",lastActiveAt:l===0?n:"2026-11-22T12:40:00Z"})),this.auditLogs=[{id:"aud-001",at:"2026-11-22T13:20:00Z",actor:"周宁",role:"operator",action:"work_order.create",target:"wo-e7f-101",result:"success",detail:"由告警 alm-e7f-001 转单"},{id:"aud-002",at:"2026-11-22T13:05:00Z",actor:"陈明轩",role:"project_admin",action:"device.hardware_binding",target:"dev-e7f-lt-01",result:"success",detail:"绑定 DALI-BUS-1 / G01"},{id:"aud-003",at:"2026-11-22T12:50:00Z",actor:"沈嘉",role:"space_user",action:"floor.read",target:"E栋 8F",result:"denied",detail:"403 FORBIDDEN 超出授权楼层"}]}reconcileOverrides(){const e=Date.now();for(const a of this.overrides)a.status==="active"&&new Date(a.expiresAt).getTime()<=e&&(a.status="expired")}applyOverridesToSession(){if(this.reconcileOverrides(),!this.activeSession)return;const e=Nt[this.activeSession.role].scope,a=this.overrides.filter(o=>o.targetUserId===this.activeSession.userId&&o.status==="active");this.activeSession.scope.activeOverrides=structuredClone(a),this.activeSession.scope.canEditDeployment=e.canEditDeployment||a.some(o=>o.module==="deployment"),this.activeSession.scope.canEditSettings=e.canEditSettings||a.some(o=>o.module==="settings")}record(e,a,o,n,i){this.traces.unshift({at:new Date().toISOString(),channel:e,operation:a,endpoint:o,request:i,response:n}),this.traces.length>40&&this.traces.pop()}pushAudit(e,a,o,n){const i=this.activeSession;this.auditLogs.unshift({id:`aud-${Date.now().toString(36)}`,at:new Date().toISOString(),actor:i?.displayName??"anonymous",role:i?.role??"space_user",action:e,target:a,result:o,detail:n})}requireSession(){if(!this.activeSession)throw new Error("401 UNAUTHORIZED: 当前未登录");return this.applyOverridesToSession(),this.activeSession}async getSession(){return this.applyOverridesToSession(),this.record("REST","getSession","GET /api/v1/auth/me",this.activeSession??{authenticated:!1}),this.activeSession?structuredClone(this.activeSession):null}async login(e){const a=e.method??"password",o=e.account.trim(),n=this.normalizeContactKey(o);if(!o)throw new Error("400 BAD_REQUEST: 请输入电子邮箱或手机号码");if(a==="sms"){const c=(e.smsCode??e.password??"").trim();if(!/^\d{6}$/.test(c))throw new Error("验证码不正确或已过期");const p=`login:${n}`;if(!this.sentCodeTargets.has(p))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(p)}else if(!(e.password??"").trim())throw new Error("400 BAD_REQUEST: 请输入账户和密码");if(this.pendingApprovalAccounts.has(n))throw new Error("你的加入申请正在等待机构管理员审批，批准后即可登录。");const i=Object.values(Nt).find(c=>{const p=!!c.email&&this.normalizeContactKey(c.email)===n,v=!!c.phone&&this.normalizeContactKey(c.phone)===n;return p||v}),l=o.toLowerCase(),d=i?i.role:l.includes("org")||l.includes("admin")?"org_admin":l.includes("proj")?"project_admin":l.includes("space")||l.includes("member")?"space_user":"operator";return this.activeSession=this.sessionForDemoRole(d),this.applyOverridesToSession(),sessionStorage.setItem(Ga,d),this.record("REST","login","POST /api/v1/auth/login",this.activeSession,{method:a,account:o,rememberMe:!!e.rememberMe}),this.pushAudit("auth.login",this.activeSession.userId,"success",a==="sms"?"短信验证码登录":"密码登录"),structuredClone(this.activeSession)}async logout(){this.pushAudit("auth.logout",this.activeSession?.userId??"-","success"),this.activeSession=null,sessionStorage.removeItem(Ga),this.record("REST","logout","POST /api/v1/auth/logout",{ok:!0})}maskTarget(e){const a=e.trim();if(a.includes("@")){const[n,i]=a.split("@");return n&&i?`${n[0]}•••@${i}`:"••••"}const o=a.replace(/\D/g,"");return o.length===11?`${o.slice(0,3)} •••• ${o.slice(7)}`:o.length>=6?`${o.slice(0,3)} •••• ${o.slice(-4)}`:"••••"}async sendVerificationCode(e){const a=e.target.trim(),o=a.includes("@")?"email":"sms";this.sentCodeTargets.add(`${e.purpose}:${this.normalizeContactKey(a)}`);const n={maskedTarget:this.maskTarget(a),channel:o,cooldownSeconds:60};return this.record("REST","sendVerificationCode","POST /api/v1/auth/verification-codes",n,{purpose:e.purpose,channel:o}),n}async confirmPasswordReset(e){const a=e.account.trim(),o=this.normalizeContactKey(a);if(!a)throw new Error("请输入电子邮箱或手机号码");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const n=`reset:${o}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");if(!e.newPassword||e.newPassword.length<8)throw new Error("密码至少需要 8 个字符");this.sentCodeTargets.delete(n),this.record("REST","confirmPasswordReset","POST /api/v1/auth/password-reset/confirm",{ok:!0},{account:this.maskTarget(a)}),this.pushAudit("auth.password_reset",this.maskTarget(a),"success")}async resolveInviteCode(e){const a=Date.now();if(this.inviteLockedUntil>a)return{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const o=e.replace(/\D/g,""),i={482916305:this.orgs[0]?.name??"广州国家实验室",618204917:"天环智慧园区"}[o];if(!i){if(this.inviteMissTimestamps=this.inviteMissTimestamps.filter(c=>a-c<36e5),this.inviteMissTimestamps.push(a),this.inviteMissTimestamps.length>=10)return this.inviteLockedUntil=a+36e5,this.inviteMissTimestamps=[],{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const d={valid:!1,message:"邀请码不正确或已失效，请向机构管理员确认。"};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",d,{code:o}),d}const l={valid:!0,organizationName:i};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",l,{code:o}),l}async registerAndJoin(e){const a=await this.resolveInviteCode(e.inviteCode);if(!a.valid||!a.organizationName)throw new Error(a.message??"邀请码不正确或已失效，请向机构管理员确认。");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const o=this.normalizeContactKey(e.account),n=`register_join:${o}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");const i=e.account.includes("@")?"email":"phone";if(this.isContactOccupied(i,e.account))throw new Error("该账户已注册，请直接登录或联系机构管理员发送定向邀请。");if(this.pendingApprovalAccounts.has(o))throw new Error("该账户已提交加入申请，正在等待机构管理员审批。");this.sentCodeTargets.delete(n);const l=`JR-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,d=`wt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,c={requestId:l,organizationName:a.organizationName,maskedAccount:this.maskTarget(e.account),status:"pending_approval",submittedAt:new Date().toISOString(),withdrawToken:d};return this.joinReceipts.set(l,c),this.joinWithdrawTokens.set(l,d),this.joinAccountByRequestId.set(l,o),this.pendingApprovalAccounts.add(o),this.record("REST","registerAndJoin","POST /api/v1/auth/register-join",c,{organizationName:a.organizationName,displayName:e.displayName}),c}async withdrawJoinApplication(e,a){const o=this.joinWithdrawTokens.get(e);if(o&&a!==o)throw new Error("撤回凭证无效或已失效，请刷新后重试。");this.joinReceipts.delete(e),this.joinWithdrawTokens.delete(e);const n=this.joinAccountByRequestId.get(e);n&&(this.pendingApprovalAccounts.delete(n),this.joinAccountByRequestId.delete(e)),this.record("REST","withdrawJoinApplication",`DELETE /api/v1/org/join-requests/${e}`,{ok:!0})}async submitOrgApplication(e){if(!/^\d{6}$/.test(e.smsCode.trim()))throw new Error("验证码不正确或已过期");const a=`org_apply:${this.normalizeContactKey(e.phone)}`;if(!this.sentCodeTargets.has(a))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(a);const o=e.province===e.city?e.province:`${e.province} ${e.city}`,n={applicationId:`APP-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,organizationName:e.organizationName.trim(),region:o,maskedEmail:this.maskTarget(e.email),status:"pending_review",submittedAt:new Date().toISOString()};return this.record("REST","submitOrgApplication","POST /api/v1/org/applications",n,{organizationName:n.organizationName,region:o}),n}async getInvitationPreview(e){const a=e.trim(),o=this.orgs[0]?.name??"广州国家实验室",n=new Date(Date.now()+7*864e5).toISOString().slice(0,10);return a==="expired"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:At.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:"2026-11-20",status:"expired"}:a==="revoked"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:At.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"revoked"}:a==="accepted"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:At.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"accepted"}:a.startsWith("owner")?{token:a,kind:"owner",organizationName:"广州天环智能科技有限公司",role:"org_admin",roleLabel:At.org_admin,targetChannel:"email",targetValue:"chen@company.com",prefillName:"陈志远",accountExists:!1,requiredSecondaryChannel:null,verifiedSecondaryMasked:"139 •••• 9000",expiresAt:n,status:"pending"}:a==="admin-email"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"org_admin",roleLabel:At.org_admin,targetChannel:"email",targetValue:"zhao.admin@pacom.cn",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:Qa("member","org_admin","email"),expiresAt:n,status:"pending"}:a==="admin-phone"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"org_admin",roleLabel:At.org_admin,targetChannel:"phone",targetValue:"13900139088",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:Qa("member","org_admin","phone"),expiresAt:n,status:"pending"}:a==="project-admin-email"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"project_admin",roleLabel:At.project_admin,targetChannel:"email",targetValue:"wu.proj@pacom.cn",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:Qa("member","project_admin","email"),expiresAt:n,status:"pending"}:a==="project-admin-phone"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"project_admin",roleLabel:At.project_admin,targetChannel:"phone",targetValue:"13700137066",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:Qa("member","project_admin","phone"),expiresAt:n,status:"pending"}:a==="existing-demo"?{token:a,kind:"member",organizationName:"天环智慧园区",inviterName:"林致远",role:"operator",roleLabel:At.operator,targetChannel:"email",targetValue:"zhou.ning@pacom.cn",prefillName:"周宁",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}:{token:a||"member-demo",kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:At.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",prefillName:"林明远",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}}normalizeContactKey(e){return e.trim().toLowerCase().replace(/[\s\-()]/g,"")}isContactOccupied(e,a){const o=this.normalizeContactKey(a);return Object.values(Nt).some(n=>{const i=e==="email"?n.email:n.phone;return!!i&&this.normalizeContactKey(i)===o})}async acceptInvitation(e){const a=await this.getInvitationPreview(e.token);if(a.status!=="pending")throw new Error("邀请已过期或已失效，请联系邀请人重新发送。");const o=a.kind==="owner"?"org_admin":a.role??"operator",n=this.activeSession;if(!!n&&(a.targetChannel==="email"&&!!n?.email&&this.normalizeContactKey(n.email)===this.normalizeContactKey(a.targetValue)||a.targetChannel==="phone"&&!!n?.phone&&this.normalizeContactKey(n.phone)===this.normalizeContactKey(a.targetValue))&&n){const p=structuredClone(n);return this.activeSession=p,this.applyOverridesToSession(),sessionStorage.setItem(Ga,p.role),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,p),this.pushAudit("auth.invite.accept",p.userId,"success","已有账户确认加入"),structuredClone(p)}if(a.accountExists)throw new Error("该账户已注册，请使用原账户登录后再接受邀请。");const l=a.requiredSecondaryChannel!==void 0?a.requiredSecondaryChannel:Qa(a.kind,a.role,a.targetChannel);let d="";if(l){const p=(e.secondaryContact??"").trim(),v=(e.secondaryVerificationCode??"").trim();if(!p)throw new Error(l==="phone"?"请补充并验证手机号码":"请补充并验证电子邮箱");if(!/^\d{6}$/.test(v))throw new Error("验证码不正确或已过期");const b=`bind:${this.normalizeContactKey(p)}`;if(!this.sentCodeTargets.has(b))throw new Error("请先获取验证码");if(this.isContactOccupied(l,p))throw new Error(l==="phone"?"该手机号码已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。":"该电子邮箱已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。");this.sentCodeTargets.delete(b),d=p}const c=this.sessionForDemoRole(o);return e.displayName?.trim()&&(c.displayName=e.displayName.trim()),a.targetChannel==="email"?(c.email=a.targetValue,c.phone=d||(a.kind==="owner"?"13900139000":void 0)):(c.phone=a.targetValue,c.email=d||void 0),this.activeSession=c,this.applyOverridesToSession(),sessionStorage.setItem(Ga,o),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,c),this.pushAudit("auth.invite.accept",c.userId,"success"),structuredClone(c)}async switchDemoRole(e){return this.activeSession=this.sessionForDemoRole(e),this.applyOverridesToSession(),sessionStorage.setItem(Ga,e),this.record("REST","switchDemoRole",`POST /api/v1/auth/demo-role/${e}`,this.activeSession),structuredClone(this.activeSession)}loadLegacySpatial(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(rs);if(e){const a=JSON.parse(e);if(Array.isArray(a?.projects)&&Array.isArray(a?.buildings)&&Array.isArray(a?.floors)&&Array.isArray(a?.zones))return a}}}catch{}return structuredClone(Gs)}loadOrgs(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(ua);if(e){const a=JSON.parse(e);if(Array.isArray(a)&&a.length>0&&a.every(o=>o?.id&&o?.name&&Array.isArray(o?.spatial?.projects)))return a}}}catch{}return[{id:bt,name:"广州国家实验室",spatial:this.loadLegacySpatial()}]}persistSpatial(){const e=this.orgs.find(a=>a.id===this.activeOrgId);e&&(e.spatial=this.spatial),this.syncAdminScopesFromSpatial();try{typeof localStorage<"u"&&(localStorage.setItem(ua,JSON.stringify(this.orgs)),localStorage.setItem(ds,this.activeOrgId),this.activeOrgId===bt&&localStorage.setItem(rs,JSON.stringify(this.spatial)))}catch{}}async listOrganizations(){return this.orgs.map(e=>({id:e.id,name:e.name,projectCount:e.spatial.projects.length}))}getActiveOrganizationId(){return this.activeOrgId}loadDeployExtensions(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(`${Bn}.${this.activeOrgId}`);if(e){const a=JSON.parse(e),o=this.activeOrgId===bt?ps():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]};return{extraDevices:Array.isArray(a.extraDevices)?a.extraDevices:o.extraDevices,seedDevicesOverride:Array.isArray(a.seedDevicesOverride)?a.seedDevicesOverride:void 0,lightMarkers:Array.isArray(a.lightMarkers)?a.lightMarkers:o.lightMarkers,meshRoles:a.meshRoles&&typeof a.meshRoles=="object"?a.meshRoles:o.meshRoles,edgeSyncByFloor:a.edgeSyncByFloor&&typeof a.edgeSyncByFloor=="object"?a.edgeSyncByFloor:o.edgeSyncByFloor,deviceParams:a.deviceParams&&typeof a.deviceParams=="object"?a.deviceParams:o.deviceParams,groups:Array.isArray(a.groups)?a.groups:o.groups,docs:Array.isArray(a.docs)?a.docs:o.docs,connectionsOverride:Array.isArray(a.connectionsOverride)?a.connectionsOverride:void 0,deliveryBatchesOverride:Array.isArray(a.deliveryBatchesOverride)?a.deliveryBatchesOverride:void 0,planChangeAlerts:a.planChangeAlerts&&typeof a.planChangeAlerts=="object"?a.planChangeAlerts:o.planChangeAlerts,floorFttRecords:a.floorFttRecords&&typeof a.floorFttRecords=="object"?a.floorFttRecords:o.floorFttRecords,configRevisionByFloor:a.configRevisionByFloor&&typeof a.configRevisionByFloor=="object"?a.configRevisionByFloor:o.configRevisionByFloor,layoutRevisionByFloor:a.layoutRevisionByFloor&&typeof a.layoutRevisionByFloor=="object"?a.layoutRevisionByFloor:o.layoutRevisionByFloor,deliverySnapshotMeta:a.deliverySnapshotMeta&&typeof a.deliverySnapshotMeta=="object"?a.deliverySnapshotMeta:o.deliverySnapshotMeta,deferredFloorIds:Array.isArray(a.deferredFloorIds)?a.deferredFloorIds:o.deferredFloorIds}}}}catch{}return this.activeOrgId===bt?ps():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]}}persistDeployExtensions(){try{typeof localStorage<"u"&&localStorage.setItem(`${Bn}.${this.activeOrgId}`,JSON.stringify(this.deployExt))}catch{}}findAllDevices(){return[...this.activeOrgId===bt?this.devices:[],...this.deployExt.extraDevices]}markEdgeSyncDirty(e,a=this.deployExt){const o=a.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};a.edgeSyncByFloor[e]={...o,dirty:!0}}getFloorElectricalSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,o=this.spatial.floors.find(n=>n.id===e)?.plan?.planVersion??0;return`cfg-${a}-plan-${o}`}getFloorConfigSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,o=this.deployExt.layoutRevisionByFloor[e]??1,n=this.spatial.floors.find(d=>d.id===e),i=n?.plan?.planVersion??0,l=n?.managementBoundary?.revision;return`cfg-${a}-lay-${o}-plan-${i}${l?`-boundary-${l}`:""}${n?.zoneLayoutRevision?`-zones-${n.zoneLayoutRevision}`:""}`}invalidateFloorVerification(e,a=!0,o=this.deployExt){o.configRevisionByFloor[e]=(o.configRevisionByFloor[e]??1)+1,delete o.floorFttRecords[e],a&&this.markEdgeSyncDirty(e,o)}summarizeDeviceParams(e){const a=this.deployExt.deviceParams[e.id];return a?e.category==="hvac"?`制冷≥${a.coolMinC??22}°C / 制热≤${a.heatMaxC??26}°C / 节能${a.unoccupiedDelayMin??20}分`:e.category==="gateway"?`心跳${a.heartbeatSec??30}s / 断网自治${a.offlineHoldMin??120}分`:e.category==="meter"?`轮询${a.pollSec??15}s / CT×${a.ctRatio??1}`:`关灯${a.offDelayMin}分 / 恢复${a.restoreMin}分 / ${a.luxOn}–${a.luxOff}lx`:"默认出厂参数"}buildSnapshotMetaForFloor(e,a){const o=this.spatial.floors.find(p=>p.id===a),n=this.findAllDevices().filter(p=>p.floorId===a),i=new Map(n.map(p=>[p.id,p.name])),l=new Map(this.spatial.zones.map(p=>[p.id,p.name])),d=this.deployExt.edgeSyncByFloor[a]??{version:1},c=this.deployExt.floorFttRecords[a]??null;return{batchId:e,floorId:a,floorName:o?.name??a,planVersion:o?.plan?.planVersion??0,edgeSyncVersion:d.version,configSignature:this.getFloorConfigSignature(a),fttPassedAt:c?.passedAt??null,snapshotSource:"recorded",devices:n.map(p=>({id:p.id,name:p.name,category:p.category,zoneId:p.logicalZoneId,zoneLabel:p.logicalZoneId?l.get(p.logicalZoneId)??"未分配功能区":"未分配功能区",placed:!!p.planPoint,planX:p.planPoint?.x,planY:p.planPoint?.y,bound:!!p.hardwareBinding,gatewayName:p.hardwareBinding?.gatewayId?i.get(p.hardwareBinding.gatewayId)??p.hardwareBinding.gatewayId:void 0,protocol:p.hardwareBinding?.protocol,address:p.hardwareBinding?.networkAddress,portOrChannel:p.hardwareBinding?.portOrChannel,paramsSummary:this.summarizeDeviceParams(p),diagnostic:(()=>{const v=c?.diagnosticReceipt,b=v?.results.find(k=>k.targetId===p.id);return b&&v?{requestId:v.requestId,mode:v.mode,recordedAt:b.recordedAt,status:b.status}:void 0})(),physicalInstalled:p.physicalInstalled,connectivity:p.connectivity}))}}async switchOrganization(e){const a=this.orgs.find(o=>o.id===e);if(!a)throw new Error(`404 NOT_FOUND: 机构 ${e} 不存在`);this.activeOrgId=a.id,this.spatial=a.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):this.activeOrgId===bt?[{id:"dlv-e7f-20261120",projectId:oe.projectId,floorId:oe.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}]:[],this.persistSpatial()}async createOrganization(e){if(this.requireSession().role!=="org_admin")throw new Error("403 FORBIDDEN: 仅机构管理员可新建机构");const o=e.trim()||"新建机构",n={id:`org-${Date.now().toString(36)}`,name:o,spatial:{projects:[],buildings:[],floors:[],zones:[]}};return this.orgs.push(n),this.activeOrgId=n.id,this.spatial=n.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=[],this.persistSpatial(),this.pushAudit("org.create",n.id,"success",o),{id:n.id,name:n.name,projectCount:0}}sessionForDemoRole(e){const a=structuredClone(Nt[e]);return this.applyOrganizationResourceScope(a),a}applyOrganizationResourceScope(e){if(this.activeOrgId===bt)return;const a=this.orgs.find(i=>i.id===this.activeOrgId)?.projectGrants?.[e.userId]??[],o=this.spatial.projects.filter(i=>e.role==="org_admin"||a.includes(i.id));e.scope.allowedProjectIds=o.map(i=>i.id);const n=this.spatial.buildings.filter(i=>e.scope.allowedProjectIds.includes(i.projectId));e.scope.allowedBuildingIds=n.map(i=>i.id),e.scope.allowedFloorIds=this.spatial.floors.filter(i=>e.scope.allowedBuildingIds.includes(i.buildingId)).map(i=>i.id),e.scope.allowedZoneIds=void 0}syncAdminScopesFromSpatial(){if(this.activeOrgId!==bt){this.activeSession&&this.applyOrganizationResourceScope(this.activeSession);return}const e=this.spatial.projects.map(n=>n.id),a=this.spatial.buildings.map(n=>n.id),o=this.spatial.floors.map(n=>n.id);for(const n of[Nt.org_admin,Nt.project_admin])n.scope.allowedProjectIds=[...e],n.scope.allowedBuildingIds=[...a],n.scope.allowedFloorIds=[...o];if(this.activeSession){const{scope:n}=Nt[this.activeSession.role];this.activeSession.scope.allowedProjectIds=[...n.allowedProjectIds],this.activeSession.scope.allowedBuildingIds=[...n.allowedBuildingIds],this.activeSession.scope.allowedFloorIds=[...n.allowedFloorIds],this.activeSession.scope.allowedZoneIds=n.allowedZoneIds?.slice()}}async getSpatialTree(){const e=this.requireSession();if(typeof localStorage<"u"&&localStorage.getItem(ua)){const p=this.loadOrgs(),v=p.find(b=>b.id===this.activeOrgId);v&&(this.orgs=p,this.spatial=v.spatial)}this.applyOrganizationResourceScope(e);const a=this.spatial.projects.filter(p=>e.scope.allowedProjectIds.includes(p.id)),o=this.spatial.buildings.filter(p=>e.scope.allowedBuildingIds.includes(p.id)),n=new Set(o.map(p=>p.id)),i=this.spatial.floors.filter(p=>n.has(p.buildingId)),l=new Set(i.map(p=>p.id)),d=this.spatial.zones.filter(p=>l.has(p.floorId)&&e.scope.allowedFloorIds.includes(p.floorId)&&(!e.scope.allowedZoneIds?.length||e.scope.allowedZoneIds.includes(p.id))),c=structuredClone({projects:a,buildings:o,floors:i,zones:d});return this.record("REST","getSpatialTree","GET /api/v1/spatial/tree",{projects:c.projects.length,buildings:c.buildings.length,floors:c.floors.length}),c}async createProject(e){return this.withSpatialOrg((a,o)=>{const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error("403 FORBIDDEN: 当前角色无权创建项目");const i=e.name.trim();if(!i)throw new Error("400 BAD_REQUEST: 请填写项目名称");const l={id:`project-${crypto.randomUUID()}`,name:i,timezone:"Asia/Shanghai",city:e.city?.trim()||void 0,address:e.address?.trim()||void 0,location:e.location,imageUrl:e.imageUrl},d=a.projectGrants??{},c=this.activeOrgId===bt||n.role==="org_admin"?o:o.map(p=>p.id===a.id?{...p,projectGrants:{...d,[n.userId]:[...d[n.userId]??[],l.id]}}:p);if(this.saveSpatialChange(c,{...a.spatial,projects:[...a.spatial.projects,l]}),n.scope.allowedProjectIds.push(l.id),this.activeOrgId===bt){const p=new Set([Nt.org_admin,Nt[n.role]]);for(const v of p)v.scope.allowedProjectIds.push(l.id)}return this.record("REST","createProject","POST /api/v1/projects",l,e),this.pushAudit("project.create",l.id,"success",i),structuredClone(l)})}async updateProject(e,a){return this.withSpatialOrg((o,n)=>{const i=this.requireSession();if(!i.scope.canEditDeployment||!i.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 当前角色无权修改项目");const l=o.spatial.projects.find(p=>p.id===e);if(!l)throw new Error("404 NOT_FOUND: 目标项目不存在");const d={...l,...a,location:a.location===void 0?l.location:a.location??void 0};if(!d.name.trim())throw new Error("400 BAD_REQUEST: 请填写项目名称");const c={...o.spatial,projects:o.spatial.projects.map(p=>p.id===e?d:p)};return this.saveSpatialChange(n,c),this.record("REST","updateProject",`PATCH /api/v1/projects/${e}`,d,a),this.pushAudit("project.update",e,"success",d.name),structuredClone(d)})}async deleteProject(e){return this.deleteSpatialObject("project",e)}async createBuildingWithFloors(e){const a=()=>{const o=this.requireSession();if(!o.scope.canEditDeployment||!o.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 当前角色无权在该项目创建楼宇。");let n=this.orgs;if(typeof localStorage<"u"){const S=localStorage.getItem(ua);if(S){const j=JSON.parse(S);if(!Array.isArray(j)||!j.every(V=>V?.id&&Array.isArray(V.spatial?.projects)))throw new Error("409 CONFLICT: 机构资料已变化，请重新加载后创建。");n=j}}const i=n.find(S=>S.id===this.activeOrgId);if(!i?.spatial.projects.some(S=>S.id===e.projectId))throw new Error("404 NOT_FOUND: 当前机构不存在目标项目。");const l=e.requestId?.trim(),d=e.name?.trim(),c=S=>S==null||Number.isFinite(S)&&S>=0;if(!l||!d||!Number.isInteger(e.aboveFloors)||e.aboveFloors<0||e.aboveFloors>It.above||!Number.isInteger(e.belowFloors)||e.belowFloors<0||e.belowFloors>It.below||typeof e.hasRoof!="boolean"||!["whole","selected"].includes(e.managedFloorMode)||!c(e.areaSqm)||!Array.isArray(e.floors)||e.floors.length>It.total)throw new Error("400 BAD_REQUEST: 请核对楼宇名称、请求编号、地上及地下层数和面积。");const p=new Set,v=new Set,b=e.floors.map(S=>{const j=S.name?.trim(),V=Number.isInteger(S.level)&&(S.kind==="above"?S.level>=1&&S.level<=e.aboveFloors:S.kind==="below"?S.level<=-1&&S.level>=-e.belowFloors:S.kind==="roof"&&e.hasRoof&&S.level===It.roofLevel),A=`${S.kind}:${S.level}`,W=j?.normalize("NFKC").toLocaleLowerCase();if(!V||!j||!c(S.areaSqm)||p.has(A)||v.has(W))throw new Error("400 BAD_REQUEST: 楼层名称或层号重复、超出楼宇结构范围，或面积无效。");return p.add(A),v.add(W),{kind:S.kind,level:S.level,name:j,areaSqm:S.areaSqm??null}}),k=e.aboveFloors+e.belowFloors+Number(e.hasRoof);if(!b.length||e.managedFloorMode==="whole"&&b.length!==k)throw new Error("400 BAD_REQUEST: 整栋管理须包含全部声明楼层，指定楼层至少选择一层。");const m={projectId:e.projectId,name:d,aboveFloors:e.aboveFloors,belowFloors:e.belowFloors,hasRoof:e.hasRoof,managedFloorMode:e.managedFloorMode,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl,floors:b},F=JSON.stringify({...m,floors:[...b].sort((S,j)=>S.kind.localeCompare(j.kind)||S.level-j.level)}),h=Object.hasOwn(i.buildingCreationRequests??{},l)?i.buildingCreationRequests[l]:void 0;let I;if(h){if(h.userId!==o.userId||!o.scope.allowedBuildingIds.includes(h.result.building.id)||!h.result.floors.every(S=>o.scope.allowedFloorIds.includes(S.id)))throw new Error("403 FORBIDDEN: 当前会话无权读取该楼宇创建记录。");if(h.signature!==F)throw new Error("409 CONFLICT: 请求编号已用于其他楼宇创建内容。");if(I=structuredClone(h.result),!i.spatial.buildings.some(S=>S.id===I.building.id)||I.floors.some(S=>!i.spatial.floors.some(j=>j.id===S.id&&j.buildingId===I.building.id)))throw new Error("409 CONFLICT: 该请求创建的楼宇或楼层已移除，请重新核对。")}else{const S=d.normalize("NFKC").toLocaleLowerCase();if(i.spatial.buildings.some(ae=>ae.projectId===e.projectId&&ae.name.trim().normalize("NFKC").toLocaleLowerCase()===S))throw new Error("409 CONFLICT: 当前项目已存在同名楼宇。");const j=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,V={id:`building-${j}`,projectId:m.projectId,name:m.name,aboveFloors:m.aboveFloors,belowFloors:m.belowFloors,hasRoof:m.hasRoof,managedFloorMode:m.managedFloorMode,areaSqm:m.areaSqm,imageUrl:m.imageUrl};I={building:V,floors:b.map(ae=>({...ae,id:`floor-${j}-${ae.kind}-${Math.abs(ae.level)}`,buildingId:V.id,plan:null}))};const A={...i.spatial,buildings:[...i.spatial.buildings,I.building],floors:[...i.spatial.floors,...I.floors]},W={...i,spatial:A,buildingCreationRequests:{...i.buildingCreationRequests,[l]:{userId:o.userId,signature:F,result:structuredClone(I)}}},ee=n.map(ae=>ae.id===i.id?W:ae);typeof localStorage<"u"&&localStorage.setItem(ua,JSON.stringify(ee)),n=ee}this.orgs=n,this.spatial=this.orgs.find(S=>S.id===this.activeOrgId).spatial;const f=new Set([o]);if(this.activeOrgId===bt)for(const S of[Nt.org_admin,Nt.project_admin])S.scope.allowedProjectIds.includes(e.projectId)&&f.add(S);for(const{scope:S}of f)S.allowedBuildingIds=[...new Set([...S.allowedBuildingIds,I.building.id])],S.allowedFloorIds=[...new Set([...S.allowedFloorIds,...I.floors.map(j=>j.id)])];return this.record("REST","createBuildingWithFloors","POST /api/v1/buildings/with-floors",I,e),h||this.pushAudit("building.create_with_floors",I.building.id,"success",`${I.building.name} · ${I.floors.length} 层`),structuredClone(I)};return typeof window<"u"&&typeof navigator<"u"&&navigator.locks?navigator.locks.request(ua,a):a()}async upsertBuilding(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护楼宇`);let o=e.id?this.spatial.buildings.find(n=>n.id===e.id):void 0;return o?(o.name=e.name.trim()||o.name,o.aboveFloors=Math.max(0,e.aboveFloors),o.belowFloors=Math.max(0,e.belowFloors),o.hasRoof=e.hasRoof,e.areaSqm!==void 0&&(o.areaSqm=e.areaSqm),e.imageUrl!==void 0&&(o.imageUrl=e.imageUrl)):(o={id:`building-${Date.now().toString(36)}`,projectId:e.projectId,name:e.name.trim()||"新建楼宇",aboveFloors:Math.max(1,e.aboveFloors),belowFloors:Math.max(0,e.belowFloors),hasRoof:e.hasRoof,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl??"./media/building-e.webp"},this.spatial.buildings.push(o)),this.persistSpatial(),this.record("REST","upsertBuilding","PUT /api/v1/buildings",o,e),this.pushAudit("building.upsert",o.id,"success",o.name),structuredClone(o)}async updateBuilding(e,a){return this.withSpatialOrg((o,n)=>{this.requireFloorWriteScope(e,void 0,o.spatial);const i=o.spatial.buildings.find(c=>c.id===e);if(i.managedFloorMode==="selected"&&(a.aboveFloors!==void 0||a.belowFloors!==void 0||a.hasRoof!==void 0))throw new Error("400 BAD_REQUEST: 指定楼层由楼层清单维护");const l={...i,...a};if(!l.name.trim())throw new Error("400 BAD_REQUEST: 请填写楼宇名称");const d={...o.spatial,buildings:o.spatial.buildings.map(c=>c.id===e?l:c)};return this.saveSpatialChange(n,d),this.record("REST","updateBuilding",`PATCH /api/v1/buildings/${e}`,l,a),this.pushAudit("building.update",e,"success",l.name),structuredClone(l)})}async deleteBuilding(e){return this.deleteSpatialObject("building",e)}async deleteSpatialObject(e,a){return this.withSpatialOrg((o,n)=>{const{spatial:i}=o,{scope:l}=this.requireSession(),d=e==="project",c=d?a:i.buildings.find(h=>h.id===a)?.projectId;if(!c||!i.projects.some(h=>h.id===c))throw new Error("404 NOT_FOUND: 目标对象不存在。");const p=new Set(i.buildings.filter(h=>d?h.projectId===a:h.id===a).map(h=>h.id)),v=new Set(i.floors.filter(h=>p.has(h.buildingId)).map(h=>h.id));if(!l.canEditDeployment||l.allowedZoneIds?.length||!l.allowedProjectIds.includes(c)||[...p].some(h=>!l.allowedBuildingIds.includes(h))||[...v].some(h=>!l.allowedFloorIds.includes(h)))throw new Error("403 FORBIDDEN: 删除需要整个对象的管理权限。");const b=this.orgDevices(this.latestDeployExtensions()).filter(h=>v.has(h.floorId)),k=Rs(b);if(k)throw new Error(`409 CONFLICT: ${k}`);this.saveSpatialChange(n,{...i,projects:d?i.projects.filter(h=>h.id!==a):i.projects,buildings:i.buildings.filter(h=>!p.has(h.id)),floors:i.floors.filter(h=>!v.has(h.id)),zones:i.zones.filter(h=>!v.has(h.floorId))});const m=new Set([l]);if(this.activeOrgId===bt)for(const h of Object.values(Nt))m.add(h.scope);for(const h of m)d&&(h.allowedProjectIds=h.allowedProjectIds.filter(I=>I!==a)),h.allowedBuildingIds=h.allowedBuildingIds.filter(I=>!p.has(I)),h.allowedFloorIds=h.allowedFloorIds.filter(I=>!v.has(I));const F=d?"projects":"buildings";this.record("REST",d?"deleteProject":"deleteBuilding",`DELETE /api/v1/${F}/${a}`,{ok:!0}),this.pushAudit(`${e}.delete`,a,"success")})}requireFloorWriteScope(e,a,o=this.spatial){const n=this.requireSession(),i=o.buildings.find(l=>l.id===e);if(!i)throw new Error("404 NOT_FOUND: 目标楼宇不存在。");if(a&&!o.floors.some(l=>l.id===a&&l.buildingId===e))throw new Error("404 NOT_FOUND: 目标楼层不存在或不属于当前楼宇。");if(!n.scope.canEditDeployment||!n.scope.allowedProjectIds.includes(i.projectId)||!n.scope.allowedBuildingIds.includes(e)||a&&!n.scope.allowedFloorIds.includes(a))throw new Error("403 FORBIDDEN: 当前角色无权维护该楼宇或楼层。")}requireManagedFloorPoint(e,a){const o=e.managementBoundary;if(o?.mode==="partial"){if(ra(e))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");if(!ss(a)||!wo(o.vertices,a))throw new Error("400 BAD_REQUEST: 点位须在当前楼层的管理边界内。")}}async upsertFloor(e){return this.withSpatialOrg((a,o)=>{const{spatial:n}=a;this.requireFloorWriteScope(e.buildingId,e.id,n);const i=n.floors.find(p=>p.id===e.id),l=i?{...i}:{id:`floor-${crypto.randomUUID()}`,buildingId:e.buildingId,plan:null,name:"",kind:e.kind,level:e.level};l.name=e.name.trim()||i?.name||`${e.level}F`,l.kind=e.kind,l.level=e.level,e.areaSqm!==void 0&&(l.areaSqm=e.areaSqm);const d=i?.plan?.planVersion??0;let c;if(e.planImageUrl!==void 0){if(e.expectedPlanVersion!==void 0&&e.expectedPlanVersion!==d)throw new Error("409 CONFLICT: 图纸版本已变化，请重新载入该楼层。");if(e.planImageUrl===null&&(l.managementBoundary?.mode==="partial"||n.zones.some(p=>p.floorId===l.id&&p.outline)))throw new Error("409 CONFLICT: 当前楼层带有已绘制的区域，不能清空基础图纸。请更换图纸后复核。");if(e.planImageUrl!==(i?.plan?.imageUrl??null)){const p=new Date().toISOString(),v=d+1;if(l.plan=e.planImageUrl?{floorId:l.id,imageUrl:e.planImageUrl,planVersion:v,updatedAt:p}:null,i?.plan){const b=this.latestDeployExtensions();(this.orgDevices(b).some(m=>m.floorId===l.id)||!l.plan)&&(c=structuredClone(b),l.plan?c.planChangeAlerts[l.id]={floorId:l.id,planChangedAt:p,previousVersion:d,currentVersion:v}:delete c.planChangeAlerts[l.id],delete c.floorFttRecords[l.id],c.configRevisionByFloor[l.id]=(c.configRevisionByFloor[l.id]??1)+1)}}}return this.saveSpatialChange(o,{...n,floors:i?n.floors.map(p=>p.id===l.id?l:p):[...n.floors,l]},c),i||(this.syncAdminScopesFromSpatial(),this.activeSession&&!this.activeSession.scope.allowedFloorIds.includes(l.id)&&this.activeSession.scope.allowedFloorIds.push(l.id)),this.record("REST","upsertFloor","PUT /api/v1/floors",{id:l.id,name:l.name,hasPlan:!!l.plan}),this.pushAudit("floor.upsert",l.id,"success",l.name),structuredClone(l)})}latestDeployExtensions(){const e=`${Bn}.${this.activeOrgId}`;return typeof localStorage<"u"&&localStorage.getItem(e)?this.loadDeployExtensions():this.deployExt}orgDevices(e){return[...this.activeOrgId===bt?e.seedDevicesOverride??this.devices:[],...e.extraDevices]}async saveFloorManagementBoundary(e){return this.withSpatialOrg((a,o)=>this.commitFloorManagementBoundary(e,a,o))}async withSpatialOrg(e){const a=this.activeOrgId,o=this.requireSession().userId,n=()=>{if(a!==this.activeOrgId||o!==this.requireSession().userId)throw new Error("409 CONFLICT: 当前机构或账号已切换。");const l=typeof localStorage>"u"?null:localStorage.getItem(ua),d=l?JSON.parse(l):this.orgs,c=d.find(p=>p.id===a);if(!c)throw new Error("404 NOT_FOUND: 目标机构不存在。");return e(c,d)},i=typeof window>"u"?void 0:window.navigator?.locks;return i?i.request(ua,n):n()}saveSpatialChange(e,a,o){const n=e.map(i=>i.id===this.activeOrgId?{...i,spatial:a}:i);if(typeof localStorage<"u"){const i=`${Bn}.${this.activeOrgId}`,l=o?localStorage.getItem(i):null;let d=!1;try{o&&(localStorage.setItem(i,JSON.stringify(o)),d=!0),localStorage.setItem(ua,JSON.stringify(n))}catch{throw d&&(l===null?localStorage.removeItem(i):localStorage.setItem(i,l)),new Error("507 INSUFFICIENT_STORAGE: 本地存储不可用，更改未保存。")}}this.orgs=n,this.spatial=a,o&&(this.deployExt=o,o.seedDevicesOverride&&this.activeOrgId===bt&&(this.devices=structuredClone(o.seedDevicesOverride)))}commitFloorManagementBoundary(e,a,o){const n=a.spatial.floors.find(j=>j.id===e.floorId);if(!n)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(n.buildingId,n.id,a.spatial),this.requireSession().scope.allowedZoneIds?.length)throw new Error("403 FORBIDDEN: 当前仅有部分功能区权限。");const i=n.plan?.planVersion??0,l=n.managementBoundary,d=l?.revision??0;if(e.expectedPlanVersion!==i||e.expectedBoundaryRevision!==d)throw new Error("409 CONFLICT: 楼层图纸或管理边界已变更，请刷新后重新核对。");const c=e.boundary;if(c.mode==="whole"&&l?.mode!=="partial")return structuredClone(n);if(c.mode==="partial"&&(!n.plan||!no(c.vertices)))throw new Error("400 BAD_REQUEST: 先上传楼层图，再沿管理区域绘制至少 3 个不交叉的边界顶点。");const p=c.mode==="partial"?c.areaName.trim():"";if(c.mode==="partial"&&(!p||p.length>80))throw new Error("400 BAD_REQUEST: 管理区域名称应为 1 到 80 个字符。");const v=c.mode==="partial"&&l?.mode==="partial"&&l.vertices.length===c.vertices.length&&l.vertices.every((j,V)=>j.x===c.vertices[V]?.x&&j.y===c.vertices[V]?.y);if(v&&l?.mode==="partial"&&l.areaName===p&&l.planVersion===i)return structuredClone(n);const b=this.latestDeployExtensions(),k=this.orgDevices(b).filter(j=>j.floorId===n.id),m=b.lightMarkers.filter(j=>j.floorId===n.id),F=a.spatial.zones.filter(j=>j.floorId===n.id),h=(l?.mode??"whole")!==c.mode;if(!v&&(h&&(F.length||k.length||m.length)||F.some(j=>!j.outline)))throw new Error("409 CONFLICT: 本层已有功能区或设备。请先核对现有配置并迁移，再调整管理范围。");if(!v&&c.mode==="partial"&&F.some(j=>j.outline&&!Oi(c.vertices,j.outline.vertices)))throw new Error("409 CONFLICT: 新管理边界会截断已有功能区。请先核对其轮廓。");if(c.mode==="partial"&&(k.some(j=>j.planPoint&&!wo(c.vertices,j.planPoint))||m.some(j=>!wo(c.vertices,j))))throw new Error("409 CONFLICT: 新边界会排除已有设备或回路灯点。请先核对点位。");const I=c.mode==="whole"?{mode:"whole",revision:d+1}:{mode:"partial",revision:d+1,areaName:p,planVersion:i,vertices:structuredClone(c.vertices)},f={...n,managementBoundary:I},S={...a.spatial,floors:a.spatial.floors.map(j=>j.id===n.id?f:j)};return this.saveSpatialChange(o,S),this.record("REST","saveFloorManagementBoundary",`PUT /api/v1/floors/${n.id}/management-boundary`,f),this.pushAudit("floor.management_boundary",n.id,"success",c.mode==="whole"?"整层":p),structuredClone(f)}async deleteFloor(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除楼层`);const o=this.findAllDevices().filter(n=>n.floorId===e).length;if(o>0)throw new Error(`400 BAD_REQUEST: 当前楼层已关联 ${o} 台设备，请先清理或解绑后再删除`);this.spatial.floors=this.spatial.floors.filter(n=>n.id!==e),this.spatial.zones=this.spatial.zones.filter(n=>n.floorId!==e),delete this.deployExt.planChangeAlerts[e],delete this.deployExt.floorFttRecords[e],this.persistSpatial(),this.persistDeployExtensions(),this.record("REST","deleteFloor",`DELETE /api/v1/floors/${e}`,{ok:!0}),this.pushAudit("floor.delete",e,"success")}requireZoneScope(e,a,o){this.requireFloorWriteScope(e.buildingId,e.id,a);const n=this.requireSession().scope.allowedZoneIds;if(n?.length&&(!o||!n.includes(o)))throw new Error("403 FORBIDDEN: 功能区不在授权范围内。")}async upsertZone(e){return this.withSpatialOrg((a,o)=>{const{spatial:n}=a,i=n.floors.find(m=>m.id===e.floorId);if(!i)throw new Error("404 NOT_FOUND: 目标楼层不存在。");this.requireZoneScope(i,n,e.id);const l=e.id?n.zones.find(m=>m.id===e.id&&m.floorId===i.id):void 0;if(e.id&&!l)throw new Error("404 NOT_FOUND: 该功能区不属于当前楼层或已删除。");const d=l?.revision??0,{drawing:c}=e;if((c||e.expectedRevision!==void 0)&&e.expectedRevision!==d)throw new Error("409 CONFLICT: 功能区已变更，请重新载入楼层。");const p=e.name.trim();if(!p||p.length>80||!["lab","office","corridor","meeting","utility","outdoor"].includes(e.category))throw new Error("400 BAD_REQUEST: 请填写 1 至 80 个字符的功能区名称并选择有效类型。");let v=l?.outline;if(c){if(c.expectedPlanVersion!==i.plan?.planVersion||c.expectedBoundaryRevision!==(i.managementBoundary?.revision??0))throw new Error("409 CONFLICT: 楼层图或管理边界已变更，请重新核对。");const m=Zs(i,n.zones,c.vertices,l?.id);if(m)throw new Error(`400 BAD_REQUEST: ${m}`);v={planVersion:c.expectedPlanVersion,vertices:structuredClone(c.vertices)}}if(l&&l.name===p&&l.category===e.category&&(!c||l.outline?.planVersion===v?.planVersion&&l.outline?.vertices.length===c.vertices.length&&l.outline.vertices.every((m,F)=>m.x===c.vertices[F]?.x&&m.y===c.vertices[F]?.y)))return structuredClone(l);const b={id:l?.id??`zone-${crypto.randomUUID()}`,floorId:i.id,name:p,category:e.category,revision:d+1,...v?{outline:v}:{}},k=l?n.zones.map(m=>m.id===l.id?b:m):[...n.zones,b];return this.saveSpatialChange(o,{...n,zones:k,floors:n.floors.map(m=>m.id===i.id?{...m,zoneLayoutRevision:(m.zoneLayoutRevision??0)+1}:m)}),this.record("REST","upsertZone","PUT /api/v1/zones",b),this.pushAudit("zone.upsert",b.id,"success",p),structuredClone(b)})}async deleteZone(e,a){await this.withSpatialOrg((o,n)=>{const{spatial:i}=o,l=i.zones.find(m=>m.id===e),d=i.floors.find(m=>m.id===l?.floorId);if(!l||!d)throw new Error("404 NOT_FOUND: 功能区已删除。");if(this.requireZoneScope(d,i,l.id),a!==void 0&&a!==(l.revision??0))throw new Error("409 CONFLICT: 功能区已变更，请重新确认删除。");const c=this.latestDeployExtensions(),p=o.id===bt?c.seedDevicesOverride??this.devices:[],v=m=>m.floorId===d.id&&m.logicalZoneId===e,b=m=>v(m)?{...m,logicalZoneId:null,version:m.version+1}:m,k=p.some(v)||c.extraDevices.some(v)?{...c,extraDevices:c.extraDevices.map(b),...p.some(v)?{seedDevicesOverride:p.map(b)}:{}}:void 0;this.saveSpatialChange(n,{...i,zones:i.zones.filter(m=>m.id!==e),floors:i.floors.map(m=>m.id===d.id?{...m,zoneLayoutRevision:(m.zoneLayoutRevision??0)+1}:m)},k),this.record("REST","deleteZone",`DELETE /api/v1/zones/${e}`,{ok:!0}),this.pushAudit("zone.delete",e,"success",l.name)})}async copyZonesToFloors(e,a){return this.withSpatialOrg((o,n)=>{const{spatial:i}=o,l=i.floors.find(v=>v.id===e);if(!l)throw new Error("404 NOT_FOUND: 找不到来源楼层。");this.requireZoneScope(l,i);const d=i.zones.filter(v=>v.floorId===l.id),c=[],p=new Set;for(const v of new Set(a)){if(v===l.id)continue;const b=i.floors.find(m=>m.id===v&&m.buildingId===l.buildingId);if(!b)throw new Error("404 NOT_FOUND: 目标楼层不属于当前楼宇。");this.requireZoneScope(b,i);const k=new Set(i.zones.filter(m=>m.floorId===v).map(m=>m.name));for(const m of d){const F=m.name.startsWith(l.name+" ")?m.name.slice(l.name.length).trimStart():m.name,h=`${b.name} ${F}`;k.has(h)||(c.push({id:`zone-${crypto.randomUUID()}`,floorId:v,name:h,category:m.category,revision:1}),k.add(h),p.add(v))}}return c.length&&this.saveSpatialChange(n,{...i,zones:[...i.zones,...c],floors:i.floors.map(v=>p.has(v.id)?{...v,zoneLayoutRevision:(v.zoneLayoutRevision??0)+1}:v)}),this.record("REST","copyZonesToFloors","POST /api/v1/zones/copy",{sourceFloorId:e,added:c.length}),c.length})}async getFloorDevices(e){const a=this.requireSession();if(!e)return[];if(!a.scope.allowedFloorIds.includes(e)){const n={code:"FORBIDDEN",status:403,message:`当前角色「${a.roleLabel}」无权访问目标楼层`};throw this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,n),this.pushAudit("floor.read",e,"denied",n.message),new Error(`403 FORBIDDEN: ${n.message}`)}let o=structuredClone(this.findAllDevices().filter(n=>n.floorId===e));return a.scope.allowedZoneIds?.length&&(o=o.filter(n=>n.logicalZoneId&&a.scope.allowedZoneIds.includes(n.logicalZoneId))),this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,{count:o.length}),o}async dispatchControlBatch(e){const a=this.requireSession();if(!a.scope.canControlDevices||!a.scope.allowedFloorIds.includes(e.floorId))throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权下发控制指令`);const o=`batch-e7f-${Date.now().toString(36)}`,n={batchId:o,floorId:e.floorId,createdBy:a.userId,createdAt:new Date().toISOString(),receipts:e.targets.map(i=>({deviceId:i.deviceId,command:i.command,targetValue:i.targetValue,status:"queued"}))};return this.batches.set(o,n),this.record("REST","dispatchControlBatch","POST /api/v1/control/batches",n,e),this.pushAudit("control.dispatch",o,"success",`下发 ${e.targets.length} 台设备`),n.receipts.forEach((i,l)=>{const d=this.devices.find(c=>c.id===i.deviceId);setTimeout(()=>{i.status="dispatched",i.dispatchedAt=new Date().toISOString(),this.emit({type:"control.receipt.updated",batchId:o,deviceId:i.deviceId,status:"dispatched",at:i.dispatchedAt})},280+l*120),setTimeout(()=>{const c=new Date().toISOString();!d||d.connectivity==="offline"?(i.status="timeout",i.errorCode="GATEWAY_READBACK_TIMEOUT",i.errorMessage="设备离线，网关未收到回读确认",i.verifiedAt=c):(i.status="verified_success",i.observedValue=i.targetValue,i.verifiedAt=c,this.applyObservedTelemetry(d,i.command,i.targetValue,c)),this.emit({type:"control.receipt.updated",batchId:o,deviceId:i.deviceId,status:i.status,observedValue:i.observedValue,at:c})},900+l*220)}),structuredClone(n)}applyObservedTelemetry(e,a,o,n){a==="lighting.dimming"&&e.telemetry.dimming?(e.telemetry.dimming={...e.telemetry.dimming,value:o,collectedAt:n,stale:!1},e.telemetry.power&&(e.telemetry.power={...e.telemetry.power,value:Number(o)>0,collectedAt:n,stale:!1})):(a==="lighting.power"||a==="hvac.power")&&e.telemetry.power?e.telemetry.power={...e.telemetry.power,value:o,collectedAt:n,stale:!1}:a==="hvac.setpoint"&&e.telemetry.setpoint&&(e.telemetry.setpoint={...e.telemetry.setpoint,value:o,collectedAt:n,stale:!1}),this.emit({type:"telemetry.updated",floorId:e.floorId,deviceId:e.id,collectedAt:n,values:{[a]:o}})}async getControlBatch(e){this.requireSession();const a=this.batches.get(e);if(!a)throw new Error(`404 NOT_FOUND: 批次 ${e} 不存在`);return structuredClone(a)}async listAlarms(e){const a=this.requireSession();return this.activeOrgId!==bt?[]:!a.scope.allowedFloorIds.includes(e)||e!==oe.floorId?[]:structuredClone(this.alarms)}async acknowledgeAlarm(e,a){const o=this.requireSession();if(!o.scope.canManageAlarms){const i=`角色「${o.roleLabel}」仅可查看告警，无权确认`;throw this.pushAudit("alarm.acknowledge",e,"denied",i),new Error(`403 FORBIDDEN: ${i}`)}const n=this.alarms.find(i=>i.id===e);if(!n)throw new Error(`404 NOT_FOUND: 告警 ${e} 不存在`);return n.status="acknowledged",n.acknowledgedAt=new Date().toISOString(),n.acknowledgedBy=o.displayName,this.record("REST","acknowledgeAlarm",`POST /api/v1/alarms/${e}/acknowledge`,n,{note:a}),this.pushAudit("alarm.acknowledge",e,"success",a),this.emit({type:"alarm.changed",floorId:n.floorId,alarmId:e,status:"acknowledged",at:n.acknowledgedAt}),structuredClone(n)}async listWorkOrders(e){const a=this.requireSession();return this.activeOrgId!==bt?[]:!a.scope.allowedFloorIds.includes(e)||e!==oe.floorId?[]:structuredClone(this.workOrders)}async createWorkOrder(e){const a=this.requireSession();if(!a.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建工单`);const o=new Date().toISOString(),n={id:`wo-e7f-${Date.now().toString(36)}`,projectId:oe.projectId,buildingId:oe.buildingId,floorId:e.floorId,deviceId:e.deviceId??null,alarmId:e.alarmId??null,title:e.title,description:e.description,status:"open",assigneeId:null,createdAt:o,updatedAt:o};if(this.workOrders.unshift(n),e.alarmId){const i=this.alarms.find(l=>l.id===e.alarmId);i&&(i.workOrderId=n.id)}return this.record("REST","createWorkOrder","POST /api/v1/work-orders",n,e),this.pushAudit("work_order.create",n.id,"success",n.title),structuredClone(n)}async updateWorkOrderStatus(e,a){const o=this.requireSession();if(!o.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权流转工单`);const n=this.workOrders.find(i=>i.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工单 ${e} 不存在`);return n.status=a,n.updatedAt=new Date().toISOString(),this.record("REST","updateWorkOrderStatus",`PATCH /api/v1/work-orders/${e}`,n,{status:a}),this.pushAudit("work_order.update",e,"success",`状态更新为 ${a}`),structuredClone(n)}editFloorDevice(e,a,o){return this.withSpatialOrg((n,i)=>{const l=this.latestDeployExtensions(),d=n.id===bt?l.seedDevicesOverride??this.devices:[],c=d.find(F=>F.id===e)??l.extraDevices.find(F=>F.id===e),p=n.spatial.floors.find(F=>F.id===c?.floorId&&F.buildingId===c.buildingId);if(!c||!p)throw new Error("404 NOT_FOUND: 找不到设备或其所属楼层。");if(this.requireZoneScope(p,n.spatial,c.logicalZoneId??void 0),a!==void 0&&c.version!==a)throw new Error(`409 CONFLICT: 设备版本已变更为 v${c.version}，请刷新后重试。`);const v=structuredClone(l),b=o(c,p,v,n.spatial);if(b===c)return structuredClone(c);const k={...b,version:c.version+1},m=F=>F.id===e?k:F;return d.includes(c)?v.seedDevicesOverride=d.map(m):v.extraDevices=v.extraDevices.map(m),this.saveSpatialChange(i,n.spatial,v),structuredClone(k)})}async updateDevicePlanPoint(e){const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(o,n,i)=>{if(o.floorId!==e.floorId)throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");if(!n.plan||n.plan.planVersion!==e.planVersion)throw new Error("409 CONFLICT: 楼层图纸版本已变更，请刷新后重试。");if(!ss(e))throw new Error("400 BAD_REQUEST: 坐标须在楼层图内。");const l=Number(e.x.toFixed(4)),d=Number(e.y.toFixed(4));this.requireManagedFloorPoint(n,{x:l,y:d});const c=o.planPoint;return c?.floorId===n.id&&c.planVersion===e.planVersion&&Math.abs(c.x-l)<1e-4&&Math.abs(c.y-d)<1e-4?o:(i.layoutRevisionByFloor[n.id]=(i.layoutRevisionByFloor[n.id]??1)+1,{...o,planPoint:{floorId:n.id,planVersion:e.planVersion,x:l,y:d}})});return a.version!==e.expectedVersion&&(this.record("REST","updateDevicePlanPoint",`PATCH /api/v1/devices/${e.deviceId}/plan-point`,a,e),this.pushAudit("device.plan_point",e.deviceId,"success",`坐标更新 (${a.planPoint.x}, ${a.planPoint.y})`)),a}async updateDeviceHardwareBinding(e){if(e.modbusUnitId!==void 0&&(!e.protocol.startsWith("modbus_")||!Number.isInteger(e.modbusUnitId)||e.modbusUnitId<(e.protocol==="modbus_rtu"?1:0)||e.modbusUnitId>(e.protocol==="modbus_rtu"?247:255)))throw new Error("400 BAD_REQUEST: Modbus 单元地址超出协议范围");const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(o,n,i)=>{const l=new Date().toISOString();return this.invalidateFloorVerification(n.id,!0,i),{...o,physicalInstalled:e.physicalInstalled,physicalVerifiedAt:e.physicalInstalled?l:null,hardwareBinding:{gatewayId:e.gatewayId,protocol:e.protocol,networkAddress:e.networkAddress,portOrChannel:e.portOrChannel,...e.modbusUnitId!==void 0?{modbusUnitId:e.modbusUnitId}:{},boundAt:l,boundBy:this.requireSession().displayName},connectivity:o.connectivity==="unknown"?"online":o.connectivity}});return this.record("REST","updateDeviceHardwareBinding",`PUT /api/v1/devices/${e.deviceId}/hardware-binding`,a,e),this.pushAudit("device.hardware_binding",e.deviceId,"success",`${e.protocol} ${e.networkAddress}`),a}deploymentDiagnostics=new Map;async diagnosticTargets(e){const a=this.requireSession();if(!a.scope.canEditDeployment||!a.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 无权诊断此项目");if(e.kind==="connection_probe"){const c=(await this.listConnections(e.projectId)).find(p=>p.id===e.objectId&&(p.floorId||void 0)===e.floorId);if(!c)throw new Error("通道不在当前范围");return[{id:c.id,online:c.status==="connected"}]}const o=this.spatial.floors.find(c=>c.id===e.floorId),n=this.spatial.buildings.find(c=>c.id===o?.buildingId&&c.projectId===e.projectId);if(!o||!n||!a.scope.allowedFloorIds.includes(o.id)||!a.scope.allowedBuildingIds.includes(n.id))throw new Error("403 FORBIDDEN: 楼层超出当前授权范围");const i=await this.getFloorDevices(o.id),l=[...new Set(e.deviceIds)].sort(),d=e.kind==="group_test"?(await this.listDeviceGroups(o.id)).find(c=>c.id===e.objectId)?.deviceIds.filter(c=>i.some(p=>p.id===c&&p.category!=="gateway")):e.kind==="floor_test"?e.objectId===o.id?i.map(c=>c.id):void 0:[e.objectId];if(!l.length||!d||JSON.stringify(l)!==JSON.stringify([...new Set(d)].sort()))throw new Error("诊断范围已变化，请重新选择");return l.map(c=>{const p=i.find(v=>v.id===c);if(!p)throw new Error("诊断对象不在当前范围");return{id:c,online:p.connectivity==="online"&&!!p.hardwareBinding}})}async runDeploymentDiagnostic(e){const a=this.requireSession(),o=[this.activeOrgId,a.userId,e.requestId].join("/"),n=await this.diagnosticTargets(e),i=this.deploymentDiagnostics.get(o);if(i){if(i.request.objectId!==e.objectId||i.request.kind!==e.kind||i.request.projectId!==e.projectId||i.request.floorId!==e.floorId||JSON.stringify([...i.request.deviceIds].sort())!==JSON.stringify([...e.deviceIds].sort()))throw new Error("请求编号已由其他诊断使用");return structuredClone(i.receipt)}const l={requestId:e.requestId,kind:e.kind,objectId:e.objectId,mode:"demo",results:n.map(d=>({targetId:d.id,status:d.online?"confirmed":"failed",recordedAt:new Date().toISOString(),message:d.online?"演示模拟回读":"演示对象未连通或未绑定"}))};return this.deploymentDiagnostics.set(o,{request:structuredClone(e),signature:e.floorId?this.getFloorConfigSignature(e.floorId):void 0,receipt:l}),structuredClone(l)}async getDeploymentDiagnostic(e){const a=this.deploymentDiagnostics.get([this.activeOrgId,this.requireSession().userId,e].join("/"));if(!a)throw new Error("没有此诊断记录");return await this.diagnosticTargets(a.request),structuredClone(a.receipt)}async listConnections(e){const{scope:a}=this.requireSession(),o=this.deployExt.connectionsOverride??(this.activeOrgId===bt?this.connections:[]);return structuredClone(o.filter(n=>(!e||n.projectId===e)&&a.allowedProjectIds.includes(n.projectId)&&(!n.buildingId||a.allowedBuildingIds.includes(n.buildingId))&&(!n.floorId||a.allowedFloorIds.includes(n.floorId))))}async listDeliveryBatches(e){const a=this.requireSession(),o=new Set(a.scope.allowedFloorIds);if(e&&!o.has(e))return[];const n=this.deliveryBatches.filter(i=>(!e||i.floorId===e)&&o.has(i.floorId)&&a.scope.allowedProjectIds.includes(i.projectId));return structuredClone(n)}withDeliveryState(e){return this.withSpatialOrg(a=>(this.spatial=structuredClone(a.spatial),this.deployExt=this.latestDeployExtensions(),this.deployExt.deliveryBatchesOverride&&(this.deliveryBatches=structuredClone(this.deployExt.deliveryBatchesOverride)),this.deployExt.seedDevicesOverride&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),e()))}async freezeDeliveryBatch(e,a,o){return this.withDeliveryState(()=>this.freezeCurrentFloor(e,a,o))}freezeCurrentFloor(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权冻结交付批次`);const i=this.spatial.floors.find(ee=>ee.id===e),l=i?this.spatial.buildings.find(ee=>ee.id===i.buildingId):void 0,d=this.findAllDevices().filter(ee=>ee.floorId===e);if(d.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，无法生成正式交付冻结快照。");const c=d.filter(ee=>ee.physicalInstalled&&ee.hardwareBinding).length,p=d.filter(ee=>!!ee.planPoint).length,v=d.filter(ee=>ee.connectivity==="online").length,b=this.deployExt.planChangeAlerts[e],k=this.deployExt.edgeSyncByFloor[e]??{dirty:!1,lastSyncedAt:null},m=this.getFloorConfigSignature(e);if(o&&o!==m)throw new Error("409 CONFLICT: 待冻结的配置版本已变化");if(!l)throw new Error("楼层不属于当前项目");if(this.requireFloorWriteScope(l.id,e),this.deployExt.deferredFloorIds.includes(e))throw new Error("本期暂缓楼层无法冻结");const F=this.getFloorElectricalSignature(e),h=this.deployExt.floorFttRecords[e],I=h&&!k.dirty&&h.diagnosticReceipt?.kind==="floor_test"&&h.diagnosticReceipt.objectId===e&&h.electricalSignature===F&&k.lastSyncedAt&&d.every(ee=>h.diagnosticReceipt?.results.some(ae=>ae.targetId===ee.id&&ae.status==="confirmed"))?h:null,f=[];if(i?.plan||f.push("缺少平面底图"),ra(i)&&f.push("管理边界待复核"),i&&this.spatial.zones.some(ee=>ee.floorId===i.id&&Ra(ee,i))&&f.push("功能区轮廓待复核"),p<d.length&&f.push(`尚有 ${d.length-p} 台设备未标记`),c<d.length&&f.push(`尚有 ${d.length-c} 台设备未完成硬件绑定与物理复核`),v<d.length&&f.push(`尚有 ${d.length-v} 台设备未在线入网`),k.dirty&&f.push("存在待同步边缘配置"),b&&f.push("更换底图后尚未复核点位"),I||f.push("配置变更或同步后尚未重新通过全层自检（FTT）"),f.length>0)throw new Error(`400 BAD_REQUEST: 尚未满足正式冻结门槛（${f.join("；")}），可先保存为「阶段留档」。`);if(!o)throw new Error("409 CONFLICT: 缺少待冻结楼层的期望版本");const S=this.deliveryBatches.find(ee=>{if(ee.floorId!==e||ee.status==="draft")return!1;const ae=this.deployExt.deliverySnapshotMeta[ee.id];return ae&&ae.snapshotSource!=="legacy_missing"&&ae.configSignature===m&&(ee.status==="delivered"||qo(ae.devices,ee.deviceCount,"demo"))});if(S)throw S.status==="delivered"?new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已完成签收交付（${S.versionTag}），无新增变更无需重复冻结，可在下方记录中「查看交付」。`):new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已正式冻结为「${S.versionTag}」，无新增变更无需重复冻结；如需移交请对既有基线执行「去签收」。`);const j=`${l?.name??"FL"}-${i?.name??e.slice(-4)}`.replace(/\s+/g,""),V=this.deliveryBatches.filter(ee=>ee.floorId===e).map(ee=>{const ae=ee.versionTag.match(/-v1\.(\d+)$/);return ae?Number(ae[1]):-1}).filter(ee=>ee>=0),A=V.length>0?Math.max(...V)+1:0,W={id:`dlv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:l?.projectId??this.spatial.projects[0]?.id??oe.projectId,floorId:e,versionTag:`${j}-v1.${A}`,deviceCount:d.length,verifiedCount:c,status:"frozen",frozenAt:new Date().toISOString(),frozenBy:n.displayName,note:a||"全层自检通过，正式交付冻结"};return this.deliveryBatches.unshift(W),this.deployExt.deliverySnapshotMeta[W.id]=this.buildSnapshotMetaForFloor(W.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.record("REST","freezeDeliveryBatch",`POST /api/v1/floors/${e}/deliveries/freeze`,W,{note:a}),this.pushAudit("delivery.freeze",W.id,"success",`${c}/${d.length} 正式冻结`),structuredClone(W)}async saveDeliveryStageSnapshot(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权生成阶段留档`);const n=this.spatial.floors.find(b=>b.id===e),i=n?this.spatial.buildings.find(b=>b.id===n.buildingId):void 0,l=this.findAllDevices().filter(b=>b.floorId===e);if(!i)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(i.id,e),l.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，请先添加并配置设备后再留档。");const d=l.filter(b=>b.physicalInstalled&&b.hardwareBinding).length,c=`${i?.name??"FL"}-${n?.name??e.slice(-4)}`.replace(/\s+/g,""),p=this.deliveryBatches.filter(b=>b.floorId===e&&b.status==="draft").length+1,v={id:`stg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:i?.projectId??this.spatial.projects[0]?.id??oe.projectId,floorId:e,versionTag:`${c}-stage-${p}`,deviceCount:l.length,verifiedCount:d,status:"draft",frozenAt:new Date().toISOString(),frozenBy:o.displayName,note:a||"阶段性施工留档（待补齐剩余门控项后正式冻结）"};return this.deliveryBatches.unshift(v),this.deployExt.deliverySnapshotMeta[v.id]=this.buildSnapshotMetaForFloor(v.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.stage_snapshot",v.id,"success",`${d}/${l.length} 阶段留档`),structuredClone(v)}async signOffDeliveryBatch(e,a,o,n){return this.withDeliveryState(()=>this.signCurrentBatch(e,a,o,n))}signCurrentBatch(e,a,o,n){const i=this.requireSession();if(!i.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${i.roleLabel}」未获接收方签收授权`);const l=this.deliveryBatches.find(F=>F.id===e);if(!l)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!i.scope.allowedProjectIds.includes(l.projectId)||!i.scope.allowedFloorIds.includes(l.floorId))throw new Error("403 FORBIDDEN: 无权签收此范围");if(this.deployExt.deferredFloorIds.includes(l.floorId))throw new Error("本期暂缓楼层无法签收");if(l.status!=="frozen")throw new Error(l.status==="delivered"?"400 BAD_REQUEST: 该基线已完成签收交付。":"400 BAD_REQUEST: 阶段留档（草稿）不可直接签收，请先满足门控并生成正式冻结基线。");const d=a.trim();if(!d)throw new Error("400 BAD_REQUEST: 请填写接收方签收人姓名与部门后再确认签收。");const c=this.deployExt.deliverySnapshotMeta[l.id];if(!c||c.snapshotSource==="legacy_missing"||c.devices.length===0)throw new Error("400 BAD_REQUEST: 该历史基线缺失冻结时刻的原始逐设备证据，禁止直接签收；请完成现场复核与全层自检后重新冻结新版再签收。");if(!c.fttPassedAt||!qo(c.devices,l.deviceCount,"demo")||l.verifiedCount!==l.deviceCount)throw new Error(`400 BAD_REQUEST: 该基线核验不完整（${l.verifiedCount}/${l.deviceCount}），禁止正式签收交付；请补齐剩余设备核验后重新冻结。`);const p=this.getFloorConfigSignature(l.floorId);if(this.deliveryBatches.some(F=>F.floorId===l.floorId&&F.id!==l.id&&F.status!=="draft"&&F.frozenAt>l.frozenAt)||!!this.deployExt.planChangeAlerts[l.floorId]||!!this.deployExt.edgeSyncByFloor[l.floorId]?.dirty||c.configSignature!==p||!!(n&&n!==p))throw new Error("400 BAD_REQUEST: 该冻结基线已过期（现场配置、图纸或点位已发生变更），禁止签收旧版本，请完成新版核验与冻结后再签收。");if(!n)throw new Error("409 CONFLICT: 缺少待签收记录的期望版本");const k=new Date().toISOString();l.status="delivered";const m=c;return m.signedOffBy=d,m.signedOffAccountId=i.userId,m.signedOffAccountName=i.displayName,m.signedOffAt=k,m.signOffNote=o?.trim()||"现场验收通过，正式签收移交运维",this.deployExt.deliverySnapshotMeta[l.id]=m,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.sign_off",l.id,"success",`签收人：${d}`),structuredClone(l)}async rejectDeliveryBatch(e,a,o){const n=this.requireSession();if(!n.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权退回整改`);const i=this.deliveryBatches.find(p=>p.id===e);if(!i)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!n.scope.allowedFloorIds.includes(i.floorId)||!n.scope.allowedProjectIds.includes(i.projectId))throw new Error("403 FORBIDDEN: 记录超出当前授权范围");if(i.status!=="frozen")throw new Error("400 BAD_REQUEST: 仅处于「已冻结（待签收）」状态的基线支持退回整改。");const l=this.deployExt.deliverySnapshotMeta[i.id];if(!l||l.snapshotSource==="legacy_missing")throw new Error("400 BAD_REQUEST: 历史缺证基线仅支持只读查阅，请重新核验后冻结新版。");if(o&&l.configSignature!==o)throw new Error("409 CONFLICT: 冻结版本已变化");const d=a.trim();if(!d)throw new Error("400 BAD_REQUEST: 请填写具体退回整改原因后再提交。");const c=new Date().toISOString();return i.status="draft",i.note=`退回整改：${d}`,l.rejectedBy=n.displayName,l.rejectedAt=c,l.rejectReason=d,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.reject",i.id,"success",d),structuredClone(i)}async getDeliverySnapshotMeta(e){const a=this.requireSession(),o=this.deliveryBatches.find(d=>d.id===e);if(!o||!a.scope.allowedFloorIds.includes(o.floorId)||!a.scope.allowedProjectIds.includes(o.projectId))return null;const n=d=>{const c=a.scope.allowedZoneIds;if(!c||c.length===0)return d;const p=new Set(this.spatial.zones.filter(v=>c.includes(v.id)).map(v=>v.name));return{...d,devices:d.devices.filter(v=>v.zoneId?c.includes(v.zoneId):p.has(v.zoneLabel))}},i=this.deployExt.deliverySnapshotMeta[e];if(i)return n(structuredClone(i));const l=this.spatial.floors.find(d=>d.id===o.floorId);return{batchId:o.id,floorId:o.floorId,floorName:l?.name??o.floorId,planVersion:l?.plan?.planVersion??0,edgeSyncVersion:this.deployExt.edgeSyncByFloor[o.floorId]?.version??1,configSignature:"legacy-seed",fttPassedAt:null,snapshotSource:"legacy_missing",devices:[]}}async listDeliverySnapshotMeta(e){const a=this.requireSession(),o=new Set(a.scope.allowedFloorIds),n=this.activeOrgId===bt,i=new Set(this.spatial.floors.filter(d=>d.buildingId===e&&(!n||o.has(d.id))).map(d=>d.id)),l={};for(const d of this.deliveryBatches){if(!i.has(d.floorId))continue;const c=await this.getDeliverySnapshotMeta(d.id);c&&(l[d.id]=c)}return l}async getFloorCurrentSignature(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看楼层版本");return this.getFloorConfigSignature(e)}async listDeferredFloorIds(e){this.requireSession();const a=new Set(this.spatial.floors.filter(o=>o.buildingId===e).map(o=>o.id));return this.deployExt.deferredFloorIds.filter(o=>a.has(o))}async toggleFloorDeferred(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权调整本期验收范围`);const n=this.spatial.floors.find(d=>d.id===e);if(!n)throw new Error("目标楼层不存在");this.requireFloorWriteScope(n.buildingId,e);const i=new Set(this.deployExt.deferredFloorIds);i.has(e)!==a&&(this.deployExt.layoutRevisionByFloor[e]=(this.deployExt.layoutRevisionByFloor[e]??1)+1),a?i.add(e):i.delete(e),this.deployExt.deferredFloorIds=Array.from(i),this.persistDeployExtensions();const l=this.spatial.floors.find(d=>d.id===e);return l?this.listDeferredFloorIds(l.buildingId):this.deployExt.deferredFloorIds}async createDeploymentDevice(e){return this.withSpatialOrg((a,o)=>{const n=a.spatial.floors.find(c=>c.id===e.floorId&&c.buildingId===e.buildingId);if(!n||!a.spatial.buildings.some(c=>c.id===e.buildingId&&c.projectId===e.projectId))throw new Error("404 NOT_FOUND: 目标楼层不属于该项目或楼宇。");this.requireDeviceZone(n,a.spatial,e.logicalZoneId);const i=structuredClone(this.latestDeployExtensions()),l=`dev-custom-${crypto.randomUUID()}`,d={id:l,name:e.name.trim(),category:e.category,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId,logicalZoneId:e.logicalZoneId,planPoint:null,physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:null,connectivity:"unknown",version:1,telemetry:{}};return i.extraDevices.push(d),e.category!=="hvac"&&e.category!=="meter"&&(i.meshRoles[l]={proxy:!!e.defaultProxy,relay:!!e.defaultRelay,meshUuid:cs(e.floorId)}),this.invalidateFloorVerification(e.floorId,!0,i),this.saveSpatialChange(o,a.spatial,i),this.pushAudit("device.create",l,"success",d.name),structuredClone(d)})}requireDeviceZone(e,a,o){if(this.requireZoneScope(e,a,o??void 0),o&&!a.zones.some(n=>n.floorId===e.id&&n.id===o))throw new Error("404 NOT_FOUND: 所选功能区不属于该设备所在楼层。")}async updateDeploymentDevice(e,a){const o=await this.editFloorDevice(e,void 0,(n,i,l,d)=>(a.logicalZoneId!==void 0&&this.requireDeviceZone(i,d,a.logicalZoneId),this.invalidateFloorVerification(i.id,!0,l),{...n,name:a.name?.trim()||n.name,logicalZoneId:a.logicalZoneId===void 0?n.logicalZoneId:a.logicalZoneId}));return this.pushAudit("device.update",e,"success",o.name),o}async deleteDeploymentDevice(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备`);const o=this.findAllDevices().find(n=>n.id===e);if(!o)throw new Error(`404 NOT_FOUND: 设备 ${e} 不存在`);this.devices=this.devices.filter(n=>n.id!==e),this.deployExt.extraDevices=this.deployExt.extraDevices.filter(n=>n.id!==e),this.activeOrgId===bt&&(this.deployExt.seedDevicesOverride=structuredClone(this.devices)),this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.deviceId!==e),this.deployExt.groups=this.deployExt.groups.map(n=>({...n,deviceIds:n.deviceIds.filter(i=>i!==e)})),delete this.deployExt.meshRoles[e],delete this.deployExt.deviceParams[e],this.invalidateFloorVerification(o.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device.delete",e,"success",o.name)}async listLightMarkers(e){return this.requireSession(),structuredClone(this.deployExt.lightMarkers.filter(a=>a.floorId===e))}async addLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权编辑回路灯点`);const o=this.spatial.floors.find(i=>i.id===e.floorId);if(!o)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(o.buildingId,o.id),!this.findAllDevices().some(i=>i.id===e.deviceId&&i.floorId===o.id))throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");this.requireManagedFloorPoint(o,e);const n={...e,id:`lm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`};return this.deployExt.lightMarkers.push(n),this.deployExt.layoutRevisionByFloor[e.floorId]=(this.deployExt.layoutRevisionByFloor[e.floorId]??1)+1,this.persistDeployExtensions(),structuredClone(n)}async deleteLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除回路灯点`);const o=this.deployExt.lightMarkers.find(n=>n.id===e);this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.id!==e),o&&(this.deployExt.layoutRevisionByFloor[o.floorId]=(this.deployExt.layoutRevisionByFloor[o.floorId]??1)+1),this.persistDeployExtensions()}async listMeshRoles(e){this.requireSession();const a=new Set(this.findAllDevices().filter(n=>n.floorId===e).map(n=>n.id)),o={};for(const[n,i]of Object.entries(this.deployExt.meshRoles))a.has(n)&&(o[n]={...i});return o}async updateMeshRole(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权修改蓝牙 Mesh 节点角色`);const l={...this.deployExt.meshRoles[e]??{proxy:!1,relay:!1,meshUuid:cs(a)},...o};return this.deployExt.meshRoles[e]=l,this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...l}}async getEdgeSyncState(e){return this.requireSession(),{...this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null}}}async syncEdgeGateway(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权执行边缘同步`);if(!this.findAllDevices().filter(d=>d.floorId===e).some(d=>d.category==="gateway"&&d.connectivity==="online"&&!!d.hardwareBinding))throw new Error("400 BAD_REQUEST: 本层尚无已绑定且在线的边缘网关 / 蓝牙适配器，请先完成网关硬件绑定后再执行同步。");const i=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1};if(!i.dirty){const d={version:i.version,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=d,this.persistDeployExtensions(),this.pushAudit("edge.sync_verify",e,"success",`边缘基线 v${d.version} 无变更校验通过`),{...d}}const l={version:i.version+1,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=l,delete this.deployExt.floorFttRecords[e],this.persistDeployExtensions(),this.pushAudit("edge.sync",e,"success",`边缘基线同步至 v${l.version}`),{...l}}async getDeviceParams(e){return this.requireSession(),{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15,...this.deployExt.deviceParams[e]??{}}}async saveDeviceParams(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权下发设备参数`);const i=(await this.getFloorDevices(a)).find(l=>l.id===e);if(!i)throw new Error("403 FORBIDDEN: 设备不在当前授权楼层");return this.requireFloorWriteScope(i.buildingId,a),this.deployExt.deviceParams[e]={...o},this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...o}}async listDeviceGroups(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))return[];const o=new Set((await this.getFloorDevices(e)).map(n=>n.id));return structuredClone(this.deployExt.groups.filter(n=>n.floorId===e).map(n=>({...n,deviceIds:n.deviceIds.filter(i=>o.has(i))})))}async upsertDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护设备分组`);const o=e.id?this.deployExt.groups.find(d=>d.id===e.id):void 0,n=this.spatial.floors.find(d=>d.id===e.floorId);if(!n||e.id&&(!o||o.floorId!==n.id))throw new Error("无权修改本层以外的分组");this.requireFloorWriteScope(n.buildingId,n.id);const i=new Set((await this.getFloorDevices(n.id)).map(d=>d.id));if(e.deviceIds.some(d=>!i.has(d)))throw new Error("分组成员不属于当前楼层或授权范围");let l;return o?(o.name=e.name.trim()||o.name,o.track=e.track,o.groupType=e.groupType,o.includesAdapter=e.includesAdapter,o.deviceIds=[...e.deviceIds],l=o):(l={...e,id:`grp-${Date.now().toString(36)}`,name:e.name.trim(),deviceIds:[...e.deviceIds]},this.deployExt.groups.unshift(l)),l.track==="mesh_auto"&&this.invalidateFloorVerification(l.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.upsert",l.id,"success",l.name),structuredClone(l)}async deleteDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备分组`);const o=this.deployExt.groups.find(i=>i.id===e),n=this.spatial.floors.find(i=>i.id===o?.floorId);if(!n)throw new Error("分组不存在");this.requireFloorWriteScope(n.buildingId,n.id),this.deployExt.groups=this.deployExt.groups.filter(i=>i.id!==e),o?.track==="mesh_auto"&&this.invalidateFloorVerification(o.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.delete",e,"success")}async listFloorDocs(e){if(!this.requireSession().scope.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看此楼层资料");return structuredClone(this.deployExt.docs.filter(a=>a.floorId===e))}async attachFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权关联工程资料`);const o=this.spatial.floors.find(i=>i.id===e.floorId);if(!o)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(o.buildingId,o.id),e.planVersion!==void 0&&e.planVersion!==o.plan?.planVersion)throw new Error("底图版本已变化，请刷新后重新关联");const n={...e,planVersion:o.plan?.planVersion,id:`doc-${Date.now().toString(36)}`};return this.deployExt.docs.unshift(n),this.persistDeployExtensions(),structuredClone(n)}async updateFloorDocCategory(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权修改工程资料分类`);const n=this.deployExt.docs.find(l=>l.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工程资料 ${e} 不存在`);const i=this.spatial.floors.find(l=>l.id===n.floorId);if(!i)throw new Error("目标楼层不存在");return this.requireFloorWriteScope(i.buildingId,i.id),n.category=a.trim()||n.category,this.persistDeployExtensions(),structuredClone(n)}async deleteFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除工程资料`);const o=this.deployExt.docs.find(i=>i.id===e),n=this.spatial.floors.find(i=>i.id===o?.floorId);if(!n)throw new Error("目标楼层资料不存在");this.requireFloorWriteScope(n.buildingId,n.id),this.deployExt.docs=this.deployExt.docs.filter(i=>i.id!==e),this.persistDeployExtensions()}async upsertConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护系统接入通道`);const o=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===bt?structuredClone(this.connections):[],n=e.endpoint.trim(),i=o.find(c=>c.endpoint===n&&c.id!==e.id&&c.projectId===e.projectId);if(i)throw new Error(`端口冲突警告：局域网端点「${n}」已被通道「${i.name}」占用，请更换端口后重试。`);if(!a.scope.allowedProjectIds.includes(e.projectId)||e.buildingId&&!this.spatial.buildings.some(c=>c.id===e.buildingId&&c.projectId===e.projectId&&a.scope.allowedBuildingIds.includes(c.id))||e.floorId&&!this.spatial.floors.some(c=>c.id===e.floorId&&c.buildingId===e.buildingId&&a.scope.allowedFloorIds.includes(c.id)))throw new Error("403 FORBIDDEN: 接入通道超出授权范围");let l;const d=e.id?o.find(c=>c.id===e.id):void 0;if(e.id&&(!d||d.projectId!==e.projectId||!(await this.listConnections(e.projectId)).some(c=>c.id===e.id)))throw new Error("403 FORBIDDEN: 无权修改此通道");if(d){const c=d.endpoint!==n||d.protocol!==e.protocol||d.floorId!==(e.floorId??"")||d.buildingId!==e.buildingId;d.name=e.name.trim()||d.name,d.protocol=e.protocol,d.endpoint=n,d.buildingId=e.buildingId,d.floorId=e.floorId??"",c&&(d.status="pending",d.lastHeartbeatAt=null,d.gatewayId=null,d.pointMappings=[],d.collectedPoints=0,d.calculatedPoints=0),l=d}else l={id:`conn-${Date.now().toString(36)}`,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId??"",name:e.name.trim(),protocol:e.protocol,endpoint:n,status:"pending",collectedPoints:0,calculatedPoints:0,lastHeartbeatAt:null},o.unshift(l);return this.deployExt.connectionsOverride=o,this.connections=structuredClone(o),this.persistDeployExtensions(),this.pushAudit("connection.upsert",l.id,"success",`${l.name} (${l.endpoint})`),structuredClone(l)}async deleteConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除系统接入通道`);const o=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===bt?structuredClone(this.connections):[];if(!(await this.listConnections("")).some(i=>i.id===e))throw new Error("403 FORBIDDEN: 无权删除此通道");const n=o.filter(i=>i.id!==e);this.deployExt.connectionsOverride=n,this.connections=structuredClone(n),this.persistDeployExtensions(),this.pushAudit("connection.delete",e,"success")}async restartEdgeService(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权重启边缘服务`);if(!a.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 无权重启此项目");this.pushAudit("edge.restart",e,"success","已下发重启边缘服务指令")}async listPlanChangeAlerts(e){const{scope:a}=this.requireSession();if(!a.allowedBuildingIds.includes(e))return{};const o=new Set(a.allowedFloorIds),n=this.spatial.floors.filter(d=>d.buildingId===e&&o.has(d.id)),{planChangeAlerts:i}=this.latestDeployExtensions(),l={};for(const{id:d}of n)i[d]&&(l[d]={...i[d]});return l}async clearPlanChangeAlert(e,a){await this.withSpatialOrg((o,n)=>{const i=o.spatial.floors.find(m=>m.id===e);if(!i)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireZoneScope(i,o.spatial),!i.plan||i.plan.planVersion!==a.expectedPlanVersion||ra(i))throw new Error("409 CONFLICT: 请先核对当前图纸及管理边界。");const l=this.latestDeployExtensions();if(!l.planChangeAlerts[e])return;const d=this.orgDevices(l).filter(m=>m.floorId===e&&m.planPoint),c=l.lightMarkers.filter(m=>m.floorId===e),p=new Map(a.devices.map(m=>[m.deviceId,m.version])),v=new Map(a.lightMarkers.map(m=>[m.id,m]));if(p.size!==d.length||d.some(m=>p.get(m.id)!==m.version)||v.size!==c.length||c.some(m=>v.get(m.id)?.x!==m.x||v.get(m.id)?.y!==m.y))throw new Error("409 CONFLICT: 待核对的设备或灯点已变更，请重新打开核对清单。");for(const m of d)this.requireManagedFloorPoint(i,m.planPoint);for(const m of c)this.requireManagedFloorPoint(i,m);const b=structuredClone(l),k=m=>m.floorId===e&&m.planPoint&&m.planPoint.planVersion!==a.expectedPlanVersion?{...m,planPoint:{...m.planPoint,planVersion:a.expectedPlanVersion},version:m.version+1}:m;b.extraDevices=b.extraDevices.map(k),o.id===bt&&(b.seedDevicesOverride=(b.seedDevicesOverride??this.devices).map(k)),delete b.planChangeAlerts[e],this.saveSpatialChange(n,o.spatial,b),this.pushAudit("floor.plan_point_review",e,"success",`v${a.expectedPlanVersion} · ${d.length} 台设备`)})}async getFloorFttRecord(e){this.requireSession();const a=this.deployExt.floorFttRecords[e];if(!a)return null;const o=this.deployExt.edgeSyncByFloor[e]??{dirty:!1},n=this.getFloorElectricalSignature(e);return o.dirty||this.deployExt.planChangeAlerts[e]||!a.diagnosticReceipt||a.electricalSignature!==n?null:{...a}}async recordFloorFttPass(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权登记全层自检凭证`);const i=this.spatial.floors.find(v=>v.id===e);if(!i)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(i.buildingId,i.id),ra(i))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");const l=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};if(!o)throw new Error("缺少已确认的逐设备回执");const d=this.deploymentDiagnostics.get([this.activeOrgId,n.userId,o.requestId].join("/")),c=this.findAllDevices().filter(v=>v.floorId===e);if(o.configSignature!==this.getFloorConfigSignature(e)||!d||d.signature!==o.configSignature||d.request.kind!=="floor_test"||d.request.floorId!==e||d.receipt.results.length!==c.length||a!==c.length||!a||l.dirty||!l.lastSyncedAt||this.deployExt.deferredFloorIds.includes(e)||this.deployExt.planChangeAlerts[e]||this.spatial.zones.some(v=>v.floorId===e&&Ra(v,i))||c.some(v=>!v.planPoint||!v.physicalInstalled||!v.hardwareBinding||v.connectivity!=="online"||!d.receipt.results.some(b=>b.targetId===v.id&&b.status==="confirmed")))throw new Error("409 CONFLICT: 全层回执、配置或本期范围已变化");const p={floorId:e,passedAt:new Date().toISOString(),deviceCount:a,edgeSyncVersion:l.version,configSignature:this.getFloorConfigSignature(e),electricalSignature:this.getFloorElectricalSignature(e),mode:"demo_sim",diagnosticReceipt:structuredClone(d.receipt)};return this.deployExt.floorFttRecords[e]=p,this.persistDeployExtensions(),{...p}}getOrCreateProjectCalendar(e){const a=e||oe.projectId,o=this.calendarsByProject.get(a);if(o)return o;const n={projectId:a,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:new Date().toISOString()};return this.calendarsByProject.set(a,n),n}async getAnalysisReport(e,a,o){this.requireSession();const n=a==="today"?1:a==="7d"?7:30,i=a==="today"?["08:00","10:00","12:00","14:00","16:00","18:00","20:00","22:00"]:["D1","D2","D3","D4","D5","D6","D7","D8"],l=this.spatial.floors.find(f=>f.id===o),d=l?this.spatial.buildings.find(f=>f.id===l.buildingId):this.spatial.buildings.find(f=>f.id===o),c=d?this.spatial.projects.find(f=>f.id===d.projectId):this.spatial.projects.find(f=>f.id===o),p=l?[c?.name,d?.name,l.name].filter(Boolean).join(" / "):d?[c?.name,d.name].filter(Boolean).join(" / "):c?.name??o,v=new Set(l?[l.id]:d?this.spatial.floors.filter(f=>f.buildingId===d.id).map(f=>f.id):c?this.spatial.floors.filter(f=>this.spatial.buildings.some(S=>S.id===f.buildingId&&S.projectId===c.id)).map(f=>f.id):[]),b=this.findAllDevices().filter(f=>v.has(f.floorId)),k=this.spatial.zones.filter(f=>v.has(f.floorId)),m={energy:"kWh",environment:"ppm",occupancy:"%",health:"%",carbon:"kgCO₂"};if(b.length===0){const f=m[e],S={category:e,range:a,scopeId:o,scopeLabel:p,updatedAt:new Date().toISOString(),unit:f,kpis:[{key:"total",label:"当前范围数据",value:"0",unit:f,delta:"暂无设备接入",trend:"flat"}],series:i.map(j=>({label:j,value:0})),zoneBreakdown:k.map(j=>({zoneId:j.id,zoneName:j.name,value:0,unit:f,status:"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${o}`,{kpis:S.kpis.length}),S}const h={energy:{unit:"kWh",kpis:[{key:"total",label:"累计用电量",value:String(Math.round(318*n)),unit:"kWh",delta:"-6.4%",trend:"down"},{key:"hvac",label:"暖通占比",value:"54.2",unit:"%",delta:"-2.1%",trend:"down"},{key:"lighting",label:"照明占比",value:"28.6",unit:"%",delta:"-4.8%",trend:"down"},{key:"eui",label:"单位面积能耗",value:(.23*n).toFixed(2),unit:"kWh/m²",delta:"优于基准",trend:"flat"}],base:[28,34,48,52,49,44,38,25]},environment:{unit:"ppm",kpis:[{key:"temp",label:"平均室内温度",value:"23.3",unit:"°C",delta:"达标 98%",trend:"flat"},{key:"hum",label:"平均相对湿度",value:"52.0",unit:"%RH",delta:"舒适区间",trend:"flat"},{key:"co2",label:"峰值 CO₂",value:"640",unit:"ppm",delta:"< 800 ppm",trend:"up"},{key:"pm25",label:"室内 PM2.5",value:"14",unit:"μg/m³",delta:"优",trend:"down"}],base:[420,480,560,640,610,590,520,450]},occupancy:{unit:"%",kpis:[{key:"peak",label:"峰值工位占用率",value:"76",unit:"%",delta:"+4.2%",trend:"up"},{key:"avg",label:"工作日均值",value:"58",unit:"%",delta:"+1.5%",trend:"up"},{key:"meeting",label:"会议室利用率",value:"64",unit:"%",delta:"4 场/日",trend:"flat"},{key:"idle",label:"空置能耗浪费",value:"3.1",unit:"%",delta:"-1.8%",trend:"down"}],base:[12,45,72,76,68,74,52,18]},health:{unit:"%",kpis:[{key:"online",label:"设备在线率",value:(b.filter(f=>f.connectivity==="online").length/b.length*100).toFixed(1),unit:"%",delta:`${b.filter(f=>f.connectivity==="online").length} / ${b.length} 在线`,trend:"down"},{key:"ack",label:"指令回读成功率",value:"96.2",unit:"%",delta:"排除离线 100%",trend:"flat"},{key:"mttr",label:"平均修复时长",value:"28",unit:"min",delta:"-12%",trend:"down"},{key:"alarms",label:"活跃告警数",value:String(this.alarms.filter(f=>v.has(f.floorId)&&f.status==="active").length),unit:"条",delta:"当前范围",trend:"up"}],base:[100,100,100,83,83,83,83,83]},carbon:{unit:"kgCO₂",kpis:[{key:"total",label:"累计碳排放",value:(167.6*n).toFixed(1),unit:"kgCO₂",delta:"-6.4%",trend:"down"},{key:"factor",label:"电网排放因子",value:"0.5271",unit:"kg/kWh",delta:"南方电网",trend:"flat"},{key:"saved",label:"策略减排估算",value:(19.4*n).toFixed(1),unit:"kgCO₂",delta:"照明+暖通",trend:"up"},{key:"intensity",label:"碳排强度",value:(.12*n).toFixed(2),unit:"kg/m²",delta:"达标",trend:"down"}],base:[15,18,25,27,26,23,20,13]}}[e],I={category:e,range:a,scopeId:o,scopeLabel:p,updatedAt:new Date().toISOString(),kpis:h.kpis,unit:h.unit,series:h.base.map((f,S)=>({label:i[S],value:Math.round(f*(e==="energy"||e==="carbon"?n/2+.5:1)),baseline:Math.round(f*1.08)})),zoneBreakdown:k.slice(0,4).map((f,S)=>({zoneId:f.id,zoneName:f.name,value:h.base[(S+1)%h.base.length],unit:h.unit,status:e==="health"&&S===1?"warning":"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${o}`,{kpis:I.kpis.length}),I}async listScenes(e){return this.requireSession(),this.activeOrgId!==bt?[]:structuredClone(this.scenes.filter(a=>!e||a.floorId===e))}async createScene(e){const a=this.requireSession();if(!a.scope.canEditScenes)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建场景`);const o={id:`scn-${Date.now().toString(36)}`,projectId:e.projectId,floorId:e.floorId,name:e.name,description:e.description,enabled:!0,scheduleSummary:"手动触发",actions:e.actions,lastExecutedAt:null};return this.scenes.unshift(o),this.record("REST","createScene","POST /api/v1/scenes",o,e),this.pushAudit("scene.create",o.id,"success",o.name),structuredClone(o)}async executeScene(e){const a=this.scenes.find(n=>n.id===e);if(!a)throw new Error(`404 NOT_FOUND: 场景 ${e} 不存在`);const o=await this.dispatchControlBatch({floorId:a.floorId,idempotencyKey:`scene-${e}-${Date.now()}`,targets:a.actions,reason:`触发场景：${a.name}`});return a.lastExecutedAt=new Date().toISOString(),a.lastBatchId=o.batchId,o}async getRuntimeSettings(e){this.requireSession();const a=e||oe.projectId,o=this.getOrCreateProjectCalendar(a),n=this.rules.filter(i=>i.projectId===a);return structuredClone({projectId:a,calendar:o,rules:n})}async previewCalendarImpact(e,a,o){this.requireSession();const n=this.getOrCreateProjectCalendar(e),i=o>=n.nightGuardStart?`下班时间 ${o} 与夜间巡检起点 ${n.nightGuardStart} 存在交叠冲突`:void 0,l=[{ruleId:"rule-lt-01",ruleName:"工作日照明定时开启",category:"lighting",beforeWindow:`${n.workdayStart} - ${n.workdayEnd}`,afterWindow:`${a} - ${o}`},{ruleId:"rule-hvac-01",ruleName:"实验区暖通预冷与下班关闭",category:"hvac",beforeWindow:`${n.workdayStart} (-30m) ~ ${n.workdayEnd} (+30m)`,afterWindow:`${a} (-30m) ~ ${o} (+30m)`,conflictWarning:i},{ruleId:"scn-e7f-night",ruleName:"夜间节能巡检窗口",category:"night_guard",beforeWindow:`${n.nightGuardStart} - ${n.nightGuardEnd}`,afterWindow:`${n.nightGuardStart} - ${n.nightGuardEnd}`,conflictWarning:i}];return this.record("REST","previewCalendarImpact","POST /api/v1/settings/calendar/impact-preview",l,{projectId:e,workdayStart:a,workdayEnd:o}),l}async saveWorkCalendar(e,a,o,n){const i=this.requireSession(),l=e||oe.projectId;if(!i.scope.canEditSettings)throw this.pushAudit("settings.calendar",l,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${i.roleLabel}」无权修改应用设置`);const d=this.getOrCreateProjectCalendar(l);if(d.version!==n)throw new Error(`409 CONFLICT: 运行日历已被更新至 v${d.version}`);if(a>=o)throw new Error("400 BAD_REQUEST: 上班时间必须早于下班时间");const c={...d,projectId:l,workdayStart:a,workdayEnd:o,version:d.version+1,updatedAt:new Date().toISOString()};return this.calendarsByProject.set(l,c),this.record("REST","saveWorkCalendar","PUT /api/v1/settings/calendar",c,{projectId:l,workdayStart:a,workdayEnd:o,expectedVersion:n}),this.pushAudit("settings.calendar",l,"success",`${a}-${o}`),structuredClone(c)}async toggleRuntimeRule(e,a,o){const n=this.requireSession();if(!n.scope.canEditSettings)throw this.pushAudit("settings.rule_toggle",e,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权启停应用设置规则`);const i=this.rules.find(l=>l.id===e);if(!i)throw new Error(`404 NOT_FOUND: 规则 ${e} 不存在`);if(i.version!==o)throw new Error(`409 CONFLICT: 规则版本冲突（当前 v${i.version}）`);return i.enabled=a,i.version+=1,i.lastAppliedAt=new Date().toISOString(),this.record("REST","toggleRuntimeRule",`PATCH /api/v1/settings/rules/${e}`,i,{enabled:a,expectedVersion:o}),this.pushAudit("settings.rule_toggle",e,"success",a?"启用":"停用"),structuredClone(i)}async listOrgMembers(){return this.requireSession(),structuredClone(this.members)}async inviteOrgMember(e,a){if(!this.requireSession().scope.canManageMembers)throw this.pushAudit("org.invite",e,"denied","仅管理员可邀请成员"),new Error("403 FORBIDDEN: 仅管理员可邀请成员");const n=Nt[a],i={userId:`inv-${Date.now().toString(36)}`,displayName:e.split("@")[0]||e,email:e,role:a,roleLabel:n.roleLabel,scopeSummary:"广实2号园 / E栋 7F（待激活）",status:"invited",lastActiveAt:null};return this.members.unshift(i),this.record("REST","inviteOrgMember","POST /api/v1/org/invites",i,{email:e,role:a}),this.pushAudit("org.invite",e,"success",n.roleLabel),structuredClone(i)}async listAuditLogs(){if(!this.requireSession().scope.canViewAuditLogs)throw this.pushAudit("audit.read","org.audit_logs","denied","仅授权管理员可只读查阅审计日志"),new Error("403 FORBIDDEN: 仅授权管理员可查阅审计日志");return structuredClone(this.auditLogs)}async listOverrides(){const e=this.requireSession();return this.reconcileOverrides(),e.scope.canGrantOverride?structuredClone(this.overrides):structuredClone(this.overrides.filter(a=>a.targetUserId===e.userId))}async grantOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.grant",e.targetUserId,"denied","仅机构/项目管理员可审批临时提权"),new Error("403 FORBIDDEN: 仅管理员可授予限时提权");const o=e.reason.trim();if(!o)throw new Error("400 BAD_REQUEST: 必须填写提权事由");if(![2,8,24].includes(e.durationHours))throw new Error("400 BAD_REQUEST: 提权有效期必须为 2h / 8h / 24h");const n=this.members.find(d=>d.userId===e.targetUserId);if(!n)throw new Error(`404 NOT_FOUND: 目标成员 ${e.targetUserId} 不存在`);if(n.role!=="operator")throw new Error("400 BAD_REQUEST: 仅支持为运营人员授予临时提权");const i=Date.now(),l={id:`ovr-${i.toString(36)}`,targetUserId:n.userId,targetUserName:n.displayName,module:e.module,durationHours:e.durationHours,grantedAt:new Date(i).toISOString(),expiresAt:new Date(i+e.durationHours*36e5).toISOString(),approvedBy:a.displayName,reason:o,status:"active",revokedAt:null,revokedBy:null};return this.overrides.unshift(l),this.applyOverridesToSession(),this.record("REST","grantOverride","POST /api/v1/org/overrides",l,e),this.pushAudit("override.grant",`${n.displayName} ｜ ${e.module==="deployment"?"系统部署":"应用设置"}`,"success",`${e.durationHours}h ｜ ${o}`),structuredClone(l)}async revokeOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.revoke",e,"denied","仅管理员可收回临时提权"),new Error("403 FORBIDDEN: 仅管理员可收回限时提权");const o=this.overrides.find(n=>n.id===e);if(!o)throw new Error(`404 NOT_FOUND: 提权记录 ${e} 不存在`);return o.status="revoked",o.revokedAt=new Date().toISOString(),o.revokedBy=a.displayName,this.applyOverridesToSession(),this.record("REST","revokeOverride",`POST /api/v1/org/overrides/${e}/revoke`,o),this.pushAudit("override.revoke",`${o.targetUserName} ｜ ${o.module==="deployment"?"系统部署":"应用设置"}`,"success","管理员提前收回"),structuredClone(o)}subscribeFloorEvents(e,a){return e!==oe.floorId?()=>{}:(this.listeners.add(a),()=>{this.listeners.delete(a)})}emit(e){this.record("WS",e.type,`WS /ws/v1/stream?floorId=${oe.floorId}`,e),this.listeners.forEach(a=>a(e))}}function Ti(t){const e=new Map,a=2e3,o=()=>e.clear(),n=(l,d)=>{const c=e.get(l);if(c&&c.expiresAt>Date.now())return c.promise;const p={promise:d(),expiresAt:1/0};return e.set(l,p),p.promise.then(()=>{p.expiresAt=Date.now()+a},()=>{e.get(l)===p&&e.delete(l)}),p.promise};return{adapter:new Proxy(t,{get(l,d,c){if(d==="subscribeFloorEvents")return(v,b)=>l.subscribeFloorEvents(v,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&e.delete(`getFloorDevices:${v}`),k.type==="alarm.changed"&&(e.delete(`listAlarms:${v}`),e.delete(`listWorkOrders:${v}`)),b(k)));if(d==="getSpatialTree")return()=>n("getSpatialTree",()=>l.getSpatialTree());if(d==="getFloorDevices")return v=>n(`getFloorDevices:${v}`,()=>l.getFloorDevices(v));if(d==="listAlarms")return v=>n(`listAlarms:${v}`,()=>l.listAlarms(v));if(d==="listWorkOrders")return v=>n(`listWorkOrders:${v}`,()=>l.listWorkOrders(v));const p=Reflect.get(l,d,c);if(typeof p=="function"){const v=String(d),b=v.startsWith("get")||v.startsWith("list")||v.startsWith("subscribe")||v.startsWith("preview");return(...k)=>(b||o(),p.apply(l,k))}return p}}),clear:o}}const So=["org_admin","project_admin","operator","space_user"],Bi=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function Ue(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Io(t){return t?t.slice(0,16).replace("T"," "):"—"}function Pn(t){return t==="deployment"?"系统部署":"运行设置"}async function Pi(t,e,a,o,n){const i=a.scope.canManageMembers,l=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,c=l||a.role==="operator",p=a.role!=="space_user";let v="profile";const b=e.mode==="live";let k=[],m=[],F=[],h={state:"loaded"},I={state:"loaded"},f={state:"loaded"};function S(Z,R){const{status:N,detail:re}=la(Z);return N==="forbidden"?{state:"forbidden",message:`无权查看${R}（403）`}:{state:"error",message:`${R}加载失败：${re}`}}let j="",V="all",A="all",W="all",ee=!1,ae=!1,U="",de=a.displayName,se=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",he=b?"":"138-0013-8072",je="",Te="";const Ne={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Le(Z){const[R,N,re,Ee]=await Promise.allSettled([Z?e.getSession():Promise.resolve(null),p?e.listOrgMembers():Promise.resolve([]),c?e.listOverrides():Promise.resolve([]),d?e.listAuditLogs():Promise.resolve([])]);N.status==="fulfilled"?(k=N.value,h={state:"loaded"}):(k=[],h=S(N.reason,"成员列表")),re.status==="fulfilled"?(m=re.value,I={state:"loaded"}):(m=[],I=S(re.reason,"限时提权记录")),Ee.status==="fulfilled"?(F=Ee.value,f={state:"loaded"}):(F=[],f=S(Ee.reason,"审计日志")),Z&&R.status==="fulfilled"&&R.value&&(a=R.value,o(R.value))}async function Ie(){await Le(!0),G()}await Le(!1);function le(){const Z=["profile"];return p&&Z.push("members","roles"),c&&Z.push("overrides"),d&&Z.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Z.map(R=>{const N=Ne[R],re=R==="overrides"?m.filter(Ee=>Ee.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${v===R}" data-anav="${R}">
                  ${xe(N.icon,16)}
                  <span>${N.label}</span>
                  ${re>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${re}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function C(){return v==="members"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':v==="overrides"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':v==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function O(){const Z=a.scope.activeOverrides.filter(N=>N.status==="active"),R=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${Ue(a.roleLabel)}</span>
        </div>
        ${b?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${Ue(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${Ue(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${Ue(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${Ue(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${Ue(de)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${Ue(se)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${Ue(he)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${Ue(R)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${Ue(is[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${Ue(a.roleLabel)}</span>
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
          ${Z.length>0?Z.map(N=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${Ue(Pn(N.module))}（${N.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${Ue(N.approvedBy)} ｜ 到期时间：${Ue(Io(N.expiresAt))} ｜ 事由：${Ue(N.reason)}</span>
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
    `}function J(){if(h.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${Ue(h.message??"成员列表加载失败")}</div>`;const Z=j.trim().toLowerCase(),R=k.filter(N=>V!=="all"&&N.role!==V?!1:Z?`${N.displayName} ${N.email} ${N.roleLabel} ${N.scopeSummary}`.toLowerCase().includes(Z):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${Ue(j)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${V==="all"?"selected":""}>全部角色（${k.length}）</option>
            ${So.map(N=>`<option value="${N}" ${V===N?"selected":""}>${Ue(At[N])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${R.length} / ${k.length} 人</span>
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
              ${R.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':R.map(N=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${Ue(N.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${Ue(N.displayName)}</div>
                                ${i?`<div class="pacom-row-sub">${Ue(N.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${N.role==="org_admin"||N.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${Ue(N.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${Ue(N.scopeSummary)}</span></td>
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
    `}function pe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${So.map(Z=>{const R=k.filter(N=>N.role===Z).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${Ue(At[Z])}</span>
                  <span class="pacom-setting-desc">${Ue(is[Z])}</span>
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
                ${Bi.map(Z=>`
                  <tr>
                    <td><strong style="font-weight:450;">${Ue(Z.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Z.org_admin.tone}">${Ue(Z.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Z.project_admin.tone}">${Ue(Z.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Z.operator.tone}">${Ue(Z.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Z.space_user.tone}">${Ue(Z.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function De(){return I.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${Ue(I.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${m.filter(R=>R.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${m.length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">每条审批与收回同步写入审计日志</span>
        </div>
      </div>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">限时提权审批记录</h2>
          <span class="pacom-row-sub">${l?"可为运营人员开启「系统部署」或「运行设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${l?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${m.length===0?`<tr><td colspan="${l?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${l?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:m.map(R=>`
                          <tr>
                            <td><strong style="font-weight:450;">${Ue(R.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${Ue(Pn(R.module))}</span></td>
                            <td>
                              <div>${R.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${Ue(Io(R.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${Ue(R.approvedBy)}</div>
                              <div class="pacom-row-sub">${Ue(R.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${R.status==="active"?"pacom-badge--online":R.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${R.status==="active"?"生效中":R.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${l?`<td style="text-align:right;">
                                    ${R.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${Ue(R.id)}">提前收回</button>`:`<span class="pacom-row-sub">${R.revokedBy?`${Ue(R.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Pe(){if(f.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${Ue(f.message??"审计日志加载失败")}</div>`;const Z=F.filter(R=>{if(A==="success"&&R.result!=="success"||A==="denied"&&R.result==="success")return!1;if(W!=="all"){const N=`${R.action} ${R.target}`.toLowerCase();if(W==="control"&&!N.includes("control")&&!N.includes("scene")||W==="alarm"&&!N.includes("alarm")&&!N.includes("work")||W==="deploy"&&!N.includes("deploy")&&!N.includes("plan")&&!N.includes("hardware")&&!N.includes("project")&&!N.includes("building")&&!N.includes("floor")&&!N.includes("zone")||W==="settings"&&!N.includes("settings")||W==="override"&&!N.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${W==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${W==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${W==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${W==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${W==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${W==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${A==="all"}" data-audit-filter="all">全部（${F.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${A==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${A==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Z.length} 条只读记录</span>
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
              ${Z.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Z.map(R=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${Ue(R.action)}</div>
                            ${R.detail?`<div class="pacom-row-sub">${Ue(R.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${Ue(R.target)}</code></td>
                          <td>
                            <div>${Ue(R.actor)}</div>
                            <div class="pacom-row-sub">${Ue(At[R.role]??R.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${Ue(Io(R.at))}</span></td>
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
    `}function Me(){const Z=[];if(ee&&i){const R=a.role==="org_admin"?So:["project_admin","operator","space_user"];Z.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${U?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ue(U)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${R.map(N=>`<option value="${N}" ${N==="space_user"?"selected":""}>${Ue(At[N])}</option>`).join("")}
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
        </div>`)}if(ae&&l){const R=k.filter(N=>N.role==="operator");Z.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${U?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${Ue(U)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${R.length===0?'<option value="">暂无运营人员</option>':R.map(N=>`<option value="${Ue(N.userId)}">${Ue(N.displayName)}（${Ue(N.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${Ue(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${R.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Z.join("")}function G(){const Z=Ne[v],R=C();In(t,"account",{scrollContext:[v],menu:le(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${Ue(a.roleLabel)}</span>`,dialogs:Me(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${R?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Z.label}</h2>
                  <p class="pacom-unified-subtitle">${Z.subtitle}</p>
                </div>
                ${R?`<div class="pacom-unified-head-actions">${R}</div>`:""}
              </div>
              ${je?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${Ue(je)}</span></div>`:""}
              ${Te?`<div class="pacom-alert-banner">${Ue(Te)}</div>`:""}
              ${v==="profile"?O():v==="members"?J():v==="roles"?pe():v==="overrides"?De():Pe()}
            </div>
          </div>`}),te()}function te(){t.querySelectorAll("[data-anav]").forEach(R=>{R.addEventListener("click",()=>{v=R.dataset.anav??"profile",je="",Te="",G()})}),t.querySelector('[data-role="profile-form"]')?.addEventListener("submit",R=>{R.preventDefault();const N=new FormData(R.currentTarget);de=String(N.get("displayName")??"").trim()||a.displayName,se=String(N.get("jobTitle")??"").trim()||se,he=String(N.get("phone")??"").trim()||he,je=`已保存个人资料：${de}（${se}）｜ ${he}`,G()}),t.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{n()}),t.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ee=!0,ae=!1,U="",G()}),t.querySelector("[data-open-grant]")?.addEventListener("click",()=>{ae=!0,ee=!1,U="",G()}),t.querySelectorAll("[data-close-modals]").forEach(R=>{R.addEventListener("click",()=>{ee=!1,ae=!1,U="",G()})}),t.querySelectorAll("[data-modal-scrim]").forEach(R=>{R.addEventListener("click",N=>{N.target===R&&(ee=!1,ae=!1,U="",G())})}),t.querySelector("[data-member-search]")?.addEventListener("input",R=>{const N=R.currentTarget,re=N.selectionStart??N.value.length;j=N.value,G();const Ee=t.querySelector("[data-member-search]");Ee&&(Ee.focus(),Ee.setSelectionRange(re,re))}),t.querySelector("[data-role-filter]")?.addEventListener("change",R=>{V=R.currentTarget.value,G()}),t.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),U="",Te="";const N=R.currentTarget;if(N.inert)return;const re=new FormData(N);N.inert=!0;try{const Ee=await e.inviteOrgMember(String(re.get("email")??""),String(re.get("role")));ee=!1,U="",je=`已向 ${Ee.email} 发送「${Ee.roleLabel}」邀请。`,await Ie()}catch(Ee){if(U=Ee instanceof Error?Ee.message:String(Ee),N.isConnected){const Ge=N.querySelector('[data-role="account-modal-error"]'),Fe=Ge??document.createElement("div");Fe.className="pacom-alert-banner",Fe.setAttribute("role","alert"),Fe.setAttribute("data-role","account-modal-error"),Fe.textContent=U,Ge||N.querySelector(".dep-modal-body")?.prepend(Fe)}}finally{N.inert=!1,U&&N.isConnected&&N.querySelector('[type="submit"]')?.focus()}}),t.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async R=>{R.preventDefault(),U="",Te="";const N=R.currentTarget;if(N.inert)return;const re=new FormData(N);N.inert=!0;try{const Ee=await e.grantOverride({targetUserId:String(re.get("targetUserId")??""),module:String(re.get("module")??"deployment"),durationHours:Number(re.get("durationHours")??8),reason:String(re.get("reason")??"")});ae=!1,U="",je=`已为「${Ee.targetUserName}」开启「${Pn(Ee.module)}」${Ee.durationHours} 小时限时修改权，到期自动收回。`,await Ie()}catch(Ee){if(U=Ee instanceof Error?Ee.message:String(Ee),N.isConnected){const Ge=N.querySelector('[data-role="account-modal-error"]'),Fe=Ge??document.createElement("div");Fe.className="pacom-alert-banner",Fe.setAttribute("role","alert"),Fe.setAttribute("data-role","account-modal-error"),Fe.textContent=U,Ge||N.querySelector(".dep-modal-body")?.prepend(Fe)}}finally{N.inert=!1,U&&N.isConnected&&N.querySelector('[type="submit"]')?.focus()}}),t.querySelectorAll("[data-revoke-override]").forEach(R=>{R.addEventListener("click",async()=>{const N=R.dataset.revokeOverride;if(N){Te="";try{const re=await e.revokeOverride(N);je=`已提前收回「${re.targetUserName}」的「${Pn(re.module)}」限时修改权。`,await Ie()}catch(re){Te=re instanceof Error?re.message:String(re),G()}}})}),t.querySelectorAll("[data-audit-filter]").forEach(R=>{R.addEventListener("click",()=>{A=R.dataset.auditFilter??"all",G()})}),t.querySelector("[data-audit-cat]")?.addEventListener("change",R=>{W=R.currentTarget.value??"all",G()})}G()}const La={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Ni={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},zi={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Ui(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("modbus")||e.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":e.includes("co₂")||e.includes("co2")||e.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Vi(t){return t.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:t.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Eo(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("vav")||t.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:e.includes("co₂")||e.includes("co2")||t.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Wi(t,e,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),n=o.get("alarm"),i=o.get("wo"),l=a.scope.canManageAlarms;let d=Ma(await e.getSpatialTree(),a.scope);function c(Z){return Z.level==="floor"?d.floors.some(R=>R.id===Z.floorId)?Z:{level:"all-projects"}:Z.level==="building"?d.buildings.some(R=>R.id===Z.buildingId)?Z:{level:"all-projects"}:Z.level==="project"?d.projects.some(R=>R.id===Z.projectId)?Z:{level:"all-projects"}:{level:"all-projects"}}let p=c(En()),v=!1,b="",k=[],m=[],F=[],h=i?"workorders":"alarms",I="all",f="all",S="all",j="impact",V=!1,A="",W=n,ee=i,ae=null,U=null,de="resolved";const se=new Set,he=new Map,je=new Map,Te=new Map,Ne=new Map;let Le=0,Ie="loaded",le="loaded",C=[],O="",J="";function pe(Z){if(Z.level==="floor")return d.floors.some(R=>R.id===Z.floorId)?[Z.floorId]:[];if(Z.level==="building")return d.buildings.some(R=>R.id===Z.buildingId)?d.floors.filter(R=>R.buildingId===Z.buildingId).map(R=>R.id):[];if(Z.level==="project"){if(!d.projects.some(N=>N.id===Z.projectId))return[];const R=new Set(d.buildings.filter(N=>N.projectId===Z.projectId).map(N=>N.id));return d.floors.filter(N=>R.has(N.buildingId)).map(N=>N.id)}return d.floors.map(R=>R.id)}function De(Z){const R=Ne.get(Z.id);if(R)return R;const N=Z.id.match(/(\d+)$/),re=`WO-2026-${N?N[1]:Z.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,Ee={estCost:"¥ 450",actualCost:Z.status==="closed"?"¥ 380":"--",cmmsNo:re,assigneeGroup:"暖通运维组",tasks:[{id:`${Z.id}-t1`,label:"核查设备供电与现场指示灯状态",done:Z.status!=="open"},{id:`${Z.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:Z.status==="resolved"||Z.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:Z.createdAt?Z.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${re}）`}]};return Ne.set(Z.id,Ee),Ee}async function Pe(){const Z=++Le,R=pe(p);if(Ie="loaded",le="loaded",C=[],R.length===0){k=[],m=[],F=[],se.clear(),te();return}const N=[],re=[],Ee=[],Ge=[];let Fe=0,rt=0,Ye=0,ke=0,Ce=0,x=0;for(let Q=0;Q<R.length;Q+=4){const ye=await Promise.all(R.slice(Q,Q+4).map(async ve=>{const[_e,$,B]=await Promise.allSettled([e.listAlarms(ve),e.listWorkOrders(ve),e.getFloorDevices(ve)]);return{fid:ve,aRes:_e,wRes:$,dRes:B}}));if(Z!==Le)return;for(const{fid:ve,aRes:_e,wRes:$,dRes:B}of ye){const ne=d.floors.find(T=>T.id===ve),y=[(ne?d.buildings.find(T=>T.id===ne.buildingId):void 0)?.name,ne?.name].filter(Boolean).join(" ")||ve,_=Ts(ve,a.scope,B.status==="fulfilled"?B.value:[],_e.status==="fulfilled"?_e.value:[],$.status==="fulfilled"?$.value:[]);if(a.scope.allowedZoneIds?.length&&B.status==="rejected"){const T=la(B.reason);T.status==="forbidden"?(rt++,Ce++):(Ye++,x++),Ge.push(`${y} 无法核实功能区的设备范围：${T.detail}`);continue}if(_e.status==="fulfilled")Fe+=1,N.push(..._.alarms);else{const T=la(_e.reason);T.status==="forbidden"?rt+=1:Ye+=1,Ge.push(`${y} 告警：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}if($.status==="fulfilled")ke+=1,re.push(..._.orders);else{const T=la($.reason);T.status==="forbidden"?Ce+=1:x+=1,Ge.push(`${y} 工单：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}if(B.status==="fulfilled")Ee.push(...Do(B.value,ve,a.scope));else{const T=la(B.reason);Ge.push(`${y} 设备资料：${T.status==="forbidden"?"无权查看（403）":T.detail}`)}}}if(Z!==Le)return;k=N,m=re,F=Ee,C=Ge,Ie=rt+Ye===0?"loaded":Fe>0?"partial":Ye===0?"forbidden":"error",le=Ce+x===0?"loaded":ke>0?"partial":x===0?"forbidden":"error";const P=new Set(k.filter(Q=>Q.status==="active"&&!he.has(Q.id)).map(Q=>Q.id));for(const Q of Array.from(se))P.has(Q)||se.delete(Q);m.forEach(Q=>De(Q)),te()}function Me(Z){if(!Z)return{name:"楼层通用",zone:"当前范围",dev:null};const R=F.find(Ee=>Ee.id===Z)??null;if(!R)return{name:Z,zone:"当前范围",dev:null};const N=R.logicalZoneId?d.zones.find(Ee=>Ee.id===R.logicalZoneId)?.name??zi[R.logicalZoneId]:void 0,re=d.floors.find(Ee=>Ee.id===R.floorId)?.name??"当前楼层";return{name:R.name,zone:N??re,dev:R}}async function G(Z){const R=Me(Z.deviceId).dev;if(!R){Te.set(Z.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${Z.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),W=Z.id,te();return}if(R.connectivity==="offline"){Te.set(Z.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${R.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),W=Z.id,te();return}if(!e.runDeploymentDiagnostic||!a.scope.canEditDeployment){Te.set(Z.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),W=Z.id,te();return}try{const N=await e.runDeploymentDiagnostic({requestId:`ftt-alm-${Z.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:R.projectId,floorId:R.floorId,objectId:R.id,deviceIds:[R.id]}),re=N.results.find(Ge=>Ge.targetId===R.id),Ee=re?.status==="confirmed";Te.set(Z.id,{verdict:Ee?"pass":"fail",summary:Ee?`自检通过（PASS）：「${R.name}」已收到网关诊断确认回执（${N.requestId}）。`:`自检未通过（FAIL）：「${R.name}」诊断状态 ${re?.status??"failed"}（${re?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${N.requestId}（模式：${N.mode}）`,`2. 设备回执状态：${re?.status??"failed"}${re?.message?` ｜ ${re.message}`:""}`]})}catch(N){Te.set(Z.id,{verdict:"fail",summary:`单机自检请求失败：${N instanceof Error?N.message:String(N)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}W=Z.id,te()}function te(){const Z=k.filter(x=>x.status==="active"&&!he.has(x.id)),R=m.filter(x=>!De(x).cancelled&&(x.status==="open"||x.status==="assigned"||x.status==="in_progress")),N=k.filter(x=>x.status!=="active").length+je.size,re=0,Ee=he.size,Ge=A.trim().toLowerCase(),Fe=k.filter(x=>{const P=he.has(x.id);if(I==="snoozed"){if(!P)return!1}else if(I==="active"){if(x.status!=="active"||P)return!1}else if(I==="acknowledged"){if(x.status!=="acknowledged")return!1}else if(P)return!1;if(S!=="all"&&x.severity!==S)return!1;if(!Ge)return!0;const Q=Me(x.deviceId);return`${x.title} ${x.message} ${Q.name} ${Q.zone} ${x.deviceId}`.toLowerCase().includes(Ge)}),rt=new Map;for(const x of Fe){const P=Me(x.deviceId),Q=P.dev?.hardwareBinding?.gatewayId,ye=Q?F.find(B=>B.id===Q&&B.floorId===x.floorId):void 0,ve=V?Q?`gw:${x.projectId}:${x.floorId}:${Q}`:`dev:${x.projectId}:${x.floorId}:${x.deviceId}`:x.id,_e=Q?`根因网关：${ye?.name??Q}`:`根因设备：${P.name}`,$=rt.get(ve)??{rootLabel:_e,items:[]};$.items.push(x),rt.set(ve,$)}const Ye=Array.from(rt.values());j==="impact"&&Ye.sort((x,P)=>Eo(P.items[0]).costYuan-Eo(x.items[0]).costYuan);const ke=m.filter(x=>{const P=De(x);if(f==="cancelled"){if(!P.cancelled)return!1}else if(P.cancelled||f==="open"&&(x.status==="resolved"||x.status==="closed")||f==="resolved"&&x.status!=="resolved"||f==="closed"&&x.status!=="closed")return!1;if(!Ge)return!0;const Q=Me(x.deviceId);return`${x.title} ${x.description} ${x.id} ${P.cmmsNo} ${Q.name}`.toLowerCase().includes(Ge)});In(t,"alarms",{scrollContext:[h,p],body:`
          <div class="pacom-workspace-tools">
            ${io({placement:"content",tree:d,session:a,scope:p,alarmFloorIds:Z.map(x=>x.floorId),isOpen:v,searchKeyword:b})}
            <div class="pacom-workspace-actions">
              ${h==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${V}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${xe("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${h==="alarms"}" data-main-tab="alarms">实时告警${Ie==="loaded"?`（${k.length-Ee}）`:Ie==="partial"?`（${k.length-Ee}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${h==="workorders"}" data-main-tab="workorders">运维工单${le==="loaded"?`（${m.length}）`:le==="partial"?`（${m.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${h==="alarms"&&I==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Ie==="forbidden"?"无权查看":Ie==="error"?"加载失败":`${Z.length}<span class="pacom-kpi-unit">条${Ie==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${h==="workorders"&&f==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${le==="forbidden"?"无权查看":le==="error"?"加载失败":`${R.length}<span class="pacom-kpi-unit">单${le==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${h==="alarms"&&I==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${Ie==="loaded"||Ie==="partial"?`${N}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${Ie==="loaded"?`${re}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${O?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${s(O)}</span></div>`:""}
          ${C.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Ie==="partial"||le==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${s(C.slice(0,3).join("；"))}${C.length>3?` 等 ${C.length} 项`:""}</div>`:""}
          ${J?`<div class="pacom-alert-banner">${s(J)}</div>`:""}

          ${h==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${s(A)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${S==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${S==="critical"?"selected":""}>严重</option>
                      <option value="major" ${S==="major"?"selected":""}>重要</option>
                      <option value="minor" ${S==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${j==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${j==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${I==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${I==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${I==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${I==="snoozed"}" data-status-pill="snoozed">已忽略（${Ee}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${se.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${se.size}）</button>`:""}
                    <span class="pacom-row-sub">${Ie==="forbidden"?"无权查看":Ie==="error"?"加载失败":`共 ${Ye.length} 项${Ie==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Ie==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Ie==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':pe(p).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Ye.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Ye.map(x=>{const P=x.items[0],Q=Ni[P.severity]??{label:P.severity,cls:"pacom-badge--neutral"},ye=Me(P.deviceId),ve=Vi(P),_e=Eo(P),$=W===P.id,B=he.get(P.id),ne=!!B,M=se.has(P.id),y=Te.get(P.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${s(P.id)}" data-check-alarm="${s(P.id)}" ${M?"checked":""} ${!l||P.status!=="active"||ne?"disabled":""} aria-label="选择 ${s(P.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${Q.cls}">${s(Q.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${s(P.title)}</span>
                                      ${V?`<span class="pacom-badge pacom-badge--accent">${s(x.rootLabel)}${x.items.length>1?` ｜ 影响 ${x.items.length} 项`:""}</span>`:""}
                                      ${y?`<span class="pacom-badge ${y.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${s(y.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${s(P.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${s(ye.name)}</div>
                                    <div class="pacom-row-sub">${s(ye.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${s(_e.costLabel)}</div>
                                    <div class="pacom-row-sub">${s(_e.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${s(ve.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${ve.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${s(ve.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${ne?"pacom-badge--neutral":P.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${ne?`忽略 ${s(B?.duration)}`:P.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${ne?`<button class="pacom-btn" data-unsnooze="${s(P.id)}" ${l?"":"disabled"}>恢复监控</button>`:`
                                            ${P.status==="active"?`<button class="pacom-btn" data-mark-actioned="${s(P.id)}" ${l?"":"disabled"}>标记已处置</button>`:""}
                                            ${P.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${s(P.id)}" ${l?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${s(P.id)}">${$?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${$?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${s(Ui(P))}
                                            </div>
                                            ${B?`<div class="pacom-info-banner">忽略周期：${s(B.duration)} ｜ 原因备注：${s(B.reason)}</div>`:""}
                                            ${y?`
                                                <div class="pacom-banner ${y.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${s(y.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${y.steps.map(_=>`<span>${s(_)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${s(P.id)}</code> ｜ 设备编号 <code>${s(P.deviceId)}</code> ｜ 关联工单 ${s(P.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${s(P.id)}">单机自检（FTT）</button>
                                              ${!ne&&P.status==="active"?`<button class="pacom-btn" data-open-snooze="${s(P.id)}" ${l?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${s(P.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${s(P.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${ae===P.id?`
                                                <form data-snooze-form="${s(P.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${l?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const x=ee?m.find(P=>P.id===ee)??null:null;if(x){const P=Me(x.deviceId),Q=De(x),ye=!!(!l||Q.cancelled||x.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${s(x.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${s(x.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${s(Q.cmmsNo)}</span>
                        ${Q.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${s(x.id)}" data-wo-status="${s(x.id)}" aria-label="更新工单状态" ${ye?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ve=>`<option value="${ve}" ${x.status===ve?"selected":""}>${La[ve]}</option>`).join("")}
                          ${e.mode==="demo"?`<option value="cancelled" ${Q.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${U===x.id?`
                        <form data-close-wo-form="${s(x.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${La[de]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${s(Q.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${s(Q.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${s(Q.actualCost==="--"?"":Q.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${l?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    <div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${s(x.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${Q.tasks.map(ve=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${s(ve.id)}" data-wo-task="${s(x.id)}" data-task-id="${s(ve.id)}" ${ve.done?"checked":""} ${ye?"disabled":""} />
                                    <span>${s(ve.label)}</span>
                                  </span>
                                  ${ve.unit?`<span class="pacom-row-sub">实测：${s(ve.reading??"--")} ${s(ve.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${Q.history.map(ve=>`<span>• <span class="pacom-row-sub">${s(ve.at)}</span> — ${s(ve.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${s(x.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${s(Q.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${s(P.name)}（${s(P.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${s(Q.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${s(Q.estCost)} / 实际 ${s(Q.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${s(Q.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${s(Q.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${s(x.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${s(x.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${s(A)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${f==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${f==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${f==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${f==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${e.mode==="demo"?`<button class="pacom-tab" aria-selected="${f==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ke.length} 条工单</span>
                  </div>
                  ${ke.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ke.map(P=>{const Q=Me(P.deviceId),ye=De(P),ve=!!(!l||ye.cancelled||P.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${s(P.title)}</span>
                                        ${ye.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${s(P.description)} ｜ <code>${s(P.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${s(Q.name)}</div>
                                      <div class="pacom-row-sub">${s(Q.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${s(ye.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${s(ye.assigneeGroup)} ｜ 预估 ${s(ye.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${s(P.id)}" data-wo-status="${s(P.id)}" aria-label="更新工单状态" ${ve?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(_e=>`<option value="${_e}" ${P.status===_e?"selected":""}>${La[_e]}</option>`).join("")}
                                          ${e.mode==="demo"?`<option value="cancelled" ${ye.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${s(P.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${U===P.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${s(P.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${La[de]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${s(ye.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${s(ye.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${s(ye.actualCost==="--"?"":ye.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${l?"":"disabled"}>保存并更新状态</button>
                                            </div>
                                          </form>
                                        </td>
                                      </tr>`:""}`}).join("")}
                          </tbody>
                        </table>
                      </div>`}
                </section>`})()}`}
        </div>
    `}),lo(t,{onToggle:()=>{v=!v,te(),v&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:x=>{b=x,te();const P=t.querySelector("[data-global-space-search]");P&&(P.focus(),P.setSelectionRange(x.length,x.length))},onPick:x=>{p=x,v=!1,se.clear(),W=null,ee=null,ae=null,U=null,O="",J="",Pe()}}),t.querySelectorAll("[data-main-tab]").forEach(x=>{x.addEventListener("click",()=>{h=x.dataset.mainTab??"alarms",O="",te()})}),t.querySelectorAll("[data-kpi-filter]").forEach(x=>{x.addEventListener("click",()=>{const P=x.dataset.kpiFilter;O="",P==="workorders"?(h="workorders",f=f==="open"?"all":"open"):(P==="active"||P==="acknowledged")&&(h="alarms",I=I===P?"all":P),te()})}),t.querySelectorAll("[data-status-pill]").forEach(x=>{x.addEventListener("click",()=>{I=x.dataset.statusPill??"all",te()})}),t.querySelectorAll("[data-wo-pill]").forEach(x=>{x.addEventListener("click",()=>{f=x.dataset.woPill??"all",te()})}),t.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{O="",Pe()}),t.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{V=!V,te()}),t.querySelector("[data-severity-filter]")?.addEventListener("change",x=>{S=x.currentTarget.value,te()}),t.querySelector("[data-alarm-sort]")?.addEventListener("change",x=>{j=x.currentTarget.value??"impact",te()}),t.querySelector("[data-alarm-search]")?.addEventListener("input",x=>{const P=x.currentTarget,Q=P.selectionStart??P.value.length;A=P.value,te();const ye=t.querySelector("[data-alarm-search]");ye&&(ye.focus(),ye.setSelectionRange(Q,Q))}),t.querySelectorAll("[data-check-alarm]").forEach(x=>{x.addEventListener("change",()=>{if(!l)return;const P=x.dataset.checkAlarm;P&&(x.checked?se.add(P):se.delete(P),te())})}),t.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!l)return;J="";const x=new Set(k.filter(Q=>Q.status==="active"&&!he.has(Q.id)).map(Q=>Q.id)),P=Array.from(se).filter(Q=>x.has(Q));if(P.length===0){se.clear(),te();return}try{for(const Q of P)await e.acknowledgeAlarm(Q,"告警中心批量确认"),je.set(Q,"批量确认处置");se.clear(),O=`已批量确认 ${P.length} 条告警，未来 24 小时持续校验无复发。`,await Pe()}catch(Q){J=Q instanceof Error?Q.message:String(Q),te()}}),t.querySelectorAll("[data-expand-alarm]").forEach(x=>{x.addEventListener("click",()=>{const P=x.dataset.expandAlarm??null;W=W===P?null:P,ae=null,te(),P&&t.querySelector(`[data-expand-alarm="${CSS.escape(P)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-expand-wo]").forEach(x=>{x.addEventListener("click",()=>{const P=x.dataset.expandWo??null;ee=ee===P?null:P,te(),P&&t.querySelector(`[data-expand-wo="${CSS.escape(P)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-run-ftt]").forEach(x=>{x.addEventListener("click",()=>{const P=k.find(Q=>Q.id===x.dataset.runFtt);P&&G(P)})}),t.querySelectorAll("[data-open-snooze]").forEach(x=>{x.addEventListener("click",()=>{l&&(ae=x.dataset.openSnooze??null,te())})}),t.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ae=null,te()}),t.querySelectorAll("[data-snooze-form]").forEach(x=>{x.addEventListener("submit",P=>{if(P.preventDefault(),!l)return;const Q=x.dataset.snoozeForm;if(!Q)return;const ye=new FormData(x),ve=String(ye.get("duration")??"24h"),_e=String(ye.get("reason")??"").trim()||"现场核查中";he.set(Q,{duration:ve,reason:_e}),se.delete(Q),ae=null,O=`已限时忽略该告警（${ve} ｜ ${_e}），可在「已忽略」页签中随时恢复。`,te()})}),t.querySelectorAll("[data-unsnooze]").forEach(x=>{x.addEventListener("click",()=>{if(!l)return;const P=x.dataset.unsnooze;P&&(he.delete(P),O="已恢复该告警的实时监控。",te())})}),t.querySelectorAll("[data-go-ts]").forEach(x=>{x.addEventListener("click",()=>{const P=x.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(P)}`})}),t.querySelectorAll("[data-locate-home]").forEach(x=>{x.addEventListener("click",()=>{const P=x.dataset.locateHome??"";window.location.hash=P?`#home?device=${encodeURIComponent(P)}`:"#home"})}),t.querySelectorAll("[data-mark-actioned]").forEach(x=>{x.addEventListener("click",async()=>{if(!l)return;J="";const P=x.dataset.markActioned;try{await e.acknowledgeAlarm(P,"现场自处理完成（Mark Actioned）"),je.set(P,"现场自处理完成"),se.delete(P),O="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Pe()}catch(Q){J=Q instanceof Error?Q.message:String(Q),te()}})}),t.querySelectorAll("[data-to-wo]").forEach(x=>{x.addEventListener("click",async()=>{if(!l)return;J="";const P=k.find(Q=>Q.id===x.dataset.toWo);if(P)try{await e.createWorkOrder({floorId:P.floorId,deviceId:P.deviceId,alarmId:P.id,title:`处置告警：${P.title}`,description:P.message}),O=`已将「${P.title}」转为运维工单并同步 CMMS。`,await Pe()}catch(Q){J=Q instanceof Error?Q.message:String(Q),te()}})}),t.querySelectorAll("[data-wo-status]").forEach(x=>{x.addEventListener("change",async()=>{if(!l)return;const P=x.dataset.woStatus,Q=x.value;if(J="",Q==="cancelled"){if(e.mode!=="demo")return;const ye=m.find(ve=>ve.id===P);if(ye){const ve=De(ye);ve.cancelled=!0,ve.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),O="工单已移入「已取消」分类并锁定编辑。",te()}return}if(Q==="resolved"||Q==="closed"){U=P,de=Q,te();return}try{await e.updateWorkOrderStatus(P,Q);const ye=m.find(ve=>ve.id===P);ye&&De(ye).history.unshift({at:"刚刚",text:`状态变更为「${La[Q]}」`}),O="工单状态已更新并写入审计日志。",await Pe()}catch(ye){J=ye instanceof Error?ye.message:String(ye),await Pe()}})}),t.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{U=null,te()}),t.querySelectorAll("[data-close-wo-form]").forEach(x=>{x.addEventListener("submit",async P=>{if(P.preventDefault(),!l)return;const Q=x.dataset.closeWoForm,ye=new FormData(x),ve=String(ye.get("cause")??"").trim(),_e=String(ye.get("solution")??"").trim(),$=String(ye.get("actualCost")??"").trim();try{await e.updateWorkOrderStatus(Q,de);const B=m.find(ne=>ne.id===Q);if(B){const ne=De(B);ne.cause=ve,ne.solution=_e,$&&(ne.actualCost=$),ne.history.unshift({at:"刚刚",text:`流转至「${La[de]}」｜ 根因：${ve}`})}U=null,ee=Q,O=`工单已更新为「${La[de]}」，根因与方案已沉淀归档。`,await Pe()}catch(B){J=B instanceof Error?B.message:String(B),te()}})}),t.querySelectorAll("[data-wo-task]").forEach(x=>{x.addEventListener("change",()=>{if(!l)return;const P=m.find(ve=>ve.id===x.dataset.woTask);if(!P)return;const ye=De(P).tasks.find(ve=>ve.id===x.dataset.taskId);ye&&(ye.done=x.checked),te()})})}await Pe()}function Ks(t){return t.connectivity==="unknown"||!t.hardwareBinding&&t.connectivity!=="offline"}function Ys(t){const e=t.listSearch.trim().toLowerCase();return t.floorDevices.filter(a=>{const o=t.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!Ks(a)||o==="unverified"&&a.physicalInstalled||t.listCategoryFilter!=="all"&&a.category!==t.listCategoryFilter)return!1;const n=a.hardwareBinding;return[a.name,t.getZoneLabel(a.logicalZoneId),n?.protocol,n?.networkAddress,n?.portOrChannel].some(i=>i?.toLowerCase().includes(e))})}function Hi(t,e,a){if(e.mode!==a||e.requestId!==t.requestId||e.kind!==t.kind||e.objectId!==t.objectId||!Array.isArray(e.results))throw new Error("回执与请求不匹配");const o=t.kind==="connection_probe"?[t.objectId]:t.deviceIds;if(new Map(e.results.map(d=>[d.targetId,d])).size!==e.results.length||e.results.some(d=>!o.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const i=e.results.filter(d=>d.status==="confirmed").length,l=e.results.filter(d=>d.status==="failed").length;return{confirmed:i,failed:l,waiting:o.length-i-l,total:o.length}}function Js(t,e){const a=new Set(e.map(l=>l.id)),o=new Map;let n=0;for(const{matchedFloorId:l}of t)!l||!a.has(l)?n++:o.set(l,(o.get(l)??0)+1);const i=new Set([...o].filter(([,l])=>l>1).map(([l])=>l));return{ready:t.length>0&&!n&&!i.size&&t.every(l=>!l.file.type||l.file.type.startsWith("image/")),counts:o,duplicates:i,missing:n}}function Xa(t,e,a){return t.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:e.level==="all-projects"?!0:o.projectId!==e.projectId?!1:e.level==="project"?!0:o.buildingId===e.buildingId&&(e.level==="building"||o.floorId===e.floorId))}function oo(t){return t.status==="degraded"||t.status==="disconnected"}function Zi(t,e){if(!e)return t.name;const a=t.name.split(/\s+/),o=e.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):t.name}function ha(t,e,a=""){if(e?.level==="all-projects"&&t.projects.length>1)return e;const o=e&&e.level!=="all-projects"?e.projectId:a,n=t.projects.find(i=>i.id===o)??t.projects.find(i=>i.id===a)??t.projects[0];if(!n)return{level:"all-projects"};if(e?.level==="building"||e?.level==="floor"){const i=t.buildings.find(l=>l.id===e.buildingId&&l.projectId===e.projectId&&l.projectId===n.id);if(i)return e.level==="floor"&&t.floors.some(l=>l.id===e.floorId&&l.buildingId===i.id)?e:{level:"building",projectId:n.id,buildingId:i.id}}return{level:"project",projectId:n.id}}function ro(t,e){return t.buildings.filter(a=>e.level==="all-projects"||a.projectId===e.projectId&&(e.level==="project"||a.id===e.buildingId))}function ka(t,e,a=!1){const o=t.floors.find(l=>l.id===e);if(!o)return"";const n=t.buildings.find(l=>l.id===o.buildingId),i=a&&t.projects.find(l=>l.id===n?.projectId);return[i&&i.name,n?.name,o.name].filter(Boolean).join(" / ")}function Qs(t,e){const a=t.viewScope.level==="all-projects"&&t.tree.projects.find(o=>o.id===e.projectId);return[a&&a.name,e.name].filter(Boolean).join(" / ")}function Gi(t,e){const a=e==="device"?"新增设备":"新建分组",o=ro(t.tree,t.viewScope).map(n=>{const i=t.sortedBuildingFloors(n.id).reverse();return i.length?`<optgroup label="${s(Qs(t,n))}">
      ${i.map(l=>`<option value="${s(l.id)}">${s(n.name+" / "+l.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${xe("x",16)}</button>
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
  </dialog>`}function Ki(t,e){const a=ro(t.tree,t.viewScope),o=t.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":t.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function n(i){const l=t.buildingDevicesByFloor.get(i.id)??[];if(t.activeNav==="device_groups"){const d=e.get(i.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(t.activeNav==="device_network"){const d=l.filter(c=>c.category==="gateway").length;return l.length?`${d} 网关 · ${l.length-d} 末端`:"暂无设备"}return i.plan?l.length?`${l.filter(d=>d.planPoint).length} / ${l.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(i=>{const l=t.sortedBuildingFloors(i.id).reverse();return`<section class="dep-directory-building"><header><h4>${s(Qs(t,i))}</h4><span>${l.length} 个楼层</span></header>
        ${l.length?`<div class="dep-directory-floors">${l.map(d=>{const c=n(d);return`<button type="button" data-deploy-floor="${s(d.id)}" aria-label="${s(ka(t.tree,d.id,!0))}，${s(c)}">
            <strong>${s(d.name)}</strong><small>${s(c)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const Yi={};function Xs(t,e,a){const o=(n,i)=>`<button type="button" data-rail-scroll="${n}" aria-label="${i}">${xe("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${t.map(n=>`<button type="button" data-${a}="${s(n.id)}" data-rail-pick aria-label="${s(n.name)}" aria-pressed="${n.id===e}" tabindex="${n.id===e?0:-1}">${s(n.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Ji(t){const e=t.location;if(!e||!Number.isFinite(e.lng)||!Number.isFinite(e.lat)||Math.abs(e.lng)>180||Math.abs(e.lat)>90)return null;const a=e.crs==="GCJ02"?"GCJ02":"WGS84";return`${e.lng.toFixed(6)}, ${e.lat.toFixed(6)} (${a})`}function Qi(t,e){const a=t.location;if(!a||!Number.isFinite(a.lng)||!Number.isFinite(a.lat)||Math.abs(a.lng)>180||Math.abs(a.lat)>90)return null;const o=(Yi?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const n=a.crs==="GCJ02"?"GCJ02":"WGS84";if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(t.name)).replaceAll("{crs}",encodeURIComponent(n));const i=o.includes("?")?"&":"?",l=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:t.name,crs:n});return`${o}${i}${l}`}function us(t,e,a=1){if(!t.naturalWidth||!t.naturalHeight||!e.clientHeight||!e.clientWidth)return;const o=.85*a*Math.min(e.clientWidth/t.naturalWidth,e.clientHeight/t.naturalHeight);t.style.width=`${t.naturalWidth*o}px`,t.style.height="auto",t.dataset.fitReady="true"}function Xi(t,e){const a=t.querySelector("[data-spatial-tree]"),o=a?.querySelector(".dep-tree-scene"),n=o?.querySelector("svg.dep-tree-edges"),i=t.querySelector(".dep-floor-workbench"),l=t.querySelector('[data-role="dep-stage"]'),d=t.querySelector(".dep-floor-rail"),c=d?.querySelector(".dep-rail-scroll"),p=Array.from(d?.querySelectorAll("[data-rail-pick]")??[]),v=p.find(j=>j.getAttribute("aria-pressed")==="true"),b=d?.querySelector(".dep-rail-slider");if(!o&&!i&&!l&&!d)return()=>{};b&&e.sliderY!==void 0&&(b.style.transition="none",b.style.transform=`translateY(${e.sliderY}px)`,b.getBoundingClientRect(),b.style.transition="");function k(){if(!o||!n)return;o.style.zoom=String(e.projectZoom);const j=o.querySelector(".dep-tree-root");if(!j)return;const V=o.getBoundingClientRect(),A=j.getBoundingClientRect(),W=e.projectZoom,ee=t.querySelector("[data-tree-zoom-label]");ee&&(ee.textContent=`${Math.round(100*W)}%`);const ae=Array.from(o.querySelectorAll(".dep-project-building-card")).map(U=>{const de=U.getBoundingClientRect(),se=A.right<de.left,he=((se?A.right:A.left+A.width/2)-V.left)/W,je=((se?A.top+A.height/2:A.bottom)-V.top)/W,Te=((se?de.left:de.left+de.width/2)-V.left)/W,Ne=((se?de.top+de.height/2:de.top)-V.top)/W;return`<path d="${se?`M${he} ${je} H${(he+Te)/2} V${Ne} H${Te}`:`M${he} ${je} V${(je+Ne)/2} H${Te} V${Ne}`}" class="${U.querySelector("[data-drill-building]")?.dataset.drillBuilding===e.activeBuilding?"is-active":""}"/>`}).join("");n.innerHTML!==ae&&(n.innerHTML=ae)}function m(){if(k(),v&&b&&(e.sliderY=v.offsetTop+(v.offsetHeight-32)/2,b.style.transform=`translateY(${e.sliderY}px)`),i){i.classList.toggle("is-detail-closed",!e.detail);const V=i.querySelector(".dep-fit-area");V&&i.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(A=>us(A,V,e.floorZoom))}const j=l?.querySelector(".pacom-plan-img");j&&l&&us(j,l)}function F(j){if(!c)return;const V=c.getBoundingClientRect(),A=j.getBoundingClientRect();A.top<V.top?c.scrollTop+=A.top-V.top:A.bottom>V.bottom&&(c.scrollTop+=A.bottom-V.bottom)}d?.addEventListener("keydown",j=>{if(!(j.target instanceof HTMLButtonElement))return;const V=p.indexOf(j.target);if(V<0)return;const A={ArrowUp:V-1,ArrowDown:V+1,Home:0,End:p.length-1}[j.key];if(A===void 0)return;j.preventDefault();const W=p[Math.max(0,Math.min(A,p.length-1))];p.forEach(ee=>{ee.tabIndex=ee===W?0:-1}),W.focus({preventScroll:!0}),F(W)}),d?.querySelectorAll("[data-rail-scroll]").forEach(j=>j.onclick=()=>c?.scrollBy({top:(j.dataset.railScroll==="up"?-1:1)*Math.max(44,(c?.clientHeight??88)-44),behavior:"smooth"})),t.querySelectorAll("[data-spatial-zoom]").forEach(j=>j.onclick=()=>{const V=o?"projectZoom":"floorZoom";e[V]=j.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((e[V]+Number(j.dataset.spatialZoom))*10)/10)),j.dataset.spatialZoom==="reset"&&a&&a.scrollTo(0,0),m()});const h=i?.querySelector("[data-floor-inspector]"),I=()=>{h&&(h.textContent=e.detail?"收起详情":"展开详情",h.setAttribute("aria-expanded",String(e.detail)))};h&&(h.onclick=()=>{e.detail=!e.detail,I(),m()},I());const f=new ResizeObserver(m);[o,i,i?.querySelector(".dep-fit-area"),l,c].forEach(j=>{j&&f.observe(j)});const S=new MutationObserver(()=>m());return i&&S.observe(i,{childList:!0,subtree:!0}),t.addEventListener("load",m,!0),a?.addEventListener("focusin",j=>{const V=j.target.closest(".dep-project-building-card");V&&(e.activeBuilding=V.querySelector("[data-drill-building]")?.dataset.drillBuilding),k()}),m(),v&&F(v),a?.scrollTo(e.scrollLeft??0,e.scrollTop??0),()=>{a&&(e.scrollLeft=a.scrollLeft,e.scrollTop=a.scrollTop),f.disconnect(),S.disconnect(),t.removeEventListener("load",m,!0)}}function ei(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${xe("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${xe("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${xe("minus",16)}</button></div>`}function el(t){return{spatial:!!(t.createProject&&t.upsertBuilding&&t.upsertFloor&&t.upsertZone),createBuilding:!!t.createBuildingWithFloors,createDevice:!!t.createDeploymentDevice,manageDevice:!!(t.updateDeploymentDevice&&t.deleteDeploymentDevice),lightMarkers:!!(t.addLightMarker&&t.deleteLightMarker),meshRoles:!!t.updateMeshRole,edgeSync:!!t.syncEdgeGateway,deviceParams:!!t.saveDeviceParams,deviceGroups:!!(t.upsertDeviceGroup&&t.deleteDeviceGroup),floorDocs:!!t.attachFloorDoc,manageDocs:!!(t.deleteFloorDoc&&t.updateFloorDocCategory),manageConnections:!!(t.upsertConnection&&t.deleteConnection),restartEdge:!!t.restartEdgeService,stageSnapshot:!!t.saveDeliveryStageSnapshot,signOffDelivery:!!t.signOffDeliveryBatch,rejectDelivery:!!t.rejectDeliveryBatch,deferredFloors:!!t.toggleFloorDeferred}}function Vt(t){return(t instanceof Error?t.message:String(t)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const fn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},eo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Sn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},en={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Oo=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],ti=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Mo=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],tl=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ja(t){return!(t.category==="hvac"||t.category==="meter"||t.category!=="gateway"&&t.hardwareBinding&&tl.has(t.hardwareBinding.protocol))}function ai(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function kn(t,e){return t==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:t==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:t==="unknown"||!e?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Nn(t){const e=t.trim().toUpperCase();if(e==="RF"||e==="R"||e==="ROOF"||e.includes("屋面")||e.includes("屋顶")||e.includes("天面"))return 999;const a=e.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return e.startsWith("B")||e.includes("地下")||e.includes("负")?-Math.abs(o):o}const ms={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Ro={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},al=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function nl(t){const e=t.toLowerCase();return e.endsWith(".xlsx")||e.endsWith(".xls")||e.endsWith(".csv")?"点位清单":e.endsWith(".doc")||e.endsWith(".docx")?"设备手册":e.endsWith(".dwg")||e.endsWith(".dxf")||e.endsWith(".png")||e.endsWith(".jpg")||e.endsWith(".jpeg")||e.endsWith(".webp")?"竣工图纸":e.endsWith(".pdf")?e.includes("手册")||e.includes("维保")?"设备手册":e.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function qa(t){const a=t.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const n=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(n)return`B${Number(n[1])}`;const i=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(i){const p=/^\d+$/.test(i[1])?Number(i[1]):ms[i[1]];if(p)return`B${p}`}if(/首层|一层/.test(a))return"1F";const l=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(l)return`${Number(l[1])}F`;const d=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const c=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(c){const p=/^\d+$/.test(c[1])?Number(c[1]):ms[c[1]];if(p)return`${p}F`}return null}function ni(t){return new Promise((e,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?e(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${t.name}」失败`)),o.readAsDataURL(t)})}async function ko(t,e=1600,a=.82){if(!t.size||t.type&&!t.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await ni(t);return typeof document>"u"?o:new Promise((n,i)=>{const l=new Image;l.onload=()=>{if(!l.naturalWidth||!l.naturalHeight){i(new Error("图片无法解码，请重新选择文件"));return}if(t.size<140*1024){n(o);return}try{const d=Math.min(1,e/Math.max(l.naturalWidth||1,l.naturalHeight||1)),c=Math.max(1,Math.round(l.naturalWidth*d)),p=Math.max(1,Math.round(l.naturalHeight*d)),v=document.createElement("canvas");v.width=c,v.height=p;const b=v.getContext("2d");if(!b){n(o);return}b.drawImage(l,0,0,c,p);const k=v.toDataURL("image/webp",a);n(k.length>0&&k.length<o.length?k:o)}catch{n(o)}},l.onerror=()=>i(new Error("图片无法解码，请移除后重新选择文件")),l.src=o})}function fs(t){const e=t.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(e?.[1])return e[1].toUpperCase();const a=t.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||t.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function oi(t,e,a){return t.status!=="frozen"?!1:!t.deviceCount||t.verifiedCount!==t.deviceCount||!e?!0:e.snapshotSource==="legacy_missing"||!e.configSignature||!e.fttPassedAt||!qo(e.devices,t.deviceCount,a)}function ol(t,e){if(e.status!=="frozen")return!1;if(t.buildingDeliveries.some(i=>i.floorId===e.floorId&&i.id!==e.id&&i.status!=="draft"&&i.frozenAt>e.frozenAt)||t.planChangeAlerts[e.floorId]||t.edgeSyncByFloor[e.floorId]?.dirty)return!0;const o=t.deliverySnapshotMetaMap[e.id],n=t.floorCurrentSignatures[e.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&n&&o.configSignature!==n)}function To(t,e){const a=t.floorCurrentSignatures[e];if(!a||t.planChangeAlerts[e]||t.edgeSyncByFloor[e]?.dirty)return null;for(const o of t.buildingDeliveries){if(o.floorId!==e||o.status==="draft")continue;const n=t.deliverySnapshotMetaMap[o.id];if(n&&n.snapshotSource!=="legacy_missing"&&n.devices.length>0&&n.configSignature===a&&(o.status==="delivered"||!oi(o,n,t.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function on(t,e,a){const o=a??t.deliverySnapshotMetaMap[e.id]??null,n=ol(t,e),i=!n&&oi(e,o,t.isDemoMode?"demo":"live"),l=e.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),d=To(t,e.floorId),c=d?.batch.versionTag??"—";return e.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:d?.batch.id===e.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:c}:e.status==="draft"?{actionLabel:l?"已退回整改":"阶段留档",badgeLabel:l?"已退回":"阶段留档",badgeCls:l?"pacom-badge--critical":"pacom-badge--warning",validityLabel:l?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:l,canSignOff:!1,latestEffectiveVersion:c}:n?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:c}:i?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:c}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&t.floorCurrentSignatures[e.floorId]===o.configSignature&&t.session.scope.canReceiveDelivery&&t.session.scope.allowedFloorIds.includes(e.floorId)&&!t.deferredFloorIds.has(e.floorId)),latestEffectiveVersion:c}}function si(t,e,a){const o=a??sn(t,e);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const n=t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]),i=o.deferred?null:To(t,e),l=o.deferred?"本期不纳入":i?.status==="delivered"?"已交付":i?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":n.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===n.length&&o.boundVerifiedCount===n.length&&o.onlineCount===n.length?"待执行自检":"实施中":"待配置",d=o.deferred?"pacom-badge--neutral":i?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":i?.status==="frozen"?"pacom-badge--accent":n.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:l,cls:d,currentVersionTag:i?.batch.versionTag??"",curDelivery:i}}function sn(t,e){const a=t.tree.floors.find(S=>S.id===e),o=t.floorDeviceLoadState?.[e],n=o?.state??"loaded",i=o?.message,l=n==="loaded"?t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]):[],d=t.deferredFloorIds.has(e),c=!!a?.plan,p=l.filter(S=>!!S.planPoint).length,v=l.filter(S=>S.physicalInstalled&&!!S.hardwareBinding).length,b=l.filter(S=>S.connectivity==="online").length,k=t.edgeSyncByFloor[e]??(e===t.activeFloorId?t.edgeSync:void 0),m=!k||k.dirty||!k.lastSyncedAt,F=t.planChangeAlerts[e]??null,h=ra(a),I=!m&&!F&&!h?t.floorFttRecords[e]??null:null,f=[];return d||(n==="forbidden"?f.push(i||"无权查看本层设备（403）"):n==="error"?f.push(i||"设备列表加载失败"):(c||f.push("待上传平面底图"),l.length===0&&f.push("本层尚无登记设备"),l.length>0&&p<l.length&&f.push(`未标记 ${l.length-p} 台`),l.length>0&&v<l.length&&f.push(`待绑定或复核 ${l.length-v} 台`),l.length>0&&b<l.length&&f.push(`待入网或离线 ${l.length-b} 台`),m&&f.push("待同步边缘配置"),F&&f.push("换图后待核对点位"),h&&f.push("管理边界待复核"),a&&t.tree.zones.some(S=>S.floorId===e&&Ra(S,a))&&f.push("功能区轮廓待复核"),l.length>0&&!I&&f.push("尚未通过全层自检（FTT）"))),{hasPlan:c,deviceLoadState:n,deviceLoadError:i,deviceCount:l.length,placedCount:p,boundVerifiedCount:v,onlineCount:b,syncDirty:m,planAlert:F,fttRecord:I,deferred:d,blockers:f,readyForFormalFreeze:!d&&n==="loaded"&&l.length>0&&f.length===0}}function sl(t,e){return(t.pointMappings??[]).map(a=>{const o=e.find(l=>l.id===a.deviceId&&l.projectId===t.projectId&&(!t.floorId||l.floorId===t.floorId)),n=o?.telemetry[a.pointKey],i=!!n&&n.value!=null&&Number.isFinite(Date.parse(n.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:n?.label??a.pointKey,value:i?`${n.value}${n.unit?" "+n.unit:""}`:"暂无采样",interval:"",lastSeen:i?n.collectedAt:"",quality:i?n.stale?"delayed":"online":"unknown"}})}function co(t,e){if(t.managedFloorMode==="selected")return[];const a=new Set(e.map(n=>qa(n.name)??n.name.toUpperCase())),o=[];for(let n=1;n<=t.aboveFloors;n+=1){const i=`${n}F`;a.has(i)||o.push({kind:"above",level:n,name:i})}for(let n=1;n<=t.belowFloors;n+=1){const i=`B${n}`;a.has(i)||o.push({kind:"below",level:-n,name:i})}return t.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function Ta(t,e){return`<button type="button" class="dep-info-btn" data-dep-info="${s(e)}" aria-label="${s(t)}" aria-expanded="false">${xe("info",14)}</button>`}function Ba(t,e,a="layers"){return`
    <div class="dep-empty-card dep-first-project">
      <div class="dep-empty-icon">${xe(a,20)}</div>
      <strong class="dep-empty-title">${t?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${t?"一个项目可以管理园区、整栋楼宇或指定楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${t&&e?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function ii(t,e=t.floorDevices){if(!e.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(t.floorDevices.map(i=>[i.id,i])),o=new Set(e.map(i=>i.category==="gateway"?i.id:i.hardwareBinding?.gatewayId??"")),n=i=>{const l=kn(i.connectivity,!!i.hardwareBinding),d=i.hardwareBinding,c=[t.tree.projects.find(p=>p.id===i.projectId)?.name,t.tree.buildings.find(p=>p.id===i.buildingId)?.name,t.tree.floors.find(p=>p.id===i.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${s(i.id)}"><strong>${s(i.name)}</strong>${i.category==="gateway"?`<small>${s(c)}</small>`:""}<span>${s(t.getZoneLabel(i.logicalZoneId))} · ${s(l.label)}</span><small>${s(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(i=>{const l=a.get(i),d=e.filter(c=>c.category!=="gateway"&&(c.hardwareBinding?.gatewayId??"")===i);return`<div class="dep-graph-branch"><div class="dep-graph-root">${l?n(l):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(c=>`<li data-binding-to="${s(c.id)}" class="${c.connectivity==="offline"?"is-offline":""}">${n(c)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function po(t,e,a,o){return`<div class="dep-review-switch" role="group" aria-label="${s(t)}">${a.map(([n,i])=>`<button type="button" data-${e}="${s(n)}" aria-pressed="${n===o}">${s(i)}</button>`).join("")}</div>`}function vs(t,e,a){return t?e?"":`disabled title="${s(a)}"`:'disabled title="当前角色为只读权限"'}function il(t){const{tree:e,canEdit:a,caps:o,viewScope:n}=t;if(!e.projects.length)return Ba(a,o.spatial,"plug");const i=Xa(t.connections,n,t.session.scope),l=n.level==="all-projects"?e.projects.length:1,d=l-t.unreadConnectionProjects,c=t.unreadConnectionProjects>0,p=c?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${l} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",v=U=>[e.projects.find(de=>de.id===U.projectId)?.name,e.buildings.find(de=>de.id===U.buildingId)?.name,e.floors.find(de=>de.id===U.floorId)?.name].filter(Boolean).join(" / "),b=U=>s(Zi(U,n.level==="floor"?e.floors.find(de=>de.id===U.floorId)?.name:void 0)),k=t.connSearch.trim().toLowerCase(),m=i.filter(U=>(t.connStatusFilter==="all"||(t.connStatusFilter==="attention"?oo(U):t.connStatusFilter===U.status))&&[U.name,U.protocol,U.endpoint,v(U)].some(de=>de.toLowerCase().includes(k))),F=i.filter(oo),h=m.find(U=>U.id===t.expandedConnId),I=[...t.buildingDevicesByFloor.values()].flat(),f=vs(a,o.manageConnections,"接入服务尚未提供编辑能力"),S=vs(a,t.canDiagnose,"诊断服务尚未接通"),j=U=>{const de=sl(U,I);return de.length?de.map(se=>`<div class="pacom-setting-row"><div><strong>${s(se.pointName)}</strong><div>${s(se.deviceName)} · ${s(se.value)} · ${s(se.lastSeen||"暂无采样时间")}${se.quality==="delayed"?" · 过期":""}</div></div>${se.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${s(se.deviceId)}" data-conn-jump-floor="${s(I.find(he=>he.id===se.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},V=U=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${s(U.id)}" ${S}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${s(U.id)}" aria-label="更多通道操作" aria-expanded="${t.connMenuOpenId===U.id}">更多</button>${t.connMenuOpenId===U.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${s(U.id)}" data-endpoint-val="${s(U.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${s(U.id)}" ${f}>编辑</button><button class="pacom-btn" data-del-conn="${s(U.id)}" ${f}>删除</button></div>`:""}</div>`,A=U=>`<span class="pacom-badge ${eo[U.status]?.cls}">${eo[U.status]?.label??"未知"}</span>`,W=U=>i.reduce((de,se)=>de+se[U],0),ee=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${m.map(U=>`<tr><td><strong>${b(U)}</strong>${n.level!=="floor"?`<small>${s(v(U))}</small>`:""}</td><td>${s(U.protocol.toUpperCase())}</td><td>${s(U.endpoint)}</td><td>${U.collectedPoints} 采集 / ${U.calculatedPoints} 计算</td><td>${A(U)}</td><td><button class="pacom-btn" data-expand-conn="${s(U.id)}" aria-expanded="${h?.id===U.id}">点位</button>${V(U)}</td></tr>${h?.id===U.id?`<tr class="pacom-table-detail-row"><td colspan="6">${j(U)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ae=`<div class="dep-review-split"><div class="dep-connection-graph">${m.map(U=>{const de=I.find(se=>se.id===U.gatewayId);return`<div class="dep-channel-path" data-channel="${s(U.id)}" data-state="${s(U.status)}"><span class="dep-graph-node ${de?"":"is-unknown"}">${s(de?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${s(U.id)}" aria-pressed="${h?.id===U.id}"><strong>${b(U)}</strong><small>${s(U.protocol.toUpperCase())} · ${s(U.endpoint)}</small>${A(U)}</button><i></i><span class="dep-graph-node ${U.pointMappings?.length?"":"is-unknown"}">${U.pointMappings?.length?`已映射 ${U.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${h?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${s(h.id)}" aria-label="关闭通道详情">×</button><h3>${b(h)}</h3><p>${s(v(h))}</p><p>端点　${s(h.endpoint)}</p><p>最近心跳　${s(h.lastHeartbeatAt||"暂无记录")}</p>${j(h)}${V(h)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${p}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${i.filter(U=>U.status==="connected").length} / ${i.length}`:"未知"}</b></span><span>登记采集点 <b>${d?W("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?W("calculatedPoints"):"未知"}</b></span></div>
    ${F.length?`<div class="dep-issue-line">${F.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${s(F[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${po("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],t.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${s(t.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(U=>`<option value="${U}" ${t.connStatusFilter===U?"selected":""}>${U==="attention"?"异常（降级或断开）":eo[U]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${m.length?t.connViewMode==="list"?ee:ae:`<div class="pacom-empty-state">${d?c?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function tn(t){const e=t.viewScope;return ro(t.tree,e).flatMap(o=>t.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>t.session.scope.allowedFloorIds.includes(o.id)&&(e.level!=="floor"||o.id===e.floorId))}function gs(t){const e=t.viewScope;return e.level==="all-projects"?"全部授权项目":[t.tree.projects.find(a=>a.id===e.projectId)?.name,e.level!=="project"&&t.tree.buildings.find(a=>a.id===e.buildingId)?.name,e.level==="floor"&&t.tree.floors.find(a=>a.id===e.floorId)?.name].filter(Boolean).join(" / ")}function ll(t){const{tree:e,canEdit:a,caps:o}=t;if(e.projects.length===0)return Ba(a,o.spatial,"clipboard-check");const n=tn(t),i=C=>ka(e,C,t.viewScope.level==="all-projects"),l=t.buildingDeliveries.filter(C=>n.some(O=>O.id===C.floorId)),d=new Map(n.map(C=>[C.id,sn(t,C.id)])),c=n.filter(C=>!d.get(C.id)?.deferred),p=n.length-c.length,v=c.filter(C=>!!C.plan).length,b=c.filter(C=>d.get(C.id)?.deviceLoadState==="loaded"),k=c.length-b.length,m=b.flatMap(C=>t.buildingDevicesByFloor.get(C.id)??[]),F=m.filter(C=>!!C.planPoint).length,h=m.filter(C=>C.connectivity==="online").length,I=m.filter(C=>C.physicalInstalled&&!!C.hardwareBinding).length,f=b.filter(C=>d.get(C.id)?.deviceCount),S=f.filter(C=>t.edgeSyncByFloor[C.id]?.lastSyncedAt&&!t.edgeSyncByFloor[C.id]?.dirty).length,j=f.filter(C=>!!d.get(C.id)?.fttRecord).length,V=b.filter(C=>!d.get(C.id)?.deviceCount),A=`${f.length} 层已有登记设备 · ${V.length} 层待登记`,W=k?[b.length?`已读 ${b.length} 层中，${A}`:"设备登记状态待核实",`${k} 层读取失败/无权`].join(" · "):A,ee=new Map(n.map(C=>[C.id,si(t,C.id,d.get(C.id))])),ae=c.filter(C=>ee.get(C.id)?.curDelivery?.status==="delivered").length,U=c.filter(C=>ee.get(C.id)?.curDelivery?.status==="frozen").length,de=c.filter(C=>d.get(C.id)?.readyForFormalFreeze&&!ee.get(C.id)?.curDelivery).length,se=[];de>0&&se.push(`待冻结 ${de} 层`),U>0&&se.push(`待签收 ${U} 层`),ae>0&&se.push(`已交付 ${ae} 层`);const he=t.acceptanceFilter,je=he==="active"?f:he==="pending"?V:n,Te=[["底图",v,c.length,"层"],["设备标记",F,m.length,"台"],["现场核验",I,m.length,"台"],["设备在线",h,m.length,"台"],["边缘同步",S,f.length,"层"],["全层自检",j,f.length,"层"],["签收交付",ae,c.length,"层"]],Ne=f.flatMap(C=>(t.buildingDevicesByFloor.get(C.id)??[]).flatMap(O=>{const J=O.planPoint?!O.hardwareBinding||!O.physicalInstalled?"待绑定或复核":O.connectivity!=="online"?"待恢复连接":"":"待标记";return J?[{floor:C,device:O,problem:J}]:[]})),Le=f.find(C=>!ee.get(C.id)?.curDelivery)??f.find(C=>ee.get(C.id)?.curDelivery?.status==="frozen")??c[0],Ie=()=>{if(!Le)return"";const C=s(Le.id),O=(Pe,Me)=>`<div class="dep-issue-line"><span>下一步 · ${s(i(Le.id))}</span><button class="pacom-btn pacom-btn--primary" ${Me}>${s(Pe)}</button></div>`,J=d.get(Le.id),pe=ee.get(Le.id)?.curDelivery;if(J.deviceLoadState!=="loaded")return J.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':O("重新读取设备",'data-refresh-dep="1"');if(pe?.status==="delivered")return"";if(pe)return O("查看交付快照",`data-open-snapshot="${s(pe.batch.id)}"`);if(!a)return"";if(!J.hasPlan||J.blockers.some(Pe=>Pe.includes("边界")||Pe.includes("轮廓")))return O("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${C}"`);if(J.planAlert)return O("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${C}"`);const De=Ne.find(Pe=>Pe.floor.id===Le.id);return De?O(`处理 ${De.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${C}" data-matrix-device="${s(De.device.id)}"`):J.deviceCount?J.syncDirty?O("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${C}"`):!J.fttRecord&&t.canDiagnose?O("执行全层自检",`data-floor-ftt="${C}"`):J.readyForFormalFreeze?O("冻结本层基线",`data-open-freeze-floor="${C}"`):"":O("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${C}"`)},le=t.batchFttResult&&n.some(C=>C.id===t.batchFttResult?.floorId)&&!t.planChangeAlerts[t.batchFttResult.floorId]&&!t.edgeSyncByFloor[t.batchFttResult.floorId]?.dirty&&(t.batchFttResult.failed>0||t.floorFttRecords[t.batchFttResult.floorId])?t.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(n.map(C=>C.buildingId)).size} 栋楼宇 · ${n.length} 个楼层</span>${po("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],t.progressView)}</div>
    ${t.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${c.length} 层 · 暂缓 ${p} 层 · ${W}</p>
    <div class="dep-progress-steps">${Te.map(([C,O,J,pe])=>{const De=k>0&&C!=="底图",Pe=De?b.length&&J&&C!=="签收交付"?`已读 ${O} / ${J} ${pe} · 部分楼层未读取`:"数据未读全":J?`${O} / ${J} ${pe}`:"不适用";return`<div><span>${C}</span><strong>${Pe}</strong>${J&&!De?`<progress aria-label="${C}" value="${O}" max="${J}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${t.viewScope.level==="floor"?Ie():""}
    ${Ne.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ne.length} 台</span></h3>${Ne.map(({floor:C,device:O,problem:J})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${s(C.id)}" data-matrix-device="${s(O.id)}"><strong>${s(O.name)}</strong><span>${s(i(C.id))} · ${J}</span>${xe("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${le?`<div class="pacom-banner ${le.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${t.isDemoMode?"演示模拟回读":"FTT"} ｜ ${s(le.floorName)} ｜ ${le.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${le.passed}/${le.total} 台${le.failedNames.length?` ｜ 异常：${s(le.failedNames.join("、"))}`:t.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${xe("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${se.length>0?`当前验收进展：${se.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",n.length],["active","已登记设备",f.length],["pending","待登记设备",V.length]].map(([C,O,J])=>{const pe=C==="all"||!k?J:b.length?`已读 ${J}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${he===C}" id="dep-accept-tab-${C}" aria-controls="dep-accept-floor-panel" data-acc-filter="${C}">${O} ${pe}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${he}">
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
                  ${je.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${k&&he!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:je.map(C=>{const O=t.buildingDevicesByFloor.get(C.id)??[],J=e.zones.filter(re=>re.floorId===C.id),pe=d.get(C.id),De=O.some(re=>re.connectivity!=="online"&&!ja(re)),Pe=De?"device_list":"device_network",Me=ee.get(C.id),G=Me.curDelivery,te=t.buildingDeliveries.find(re=>re.floorId===C.id&&re.status!=="draft"),Z=Me.label,R=Me.cls,N=o.deferredFloors&&!G;return`
                              <tr style="${pe.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${s(i(C.id))}</strong>
                                    <span class="pacom-row-sub">${C.areaSqm?`${C.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Me.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${s(Me.currentVersionTag)}</div>`:te?`<div class="pacom-row-sub dep-nowrap">历史 ${s(te.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${s(C.id)}">
                                    <span class="pacom-dot ${pe.planAlert?"pacom-dot--warning":pe.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${pe.planAlert?"换图待核对":pe.hasPlan?`已传图 ｜ ${J.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${pe.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${pe.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${s(C.id)}">
                                        <span class="pacom-dot ${O.length>0&&pe.placedCount===O.length&&!pe.planAlert?"pacom-dot--online":O.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${O.length>0?`${pe.placedCount}/${O.length}`:a?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${pe.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${O.length?"":"disabled"} data-matrix-nav="${Pe}" data-matrix-floor="${s(C.id)}" ${De?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${O.length>0&&pe.onlineCount===O.length?"pacom-dot--online":O.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${O.length>0?`${pe.onlineCount}/${O.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${pe.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${O.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${s(C.id)}">
                                        <span class="pacom-dot ${O.length>0&&pe.boundVerifiedCount===O.length?"pacom-dot--online":O.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${O.length>0?`${pe.boundVerifiedCount}/${O.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${R}" title="${s(pe.blockers.join("；"))}">${Z}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${N?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${s(C.id)}" data-defer-next="${pe.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${pe.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!pe.deferred&&O.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${s(C.id)}" ${!a||!t.canDiagnose||pe.blockers.some(re=>!re.includes("FTT"))?`disabled title="${s(pe.blockers.filter(re=>!re.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${G?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${s(G.batch.id)}">查看交付</button>`:G?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${s(G.batch.id)}">${on(t,G.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${s(C.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${pe.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Ta("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${l.length} 条记录</span>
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
              ${l.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':l.map(C=>{const O=i(C.floorId),J=on(t,C),pe=t.deliverySnapshotMetaMap[C.id];return`
                          <tr style="${J.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${s(C.versionTag)}</div>

                            </td>
                            <td>${s(O)}</td>
                            <td><strong>${C.verifiedCount}</strong> / ${C.deviceCount} 台</td>
                            <td>
                              <div>${s(C.frozenBy)}${J.isRejected&&pe?.rejectedBy?` → ${s(pe.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${s(C.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${J.badgeCls}">${J.badgeLabel}</span><div class="pacom-row-sub">${J.actionLabel} · ${s(J.validityLabel)}</div>${C.status==="frozen"&&(J.missingEvidence||J.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${J.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${s(C.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${s(C.id)}">${C.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function bs(t,e){if(!(e instanceof HTMLElement)||!t.contains(e))return;const a=[...e.attributes].find(n=>n.name==="name"||n.name.startsWith("data-"))??[...e.attributes].find(n=>["id","aria-label","type"].includes(n.name));if(!a)return;const o=`${e.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...t.querySelectorAll(o)].indexOf(e)}}function jo(t,e){const a=e&&t.querySelectorAll(e.selector)[e.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function rl(t){const e=new Map,a=()=>[...t.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=n=>n?.getAttribute("aria-label")??"";return function(){const i=a().filter(m=>m.open),l=i.at(-1),d=document.activeElement,c=bs(l??t,d),p=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),v=d?.closest("[popover]")?.id,b=v?t.querySelector(`[popovertarget="${CSS.escape(v)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),k=bs(t,b??null);return function(){if(!t.isConnected)return;const F=a(),h=F.at(-1),I=l&&!F.some(S=>o(S)===o(l)),f=I?e.get(o(l)):void 0;for(const S of i)F.some(j=>o(j)===o(S))||e.delete(o(S));h&&!i.some(S=>o(S)===o(h))&&e.set(o(h),k??c);for(const S of F)i.some(j=>o(j)===o(S))&&S.setAttribute("data-redrawn",""),S.showModal();if(h){if(I&&jo(h,f)||o(h)===o(l)&&jo(h,c))return;(h.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??h.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else I?jo(t,f)||(t.querySelector("[data-open-new-proj]:not(:disabled)")??t.querySelector("[data-project-config-heading]")??t.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):p&&t.querySelector(`[role="tablist"][aria-label="${CSS.escape(p)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function dl(t,e){const a=[...e.querySelectorAll("dialog:modal")].at(-1);if(!a||t.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(l=>l.tabIndex>=0&&!l.matches(":disabled")&&l.getClientRects().length&&getComputedStyle(l).visibility==="visible"),n=o[0],i=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(t.shiftKey?n:i))&&(t.preventDefault(),(t.shiftKey?i:n)?.focus())}function an(t,e){return t==="roof"?{kind:t,level:It.roofLevel,name:"RF"}:t==="below"?{kind:t,level:-e,name:`B${e}`}:{kind:t,level:e,name:`${e}F`}}function hs(t){if(t==="RF")return an("roof",It.roofLevel);const e=/^(\d+)F$/.exec(t),a=/^B(\d+)$/.exec(t),o=e??a;if(!o)return null;const n=Number(o[1]),i=e?"above":"below";return!Number.isSafeInteger(n)||n<1||n>It[i]?null:an(i,n)}function so(t){if(t.floorMode!=="whole"&&t.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const e=[];if(t.floorMode==="whole"){const a=t.above.trim(),o=t.below.trim();if(!/^\d+$/.test(a)||Number(a)>It.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${It.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>It.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${It.below} 的整数，未填写表示无地下楼层。`};for(let n=1;n<=Number(a);n+=1)e.push(an("above",n));for(let n=1;n<=Number(o);n+=1)e.push(an("below",n));if(t.hasRoof&&e.push(an("roof",It.roofLevel)),!e.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=t.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const n=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(n.length>It.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${It.total} 个楼层。`};const i=new Set;for(const l of n){const d=l.split("-"),c=hs(d[0]??""),p=d.length===2?hs(d[1]??""):null;if(!c||d.length>2||d.length===2&&(!p||c.kind!==p.kind||c.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${l}”不是有效楼层。支持 1F–${It.above}F、B1–B${It.below}、RF；范围请使用同类楼层，如 7F-9F。`};const v=[];if(p){const b=Math.min(Math.abs(c.level),Math.abs(p.level)),k=Math.max(Math.abs(c.level),Math.abs(p.level));for(let m=b;m<=k;m+=1)v.push(an(c.kind,m))}else v.push(c);for(const b of v){if(i.has(b.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${b.name} 重复，请删除重复项或重叠范围。`};i.add(b.name),e.push(b)}if(e.length>It.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${It.total} 个楼层。`}}if(!e.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return e.sort((a,o)=>a.level-o.level),{ok:!0,floors:e,aboveFloors:Math.max(0,...e.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...e.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:e.some(a=>a.kind==="roof")}}function ya(t){return t?`<div class="dep-modal-error" role="alert">${s(t)}</div>`:""}function zn(t,e,a,o){const n=t==="project",i=n?"项目封面图":"楼宇外观 / 白模图",l=n?"项目封面预览":"楼宇外观预览",d=n?e?"projCoverUpload":"newProjCover":e?"bldImgUpload":"newBldImg",c=e?n?"更换封面":"替换图片":a?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${t}" data-object-preview>
      ${a?`<img src="${s(a)}" alt="${l}" />`:xe(n?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${i}${e?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${c}</span>
      <input name="${d}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${t}" aria-label="${c}，${i}" ${o?"":"disabled"} />
    </label>
  </div>`}function ys(t=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${t?"checked":""} /><span></span></label>`}function $s(t,e){const a=t==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${t}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${t}="${s(e)}" aria-describedby="dep-delete-reason-${t}" disabled>删除${a}</button></div>
  </section>`}function li(t){if(!t.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const e=so(t);return e.ok?`<span class="dep-field-label">将创建 ${e.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${s(e.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${s(e.error)}</span>`}const ws=new WeakSet;function cl(t){if(!t.matches("[data-create-bld]")||ws.has(t))return;ws.add(t);const e=n=>t.querySelector(`[name="${n}"]`)?.value??"",a=()=>{const n=t.querySelector('[name="bFloorMode"]:checked')?.value,i=n==="whole"||n==="selected"?n:"",l=t.dataset.floorPlanReadonly==="true",d={floorMode:i,above:e("bAbove"),below:e("bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:e("bSelectedFloors")};t.querySelectorAll("[data-project-floor-panel]").forEach(b=>{const k=b.dataset.projectFloorPanel===i;b.hidden=!k,b.querySelectorAll("input").forEach(m=>{m.disabled=l||!k,m.required=k&&(m.name==="bAbove"||m.name==="bSelectedFloors"),m.removeAttribute("aria-invalid")})});const c=so(d);if(!c.ok&&i){const b={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[c.field];t.querySelector(`[name="${b}"]`)?.setAttribute("aria-invalid","true")}const p=t.querySelector("[data-project-floor-preview]"),v=li(d);p&&p.innerHTML!==v&&(p.innerHTML=v)},o=n=>{n.target instanceof HTMLInputElement&&n.target.matches("[data-project-floor-input]")&&a()};t.addEventListener("input",o),t.addEventListener("change",o),a()}function pl(t){const{tree:e,canEdit:a,caps:o}=t,n=[];let i="";const l=e.projects.find(p=>p.id===t.activeProjectId)??e.projects[0]??null,d=e.buildings.find(p=>p.id===t.activeBuildingId)??(l?e.buildings.find(p=>p.projectId===l.id):null)??null;if(t.showNewProjectModal){const p=t.projFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card dep-object-form" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${s(t.modalError)}</div>
            ${zn("project",!1,p?.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称（必填）</span><input class="pacom-input" name="pName" autofocus placeholder="如：广实3号园" value="${s(p?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${s(p?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${s(p?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" placeholder="如：113.3824" value="${s(p?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" placeholder="如：23.0652" value="${s(p?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
            ${ys(p?.confirmed)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>创建项目</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showEditProjectModal&&l){const p=t.projFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${s(l.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${s(l.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${s(t.modalError)}</div>
            ${zn("project",!0,p?.imageUrl??l.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${s(p?.name??l.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${s(p?.city??l.city??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${s(p?.address??l.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${s(p?p.lng:l.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${s(p?p.lat:l.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
            ${ys(p?.confirmed)}
            ${$s("proj",l.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewBuildingModal&&l){const p=t.bldFormDraft,v={floorMode:p?.floorMode??"",above:p?.above??"",below:p?.below??"",hasRoof:p?.hasRoof??!1,selectedFloors:p?.selectedFloors??""},b=a&&o.createBuilding,k=b?"":"disabled",m=b&&v.floorMode==="whole"?"":"disabled",F=b&&v.floorMode==="selected"?"":"disabled";n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${s(l.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${s(l.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${s(t.modalError)}</div>
            ${zn("building",!1,p?.imageUrl,b)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${s(p?.name??"")}" required ${k} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${s(p?.area??"")}" ${k} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${v.floorMode==="whole"?"checked":""} required ${k} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${v.floorMode==="selected"?"checked":""} required ${k} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${v.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${It.above}" step="1" placeholder="填写实际层数" value="${s(v.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${v.floorMode==="whole"?"required":""} ${m} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${It.below}" step="1" placeholder="留空表示无地下楼层" value="${s(v.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${m} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${v.hasRoof?"checked":""} ${m} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${v.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${s(v.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${v.floorMode==="selected"?"required":""} ${F} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${li(v)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${s(p?.stdFloorArea??"")}" ${k} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const c=t.editingBuildingId?e.buildings.find(p=>p.id===t.editingBuildingId)??null:null;if(c){const p=t.bldFormDraft,v=t.sortedBuildingFloors(c.id),b=c.managedFloorMode==="selected",k=co(c,v);n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${s(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${s(c.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${s(t.modalError)}</div>
            ${zn("building",!0,p?.imageUrl??c.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${s(p?.name??c.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${s(p?.area??c.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${b?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${It.above}" value="${s(p?.above??c.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${It.below}" value="${s(p?.below??c.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${b?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${p?.hasRoof??c.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${k.length>0?`<span class="pacom-row-sub">已建 ${v.length} 个楼层，待补齐 ${k.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${v.length} 个楼层</span>`}
            </div>
            ${$s("building",c.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewFloorModal&&d){const p=t.floorFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${s(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${s(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${s(p?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${s(p?.area??"")}" /></label>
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
      </dialog>`)}if(t.showBatchModal&&d){const p=t.sortedBuildingFloors(d.id),{counts:v,duplicates:b,missing:k,ready:m}=Js(t.pendingBatchUploads,p),F=v.size,h=b.size>0,I=Array.from(v.keys()).filter(f=>!!p.find(S=>S.id===f)?.plan).length;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${s(t.tree.projects.find(f=>f.id===d.projectId)?.name??"")} / ${s(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${s(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${t.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${s(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${t.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${h?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:I>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${I} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${t.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${F} 层 · 待选 ${k} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${t.pendingBatchUploads.map(f=>{const S=!!(f.matchedFloorId&&b.has(f.matchedFloorId)),j=f.matchedFloorId?!!p.find(V=>V.id===f.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${S?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${s(f.file.name)}">${s(f.file.name)}</div>
                              ${S?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':j?'<span class="pacom-row-sub">将覆盖已有底图</span>':f.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${s(f.id)}" style="width:104px; flex:none;" ${t.batchBusy?"disabled":""} data-batch-override-floor="${s(f.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${p.map(V=>`<option value="${s(V.id)}" ${f.matchedFloorId===V.id?"selected":""}>${s(V.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${s(f.id)}" ${t.batchBusy?"disabled":""}>移除</button>
                            ${f.error?`<span role="alert">${s(f.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${t.batchBusy?"正在导入…":t.batchCompleted.map(s).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${t.batchBusy||t.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!m||t.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${F} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(t.copyZoneSourceFloorId&&d){const p=e.floors.find(b=>b.id===t.copyZoneSourceFloorId),v=t.sortedBuildingFloors(d.id).filter(b=>b.id!==t.copyZoneSourceFloorId);p&&v.length>0&&n.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${s(p.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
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
                ${v.map(b=>{const k=t.copyTargetFloorIds.has(b.id),m=e.zones.filter(F=>F.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${k?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${s(b.id)}" data-copy-target-floor="${s(b.id)}" ${k?"checked":""} style="margin:0;" />
                        <span>${s(b.name)}${m>0?` (${m}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${s(p.id)}" ${t.copyTargetFloorIds.size===0||!a||!o.spatial?"disabled":""}>确认复制（${t.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(t.showNewDevModal){const p=e.zones.filter(v=>v.floorId===t.activeFloorId);n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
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
                <select class="pacom-select" name="devPreset">${Oo.map(v=>`<option value="${v.key}">${v.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${p.map(v=>`<option value="${s(v.id)}">${s(v.name)}</option>`).join("")}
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
      </dialog>`)}if(t.groupModal){const p=t.groupModal.mode==="edit"&&t.groupModal.groupId?t.groups.find(S=>S.id===t.groupModal.groupId)??null:null,v=t.groupModal.track,b=Ro[v],k=b.includes(t.groupModal.draftType)?t.groupModal.draftType:b[0],m=new Set(t.groupModal.draftMemberIds),F=v==="mesh_auto"?t.floorDevices.filter(S=>S.category==="gateway"):[],h=new Set(F.map(S=>S.id));v==="mesh_auto"&&h.forEach(S=>m.add(S));const I=v==="mesh_auto"?t.floorDevices.filter(S=>ja(S)&&S.category!=="gateway"):t.floorDevices,f=v==="mesh_auto"&&k.includes("灯")&&!I.some(S=>S.category==="lighting"&&m.has(S.id));n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${p?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${s(p?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${p?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${s(t.groupModal.draftName)}" required />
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
                  ${b.map(S=>`<option value="${S}" ${k===S?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
            </div>
            ${v==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${F.length>0?s(F.map(S=>S.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${F.map(S=>`<input type="hidden" name="gMemberIds" value="${s(S.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${I.length} 台）</span>
                  ${Ta("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${v==="mesh_auto"&&I.some(S=>S.category==="lighting"||S.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${I.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':I.map(S=>{const j=m.has(S.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${s(S.id)}" ${j?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${s(S.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Sn[S.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.deviceGroups?"disabled":""}>${p?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.connModal){const p=t.connModal.mode==="edit"&&t.connModal.connectionId?t.connections.find(f=>f.id===t.connModal.connectionId)??null:null,v=t.connFormDraft,b=p?.projectId??v?.projectId??"",k=e.buildings.filter(f=>f.projectId===b),m=v?.buildingId??p?.buildingId??"",F=m?t.sortedBuildingFloors(m):[],h=v?.floorId??p?.floorId??"",I=v?.protocol??p?.protocol??"bacnet_ip";n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${p?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${s(p?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${p?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${p||t.viewScope.level!=="all-projects"?`<strong>${s(e.projects.find(f=>f.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${e.projects.map(f=>`<option value="${s(f.id)}" ${f.id===b?"selected":""}>${s(f.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${s(v?.name??p?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${k.map(f=>`<option value="${s(f.id)}" ${m===f.id?"selected":""}>${s(f.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${m?"":"disabled"}>
                  <option value="">${m?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${F.map(f=>`<option value="${s(f.id)}" ${h===f.id?"selected":""}>${s(f.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([f,S])=>`<option value="${f}" ${I===f?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${s(v?.endpoint??p?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!o.manageConnections?"disabled":""}>${p?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showFreezeModal){const v=e.floors.find(S=>S.id===t.freezeTargetFloorId&&t.session.scope.allowedFloorIds.includes(S.id))?.id??"",b=e.floors.find(S=>S.id===v),k=v?sn(t,v):null,m=v&&!k?.deferred?To(t,v):null,F=!k||k.deviceCount===0,h=!!k?.deferred,I=!!m,f=!!k?.readyForFormalFreeze&&!I;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${s(v)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${f?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Ta("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${s(ka(e,v,!0))}</strong></div>
            ${h?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${s(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:F?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:I&&m?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${m.status==="delivered"?`当前基线已完成签收交付（${s(m.batch.versionTag)}）`:`当前基线已正式冻结待签收（${s(m.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${m.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:f?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${s(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${k.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${s(k.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${F||h||I?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${f?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${I&&m?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${s(m.batch.id)}">${m.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!F&&!h&&!f&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${s(v)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${f?"pacom-btn--primary":""}" ${!a||!f?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(t.snapshotDetailModal){const{batch:p,meta:v}=t.snapshotDetailModal,b=on(t,p,v),k=v.snapshotSource==="legacy_missing";i=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${s(p.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ya(t.modalError)}
            <p class="pacom-row-sub">${s(b.actionLabel)} · ${s(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${s(v.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${s(v.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${v.planVersion>0?`v${v.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${v.edgeSyncVersion?`v${v.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${p.verifiedCount} / ${p.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${s(p.frozenBy)} ｜ 时间：${s(p.frozenAt.replace("T"," ").slice(0,19))}${v.fttPassedAt?` ｜ 自检凭证：${s(v.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${v.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':v.devices.map(m=>{const F=kn(m.connectivity,m.bound),h=m.placed&&m.planX!==void 0&&m.planY!==void 0?`${Math.round(m.planX*100)}% / ${Math.round(m.planY*100)}%`:m.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${s(m.name)}</strong>
                                          <div class="pacom-row-sub">${s(m.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${h}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${m.bound?`${s((m.protocol??"").toUpperCase())} ${s(m.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${s(m.gatewayName??"—")}${m.portOrChannel?` ｜ ${s(m.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${s(m.paramsSummary??"未记录参数")}</span><div>${m.diagnostic?`${m.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${s(m.diagnostic.recordedAt)} · ${s(m.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${m.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${m.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${F.cls}" style="margin-left:4px;">${F.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${p.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${s(v.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${v.signedOffAt?`签收时间：${s(v.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${s(v.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?k?`<div class="pacom-row-sub">当前记录核验进度 ${p.verifiedCount}/${p.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${p.verifiedCount}/${p.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:b.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${s(p.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${t.snapshotRejectOpen&&o.rejectDelivery&&a?`<form data-confirm-reject-delivery="${s(p.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong style="font-size:13px; font-weight:500; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${s(t.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:b.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${v.rejectedBy?`（退回人：${s(v.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${v.rejectedAt?`时间：${s(v.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${s(v.rejectReason??p.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${s(p.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(t.planSwapReviewFloorId){const p=e.floors.find(F=>F.id===t.planSwapReviewFloorId),v=t.planChangeAlerts[t.planSwapReviewFloorId],k=(t.planSwapReviewFloorId===t.activeFloorId?t.floorDevices:t.buildingDevicesByFloor.get(t.planSwapReviewFloorId)??[]).filter(F=>!!F.planPoint),m=t.lightMarkers.filter(F=>F.floorId===t.planSwapReviewFloorId);if(p&&v){const F=ra(p),h=a&&t.session.scope.allowedFloorIds.includes(p.id)&&!t.session.scope.allowedZoneIds?.length,I=F?"先回到该层配置，复核管理边界后再确认点位。":h?"":"确认全层点位需要该楼层的完整部署权限。",f=[...k.map(S=>({name:S.name,point:S.planPoint})),...m.map(S=>({name:S.label,point:S}))];n.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${s(p.name)} ｜ v${v.previousVersion} → v${v.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${k.length} 台 ｜ 关联回路灯点 ${m.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${f.length?f.map(({name:S,point:j})=>`<div class="dep-check-item">
                  <span>${s(S)}</span>
                  <span class="pacom-row-sub">${Math.round(j.x*100)}%, ${Math.round(j.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${I?`<p class="pacom-row-sub">${s(I)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${s(p.id)}" ${I?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(t.confirmDialog){const p=t.confirmDialog;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${s(p.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${s(p.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${xe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${s(p.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${p.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${s(p.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </dialog>`)}return t.lightboxPlan&&n.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${s(t.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${s(t.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${xe("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${s(t.lightboxPlan.imageUrl)}" alt="${s(t.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:n.join(""),evidenceDock:i}}function Ss(t,e,a,o,n,i,l){const d=a.buildings.filter(f=>t==="project"?f.projectId===e:f.id===e),c=new Set(d.map(f=>f.id)),p=t==="project"?e:d[0]?.projectId,v=a.floors.filter(f=>c.has(f.buildingId)),b=n&&o.canEditDeployment&&p!==void 0&&a.projects.some(f=>f.id===p)&&o.allowedProjectIds.includes(p)&&d.every(f=>o.allowedBuildingIds.includes(f.id))&&v.every(f=>o.allowedFloorIds.includes(f.id))&&!o.allowedZoneIds?.length,k=new Map;for(const f of v){const S=i.get(f.id);b&&S&&l[f.id]?.state==="loaded"&&S.every(j=>j.floorId===f.id)&&k.set(f.id,S)}const m=new Map;let F=!1;function h(){if(!b)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!F&&m.size)return{state:"retry",reason:[...m.values()].some(j=>j==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(k.size!==v.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const f=Rs([...k.values()].flat());return{state:f?"blocked":"ready",reason:f}}async function I(f,S){if(F||!b)return;const j=v.filter(V=>!k.has(V.id));F=!0;try{for(let V=0;V<j.length&&S();V+=4)await Promise.all(j.slice(V,V+4).map(async A=>{try{const W=await f(A.id);if(W.some(ee=>ee.floorId!==A.id))throw new Error("设备清单与楼层不符");k.set(A.id,W),m.delete(A.id)}catch(W){m.set(A.id,la(W).status)}}))}finally{F=!1}}return{kind:t,id:e,status:h,readMissing:I}}function ul(){let t=null,e=null;function a(){t&&(t.hasAttribute("data-dep-info")&&t.setAttribute("aria-expanded","false"),t.removeAttribute("aria-describedby"),t=null),e&&(e.remove(),e=null)}function o(c,p){const v=c.getBoundingClientRect(),b=p.getBoundingClientRect(),k=16,m=8;let F=v.left+v.width/2-b.width/2;F=Math.max(k,Math.min(window.innerWidth-b.width-k,F));let h=v.bottom+m;h+b.height+k>window.innerHeight&&(h=v.top-b.height-m),h=Math.max(k,Math.min(window.innerHeight-b.height-k,h)),c.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&v.right+m+b.width<=window.innerWidth-k&&(F=v.right+m,h=Math.max(k,Math.min(window.innerHeight-b.height-k,v.top+(v.height-b.height)/2))),p.style.left=`${Math.round(F)}px`,p.style.top=`${Math.round(h)}px`}function n(c){const p=c.hasAttribute("data-dep-hint"),v=(c.dataset.depHint??c.dataset.depInfo)?.trim();if(!v)return;if(t===c){p||a();return}a(),t=c,p||c.setAttribute("aria-expanded","true");const b=document.createElement("div");b.className="pacom-info-popover",p&&(b.dataset.passive=""),b.setAttribute("role","tooltip"),b.textContent=v,b.id="dep-active-info",c.setAttribute("aria-describedby",b.id),(c.closest("dialog:modal")??document.body).appendChild(b),e=b,o(c,b)}const i=c=>{const p=c.target;e&&(e.contains(p)||t?.contains(p))||a()},l=c=>{c.key==="Escape"&&e&&(c.preventDefault(),c.stopImmediatePropagation(),t?.hasAttribute("data-dep-info")&&t.focus({preventScroll:!0}),a())},d=()=>{t&&e&&(document.body.contains(t)?o(t,e):a())};return document.addEventListener("click",i),document.addEventListener("keydown",l),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),{bind(c){t&&!document.body.contains(t)&&a(),c.querySelectorAll("[data-dep-hint]").forEach(p=>{p.addEventListener("pointerenter",v=>{v.pointerType!=="touch"&&n(p)}),p.addEventListener("focus",()=>{p.matches(":focus-visible")&&n(p)}),p.addEventListener("pointerleave",()=>{t===p&&!p.matches(":focus-visible")&&a()}),p.addEventListener("blur",()=>{t===p&&a()})}),c.querySelectorAll("[data-dep-info]").forEach(p=>{p.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),n(p)})})},close:a,destroy(){a(),document.removeEventListener("click",i),document.removeEventListener("keydown",l),window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0)}}}function nn(t,e,a){return t?e?"":`disabled title="${s(a)}"`:'disabled title="当前角色为只读权限"'}function ri(t,e,a){const o=s(t);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${s(e)}的更多操作">${xe("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${s(e)}的操作">${a}</div>`}function di(t,e=!1){if(!t.drawerOpen||t.activeNav!=="device_marking"&&t.activeNav!=="device_list")return"";const a=t.floorDevices.find(I=>I.id===t.selectedId)??null;if(!a)return"";const{canEdit:o,caps:n}=t,i=t.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:ai(t.activeFloorId)},l=t.lightMarkers.filter(I=>I.deviceId===a.id),d=t.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},c=kn(a.connectivity,!!a.hardwareBinding),p=nn(o,n.lightMarkers,"待后端回路灯点接口对接"),v=nn(o,n.meshRoles,"待后端蓝牙 Mesh 接口对接"),b=nn(o,n.deviceParams,"待后端自治参数下发接口对接"),k=nn(o,n.manageDevice,"待后端设备管理接口对接"),m=t.tree.zones.filter(I=>I.floorId===t.activeFloorId),F=t.floorDevices.filter(I=>I.category==="gateway"),h=t.bindingDraft&&t.bindingDraft.deviceId===a.id?t.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:F[0]?.id??""),protocol:a.hardwareBinding?.protocol??Mo[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${e?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${s(a.name)}</h3>
            <span class="pacom-badge ${c.cls}">${c.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${s(t.getZoneLabel(a.logicalZoneId))} ｜ ${s(Sn[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${k}>${t.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${xe("x",16)}</button>
        </div>
      </div>

      ${t.editingDeviceMeta?`
          <form data-save-dev-meta="${s(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${s(a.name)}" required ${k} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${k}>
                <option value="">暂不分配</option>
                ${m.map(I=>`<option value="${s(I.id)}" ${a.logicalZoneId===I.id?"selected":""}>${s(I.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${s(a.id)}" ${k}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${k}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${o?"":'disabled title="当前角色为只读权限"'}>${t.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${s(a.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${l.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${s(a.id)}" ${p}>+ 添加灯点</button>
                </div>
                ${l.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':l.map(I=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${s(I.channel)}</strong> ｜ ${s(I.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${s(I.id)}" ${p}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ja(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Ta("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${s(i.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${i.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${s(a.id)}" ${v}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${i.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${s(a.id)}" ${v}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${F.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${F.map(I=>`<option value="${s(I.id)}" ${h.gatewayId===I.id?"selected":""}>${s(I.name)}${I.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${s(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${Mo.map(I=>`<option value="${I}" ${h.protocol===I?"selected":""}>${I.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${s(h.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${s(h.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${h.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${s(h.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${h.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${o?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${t.bindingDraftVersion??a.version}）</button>
            ${t.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:`
          <form data-save-dev-params="${s(a.id)}" data-dev-cat="${s(a.category)}" class="dep-drawer-section">
            ${a.category==="hvac"?`
                <div>
                  <div class="dep-drawer-section-title">暖通温控与保护参数</div>
                  <div class="pacom-row-sub">设定温度安全边界与无人节能回退，保存后需重同步并复检</div>
                </div>
                <div class="dep-param-grid">
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${d.coolMinC??22}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${d.heatMaxC??26}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${d.unoccupiedDelayMin??20}" ${b} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${d.minCycleMin??5}" ${b} /></label>
                </div>`:a.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${d.heartbeatSec??30}" ${b} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${d.offlineHoldMin??120}" ${b} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${d.cacheFlushSec??60}" ${b} /></label>
                  </div>`:a.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${d.pollSec??15}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${d.ctRatio??1}" ${b} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${d.demandWindowMin??15}" ${b} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${d.offDelayMin}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${d.restoreMin}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${d.luxOn}" ${b} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${d.luxOff}" ${b} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${b}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function ml(t){const{tree:e,canEdit:a,caps:o}=t;if(e.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Ba(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const n=t.activeBuildingId?t.sortedBuildingFloors(t.activeBuildingId):[],i=n.find(f=>f.id===t.activeFloorId)??n[0],l=t.floorDevices,d=e.zones.filter(f=>f.floorId===t.activeFloorId),c=t.drawerOpen?l.find(f=>f.id===t.selectedId)??null:null,p=t.canvasSearch.trim().toLowerCase(),v=l.filter(f=>!(t.deviceFilter==="unverified"&&f.physicalInstalled||t.deviceFilter==="unplaced"&&f.planPoint||p&&!`${f.name} ${t.getZoneLabel(f.logicalZoneId)}`.toLowerCase().includes(p))),b=l.filter(f=>!f.planPoint).length,k=t.planChangeAlerts[t.activeFloorId]??null,m=l.find(f=>f.category==="lighting")??null,F=t.canvasBrush==="light_marker"&&c?.category==="lighting"&&a&&o.lightMarkers,h=!!i?.plan,I=nn(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${h?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${t.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${xe("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${xe("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${s(t.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${t.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${l.length}${b>0?` ｜ 未标记 ${b}`:""}</button>
              </div>

              ${t.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${s(i?.name??"当前楼层")} 设备池（${v.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${xe("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="all"}" data-dev-filter="all">全部 ${l.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${l.filter(f=>!f.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${l.filter(f=>!f.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${v.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':v.map(f=>`
                                <div class="pacom-row ${f.id===t.selectedId&&t.drawerOpen?"is-selected":""}" data-pick-dev="${s(f.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px; font-weight:450;">${s(f.name)}</div>
                                    <div class="pacom-row-sub">${s(t.getZoneLabel(f.logicalZoneId))} ｜ ${f.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${f.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${f.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${t.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${s(t.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${xe("x",12)}</button>
               </div>`:""}

        ${t.placingMode&&c?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${s(c.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:F?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${s(c.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:t.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${m?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${s(m.id)}">选中 ${s(fs(m))}</button>`:""}
                   </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${k.currentVersion}，请核对本层 ${l.filter(f=>f.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${s(t.activeFloorId)}">核对受影响点位</button>
                     </div>`:t.canvasBrush==="zone"&&i?.plan&&!d.some(f=>f.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${s(i.id)}">前往楼层配置</button></div>`:i?.plan&&l.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${t.placingMode||F?"crosshair":"grab"};">
          ${i?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${t.panX}px, ${t.panY}px) scale(${t.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${s(i.plan.imageUrl)}" alt="${s(i.name)} 平面底图" />
                  ${Bs(i,d,{labels:t.canvasBrush==="zone"})}
                  ${l.filter(f=>f.planPoint).map(f=>{const S=a&&t.canvasBrush==="device"&&!t.placingMode,j=f.connectivity==="offline"?"pacom-dot--critical":f.connectivity==="unknown"||!f.hardwareBinding?"pacom-dot--offline":f.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${f.id===t.selectedId&&t.drawerOpen?"is-selected":""} ${f.connectivity==="offline"?"pacom-pin--offline":""} ${S?"is-draggable":""}"
                          style="left:${(f.planPoint.x*100).toFixed(2)}%; top:${(f.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${s(f.id)}" ${S?`data-drag-pin="${s(f.id)}"`:""}
                          title="${s(f.name)}${f.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${S?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${j}"></span>
                          <span>${s(fs(f))}</span>
                        </button>`}).join("")}
                  ${t.canvasBrush==="light_marker"?t.lightMarkers.filter(f=>l.some(S=>S.id===f.deviceId)).map(f=>`
                            <span class="dep-light-dot" style="left:${(f.x*100).toFixed(1)}%; top:${(f.y*100).toFixed(1)}%;" title="${s(f.label)}（${s(f.channel)}）">
                              ${xe("sparkles",12)}<span>${s(f.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${s(t.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${xe("upload",20)}</div>
                    <strong class="dep-empty-title">${s(i?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&o.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&o.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${s(i?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${s(t.activeFloorId)}" accept="image/*" data-upload-floor="${s(t.activeFloorId)}" style="display:none;" ${I} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${s(t.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Xs(n,t.activeFloorId,"scrubber-floor")}

        ${h?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${xe("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(t.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${xe("plus",16)}</button>
            </div>`:""}
      </main>
      ${di(t,!1)}
    </div>
  `}function fl(t){if(t.tree.projects.length===0)return Ba(t.canEdit,t.caps.spatial,"list");const e=t.viewScope.level!=="floor",a=t.floorDevices,o=Ys(t),n=a.filter(h=>h.connectivity==="online").length,i=a.filter(h=>h.connectivity==="offline").length,l=a.filter(Ks).length,d=!!(t.listSearch.trim()||t.listStatusFilter!=="all"||t.listCategoryFilter!=="all"),c=t.floorDeviceLoadState??{},p=e?Object.entries(c).filter(([,h])=>h.state!=="loaded"):t.activeFloorId&&c[t.activeFloorId]&&c[t.activeFloorId].state!=="loaded"?[[t.activeFloorId,c[t.activeFloorId]]]:[],v=p.length>0,b=h=>v?"":`（${h}）`,k=e?Object.values(c).filter(h=>h.state==="loaded").length:v?0:1,m=v&&p.every(([,h])=>h.state==="forbidden"),F=v?k===0?m?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${k} 层，另有 ${p.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${n} 在线、${i} 离线${l?`、${l} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${t.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${po("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],t.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${s(t.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${t.listStatusFilter==="all"?"selected":""}>全部状态${b(a.length)}</option>
              <option value="online" ${t.listStatusFilter==="online"?"selected":""}>仅看在线${b(n)}</option>
              <option value="offline" ${t.listStatusFilter==="offline"?"selected":""}>仅看离线${b(i)}</option>
              ${l>0||t.listStatusFilter==="waiting"?`<option value="waiting" ${t.listStatusFilter==="waiting"?"selected":""}>待入网${b(l)}</option>`:""}
              <option value="unverified" ${t.listStatusFilter==="unverified"?"selected":""}>待物理复核${b(a.filter(h=>!h.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${t.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Sn).map(h=>`<option value="${h}" ${t.listCategoryFilter===h?"selected":""}>${Sn[h]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${xe("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${s(F)}</span>
        </div>

        ${t.inventoryView==="topology"?ii(t,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?v?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${m?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${s(p.map(([,h])=>h.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${e?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!e&&t.canEdit&&t.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(h=>`
                          <tr style="${e?"":"cursor:pointer;"} ${h.id===t.selectedId&&t.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${e?"":`data-open-dev-drawer="${s(h.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${s(h.name)}</div>
                              <div class="pacom-row-sub">${e?s(ka(t.tree,h.floorId,t.viewScope.level==="all-projects"))+" · ":""}${s(t.getZoneLabel(h.logicalZoneId))} ｜ ${s(Sn[h.category])} ｜ v${h.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${h.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${h.hardwareBinding?h.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${h.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${h.physicalInstalled?"已复核":"待复核"}</span>
                                ${h.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${h.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${h.planPoint?`${Math.round(h.planPoint.x*100)}%, ${Math.round(h.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${h.hardwareBinding?`<strong>${s(h.hardwareBinding.protocol.toUpperCase())} · ${s(h.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${s(h.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${h.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${h.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const I=kn(h.connectivity,!!h.hardwareBinding);return`<span class="pacom-badge ${I.cls}">${I.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${e?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${s(h.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${s(h.id)}">查看绑定</button>
                                ${ri("dep-device-"+h.id,h.name,`
                                ${h.hardwareBinding&&!h.physicalInstalled&&t.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${s(h.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${s(h.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${s(h.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${s(h.id)}" ${t.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${di(t,!0)}
    </div>
  `}function vl(t){if(t.tree.projects.length===0)return Ba(t.canEdit,t.caps.spatial,"folder-kanban");const e=nn(t.canEdit,t.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(t.floorDevices.map(v=>[v.id,v])),o=t.groupSearch.trim().toLowerCase(),n=t.groups.filter(v=>[v.name,...v.deviceIds.map(b=>a.get(b)?.name??"")].some(b=>b.toLowerCase().includes(o))),i=n.filter(v=>v.track==="mesh_auto"),l=n.filter(v=>v.track==="cloud_biz"),d=n.find(v=>v.id===t.selectedGroupId)??n[0],c=v=>{const b=v.map(k=>a.get(k)?.name??k).slice(0,3);return b.length===0?"暂未编排成员设备":`${b.join("、")}${v.length>3?` 等 ${v.length} 台`:""}`},p=v=>{const b=v.deviceIds.map(m=>a.get(m)),k=v.track==="mesh_auto"&&v.groupType.includes("灯")&&!b.some(m=>m?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${v.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${s(v.id)}" aria-expanded="${v.id===d?.id}">${s(v.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${s(v.groupType)}</span>
          ${k?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${v.deviceIds.length} 台成员 · ${b.filter(m=>!m||m.connectivity!=="online").length} 台待检查 ｜ ${s(c(v.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${s(v.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${ri("dep-group-"+v.id,v.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${s(v.id)}" ${e}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${s(v.id)}" ${e}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${s(t.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${i.length}）</span>
            ${Ta("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:i.map(p).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${l.length}）</span>
            ${Ta("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:l.map(p).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${s(d.name)} · 成员</h3>${d.deviceIds.map(v=>{const b=a.get(v);return b?`<div class="pacom-setting-row"><span>${s(b.name)} <small>${s(kn(b.connectivity,!!b.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${s(v)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function gl(t){if(t.tree.projects.length===0)return Ba(t.canEdit,t.caps.spatial,"waypoints");const e=t.floorDevices,a=e.filter(n=>n.category==="gateway"),o=e.filter(n=>n.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding).length}</b></span><span>无线末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding&&ja(n)).length}</b> · 有线末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding&&!ja(n)).length}</b></span><span>在线 <b>${o.length} / ${e.length}</b></span><span>基线 ${t.edgeSync.version>0?`v${t.edgeSync.version}`:"待建立"} · ${t.edgeSync.dirty||!t.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${s(t.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${po("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],t.topoMode)}
    ${t.meshFindings.length?`<div class="dep-section-card">${t.meshFindings.map(n=>`<p>${s(n.title)} ${n.deviceId?`<button class="pacom-btn" data-topo-jump="${s(n.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${t.topoMode==="mesh"?ii(t):`<div class="dep-binding-graph">${t.groups.map(n=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${s(n.name)}<small>${s(n.groupType)}</small></strong><ul class="dep-graph-targets">${n.deviceIds.map(i=>{const l=e.find(d=>d.id===i);return l?`<li><button class="dep-graph-node" data-topo-jump="${s(i)}">${s(l.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Oa(t,e,a){return t?e?"":`disabled title="${s(a)}"`:'disabled title="当前角色为只读权限"'}function bl(t,e,a){const{tree:o,canEdit:n,caps:i}=t;if(o.projects.length===0)return Ba(n,i.spatial,"layers");const l=o.projects.find(c=>c.id===t.activeProjectId)??o.projects[0],d=o.buildings.filter(c=>c.projectId===l.id);if(t.projectDrill==="building"||t.projectDrill==="floor"){const c=d.find(p=>p.id===t.activeBuildingId)??d[0]??null;if(!c)return Is(t,l,d);if(t.projectDrill==="floor"){const p=t.sortedBuildingFloors(c.id),v=p.find(b=>b.id===t.activeFloorId)??p[0]??null;if(v)return yl(t,l,c,p,v,e,a)}return hl(t,l,d,c)}return Is(t,l,d)}function ci(t,e){return t.managedFloorMode==="selected"?e.length?`指定楼层 · ${e.length>6?`${e.length} 个已建楼层`:e.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":t.managedFloorMode?`整栋 · 地上 ${t.aboveFloors} 层${t.belowFloors>0?` · 地下 ${t.belowFloors} 层`:""}${t.hasRoof?" · 含 RF":""}`:`已建 ${e.length} 个楼层 · 管理范围待确认`}function pi(t,e,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${s(t)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${s(e)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${s(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${s(e)}</span>`}
  </nav>`}function Is(t,e,a){const{canEdit:o,caps:n}=t,i=Oa(o,n.spatial,"待后端空间建档接口对接"),l=Oa(o,n.createBuilding,"暂不支持创建楼宇与楼层"),d=a.flatMap(k=>t.sortedBuildingFloors(k.id)),c=Qi(e),p=Ji(e),v=d.filter(k=>!!k.plan).length,b=[e.city,e.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${s(e.imageUrl)}" alt="" />`:xe("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${s(e.name)}</strong>
            <span class="pacom-row-sub">${s(b)}</span>
            <span class="pacom-row-sub">${a.length} 栋楼宇 · ${d.length} 个已建楼层${d.length?` · 底图 ${v}/${d.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${i}>编辑项目</button>
      </div>
      ${a.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${xe("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            ${c?`<a class="pacom-btn" href="${s(c)}" target="_blank" rel="noopener noreferrer">项目地图 ${xe("map-pin",14)}</a>`:p?`<span class="pacom-row-sub" data-project-coords="${s(p)}">${xe("map-pin",14)} 坐标：${s(p)}</span>`:""}
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${l}>添加楼宇</button>
          </div>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${ei()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${s(e.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${xe("building-2",16)} ${s(e.name)}</div><ul class="dep-spatial-children">
              ${a.map(k=>{const m=t.sortedBuildingFloors(k.id),F=m.filter(I=>!!I.plan).length,h=k.managedFloorMode==="whole"?co(k,m):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${s(k.id)}" aria-label="进入 ${s(k.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${k.imageUrl?`<img src="${s(k.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${xe("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${s(k.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${s(ci(k,m))}</span>
                        <span class="pacom-row-sub">${m.length?`底图 ${F}/${m.length}${F===m.length?" · 已齐全":` · 待上传 ${m.length-F} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${xe("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${h.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${s(k.id)}" ${i}>补齐 ${h.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${s(k.id)}" ${i}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${c?`<a class="pacom-btn" href="${s(c)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${xe("map-pin",14)}</a>`:p?`<span class="pacom-row-sub" data-project-coords="${s(p)}">${xe("map-pin",14)} 坐标：${s(p)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function hl(t,e,a,o){const{canEdit:n,caps:i}=t,l=Oa(n,i.spatial,"待后端空间建档接口对接"),d=t.sortedBuildingFloors(o.id),c=d.filter(f=>!f.plan),p=c.length,v=p===1?c[0]:null,b=d.filter(f=>t.tree.zones.filter(S=>S.floorId===f.id).length===0).length,k=o.managedFloorMode==="whole"?co(o,d):[],m=d.filter(f=>!f.areaSqm),F=m.filter(f=>f.kind==="above"?!0:f.kind==="below"?t.batchAreaIncludeBelow:f.kind==="roof"?t.batchAreaIncludeRoof:!1),h=t.floorListSearch.trim().toLowerCase(),I=d.filter(f=>{if(t.floorListFilter==="missing_plan"&&f.plan||t.floorListFilter==="missing_zone"&&t.tree.zones.filter(S=>S.floorId===f.id).length>0)return!1;if(h){const S=t.tree.zones.filter(j=>j.floorId===f.id).map(j=>j.name).join(" ");if(!`${f.name} ${S}`.toLowerCase().includes(h))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${pi(e.name,o.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(f=>`<option value="${s(f.id)}" ${f.id===o.id?"selected":""}>${s(f.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${s(ci(o,d))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${t.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${xe("more-horizontal",16)}
          </button>
          ${t.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${s(o.id)}" ${l}>楼宇参数</button>
                   ${m.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${s(o.id)}" ${l}>批量填面积</button>`:""}
                   ${d.length>0&&k.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${s(o.id)}" ${l}>补齐缺失 ${k.length} 层</button>`:""}
                   ${d.length>0&&p===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${d.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${v?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!i.spatial?"0.45":"1"};">
                 <span>上传 ${s(v.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${s(v.id)}" accept="image/*" data-upload-floor="${s(v.id)}" ${l} />
               </label>`:p>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${d.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${xe("layers",20)}</div>
          <strong class="dep-empty-title">${s(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${d.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${p}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${b}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${s(t.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${t.batchAreaOpen?`<form data-apply-batch-area="${s(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${l} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${t.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${t.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${F.length===0||!n||!i.spatial?"disabled":""}>应用至 ${F.length} 个空缺层</button>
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
                ${I.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':I.map(f=>{const S=t.tree.zones.filter(j=>j.floorId===f.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${s(f.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${f.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${s(f.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${f.areaSqm?`${f.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${f.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${s(f.managementBoundary.areaName)}</span>${ra(f)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${f.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${s(o.name)} ${s(f.name)} 平面底图" data-lb-src="${s(f.plan.imageUrl)}" title="查看大图"><img src="${s(f.plan.imageUrl)}" alt="${s(f.name)}" /></button>
                                         <span class="pacom-badge ${t.planChangeAlerts[f.id]?"pacom-badge--warning":"pacom-badge--online"}">${t.planChangeAlerts[f.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!i.spatial?"0.45":"1"};">
                                    <span>${f.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${s(f.id)}" accept="image/*" data-upload-floor="${s(f.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${S.length>0?`<span>${S.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${s(S.slice(0,2).map(j=>j.name.replace(new RegExp(`^${f.name}\\s*`,"i"),"")).join("、"))}${S.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${s(f.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${I.length} / ${d.length} 层 ｜ 已传底图 ${d.length-p} 层</span>
          </div>
        </div>`}
    </div>
  `}function yl(t,e,a,o,n,i,l){const{canEdit:d,caps:c}=t,p=Oa(d,c.spatial,"待后端空间建档接口对接"),v=Oa(d,c.floorDocs,"待后端工程资料接口对接"),b=t.tree.zones.filter(I=>I.floorId===n.id),k=t.floorDocs.filter(I=>I.floorId===n.id),m=t.floorDevices.filter(I=>I.floorId===n.id),F=o.filter(I=>I.id!==n.id),h=d&&c.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${pi(e.name,a.name,n.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${n.plan?`底图 v${n.plan.planVersion}`:"待上传底图"} · ${b.length} 个功能区</span>
        </div>
      </div>
      ${n.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${s(n.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${Xs(o,n.id,"drill-floor-btn")}${n.plan?ei():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${n.plan?i(n):""}
    <div class="dep-plan-preview-box" ${h?`data-single-floor-drop="${s(n.id)}"`:""}>
      ${n.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${s(a.name)} ${s(n.name)} 平面底图" data-lb-src="${s(n.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${h?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${s(n.id)}" accept="image/*" data-upload-floor="${s(n.id)}" ${p} />
        </label>
        ${n.managementBoundary?.mode==="partial"||b.some(I=>I.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${s(n.id)}" ${p}>移除底图</button>`}
      </div>`:""}
      ${n.plan?l(n):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${xe("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${s(n.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${h?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${h?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${s(n.id)}" accept="image/*" data-upload-floor="${s(n.id)}" ${p} />
               </label>`:""}
             </div>`}
    </div>

    ${n.plan?"":i(n)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${m.length} 台设备 ｜ ${b.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${s(n.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${s(n.name)}" required ${p} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${s(n.areaSqm??"")}" placeholder="选填" ${p} />
            </label>
            <button type="submit" class="pacom-btn" ${p}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${s(n.id)}" ${!d||!c.spatial||m.length>0?`disabled title="${m.length>0?`已关联 ${m.length} 台设备，请先解绑后再删除`:d?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${b.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${k.length}）</button>
            </div>
            ${Ta("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${t.floorDetailTab==="zones"?b.length>0&&F.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${s(n.id)}" ${p}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!c.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!c.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${s(n.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${s(n.id)}" style="display:none;" ${v} />
                 </label>`}
        </div>

        ${t.floorDetailTab==="zones"?`
              ${b.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${ti.map(I=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${s(I.key)}" data-tpl-floor="${s(n.id)}" ${p}>+ ${s(I.label)}</button>`).join("")}
                    </div>
                  </div>`:b.map(I=>t.editingZoneId===I.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${s(I.id)}" data-zone-floor="${s(n.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${s(I.name)}" required ${p} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${p}>
                                  ${Object.keys(en).map(f=>`<option value="${f}" ${I.category===f?"selected":""}>${en[f]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${p}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${s(I.name)} <span class="pacom-badge pacom-badge--neutral">${s(en[I.category]??I.category)}</span></span><span class="pacom-row-sub">${I.outline?Ra(I,n)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${n.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${s(I.id)}" ${ra(n)?'disabled title="请先复核管理边界"':p}>${I.outline?Ra(I,n)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${s(I.id)}" ${p}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${s(I.id)}" ${p}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${s(n.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${s(n.name)} 东侧实验区" required ${p} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${p}>
                    ${Object.keys(en).map(I=>`<option value="${I}">${en[I]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${p}>+ 添加功能区</button>
              </form>`:k.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':k.map(I=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${s(I.name)}</span>
                        <span class="pacom-row-sub">${s(I.boundScope)} · ${I.planVersion?`关联底图 v${I.planVersion}`:"未记录底图版本"} ｜ ${s(I.size)} ｜ ${s(I.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${s(I.id)}" data-doc-category="${s(I.id)}" aria-label="资料分类" style="width:108px;" ${Oa(d,c.manageDocs,"待后端资料分类接口对接")}>
                          ${al.map(f=>`<option value="${f}" ${I.category===f?"selected":""}>${f}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${s(I.id)}">${I.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${s(I.id)}" ${Oa(d,c.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Un(t,e,a){const o=t.projects.find(l=>l.id===e?.projectId);if(!o)return{level:"overview",projectId:(t.projects.find(d=>d.id===a)??t.projects[0])?.id??""};const n=t.buildings.find(l=>l.id===e?.buildingId&&l.projectId===o.id);if(!n||e?.level==="overview")return{level:"overview",projectId:o.id};const i=t.floors.find(l=>l.id===e?.floorId&&l.buildingId===n.id);return!i||e?.level!=="floor"?{level:"building",projectId:o.id,buildingId:n.id}:{level:"floor",projectId:o.id,buildingId:n.id,floorId:i.id}}function ta(t,e){return t.querySelector(`input[name="${e}"]`)?.value??""}function $l(t,e){return{name:ta(t,"pName"),city:ta(t,"pCity"),address:ta(t,"pAddr"),lng:ta(t,"pLng"),lat:ta(t,"pLat"),imageUrl:e,confirmed:t.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function wl(t,e){const a=t.querySelector('[name="bFloorMode"]:checked')?.value;return{name:ta(t,"bName"),area:ta(t,"bArea"),stdFloorArea:ta(t,"bStdFloorArea"),above:ta(t,"bAbove"),below:ta(t,"bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:ta(t,"bSelectedFloors"),imageUrl:e}}function ui(t,e){const a=t.lng.trim(),o=t.lat.trim();if(!a&&!o)return{valid:!0,changed:!!e,point:null};const n={lng:Number(a),lat:Number(o)};return{valid:!!a&&!!o&&Number.isFinite(n.lng)&&Number.isFinite(n.lat)&&Math.abs(n.lng)<=180&&Math.abs(n.lat)<=90,changed:!e||n.lng!==e.lng||n.lat!==e.lat,point:n}}function Es(t,e,a){const o=t.name.trim(),n=ui(t,e?.location);if(!o||!n.valid||n.changed&&!t.confirmed)return null;const i={};o!==e?.name.trim()&&(i.name=o);for(const l of["city","address"]){const d=t[l].trim();d!==(e?.[l]??"").trim()&&(i[l]=d)}return t.imageUrl&&t.imageUrl!==e?.imageUrl&&(i.imageUrl=t.imageUrl),n.changed&&(i.location=n.point?{...n.point,crs:e?.location?.crs??"GCJ02",confirmed:!0,confirmedAt:a}:null),i}function ks(t,e){const a=t.name.trim(),o=t.area.trim()?Number(t.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const n={};if(a!==e.name.trim()&&(n.name=a),o!==(e.areaSqm??null)&&(n.areaSqm=o),t.imageUrl&&t.imageUrl!==e.imageUrl&&(n.imageUrl=t.imageUrl),e.managedFloorMode!=="selected"&&(t.above!==String(e.aboveFloors)||t.below!==String(e.belowFloors)||t.hasRoof!==e.hasRoof)){const i=Number(t.above),l=Number(t.below);if(!t.above.trim()||!t.below.trim()||!Number.isInteger(i)||i<0||i>It.above||!Number.isInteger(l)||l<0||l>It.below||!(i||l||t.hasRoof))return null;i!==e.aboveFloors&&(n.aboveFloors=i),l!==e.belowFloors&&(n.belowFloors=l),t.hasRoof!==e.hasRoof&&(n.hasRoof=t.hasRoof)}return n}function vn(t,e){t.selected=e,t.insertAfter=void 0;const a=t.vertices[e];a&&(t.cursor={...a})}function Sl(t,{floor:e,zones:a}){const o=a.find(n=>n.id===t.id);return(!t.id||!!o)&&t.revision===(o?.revision??0)&&t.planVersion===e.plan?.planVersion&&t.boundaryRevision===(e.managementBoundary?.revision??0)}const Ka=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4,Il={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Vn=t=>`left:${t.x*100}%;top:${t.y*100}%`;function El(){const t=new Map,e=new Map;function a(i,l){if(!i.plan)return;const d=structuredClone(l?.outline?.vertices??[]);t.set(i.id,{id:l?.id,name:l?.name??"",category:l?.category??"office",revision:l?.revision??0,planVersion:i.plan.planVersion,boundaryRevision:i.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),l&&e.set(i.id,l.id)}function o(i){const{floor:l,zones:d,devices:c,canWrite:p}=i;if(!l.plan)return"";const v=t.get(l.id),b=v&&p(v.id)?v:void 0,k=d.find(S=>S.id===e.get(l.id)),m=ra(l),F=!!(b&&(b.conflict||!Sl(b,i))),h=!!b&&!F,I=d.filter(S=>S.outline).length,f=b?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${s(l.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${b?`<strong>${b.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(S=>`<option value="${s(S.id)}"${S.id===k?.id?" selected":""}>${s(S.name)}${S.outline?Ra(S,l)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${k&&p(k.id)?`<button type="button" class="pacom-btn" data-zone-edit${m?" disabled":""}>${k.outline?Ra(k,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${p()?`<button type="button" class="pacom-btn" data-zone-new${m?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${h?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${s(b.name)}"${f}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${f}>${Object.entries(en).map(([S,j])=>`<option value="${S}"${b.category===S?" selected":""}>${j}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${s(l.plan.imageUrl)}" alt="${s(l.name)} 平面底图" draggable="false">
        ${Bs(l,d,{selectedId:k?.id,omitId:h?b.id:void 0,action:b?void 0:"pick-zone",labels:!b})}
        ${c.filter(S=>S.floorId===l.id&&S.planPoint).map(S=>`<span class="dep-zone-device" data-zone-device="${s(S.id)}" style="${Vn(S.planPoint)}" title="${s(S.name)}"></span>`).join("")}
        ${h?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${F?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${h?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${f}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${f}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${f}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${f}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${f}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${b.saving?"保存中…":"保存功能区"}</button></div>`:!F&&(m||I<d.length)?`<p class="pacom-row-sub">${m?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-I} 个功能区待绘制。`}</p>`:""}
    </section>`}function n(i,l,d){const{floor:c,zones:p}=l,v=i.querySelector("[data-zone-workspace]");if(!v||v.dataset.zoneWorkspace!==c.id)return;const b=O=>v.querySelector(O),k=O=>{v.isConnected&&(v.outerHTML=o(l),n(i,l,d),i.querySelector(O)?.focus())},m=O=>{e.set(c.id,O),k("[data-zone-choice]")};b("[data-zone-search]")?.addEventListener("input",O=>{const J=O.currentTarget.value.trim().toLowerCase();v.querySelectorAll("[data-zone-choice] option").forEach(pe=>{pe.hidden=!!pe.value&&!pe.text.toLowerCase().includes(J)})}),b("[data-zone-choice]")?.addEventListener("change",O=>m(O.currentTarget.value)),v.querySelectorAll("[data-pick-zone]").forEach(O=>O.addEventListener("click",()=>m(O.dataset.pickZone)));const F=p.find(O=>O.id===e.get(c.id));b("[data-zone-new]")?.addEventListener("click",()=>{a(c),k("[data-zone-name]")}),b("[data-zone-edit]")?.addEventListener("click",()=>{a(c,F),k("[data-zone-name]")}),b("[data-zone-remove]")?.addEventListener("click",()=>{F&&d.remove(F)}),b("[data-zone-cancel]")?.addEventListener("click",()=>{t.delete(c.id),k("[data-zone-choice]")}),b("[data-zone-reload]")?.addEventListener("click",async()=>{t.delete(c.id),await d.reload()});const h=t.get(c.id),I=b("[data-zone-canvas]");if(!h||!I)return;const f=h,S=b("[data-zone-vertex]"),j=b("[data-zone-save]"),V=b("[data-zone-name]"),A=b("[data-zone-type]"),W=b("[data-zone-drop-vertex]"),ee=b("[data-zone-insert]"),ae=b("[data-zone-undo]"),U=b("[data-zone-handles]"),de=b("[data-zone-line]"),se=b("[data-zone-cursor]"),he=b("[data-zone-error]"),je=b("[data-zone-count]");function Te(O){de.setAttribute("points",Fi(O)),U.innerHTML=O.map((J,pe)=>`<i class="dep-zone-handle${pe===f.selected?" is-selected":""}" style="${Vn(J)}"></i>`).join(""),se.style.cssText=Vn(f.cursor)}function Ne(){Te(f.vertices);const O=f.insertAfter===void 0?"新增顶点":`在顶点 ${f.insertAfter+1} 后新增`;S.innerHTML=`<option value="-1">${O}</option>`+f.vertices.map((pe,De)=>`<option value="${De}">顶点 ${De+1}</option>`).join(""),S.value=String(f.selected),W.disabled=f.saving||f.selected<0,ee.disabled=W.disabled||f.vertices.length>=wn,ae.disabled=f.saving||!f.history.length,je.textContent=`${f.vertices.length} 个顶点`;const J=Zs(c,p,f.vertices,f.id);he.textContent=f.error||(f.vertices.length>=3?J:""),he.hidden=!he.textContent,j.disabled=f.saving||!f.name.trim()||!!J}function Le(O,J){f.history.push(f.vertices),f.vertices=O,vn(f,J),f.error="",Ne()}function Ie(O){if(!f.saving)if(f.cursor=O,f.selected>=0){const J=f.vertices[f.selected];(J.x!==O.x||J.y!==O.y)&&Le(f.vertices.map((pe,De)=>De===f.selected?O:pe),f.selected)}else if(f.vertices.length<wn){const J=[...f.vertices];J.splice(f.insertAfter===void 0?J.length:f.insertAfter+1,0,O),Le(J,-1)}else f.error=`最多可绘制 ${wn} 个顶点。`,Ne()}const le=O=>{const J=I.getBoundingClientRect();return{x:Ka((O.clientX-J.left)/J.width),y:Ka((O.clientY-J.top)/J.height)}};let C;I.addEventListener("pointerdown",O=>{if(O.button!==0||f.saving||C)return;O.preventDefault(),I.focus({preventScroll:!0});const J=le(O),pe=I.getBoundingClientRect();let De=-1,Pe=O.pointerType==="touch"?13:8;f.vertices.forEach((Me,G)=>{const te=Math.hypot((J.x-Me.x)*pe.width,(J.y-Me.y)*pe.height);te<Pe&&(De=G,Pe=te)}),De>=0&&vn(f,De),C={id:O.pointerId,vertex:De,x:O.clientX,y:O.clientY},I.setPointerCapture(O.pointerId),Ne()}),I.addEventListener("pointermove",O=>{if(C?.id!==O.pointerId||C.vertex<0)return;const J=le(O);Te(f.vertices.map((pe,De)=>De===C.vertex?J:pe))}),I.addEventListener("pointerup",O=>{if(C?.id!==O.pointerId)return;const J=Math.hypot(O.clientX-C.x,O.clientY-C.y)>2;C.vertex<0||J?Ie(le(O)):Ne(),C=void 0}),I.addEventListener("pointercancel",()=>{C=void 0,Ne()}),I.addEventListener("keydown",O=>{if(f.saving)return;const J=Il[O.key];if(J){O.preventDefault();const pe=O.shiftKey?.05:.01;f.cursor={x:Ka(f.cursor.x+J[0]*pe),y:Ka(f.cursor.y+J[1]*pe)},se.style.cssText=Vn(f.cursor)}else(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),Ie({...f.cursor}))}),S.addEventListener("change",()=>{vn(f,Number(S.value)),Ne(),I.focus()}),V.addEventListener("input",()=>{f.name=V.value,Ne()}),A.addEventListener("change",()=>{f.category=A.value}),ee.addEventListener("click",()=>{const O=f.selected,J=f.vertices[O],pe=f.vertices[(O+1)%f.vertices.length];vn(f,-1),f.insertAfter=O,f.cursor={x:Ka((J.x+pe.x)/2),y:Ka((J.y+pe.y)/2)},Ne(),I.focus()}),W.addEventListener("click",()=>{Le(f.vertices.filter((O,J)=>J!==f.selected),-1),I.focus()}),ae.addEventListener("click",()=>{f.vertices=f.history.pop(),vn(f,-1),f.error="",Ne(),I.focus()}),j.addEventListener("click",async()=>{if(!(j.disabled||f.saving)){f.saving=!0;for(const O of v.querySelectorAll("input,select,button"))O.disabled=!0;j.textContent="保存中…";try{const O=await d.save({id:f.id,name:f.name.trim(),category:f.category,floorId:c.id,expectedRevision:f.revision,drawing:{vertices:structuredClone(f.vertices),expectedPlanVersion:f.planVersion,expectedBoundaryRevision:f.boundaryRevision}});t.get(c.id)===f&&t.delete(c.id),e.set(c.id,O.id),d.saved(O)}catch(O){f.saving=!1,f.conflict=[404,409,412].includes(Number(O?.status))||/^(404|409|412) /.test(String(O instanceof Error?O.message:O)),f.error=(O instanceof Error?O.message:String(O)).replace(/^\d{3} [A-Z_]+: /,""),v.isConnected?k(f.conflict?"[data-zone-reload]":"[data-zone-name]"):i.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===c.id&&await d.reload()}}}),Ne()}return{render:o,bind:n,open(i,l){t.has(i.id)||a(i,l)},removed(i,l){t.get(i)?.id===l&&t.delete(i),e.get(i)===l&&e.delete(i)}}}const Wn=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4;function mi(t,e){const a=t.map(({x:l,y:d})=>`${l*1e3},${d*1e3}`).join(" "),o=t.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,n=t.map(({x:l,y:d})=>`<circle class="dep-boundary-vertex" cx="${l*1e3}" cy="${d*1e3}" r="7" />`).join(""),i=e?`<circle class="dep-boundary-cursor" cx="${e.x*1e3}" cy="${e.y*1e3}" r="12" />`:"";return o+n+i}function to(t){return!t.saving&&(t.mode==="whole"||t.areaName.trim().length>0&&t.areaName.trim().length<=80&&no(t.vertices))}function js(t){const e=t.managementBoundary,a=e?.mode==="partial"?structuredClone(e.vertices):[];return{expectedPlanVersion:t.plan?.planVersion??0,expectedBoundaryRevision:e?.revision??0,mode:t.plan?"partial":"whole",areaName:e?.mode==="partial"?e.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function fi(t,e){return e.expectedPlanVersion===(t.plan?.planVersion??0)&&e.expectedBoundaryRevision===(t.managementBoundary?.revision??0)}function kl(t,e){if(!fi(t,e))return`<div class="dep-boundary-editor">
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
        <input class="pacom-input" data-boundary-name maxlength="80" value="${s(e.areaName)}"${n} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${s(t.plan.imageUrl)}" alt="${s(t.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${mi(e.vertices)}</svg>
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
    <p class="dep-boundary-error" data-boundary-error role="alert"${e.error?"":" hidden"}>${s(e.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${n}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${to(e)?"":" disabled"}>${e.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function jl(){const t=new Map;function e(o,n){const i=o.managementBoundary,l=n?t.get(o.id):void 0,d=ra(o),c=i?.mode==="partial"?`${i.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${s(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${s(c)}</p>
        </div>
        ${!l&&n&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!l?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${l?kl(o,l):""}
    </section>`}function a(o,n,i,l){const d=o.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==n.id||!i)return;function c(V){d?.isConnected&&(d.outerHTML=e(n,i),a(o,n,i,l),V&&o.querySelector(V)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{t.set(n.id,js(n)),c("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{t.set(n.id,js(n)),c("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{t.delete(n.id),c("[data-boundary-open]")});const p=t.get(n.id);if(!p||!fi(n,p))return;const v=p,b=d.querySelector("[data-boundary-canvas]"),k=d.querySelector("[data-boundary-save]"),m=d.querySelector("[data-boundary-undo]"),F=d.querySelector("[data-boundary-count]"),h=d.querySelector("[data-boundary-error]");let I=v.vertices.at(-1)??{x:.5,y:.5},f=!1;function S(){b&&(b.innerHTML=mi(v.vertices,f?I:void 0)),k&&(k.disabled=!to(v)),m&&(m.disabled=!v.vertices.length||v.saving),F&&(F.textContent=`${v.vertices.length} 个顶点`),h&&(h.textContent=v.error,h.hidden=!v.error)}function j(V){v.saving||(v.vertices.length>=wn?v.error=`边界最多可添加 ${wn} 个顶点。`:(v.vertices.push(V),v.error=v.vertices.length>=3&&!no(v.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),S())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",V=>{v.mode=V.currentTarget.value==="whole"?"whole":"partial",v.error="",c("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",V=>{v.areaName=V.currentTarget.value,k&&(k.disabled=!to(v))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{v.vertices=[],v.error="",S(),b?.focus()}),m?.addEventListener("click",()=>{v.vertices.pop(),v.error=v.vertices.length>=3&&!no(v.vertices)?"请继续调整边界顶点。":"",S(),m.disabled&&b?.focus()}),b?.addEventListener("click",V=>{const A=b.getBoundingClientRect();!A.width||!A.height||(I={x:Wn((V.clientX-A.left)/A.width),y:Wn((V.clientY-A.top)/A.height)},j(I))}),b?.addEventListener("focus",()=>{f=!0,S()}),b?.addEventListener("blur",()=>{f=!1,S()}),b?.addEventListener("keydown",V=>{if(v.saving)return;if(V.key==="Enter"||V.key===" "){V.preventDefault(),j({...I});return}const W={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[V.key];if(!W)return;V.preventDefault();const ee=V.shiftKey?.05:.01;I={x:Wn(I.x+W[0]*ee),y:Wn(I.y+W[1]*ee)},S()}),k?.addEventListener("click",async()=>{if(!to(v))return;v.saving=!0,c();let V;try{V=await l({floorId:n.id,expectedPlanVersion:v.expectedPlanVersion,expectedBoundaryRevision:v.expectedBoundaryRevision,boundary:v.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:v.areaName.trim(),vertices:structuredClone(v.vertices)}}),t.get(n.id)===v&&t.delete(n.id)}catch(U){v.error=(U instanceof Error?U.message:String(U)).replace(/^\d{3} [A-Z_]+: /,""),v.saving=!1}const A=o.querySelector("[data-floor-management-boundary]");if(!A||A.dataset.floorManagementBoundary!==n.id)return;const W=Number(A.dataset.boundaryPlanVersion),ee=Number(A.dataset.boundaryRevision);if(W!==v.expectedPlanVersion||ee!==v.expectedBoundaryRevision&&ee!==V?.managementBoundary?.revision)return;const ae=V??n;A.outerHTML=e(ae,i),a(o,ae,i,l),o.querySelector(V?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:e,bind:a}}function xs(t,e){const a=e?`${e}：`:"",{status:o,detail:n}=la(t);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${n}`}}function ma(t,e,a){return t?e?"":`disabled title="${s(a)}"`:'disabled title="当前角色为只读权限"'}function xo(){return{imageSequence:0,readingImage:!1,saving:!1}}const xl="pacom.web.deployState.v2";function Fl(t){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(t);if(e)return JSON.parse(e)}}catch{}return{}}async function Cl(t,e,a){let o=a;const n=el(e),i=ul(),l=jl(),d=El(),c=[xl,e.mode,e.getActiveOrganizationId?.()??"",o.userId].map(encodeURIComponent).join(":"),p=Fl(c),v=new URLSearchParams(window.location.hash.split("?")[1]??""),b=v.get("sec"),k=v.get("floor");let m=b?b==="floorplan"||b==="devices"?"device_marking":b==="inventory"?"device_list":b==="groups"?"device_groups":b==="network"||b==="network_topo"?"device_network":b==="connections"?"connections":b==="overview"||b==="acceptance"?"acceptance":"project_config":p.activeNav??"project_config",F=b==="floors"?"floor":!b&&p.projectDrill?p.projectDrill:"overview",h=En(),I=!1,f=!0,S=m,j="",V=await e.getSpatialTree(),A=Ma(V,o.scope),W=[];const ee=new Map;let ae={};const U=new Map;let de=[],se={};const he=()=>({version:0,dirty:!0,lastSyncedAt:null});let je=he(),Te={};const Ne=new Map;let Le=[],Ie=[],le=[],C=new Set,O=[],J={},pe={},De={},Pe={},Me=new Set;const G=new Map;let te=0,Z=!1;const R=h.level==="all-projects"?p.activeProjectId:h.projectId;let N=ha(A,p.reviewScope,R);h=ha(A,p.workScope,R),(m==="connections"||m==="acceptance")&&(h=N);const re=h.level!=="all-projects"?h.projectId:"",Ee=h.level==="building"||h.level==="floor"?h.buildingId:"",Ge=h.level==="floor"?h.floorId:"",Fe=k?A.floors.find(E=>E.id===k):null,rt=Fe?A.buildings.find(E=>E.id===Fe.buildingId):null,Ye=!!(k&&(!rt||!A.projects.some(E=>E.id===rt.projectId)));Ye&&(m="project_config",F="overview");let ke=(Ye?void 0:rt?.projectId)??(re&&A.projects.some(E=>E.id===re)?re:p.activeProjectId&&A.projects.some(E=>E.id===p.activeProjectId)?p.activeProjectId:A.projects[0]?.id??""),Ce=(Ye?void 0:rt?.id)??(Ee&&A.buildings.some(E=>E.id===Ee&&E.projectId===ke)?Ee:p.activeBuildingId&&A.buildings.some(E=>E.id===p.activeBuildingId&&E.projectId===ke)?p.activeBuildingId:A.buildings.find(E=>E.projectId===ke)?.id??""),x=(Ye?void 0:Fe?.id)??(Ge&&A.floors.some(E=>E.id===Ge&&E.buildingId===Ce)?Ge:p.activeFloorId&&A.floors.some(E=>E.id===p.activeFloorId&&E.buildingId===Ce)&&F==="floor"&&m==="project_config"?p.activeFloorId:"");Fe&&rt&&!Ye&&(h={level:"floor",projectId:rt.projectId,buildingId:rt.id,floorId:Fe.id},(m==="connections"||m==="acceptance")&&(N=h));let P="all",Q="",ye=p.projectLocation;const ve=new Map;let _e,$=!1,B=!1,ne=!1,M=!1,y=v.get("tab")==="docs"?"docs":"zones",_=null,T="device",Y="",ce="",$e="all",Ve=!1,He=!1,tt="binding",ie=null,Be=null;const ge=new Map;let ot=!1,vt=!1,Lt=1,Gt=0,Kt=0,Wt="list",aa="",da=null,Ut="",Et="all",Yt="all",ln="mesh",Pa=[],rn="list",na="",oa="all",_t=null,Tt=null,dn=null,Mt=!1,xa="checks",jn="all",Rt=null,mt="",yt=null,Bt=v.get("new")==="project"&&o.scope.canEditDeployment&&n.spatial;Bt&&(m="project_config",F="overview");let q=null,K=xo(),we=!1,Se=!1,qe=null,dt=null,pt=!1,kt=null,ct=!1,et=!1,Ae=[],Je=!1,Ze=[];const lt=p.markingOrigin;if(m==="device_marking"&&(!b||k===p.activeFloorId)&&lt?.userId===o.userId&&lt.orgId===e.getActiveOrganizationId?.()&&lt.level==="floor"&&lt.projectId===ke){const E=Un(A,lt,ke),D=A.floors.find(ue=>ue.id===E.floorId&&o.scope.allowedFloorIds.includes(ue.id));D&&(yt={nav:"project_config",label:`${D.name} 配置`,projectOrigin:E})}let wt=null,Jt=new Set,Na=null,xn=!1,jt=null,cn=null,za=null,Fn=!1,Cn="",Ct=null,Ua=!1,pn="",Dn=null,qt=null,ca=null,at="",Ot="",Fa,ga=null;function xt(E){Ot="",ga=null,m==="device_marking"?(ce=E,at=""):(at=E,ce="")}function st(E,D=null){at="",ce="",Ot=Vt(E),ga=D}function bi(){if(m==="project_config"&&(ye=Un(A,{level:F,projectId:ke,buildingId:Ce,floorId:x},ke)),!Ye&&k&&window.location.hash.startsWith("#deployment?")){const E=m==="device_marking"?"floorplan":m==="project_config"&&F==="floor"?"floors":"",D=E&&x?`#deployment?sec=${E}&floor=${encodeURIComponent(x)}${E==="floors"&&y==="docs"?"&tab=docs":""}`:"#deployment";D!==window.location.hash&&history.replaceState(history.state,"",D)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(c,JSON.stringify({activeNav:m,projectDrill:F,activeProjectId:ke,activeBuildingId:Ce,activeFloorId:x,projectLocation:ye,workScope:h,reviewScope:N,markingOrigin:m==="device_marking"&&yt?.projectOrigin?{...yt.projectOrigin,userId:o.userId,orgId:e.getActiveOrganizationId?.()}:void 0}))}catch{}}function zt(E){if(!E){Be=null;return}const D=ge.get(E.id);if(D){Be={...D.draft};return}const ue=W.filter(H=>H.category==="gateway");Be={deviceId:E.id,gatewayId:E.hardwareBinding?.gatewayId??(E.category==="gateway"?E.id:ue[0]?.id??""),protocol:E.hardwareBinding?.protocol??Mo[0],networkAddress:E.hardwareBinding?.networkAddress??"",portOrChannel:E.hardwareBinding?.portOrChannel??"",modbusUnitId:String(E.hardwareBinding?.modbusUnitId??""),physicalInstalled:E.physicalInstalled}}function Qt(E){return[...A.floors.filter(D=>D.buildingId===E)].sort((D,ue)=>Nn(ue.name)-Nn(D.name))}function uo(E){if(!E)return"未分配功能区";const D=A.zones.find(H=>H.id===E);if(!D)return E;const ue=A.floors.find(H=>H.id===D.floorId);return ue?D.name.replace(new RegExp(`^${ue.name}\\s*`,"i"),""):D.name}function Bo(){(t.querySelector("[data-open-batch-modal]")??t.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function An(){qt&&(we||dt)?qt=null:Ke()}function Ke(){if(!(Je||K.saving)){if(Ct){const E=Ct.batch.id;queueMicrotask(()=>t.querySelector(`[data-open-snapshot="${CSS.escape(E)}"]`)?.focus({preventScroll:!0}))}ct&&(Ae=[],Ze=[],queueMicrotask(Bo)),mt="",Bt=!1,q=null,K=xo(),we=!1,Se=!1,qe=null,dt=null,pt=!1,kt=null,ct=!1,wt=null,Na=null,xn=!1,jt=null,cn=null,za=null,Fn=!1,Ct=null,Ua=!1,pn="",Dn=null,qt=null}}function hi(){return!!(Bt||we||Se||dt||pt||ct||wt||Na||xn||jt||cn||Fn||Ct||Dn||qt)}function un(){if(m==="connections"||m==="acceptance"){h=N=ha(A,N,ke);return}if(m==="project_config"){const E=Un(A,{level:F,projectId:ke,buildingId:Ce,floorId:x},ke);E.level==="floor"?h={level:"floor",projectId:E.projectId,buildingId:E.buildingId,floorId:E.floorId}:E.level==="building"?h={level:"building",projectId:E.projectId,buildingId:E.buildingId}:h=ha(A,void 0,E.projectId)}else h=ha(A,h,ke)}function Xt(E){const D=A.floors.find(fe=>fe.id===E);if(!D)return;x&&x!==D.id&&(ie?G.set(x,{selectedId:ie,drawerOpen:He,drawerTab:tt}):G.delete(x)),x=D.id,Ce=D.buildingId;const ue=A.buildings.find(fe=>fe.id===D.buildingId);ue&&(ke=ue.projectId,h={level:"floor",projectId:ue.projectId,buildingId:ue.id,floorId:D.id});const H=G.get(D.id);H?(ie=H.selectedId,He=H.drawerOpen,tt=H.drawerTab):(ie=null,He=!1),vt=!1,_=null,Lt=1,Gt=0,Kt=0}function Va(){if(m!=="project_config")return;const E=F==="building"?Ce:F==="overview"?ke:"",D=t.querySelector("#deployment-content");E&&D&&ve.set(E,D.scrollTop)}function Po(E){const D=Un(A,E,ke);ke=D.projectId,Ce=D.buildingId??"",x=D.floorId??"",F=D.level,_e=D.level==="floor"?{selector:"[data-jump-floor-marking]"}:D.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:ve.get(Ce)}:{selector:"[data-project-config-heading]",scrollTop:ve.get(ke)}}async function it(){const E=++te,D=x;if(!D){W=[],de=[],se={},je=he(),Le=[],Ie=[];return}let ue=null;const H=[],fe=(r,u)=>{const{status:g,detail:w}=la(u);H.push(g==="forbidden"?`无权查看${r}（403）`:`${r}加载失败：${w}`)},[Qe,nt,Xe,ze,Oe,Re,be,We]=await Promise.all([e.getFloorDevices(D).catch(r=>(ue=r,null)),e.listLightMarkers?e.listLightMarkers(D).catch(r=>(fe("照明灯点",r),[])):Promise.resolve([]),e.listMeshRoles?e.listMeshRoles(D).catch(r=>(fe("Mesh 角色",r),{})):Promise.resolve({}),e.getEdgeSyncState?e.getEdgeSyncState(D).catch(he):Promise.resolve(he()),e.listDeviceGroups?e.listDeviceGroups(D).catch(r=>(fe("设备分组",r),[])):Promise.resolve([]),e.listFloorDocs?e.listFloorDocs(D).catch(r=>(fe("工程资料",r),[])):Promise.resolve([]),e.getFloorFttRecord?e.getFloorFttRecord(D).catch(()=>null):Promise.resolve(null),e.getFloorCurrentSignature?e.getFloorCurrentSignature(D).catch(()=>""):Promise.resolve("")]);if(E!==te||D!==x)return;if(ue!==null){const r=xs(ue,ka(A,D,!0));W=[],ee.delete(D),ae[D]=r,st(r.message??"设备列表加载失败")}else W=Qe??[],ee.set(D,W),ae[D]={state:"loaded"},H.length>0&&st(H.join("；"));if(de=nt,se=Xe,je=ze,Te[D]=ze,Le=Oe,Ie=Re,We?pe[D]=We:delete pe[D],be?Pe[D]=be:delete Pe[D],e.getDeviceParams&&W.length>0&&await Promise.all(W.map(async r=>{const u=await e.getDeviceParams(r.id).catch(()=>null);u&&E===te&&Ne.set(r.id,u)})),E!==te||D!==x)return;ie&&!W.some(r=>r.id===ie)&&(ie=null,He=!1,ot=!1,Be=null);const ft=W.find(r=>r.id===ie);(!Be||Be.deviceId!==ft?.id)&&zt(ft)}let Ln=0,mo=0;async function Ca(){const E=++mo,D=h.level==="all-projects"?A.projects.map(H=>H.id):[h.projectId].filter(Boolean),ue=await Promise.allSettled(D.map(H=>e.listConnections(H)));E===mo&&(le=[],C=new Set,ue.forEach((H,fe)=>{const Qe=D[fe];H.status==="fulfilled"?le.push(...H.value.filter(nt=>nt.projectId===Qe)):C.add(Qe)}))}async function ea(){const E=++Ln,D=h,ue=ro(A,D),H=ue.flatMap(be=>Qt(be.id)).filter(be=>D.level!=="floor"||be.id===D.floorId),fe=m==="acceptance"||D.level==="floor",Qe=m==="device_groups"&&D.level!=="floor",nt=await Promise.all(ue.map(async be=>{const[We,ft,r]=await Promise.all([e.listPlanChangeAlerts?.(be.id),fe?e.listDeferredFloorIds?.(be.id):void 0,fe?e.listDeliverySnapshotMeta?.(be.id):void 0]);return{alerts:We,deferred:ft??[],evidence:r}})),Xe=async be=>{let We=null;const[ft,r,u,g,w,z]=await Promise.all([e.getFloorDevices(be.id).catch(X=>(We=X,null)),fe?e.getEdgeSyncState?.(be.id):void 0,fe?e.getFloorFttRecord?.(be.id):void 0,fe?e.listDeliveryBatches(be.id):void 0,fe?e.getFloorCurrentSignature?.(be.id):void 0,Qe?e.listDeviceGroups?.(be.id):void 0]);return{id:be.id,devices:ft,deviceError:We,sync:r,ftt:u,deliveries:g??[],signature:w,floorGroups:z}},ze=[];for(let be=0;be<H.length;be+=4){if(E!==Ln)return;ze.push(...await Promise.all(H.slice(be,be+4).map(Xe)))}if(E!==Ln)return;U.clear(),ee.clear(),ae={},Te={},Pe={},De={},Me=new Set,J={},pe={};const Oe=new Map;for(const be of nt){Object.assign(De,be.alerts),Object.assign(J,be.evidence);for(const We of be.deferred)Me.add(We)}const Re=[];for(const be of ze){if(be.deviceError!==null||be.devices===null){const We=xs(be.deviceError,ka(A,be.id,!0));ae[be.id]=We,Re.push(We.message??"设备列表加载失败")}else ee.set(be.id,be.devices),ae[be.id]={state:"loaded"};be.floorGroups&&U.set(be.id,be.floorGroups.length),be.sync&&(Te[be.id]=be.sync),be.ftt&&(Pe[be.id]=be.ftt),be.signature&&(pe[be.id]=be.signature);for(const We of be.deliveries)We.floorId===be.id&&Oe.set(We.id,We)}Re.length>0&&st(Re.join("；")),O=[...Oe.values()].sort((be,We)=>We.frozenAt.localeCompare(be.frozenAt))}async function Dt(E){Ot="",ga=null;const D=await e.getSession().catch(()=>null);if(D&&(o=D),V=await e.getSpatialTree(),A=Ma(V,o.scope),E?.kind==="project")ke=A.projects[Math.min(E.index,A.projects.length-1)]?.id??"",_e={selector:ke?".pacom-path-trigger":"[data-open-new-proj]"};else if(E?.kind==="building"){const ue=A.buildings.filter(fe=>fe.projectId===ke),H=ue[Math.min(E.index,ue.length-1)];_e={selector:H?`[data-drill-building="${CSS.escape(H.id)}"]`:"[data-open-new-bld]"}}if(A.projects.length===0)ke="",Ce="",x="",F="overview";else{A.projects.some(fe=>fe.id===ke)||(ke=A.projects[0].id,F="overview");const ue=A.buildings.filter(fe=>fe.projectId===ke);ue.some(fe=>fe.id===Ce)||(Ce=ue[0]?.id??"",F!=="overview"&&(F="overview"),x=""),(Ce?Qt(Ce):[]).some(fe=>fe.id===x)||(x="",F==="floor"&&(F=Ce?"building":"overview"))}un(),await Promise.all([Ca(),ea()]),await it(),E&&(Fa=void 0),L()}async function fo(E){try{await Dt(E)}catch{if(!t.isConnected)return;Fa=E,_e={selector:"[data-reload-after-deletion]"},L()}}const vo=E=>{if(!document.body.contains(t)){document.removeEventListener("keydown",vo),document.removeEventListener("click",_n),Mn?.(),i.destroy();return}if(E.key==="Escape"){const D=t.querySelector(".dep-action-popover:popover-open");if(D){E.preventDefault(),D.hidePopover(),t.querySelector(`[popovertarget="${CSS.escape(D.id)}"]`)?.focus();return}if(t.querySelector("dialog:modal")&&E.preventDefault(),K.saving)return;ca?(ca=null,L()):hi()?(An(),L()):Mt||Tt||$?(Mt=!1,Tt=null,$=!1,L()):I?(I=!1,L(),t.querySelector(".pacom-path-trigger")?.focus()):vt?(vt=!1,L()):He&&Yo();return}dl(E,t)},_n=E=>{if(!document.body.contains(t)){document.removeEventListener("click",_n);return}const D=E.target;Mt&&!D?.closest(".dep-more-wrap")&&(Mt=!1,L()),Tt&&!D?.closest(".dep-conn-ops")&&(Tt=null,L()),$&&!D?.closest(".dep-l2-more-wrap")&&($=!1,L()),I&&!D?.closest('[data-role="global-space-wrap"]')&&(I=!1,L())};document.addEventListener("keydown",vo),document.addEventListener("click",_n);function qn(){const E=t.querySelector('[data-role="dep-viewport"]');E&&(E.style.transform=`translate(${Gt}px, ${Kt}px) scale(${Lt})`);const D=t.querySelector('[data-role="dep-zoom-label"]');D&&(D.textContent=`${Math.round(Lt*100)}%`)}let Da,go=!1;function On(E){return E.kind==="connection_probe"?m==="connections"&&Xa(le,h,o.scope).some(D=>D.id===E.objectId&&D.projectId===E.projectId):E.kind==="floor_test"&&m==="acceptance"?tn(sa()).some(D=>D.id===E.floorId):ke===E.projectId&&x===E.floorId}async function Wa(E,D,ue,H,fe=!1){if(go||!o.scope.canEditDeployment||!e.runDeploymentDiagnostic)return;const Qe=E==="connection_probe"?Xa(le,h,o.scope).find(ze=>ze.id===D):void 0;if(E==="connection_probe"&&!Qe)return;const nt=Qe?.projectId??A.buildings.find(ze=>ze.id===A.floors.find(Oe=>Oe.id===H)?.buildingId)?.projectId;if(!nt||!o.scope.allowedProjectIds.includes(nt)||H&&!o.scope.allowedFloorIds.includes(H))return;const Xe=fe?Da?.request:{requestId:crypto.randomUUID(),kind:E,objectId:D,projectId:nt,floorId:H,deviceIds:ue};if(!(!Xe||!On(Xe))){go=!0,fe||(Da=void 0),Ot="",at="",L();try{const ze=E==="floor_test"&&H?pe[H]:void 0,Oe=fe&&e.getDeploymentDiagnostic?await e.getDeploymentDiagnostic(Xe.requestId,Xe):await e.runDeploymentDiagnostic(Xe),Re=Hi(Xe,Oe,e.mode);if(On(Xe)){Da={request:Xe,receipt:Oe};const We=`${e.mode==="demo"?"演示回执":"设备回执"}：${Re.confirmed} 已确认、${Re.waiting} 待回读、${Re.failed} 失败。`;Re.failed?st(We):xt(We)}if(E==="floor_test"&&H&&Re.total&&Re.confirmed===Re.total&&e.recordFloorFttPass){if(!ze||!e.getFloorCurrentSignature||await e.getFloorCurrentSignature(H)!==ze)throw new Error("楼层配置已变化，请重新发起全层自检");const be=await e.recordFloorFttPass(H,Re.total,{requestId:Xe.requestId,configSignature:ze});(tn(sa()).some(We=>We.id===H)||x===H)&&(Pe[H]=be)}}catch(ze){On(Xe)&&st(`未取得有效设备回执。${Vt(ze)}`)}finally{go=!1,L()}}}function No(E){Wa("device_test",E.id,[E.id],E.floorId)}async function zo(E){const D=ee.get(E)??[],ue=sn(sa(),E);if(ue.deferred||ue.blockers.some(H=>!H.includes("FTT"))||!D.length||Te[E]?.dirty||D.some(H=>!H.planPoint||!H.physicalInstalled||!H.hardwareBinding||H.connectivity!=="online")){st("请先完成本层标记、绑定、现场复核、入网与配置同步。"),L();return}await Wa("floor_test",E,D.map(H=>H.id),E)}function yi(){const E=W.filter(ja),D=[],ue=E.filter(Re=>Re.connectivity==="offline"),H=E.filter(Re=>Re.connectivity==="unknown"||!Re.hardwareBinding&&Re.connectivity!=="offline"),fe=E.filter(Re=>Re.connectivity==="online"),Qe=E.filter(Re=>!Re.planPoint),nt=E.filter(Re=>se[Re.id]?.proxy).length,Xe=E.filter(Re=>se[Re.id]?.relay).length,ze=E.length?Xe/E.length:0;E.length===0?D.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ue.length>0&&ue.forEach(Re=>D.push({level:"fail",title:`无线节点不可达：${Re.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Re.id})),H.length>0&&D.push({level:"warn",title:`尚有 ${H.length} 台无线节点待绑定入网`,detail:`${H.map(Re=>Re.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:H[0]?.id}),ue.length===0&&H.length===0&&fe.length>0&&D.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${fe.length} 台已绑定无线节点均正常响应心跳。`})),E.length>0&&nt<1?D.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):nt>0&&D.push({level:"ok",title:`代理节点配置合理（${nt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),ze>.25&&E.length>=4&&D.push({level:"warn",title:`中继比例偏高（${Math.round(ze*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Qe.length>0&&D.push({level:"warn",title:`尚有 ${Qe.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Pa=D;const Oe=D.filter(Re=>Re.level!=="ok").length;xt(`已完成无线蓝牙 Mesh 网络体检（检测 ${E.length} 台节点，在线 ${fe.length} 台，待处理 ${Oe} 项）。`),L()}function $i(){const E=Oe=>`"${String(Oe).replaceAll('"','""')}"`,D=sa(),ue=Oe=>ka(A,Oe,!0);if(m==="acceptance"){const Oe=tn(D).filter(u=>!D.deferredFloorIds.has(u.id)),Re=Oe.filter(u=>ae[u.id]&&ae[u.id].state!=="loaded");if(Re.length>0){const u=Re.map(g=>ae[g.id]?.message??`${ue(g.id)}：设备读取失败`).join("；");st(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${u}）。`),L();return}const be=[`[楼层部署汇总 - ${gs(D)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Oe.map(u=>{const g=sn(D,u.id),w=si(D,u.id,g);return[ue(u.id),g.deferred?"本期不纳入（暂缓）":"纳入本期",g.planAlert?"换图待核对":g.hasPlan?`已就绪(v${u.plan?.planVersion??1})`:"待传底图",`${g.placedCount}/${g.deviceCount}`,`${g.boundVerifiedCount}/${g.deviceCount}`,`${g.onlineCount}/${g.deviceCount}`,g.deferred?"本期不纳入":g.deviceCount===0?"未部署":g.syncDirty?"待同步":"已同步",g.deferred?"不适用":g.deviceCount===0?"未部署":g.fttRecord?"已通过":"未自检",w.label,w.currentVersionTag||"—",g.blockers.join(" / ")||"无"].map(E).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Oe.flatMap(u=>(ee.get(u.id)??[]).map(g=>[ue(u.id),g.name,g.category,uo(g.logicalZoneId),g.planPoint?`${Math.round(g.planPoint.x*100)}%/${Math.round(g.planPoint.y*100)}%`:"未标记",g.hardwareBinding?`${g.hardwareBinding.protocol} ${g.hardwareBinding.networkAddress}`:"未绑定",g.physicalInstalled?"已复核":"待复核",g.connectivity==="online"?"在线":g.connectivity==="unknown"?"待入网":"离线"].map(E).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...O.filter(u=>Oe.some(g=>g.id===u.floorId)).map(u=>{const g=on(D,u),w=J[u.id],z=w?.signedOffBy?`签收:${w.signedOffBy}`:w?.rejectedBy?`退回:${w.rejectedBy}`:"—";return[u.versionTag,ue(u.floorId),`${u.verifiedCount}/${u.deviceCount}`,g.actionLabel,g.validityLabel,g.latestEffectiveVersion,u.frozenBy,z,u.frozenAt,u.note??""].map(E).join(",")})],We=new Blob([`\uFEFF${be.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ft=URL.createObjectURL(We),r=document.createElement("a");r.href=ft,r.download=`pacom-deployment-checklist-${gs(D).replaceAll(" / ","-")}.csv`,r.click(),URL.revokeObjectURL(ft);return}const H=m==="device_list"?Ys(D):W,fe=(m==="device_list"&&h.level!=="floor"?Object.entries(ae):x&&ae[x]?[[x,ae[x]]]:[]).filter(([,Oe])=>Oe.state!=="loaded");if(fe.length>0&&H.length===0){st(`当前范围设备列表读取失败或无权查看，无法导出：${fe.map(([,Oe])=>Oe.message).filter(Boolean).join("；")}`),L();return}const Qe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...H.map(Oe=>[ka(A,Oe.floorId,!0),Oe.name,Oe.category,uo(Oe.logicalZoneId),Oe.planPoint?`${Math.round(Oe.planPoint.x*100)}%/${Math.round(Oe.planPoint.y*100)}%`:"未标记",Oe.hardwareBinding?`${Oe.hardwareBinding.protocol} ${Oe.hardwareBinding.networkAddress}`:"未绑定",Oe.physicalInstalled?"已复核":"待复核",Oe.connectivity==="online"?"在线":Oe.connectivity==="unknown"?"待入网":"离线"].map(E).join(",")),...fe.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...fe.map(([Oe,Re])=>[ue(Oe),Re.state==="forbidden"?"无权查看（403）":"读取失败",Re.message??""].map(E).join(","))]:[]],nt=new Blob([`\uFEFF${Qe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Xe=URL.createObjectURL(nt),ze=document.createElement("a");ze.href=Xe,ze.download="pacom-device-list.csv",ze.click(),URL.revokeObjectURL(Xe),fe.length>0&&(st(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${fe.map(([Oe])=>ue(Oe)).join("、")}`),L())}async function wi(E){const D=A.buildings.find(H=>H.id===E);if(!D||!e.upsertFloor)return 0;const ue=co(D,Qt(D.id));for(const H of ue)await e.upsertFloor({buildingId:D.id,kind:H.kind,level:H.level,name:H.name});return ue.length}function Si(E,D){const ue=ze=>`"${String(ze).replaceAll('"','""')}"`,H=on(sa(),E,D),fe=[`[PACOM Station 单批交付快照 - ${E.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[E.versionTag,H.actionLabel,H.validityLabel,H.latestEffectiveVersion,D.floorName,D.planVersion>0?`v${D.planVersion}`:"无底图",`v${D.edgeSyncVersion}`,`${E.verifiedCount}/${E.deviceCount}`,E.frozenBy,E.frozenAt,D.signedOffBy??"—",D.signedOffAt??"—",D.rejectedBy??"—",D.rejectReason??"—",D.signOffNote??E.note??""].map(ue).join(","),"","[逐设备核验快照]",...D.snapshotSource==="legacy_missing"?[ue("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...D.devices.map(ze=>[ze.name,ze.category,ze.zoneLabel,ze.placed&&ze.planX!==void 0&&ze.planY!==void 0?`${Math.round(ze.planX*100)}%/${Math.round(ze.planY*100)}%`:ze.placed?"已标记":"未标记",ze.gatewayName??"—",ze.bound?`${(ze.protocol??"").toUpperCase()} ${ze.address??""}`:"未绑定",ze.portOrChannel??"—",ze.paramsSummary??"默认参数",ze.physicalInstalled?"已复核":"待复核",ze.connectivity==="online"?"在线":ze.connectivity==="unknown"?"待入网":"离线"].map(ue).join(","))]],Qe=new Blob([`\uFEFF${fe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),nt=URL.createObjectURL(Qe),Xe=document.createElement("a");Xe.href=nt,Xe.download=`pacom-snapshot-${E.versionTag}.csv`,Xe.click(),URL.revokeObjectURL(nt)}function Uo(){return h.level==="all-projects"?C.size:Number(C.has(h.projectId))}function Ii(){const E=Xa(le,h,o.scope).filter(oo).length,D=Uo(),H=(E?`当前范围有 ${E} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(D?`${D} 个项目的通道未能读取。`:""),fe=(Qe,nt,Xe,ze)=>`
      <button type="button" class="pacom-unified-item" aria-current="${m===Qe}" data-dep-nav="${Qe}" ${ze&&Xe?`data-dep-hint="${s(ze)}"`:""}>
        ${nt?xe(nt,16):""}
        <span>${fn[Qe].title}</span>
        ${Xe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Xe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${Fa?'inert aria-disabled="true"':""}>
        ${fe("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${m.startsWith("device_")&&!f}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${f}" aria-controls="dep-device-children" aria-label="${f?"收起":"展开"}设备部署子菜单">${xe("network",16)}${xe("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${f?"":"hidden"}>
            ${fe("device_marking")}
            ${fe("device_list")}
            ${fe("device_groups")}
            ${fe("device_network",void 0,x&&h.level==="floor"&&je.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${fe("connections","plug",E?"crit":D?"warn":void 0,H)}
        ${fe("acceptance","clipboard-check")}
      </nav>
    `}function Vo(E){if(A.projects.length===0)return"";if(m==="project_config"){if(F!=="overview")return"";const D=ma(E,n.spatial,"待后端空间建档接口对接"),ue=A.buildings.some(H=>H.projectId===ke);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${D}>+ 新建项目</button>
        ${ue?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${ma(E,n.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(m.startsWith("device_")&&h.level!=="floor"){const D=m==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(m==="device_network")return"";const ue=m==="device_groups",H=tn(sa()).length?ma(E,ue?n.deviceGroups:n.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return D+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ue?"group":"device")+'" '+H+">"+(ue?"+ 新建分组":"+ 新增设备")+"</button>"}if(m==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ma(E,n.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!E||W.length===0?`disabled title="${E?ae[x]?.state!=="loaded"?s(ae[x]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ma(E,n.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${ma(E,n.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(m==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ma(E,n.edgeSync,"待后端边缘同步接口对接")}>${je.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(m==="connections"){const D=ma(E,n.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Mt}" aria-label="更多操作" title="更多操作">${xe("more-horizontal",16)}</button>
          ${Mt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${D}>
                     ${xe("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${ma(E,n.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function bo(E){return{floor:E,zones:A.zones.filter(D=>D.floorId===E.id),devices:W.filter(D=>D.floorId===E.id),canWrite:D=>!!e.upsertZone&&o.scope.canEditDeployment&&o.scope.allowedFloorIds.includes(E.id)&&(!o.scope.allowedZoneIds?.length||!!(D&&o.scope.allowedZoneIds.includes(D)))}}function Wo(E){Ke(),qt={title:`删除功能区「${E.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:E.id,revision:E.revision??0}},L()}function Ho(E){return!!e.saveFloorManagementBoundary&&o.scope.canEditDeployment&&!o.scope.allowedZoneIds?.length&&o.scope.allowedFloorIds.includes(E)}function sa(){return{session:o,canDiagnose:!!e.runDeploymentDiagnostic,canEdit:o.scope.canEditDeployment,isDemoMode:e.mode==="demo",caps:n,tree:A,activeNav:m,projectDrill:F,activeProjectId:ke,activeBuildingId:Ce,activeFloorId:x,floorDevices:m==="device_list"&&h.level!=="floor"?[...ee.values()].flat():W,buildingDevicesByFloor:ee,floorDeviceLoadState:ae,lightMarkers:de,meshRoles:se,edgeSync:je,edgeSyncByFloor:Te,deviceParams:Ne,groups:Le,floorDocs:Ie,connections:le,unreadConnectionProjects:Uo(),buildingDeliveries:O,deliverySnapshotMetaMap:J,floorCurrentSignatures:pe,planChangeAlerts:De,floorFttRecords:Pe,deferredFloorIds:Me,floorListFilter:P,floorListSearch:Q,l2MoreOpen:$,batchAreaOpen:B,batchAreaIncludeBelow:ne,batchAreaIncludeRoof:M,floorDetailTab:y,editingZoneId:_,canvasBrush:T,canvasSearch:Y,canvasNotice:ce,deviceFilter:$e,hudPoolOpen:Ve,drawerOpen:He,drawerTab:tt,selectedId:ie,bindingDraft:Be,bindingDraftVersion:ie?ge.get(ie)?.version:void 0,editingDeviceMeta:ot,placingMode:vt,zoom:Lt,panX:Gt,panY:Kt,listSearch:Ut,inventoryView:Wt,groupSearch:aa,selectedGroupId:da,listStatusFilter:Et,listCategoryFilter:Yt,topoMode:ln,meshFindings:Pa,connViewMode:rn,connSearch:na,connStatusFilter:oa,expandedConnId:_t,selectedTopoConnId:_t,viewScope:h,connMenuOpenId:Tt,copiedEndpointId:dn,connMoreOpen:Mt,acceptanceFilter:jn,progressView:xa,batchFttResult:Rt,modalError:mt,returnTrail:yt,showNewProjectModal:Bt,projFormDraft:q,showEditProjectModal:we,showNewBuildingModal:Se,bldFormDraft:qe,editingBuildingId:dt,showNewFloorModal:pt,floorFormDraft:kt,showBatchModal:ct,batchDropActive:et,pendingBatchUploads:Ae,batchBusy:Je,batchCompleted:Ze,copyZoneSourceFloorId:wt,copyTargetFloorIds:Jt,showNewDevModal:xn,groupModal:jt,connModal:cn,connFormDraft:za,showFreezeModal:Fn,freezeTargetFloorId:Cn,snapshotDetailModal:Ct,snapshotRejectOpen:Ua,snapshotRejectReason:pn,planSwapReviewFloorId:Dn,confirmDialog:qt,lightboxPlan:ca,sortedBuildingFloors:Qt,getZoneLabel:uo}}const Zo=new Map;let Mn;const Ei=rl(t);function ki(E){const D=K,ue=E.matches("[data-create-project], [data-save-project]"),H=E.matches("[data-create-project], [data-create-bld]"),fe=D.project,Qe=D.building,nt=()=>o.scope.canEditDeployment&&(ue?H?!!e.createProject:!!e.updateProject&&!!fe&&o.scope.allowedProjectIds.includes(fe.id):H?!!e.createBuildingWithFloors&&o.scope.allowedProjectIds.includes(E.dataset.createBld??""):!!e.updateBuilding&&!!Qe&&o.scope.allowedBuildingIds.includes(Qe.id));!ue&&H&&cl(E),D.deletion&&(mn(),E.querySelector("[data-retry-object-inventory]").onclick=()=>{ho()});const Xe=Re=>{const be=E.querySelector('button[type="submit"]');let We=!1;if(ue){const ft=E.querySelector('[name="pConfirmLocation"]'),r=$l(E,q?.imageUrl);Re instanceof HTMLInputElement&&["pLng","pLat"].includes(Re.name)&&(r.lng!==q?.lng||r.lat!==q?.lat)&&(ft.checked=r.confirmed=!1);const u=ui(r,fe?.location),g=ft.closest("label");g.hidden=!(u.changed&&u.valid),g.hidden&&(ft.checked=r.confirmed=!1),g.querySelector("span").textContent=u.point?`确认${H?"使用":"更新"}以上坐标（${fe?.location?.crs??"GCJ02"}）`:"确认清除项目坐标",E.querySelector("[data-coordinate-error]").hidden=u.valid,q=r;const w=Es(r,fe);We=!!w&&Object.keys(w).length>0}else{const ft=wl(E,qe?.imageUrl);if(qe=ft,H)We=!!ft.name.trim()&&so(ft).ok;else if(Qe){const r=ks(ft,Qe);We=!!r&&Object.keys(r).length>0}}be.disabled=!nt()||D.saving||D.readingImage||!We||E.matches(":invalid")};E.addEventListener("input",Re=>Xe(Re.target)),E.addEventListener("change",Re=>Xe(Re.target)),Xe(),D.saving&&ze();function ze(){E.setAttribute("aria-busy","true"),E.querySelectorAll("input,button").forEach(Re=>{Re.disabled=!0})}const Oe=E.querySelector("[data-object-image]");Oe.addEventListener("cancel",()=>Oe.focus({preventScroll:!0})),Oe.addEventListener("change",async()=>{const Re=Oe.files?.[0];if(!Re||!nt()||D.saving)return;const be=++D.imageSequence;D.readingImage=!0,Oe.value="",Oe.focus({preventScroll:!0}),mt="",E.querySelector("[data-object-error]").textContent="",Xe();try{const We=await ko(Re,ue?1400:1200,ue?.82:.84);if(D!==K||be!==D.imageSequence||!t.isConnected)return;ue&&q&&(q.imageUrl=We),!ue&&qe&&(qe.imageUrl=We)}catch(We){if(D!==K||be!==D.imageSequence)return;mt=Vt(We)}finally{D===K&&be===D.imageSequence&&t.isConnected&&(D.readingImage=!1,L())}}),E.addEventListener("submit",async Re=>{if(Re.preventDefault(),D!==K||D.saving||D.readingImage||!nt()||(Xe(),E.querySelector('button[type="submit"]').disabled||!E.reportValidity()))return;const be=q,We=qe;D.saving=!0,ze();let ft,r;try{if(ue&&be){const u=Es(be,fe,new Date().toISOString());if(H){const g=await e.createProject({...u,name:be.name.trim(),location:u.location??void 0});if(D!==K||!t.isConnected)return;m="project_config",F="overview",ke=g.id,Ce=x="",h=N=Ao({level:"project",projectId:g.id}),ft={selector:"[data-open-new-bld]"},r=`已创建项目「${g.name}」。`}else await e.updateProject(fe.id,u),r=`已保存项目「${be.name.trim()}」信息。`}else if(We&&H){const u=so(We);if(!u.ok||!We.floorMode)throw new Error("请检查楼层范围。");const g={projectId:E.dataset.createBld,name:We.name.trim(),managedFloorMode:We.floorMode,aboveFloors:u.aboveFloors,belowFloors:u.belowFloors,hasRoof:u.hasRoof,areaSqm:We.area?Number(We.area):null,imageUrl:We.imageUrl,floors:u.floors.map(me=>({...me,areaSqm:me.kind==="above"&&We.stdFloorArea?Number(We.stdFloorArea):null}))},w=JSON.stringify(g);D.createRequest?.key!==w&&(D.createRequest={key:w,id:crypto.randomUUID()});const z=await e.createBuildingWithFloors({...g,requestId:D.createRequest.id});if(D!==K||!t.isConnected)return;Va(),Ce=z.building.id;const X=z.floors.length===1?z.floors[0]:void 0;x=X?.id??"",F=X?"floor":"building",y="zones",P="all",Q="",ft={selector:"[data-project-location-current]"},r=X?`已创建「${z.building.name}」，请上传 ${X.name} 底图。`:`已创建「${z.building.name}」及 ${z.floors.length} 个楼层。`}else{const u=ks(We,Qe);await e.updateBuilding(Qe.id,u),r=`已保存楼宇「${We.name.trim()}」参数。`}}catch(u){D===K&&t.isConnected&&(D.saving=!1,mt=Vt(u),L());return}if(!(D!==K||!t.isConnected)){D.saving=!1,Ke(),at=r,ft&&(_e=ft);try{await Dt()}catch{Ot="已保存。页面加载失败，请刷新后继续。",L()}}})}function L(){const E=Ei();Mn?.(),m!==S&&m.startsWith("device_")&&(f=!0),S=m,bi(),i.close();const D=sa(),{canEdit:ue}=D,H=o.scope.activeOverrides.find(g=>g.module==="deployment"&&g.status==="active"),fe=H?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${H.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${s(H.approvedBy)} ｜ 到期自动收回：${s(H.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${s(H.reason)}</span>
          </div>
        </div>`:"",Qe=fn[m],nt=!!A.projects.length&&h.level!=="floor"&&["device_marking","device_groups","device_network"].includes(m),Xe=m==="device_marking"&&!nt,ze=m==="project_config"&&F!=="overview",Oe=A.projects.length&&!ze?io({tree:A,session:o,scope:h,maxGranularity:Qe.granularity,isOpen:I,searchKeyword:j,placement:"content"}):"",Re=Da?.request,be=Re&&On(Re)?Da:void 0,We=be?.request.kind==="connection_probe"?[be.request.objectId]:be?.request.deviceIds??[],ft=be?`<details class="dep-receipts"><summary>逐对象回执（${be.receipt.results.length} / ${We.length}）</summary>
      ${We.map(g=>{const w=be.receipt.results.find(X=>X.targetId===g),z=W.find(X=>X.id===g)?.name??le.find(X=>X.id===g)?.name??g;return`<p>${s(z)} · ${w?{queued:"已排队",confirmed:"已确认",failed:"失败"}[w.status]:"待回读"} ${w?`<time>${s(w.recordedAt)}</time> ${s(w.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",r=(Ot?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${s(Ot)}</span>
           ${ga?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ga.nav}">${s(ga.label)}</button>`:""}
         </div>`:"")+ft,u=Na?{dialogs:Gi(D,Na),evidenceDock:""}:pl(D);if(In(t,"deployment",{scrollContext:[m,h,F,ke,Ce,x,Wt,rn,xa],menu:Ii(),status:ue?H?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:u.evidenceDock,dialogs:u.dialogs,body:`
          ${Fa?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${Fa.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Xe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Qe.title}</h2>
                        ${yt?`<button type="button" class="dep-return-pill" data-return-trail="1">${xe("arrow-left",14)}<span>返回${s(yt.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${Qe.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Vo(ue)}
                    </div>
                  </div>
                  ${Oe}
                  ${fe}
                  ${r}
                  ${ml(D)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${ze?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${m==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Qe.title}</h2>
                              ${yt?`<button type="button" class="dep-return-pill" data-return-trail="1">${xe("arrow-left",14)}<span>返回${s(yt.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${Qe.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Vo(ue)}
                          </div>
                        </div>`}
                  ${ze&&yt?`<button type="button" class="dep-return-pill" data-return-trail>${xe("arrow-left",14)} 返回${s(yt.label)}</button>`:""}
                  ${Oe}
                  ${fe}
                  ${at?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${s(at)}</span></div>`:""}
                  ${r}
                  ${nt?Ki(D,U):m==="project_config"?bl(D,g=>l.render(g,Ho(g.id)),g=>d.render(bo(g))):m==="device_list"?fl(D):m==="device_groups"?vl(D):m==="device_network"?gl(D):m==="connections"?il(D):ll(D)}
                </div>
              </div>`}
      `}),xi(),i.bind(t),E(),_e){const{selector:g,scrollTop:w}=_e;_e=void 0;const z=t.querySelector("#deployment-content");z&&w!==void 0&&(z.scrollTop=w),(t.querySelector(g)??t.querySelector("[data-project-location-current]"))?.focus({preventScroll:w!==void 0})}}function Go(E,D){const ue=E==="project"?!!e.deleteProject:!!e.deleteBuilding;K.deletion=Ss(E,D,V,o.scope,ue,ee,ae)}function mn(){const E=t.querySelector(".dep-object-danger"),D=K.deleteIssue??K.deletion?.status();if(!E||!D)return;const ue=E.querySelector("[data-delete-reason]"),H=E.querySelector("[data-retry-object-inventory]"),fe=E.querySelector("[data-delete-proj], [data-delete-building]");H===document.activeElement&&D.state!=="retry"&&ue.focus({preventScroll:!0}),H.hidden=D.state!=="retry",H.disabled=K.saving,fe.disabled=K.saving||D.state!=="ready",ue.textContent=D.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function ho(){const E=K;if(!E.deletion||E.saving||E.deleteIssue&&E.deleteIssue.state!=="retry")return;const D=()=>K===E&&t.isConnected;if(E.deleteIssue){const{kind:H,id:fe}=E.deletion;E.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},mn();try{const[Qe,nt]=await Promise.all([e.getSession(),e.getSpatialTree()]);if(!D())return;if(!Qe)throw new Error("无权继续删除，请重新登录。");E.deletion=Ss(H,fe,nt,Qe.scope,!0,new Map,{}),E.deleteIssue=void 0}catch(Qe){D()&&Ko(E,Qe);return}}const ue=E.deletion.readMissing(H=>e.getFloorDevices(H),D);mn(),await ue,D()&&mn()}function Ko(E,D){const{status:ue,detail:H}=la(D);E.deleteIssue={state:ue==="forbidden"?"blocked":"retry",reason:H||"删除未获确认，请重新核查。"},mn()}function Rn(E,D){const ue=K.deletion;if(!o.scope.canEditDeployment||!ue||ue.id!==D||ue.kind!==E)return"无法核实该对象的删除权限。";const H=K.deleteIssue??ue.status();return H.state==="ready"?"":H.reason}async function ji(E){if(K.saving)return;const D=K,ue=E.kind==="delete_project"||E.kind==="delete_building";if(ue){D.saving=!0;const H=t.querySelector("[data-confirm-dialog-ok]");H&&(H.disabled=!0)}try{if(E.kind==="delete_project"){const H=A.projects.find(nt=>nt.id===E.projectId);if(!H||!e.deleteProject)throw new Error("当前对象不可删除。");const fe=Rn("project",H.id);if(fe)throw new Error(fe);const Qe=A.projects.indexOf(H);if(await e.deleteProject(H.id),D!==K||!t.isConnected)return;D.saving=!1,Ke(),F="overview",at=`已删除项目「${H?.name??E.projectId}」。`,await fo({kind:"project",index:Qe})}else if(E.kind==="delete_building"){const H=A.buildings.find(nt=>nt.id===E.buildingId);if(!H||!e.deleteBuilding)throw new Error("当前对象不可删除。");const fe=Rn("building",H.id);if(fe)throw new Error(fe);const Qe=A.buildings.filter(nt=>nt.projectId===H.projectId).indexOf(H);if(await e.deleteBuilding(H.id),D!==K||!t.isConnected)return;D.saving=!1,Ke(),F="overview",at=`已删除楼宇「${H?.name??E.buildingId}」。`,await fo({kind:"building",index:Qe})}else if(E.kind==="delete_floor"){const H=A.floors.find(fe=>fe.id===E.floorId);await e.deleteFloor?.(E.floorId),Ke(),F="building",at=`已删除楼层「${H?.name??E.floorId}」。`,await Dt()}else if(E.kind==="clear_floor_plan"){const H=A.floors.find(fe=>fe.id===E.floorId);H&&await e.upsertFloor?.({id:H.id,buildingId:H.buildingId,kind:H.kind,level:H.level,name:H.name,areaSqm:H.areaSqm,expectedPlanVersion:H.plan?.planVersion??0,planImageUrl:null}),Ke(),at=`已清空「${H?.name??""}」平面底图。`,await Dt()}else if(E.kind==="delete_zone"){const H=A.zones.find(fe=>fe.id===E.zoneId);await e.deleteZone?.(E.zoneId,E.revision),H&&d.removed(H.floorId,H.id),_===E.zoneId&&(_=null),_e={selector:"[data-zone-choice]"},Ke(),at=`已删除功能区「${H?.name??""}」。`,await Dt()}else if(E.kind==="delete_doc"){const H=Ie.find(fe=>fe.id===E.docId);await e.deleteFloorDoc?.(E.docId),Ke(),at=`已移除工程资料「${H?.name??""}」。`,await it(),L()}else if(E.kind==="delete_device"){const H=W.find(fe=>fe.id===E.deviceId);await e.deleteDeploymentDevice?.(E.deviceId),ie===E.deviceId&&(ie=null,He=!1,ot=!1,Be=null),Ke(),at=`已删除设备「${H?.name??""}」（关联分组与灯点已同步清理）。`,await ea(),await it(),L()}else if(E.kind==="delete_group"){const H=Le.find(fe=>fe.id===E.groupId);await e.deleteDeviceGroup?.(E.groupId),Ke(),at=`已删除设备分组「${H?.name??""}」。`,await it(),L()}else if(E.kind==="delete_connection"){const H=le.find(fe=>fe.id===E.connectionId);await e.deleteConnection?.(E.connectionId),Ke(),at=`已删除接入通道「${H?.name??""}」。`,await Ca(),L()}else E.kind==="restart_edge"&&(await e.restartEdgeService?.(E.projectId),Ke(),at="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",L())}catch(H){if(ue&&D===K&&t.isConnected){D.saving=!1,qt=null,Ko(D,H),L(),(t.querySelector("[data-retry-object-inventory]:not([hidden])")??t.querySelector("[data-delete-reason]"))?.focus();return}if(ue)return;Ke(),st(H),L()}}let yo="binding";function Yo(){if(He=!1,vt=!1,ot=!1,L(),!ie)return;const E=CSS.escape(ie);(m==="device_list"?t.querySelector(yo==="binding"?`[data-view-binding="${E}"]`:`[data-object-actions="dep-device-${E}"]`):t.querySelector(`button.pacom-pin[data-pick-dev="${E}"]`)??t.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function xi(){t.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{Fa&&(r.currentTarget.disabled=!0,fo(Fa))}),t.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const u=t.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const g=u.getBoundingClientRect();r.style.left=Math.max(8,Math.min(g.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(g.bottom+r.offsetHeight+8<innerHeight?g.bottom+4:Math.max(8,g.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const E=F==="overview"&&m==="project_config"?ke:Ce,D=Zo.get(E)??{projectZoom:1,floorZoom:1,detail:!0};if(Zo.set(E,D),Mn=Xi(t,D),t.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Da){const r=Da.request;Wa(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),m==="project_config"&&F==="floor"){const r=A.floors.find(u=>u.id===x&&u.buildingId===Ce);r&&l.bind(t,r,Ho(r.id),async u=>{if(!e.saveFloorManagementBoundary||u.floorId!==x||m!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const g=await e.saveFloorManagementBoundary(u);return A={...A,floors:A.floors.map(w=>w.id===g.id?g:w)},m==="project_config"&&F==="floor"&&x===g.id&&L(),g}),r&&d.bind(t,bo(r),{save:u=>{if(!e.upsertZone||m!=="project_config"||F!=="floor"||x!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return e.upsertZone(u)},saved:u=>{A={...A,zones:A.zones.some(g=>g.id===u.id)?A.zones.map(g=>g.id===u.id?u:g):[...A.zones,u]},m==="project_config"&&F==="floor"&&x===u.floorId&&(xt(`已保存「${u.name}」的功能区轮廓。`),L(),t.querySelector("[data-zone-choice]")?.focus())},remove:Wo,reload:Dt})}lo(t,{onToggle:()=>{I=!I,L(),t.querySelector(I?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:r=>{j=r,L();const u=t.querySelector("[data-global-space-search]");u&&(u.focus(),u.setSelectionRange(r.length,r.length))},onPick:async r=>{const u=ha(A,r,ke);I=!1,j="",at="",Ot="",m==="project_config"&&Va(),(m==="connections"||m==="acceptance"||u.level==="project")&&(N=u),m==="connections"&&(oa="all",na="",_t=null,Tt=null),h=u,ke=u.level==="all-projects"?A.projects[0]?.id??"":u.projectId,u.level==="floor"?Xt(u.floorId):(Ce=u.level==="building"?u.buildingId:"",x="",ie=null,He=!1,vt=!1),m==="project_config"&&(F="overview",_e={selector:"[data-project-config-heading]",scrollTop:ve.get(ke)}),yt=null,await Promise.all([ea(),Ca(),it()]),L(),t.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const ue=t.querySelector("[data-device-disclosure]");function H(r){f=r,t.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(m.startsWith("device_")&&!r));const u=t.querySelector("#dep-device-children");u&&(u.hidden=!r),ue?.setAttribute("aria-expanded",String(r)),ue?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}ue?.addEventListener("click",()=>H(!f)),t.querySelector("[data-device-entry]")?.addEventListener("click",()=>{H(!0);const r=m.startsWith("device_")?m:"device_marking",u=t.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===m?u?.focus():u?.click()}),t.querySelector("[data-pick-target]")?.addEventListener("click",r=>{Ke(),Na=r.currentTarget.dataset.pickTarget==="group"?"group":"device",L()}),t.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const u=Na,g=String(new FormData(r.currentTarget).get("target")??"");if(!u||!o.scope.canEditDeployment||!tn(sa()).some(z=>z.id===g))return;const w=h;Ke(),Xt(g),yt={nav:m,label:fn[m].title,scope:w,floorId:g},await it(),L(),t.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),t.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const u=r.dataset.deployFloor,g=h;A.floors.some(w=>w.id===u)&&(Xt(u),yt={nav:m,label:"楼层列表",scope:g,floorId:u},await it(),L(),t.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),t.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.depNav??"project_config",g=!!r.closest(".pacom-unified-rail"),w=u==="connections"&&g;if(!(m===u&&g&&!w)){if(w&&(N=h,oa=Xa(le,h,o.scope).some(oo)?"attention":"all",na="",_t=null),u.startsWith("device_")&&(f=!0),Va(),m=u,He=!1,vt=!1,Mt=!1,Tt=null,$=!1,yt=null,at="",ce="",Ot="",ga=null,u==="project_config"){Po(ye),await Dt();return}if((u==="acceptance"||u==="connections")&&(N.level!=="all-projects"&&N.projectId!==ke&&(N=ha(A,void 0,ke)),h=N),h.level==="floor"?Xt(h.floorId):(x="",Ce=h.level==="building"?h.buildingId:"",ie=null),un(),await Promise.all([ea(),Ca()]),await it(),L(),g){const z=w&&oa==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;t.querySelector(z)?.focus({preventScroll:!0})}}})}),t.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!yt)return;const{nav:r,projectOrigin:u,scope:g,deviceId:w,floorId:z}=yt;if(g&&(h=ha(A,g,ke),(r==="connections"||r==="acceptance")&&(N=h),x=h.level==="floor"?h.floorId:"",Ce=h.level==="floor"||h.level==="building"?h.buildingId:"",h.level!=="all-projects"&&(ke=h.projectId),He=!1,ie=null),yt=null,m=r,at="",ce="",Ot="",r==="project_config"){Po(u),await Dt();return}await ea(),r==="connections"&&await Ca(),await it(),L(),z&&t.querySelector(`[data-deploy-floor="${CSS.escape(z)}"], [data-matrix-floor="${CSS.escape(z)}"]`)?.focus(),w&&t.querySelector(`[data-open-scoped-device="${CSS.escape(w)}"], [data-topo-jump="${CSS.escape(w)}"], [data-matrix-device="${CSS.escape(w)}"]`)?.focus(),ie&&t.querySelector(`[data-topo-jump="${CSS.escape(ie)}"]`)?.focus({preventScroll:!0})}),t.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ce="",L()}),t.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),$=!$,L()}),t.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{$=!1,B=!B,L()}),t.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(ne=r.checked),r.dataset.batchAreaOpt==="roof"&&(M=r.checked),L()})}),t.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{B=!1,L()}),t.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,g=u.dataset.applyBatchArea,w=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(w)||w<=0)return;const z=Qt(g).filter(X=>X.areaSqm?!1:X.kind==="above"?!0:X.kind==="below"?ne:X.kind==="roof"?M:!1);if(z.length===0){st("当前勾选范围内没有空缺面积的楼层。"),L();return}try{for(const X of z)await e.upsertFloor?.({id:X.id,buildingId:X.buildingId,kind:X.kind,level:X.level,name:X.name,areaSqm:w});B=!1,xt(`已为 ${z.length} 个楼层（${z.map(X=>X.name).slice(0,4).join("、")}${z.length>4?" 等":""}）批量填入面积 ${w} m²。`),await Dt()}catch(X){st(X),L()}}),t.querySelectorAll("[data-drill-building]").forEach(r=>{const u=async()=>{const g=r.dataset.drillBuilding;if(!g)return;const w=A.buildings.find(z=>z.id===g);w&&(Va(),ke=w.projectId,Ce=w.id,x="",ie=null,He=!1,vt=!1,$=!1,P="all",Q="",F="building",_e={selector:"[data-project-location-current]",scrollTop:ve.get(w.id)},un(),await ea(),await it(),L())};r.addEventListener("click",g=>{const w=g.target?.closest("button, label, input");w&&w!==r||u()}),r.addEventListener("keydown",g=>{!(r instanceof HTMLButtonElement)&&(g.key==="Enter"||g.key===" ")&&g.target===r&&(g.preventDefault(),u())})}),t.querySelectorAll("[data-proj-drill]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.projDrill??"overview";_e=u==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(x)}"]`,scrollTop:ve.get(Ce)}:{selector:`[data-drill-building="${CSS.escape(Ce)}"]`,scrollTop:ve.get(ke)},F=u,un(),_=null,$=!1,at="",Ot="",ga=null,L()})}),t.querySelector("[data-switch-drill-building]")?.addEventListener("change",async r=>{const u=r.currentTarget.value,g=A.buildings.find(w=>w.id===u);!u||!g||(Va(),ke=g.projectId,Ce=g.id,x="",ie=null,He=!1,vt=!1,$=!1,P="all",Q="",_e={selector:"[data-switch-drill-building]",scrollTop:ve.get(g.id)},un(),await ea(),await it(),L())});const fe=async r=>{A.floors.some(u=>u.id===r&&u.buildingId===Ce)&&(Va(),Xt(r),F="floor",_e={selector:"[data-rail-pick][aria-pressed=true]"},await it(),L())};t.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const g=r.dataset.drillFloor;g&&fe(g)})}),t.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const g=r.dataset.drillFloorBtn;g&&fe(g).then(()=>{r.hasAttribute("data-rail-pick")&&t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),t.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{P=r.dataset.floorListFilter??"all",L()})}),t.querySelector("[data-floor-list-search]")?.addEventListener("input",r=>{Q=r.currentTarget.value,L();const u=t.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(Q.length,Q.length))}),t.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{y=r.dataset.floorDetailTab??"zones",L()})}),t.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const g=r.dataset.jumpFloorMarking,w=A.floors.find(z=>z.id===g&&z.buildingId===Ce);w&&(yt={nav:"project_config",label:`${w.name} 配置`,projectOrigin:{level:"floor",projectId:ke,buildingId:Ce,floorId:w.id}},Xt(w.id),m="device_marking",await it(),L())})}),t.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.jumpFloorConfig;u&&Xt(u),m="project_config",F=u?"floor":"overview",yt=null,await it(),L()}),t.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",u=>{u.target===r&&(u.preventDefault(),!K.saving&&(ca?ca=null:An(),L()))})}),t.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{K.saving||(An(),L())})}),t.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",u=>{u.target===r&&!K.saving&&(An(),L())})}),t.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{qt&&ji(qt.action)}),t.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{Ke(),Bt=!0,r.focus({preventScroll:!0}),L()})}),t.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Ke(),K.project=A.projects.find(r=>r.id===ke),we=!0,Go("project",ke),L(),ho()}),t.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{Ke(),Se=!0,L()})}),t.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),$=!1,Ke(),dt=r.dataset.editBuilding??null,K.building=A.buildings.find(g=>g.id===dt),dt&&Go("building",dt),r.focus({preventScroll:!0}),L(),ho()})}),t.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Ke(),pt=!0,L()}),t.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Ke(),$=!1,ct=!0,L()}),t.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{Ke(),xn=!0,L()})}),t.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Ke(),jt={mode:"create",track:"mesh_auto",draftName:"",draftType:Ro.mesh_auto[0],draftMemberIds:[]},L()}),t.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=Le.find(g=>g.id===r.dataset.editGroup);u&&(Ke(),jt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},L())})}),t.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{jt&&(jt.draftName=r.currentTarget.value)}),t.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{jt&&(jt.draftType=r.currentTarget.value)}),t.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!jt)return;const u=new Set(jt.draftMemberIds);r.checked?u.add(r.value):u.delete(r.value),jt.draftMemberIds=Array.from(u),mt="",L()})}),t.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!jt)return;const u=r.currentTarget.value??"mesh_auto",g=Ro[u],w=g.includes(jt.draftType)?jt.draftType:g[0],z=new Set((u==="mesh_auto"?W.filter(ja):W).map(X=>X.id));jt={...jt,track:u,draftType:w,draftMemberIds:jt.draftMemberIds.filter(X=>z.has(X))},L()}),t.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Ke(),Mt=!1,Tt=null,cn={mode:"create"};const r=h;za={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},L()}),t.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editConn;u&&(Ke(),Tt=null,cn={mode:"edit",connectionId:u},L())})}),t.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openFreezeFloor??"";Ke(),Cn=u||x,Fn=!0,L()})});const Qe=t.querySelector("form.dep-object-form");Qe&&ki(Qe),t.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteProj,g=A.projects.find(w=>w.id===u);!u||!g||Rn("project",u)||(qt={title:`删除项目「${g.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},L())}),t.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteBuilding,g=A.buildings.find(w=>w.id===u);!u||!g||Rn("building",u)||(qt={title:`删除楼宇「${g.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},L())}),t.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation(),$=!1;const g=r.dataset.fillMissingFloors;if(g)try{const w=await wi(g);xt(w>0?`已自动补齐 ${w} 个楼层。`:"当前楼宇楼层已完整。"),await Dt()}catch(w){st(w),L()}})}),t.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,g=u.dataset.createFloor,w=new FormData(u),z=String(w.get("fName")??"").trim().toUpperCase(),X=String(w.get("fArea")??"").trim();if(kt={name:z,area:X},!z)return;const me=qa(z)??z;if(Qt(g).some(Pt=>(qa(Pt.name)??Pt.name.toUpperCase())===me)){mt=`楼层「${z}」已存在，请使用其他名称。`,L(),t.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const St=Nn(z),gt=St>=999?"roof":St<0?"below":"above",ut=St>=999?99:St||1;try{const Pt=await e.upsertFloor?.({buildingId:g,kind:gt,level:ut,name:z,areaSqm:X?Number(X):null});Ke(),Pt&&(x=Pt.id),at=`已新增楼层「${z}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Dt()}catch(Pt){mt=Vt(Pt),L()}}),t.querySelector("[data-save-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,g=u.dataset.saveFloor,w=A.floors.find(Ht=>Ht.id===g);if(!w)return;const z=new FormData(u),X=String(z.get("fName")??"").trim()||w.name,me=String(z.get("fArea")??"").trim(),$t=qa(X)??X.toUpperCase();if(Qt(w.buildingId).some(Ht=>Ht.id!==w.id&&(qa(Ht.name)??Ht.name.toUpperCase())===$t)){Ot=`楼层「${X}」已存在，请避免重复命名。`,L();return}const gt=Nn(X),ut=gt>=999?"roof":gt<0?"below":"above",Pt=gt>=999?99:gt||w.level;try{await e.upsertFloor?.({id:w.id,buildingId:w.buildingId,kind:ut,level:Pt,name:X,areaSqm:me?Number(me):null}),at=`已保存楼层「${X}」属性。`,await Dt()}catch(Ht){st(Ht),L()}}),t.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteFloor,g=A.floors.find(w=>w.id===u);!u||!g||(Ke(),qt={title:`删除楼层「${g.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},L())});async function nt(r,u){const g=A.floors.find(w=>w.id===r);if(g)try{const w=await ko(u,1800,.84);await e.upsertFloor?.({id:g.id,buildingId:g.buildingId,kind:g.kind,level:g.level,name:g.name,areaSqm:g.areaSqm,expectedPlanVersion:g.plan?.planVersion??0,planImageUrl:w}),Rt?.floorId===g.id&&(Rt=null),xt(`已更新「${g.name}」平面底图（${u.name}）。`),await Dt()}catch(w){st(w),L()}}t.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.uploadFloor,g=r.files?.[0];u&&g&&nt(u,g)})});const Xe=t.querySelector("[data-single-floor-drop]");Xe&&o.scope.canEditDeployment&&n.spatial&&(Xe.addEventListener("dragover",r=>{r.preventDefault(),Xe.classList.add("is-drop-active")}),Xe.addEventListener("dragleave",()=>{Xe.classList.remove("is-drop-active")}),Xe.addEventListener("drop",r=>{r.preventDefault(),Xe.classList.remove("is-drop-active");const u=Xe.dataset.singleFloorDrop,g=Array.from(r.dataTransfer?.files??[]).find(w=>w.type.startsWith("image/"));u&&g&&nt(u,g)})),t.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.clearFloorPlan,g=A.floors.find(w=>w.id===u);!u||!g||(Ke(),qt={title:`清空「${g.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},L())}),t.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const g=r.dataset.lbTitle??"平面底图预览",w=r.dataset.lbSrc??"";w&&(ca={title:g,imageUrl:w},L())})}),t.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{ca=null,L()}),t.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(ca=null,L())});function ze(r,u){if(!r||u.length===0)return;const g=Qt(r),w=new Map;g.forEach(z=>{const X=qa(z.name)??z.name.toUpperCase();w.set(X,w.has(X)?null:z)}),!Je&&(Ae.push(...u.map(z=>{const X=qa(z.name),me=X?w.get(X):void 0;return{id:crypto.randomUUID(),file:z,matchedFloorId:me?.id??null,error:z.type&&!z.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),mt="",ct=!0,L())}t.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const u=r.currentTarget;ze(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const Oe=t.querySelector("[data-batch-dropzone]");Oe&&o.scope.canEditDeployment&&n.spatial&&(Oe.addEventListener("dragover",r=>{r.preventDefault(),et||(et=!0,Oe.style.borderColor="var(--pacom-accent-solid)",Oe.style.background="var(--pacom-accent-soft)")}),Oe.addEventListener("dragleave",()=>{et=!1,Oe.style.borderColor="",Oe.style.background=""}),Oe.addEventListener("drop",r=>{r.preventDefault(),et=!1;const u=Array.from(r.dataTransfer?.files??[]);ze(Oe.dataset.batchDropzone??"",u)})),t.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=Ae.find(g=>g.id===r.dataset.batchOverrideFloor);u&&(u.matchedFloorId=r.value||null,L())})}),t.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Ae=[],L()}),t.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{Je||(Ae=Ae.filter(u=>u.id!==r.dataset.removeBatchFile),L())}}),t.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Je||!o.scope.canEditDeployment||!e.upsertFloor)return;const r=Qt(Ce);if(!Js(Ae,r).ready){mt="请逐张选择不同的目标楼层，或移除不需要的文件。",L();return}const u=[...Ae];Je=!0,mt="",L();for(const g of u){const w=r.find(z=>z.id===g.matchedFloorId);try{if(!o.scope.allowedFloorIds.includes(w.id))throw new Error("当前账号无法更换该楼层图纸");const z=await ko(g.file,1800,.84);await e.upsertFloor({id:w.id,buildingId:w.buildingId,kind:w.kind,level:w.level,name:w.name,areaSqm:w.areaSqm,expectedPlanVersion:w.plan?.planVersion??0,planImageUrl:z}),Ae=Ae.filter(X=>X.id!==g.id),Ze.push(`${g.file.name} → ${w.name}`),Rt?.floorId===w.id&&(Rt=null)}catch(z){g.error=Vt(z)}}Je=!1,Ae.length?mt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(at=`已导入 ${Ze.length} 张底图：${Ze.join("、")}。`,Ke()),await Dt(),ct||Bo()}),t.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const u=ti.find(w=>w.key===r.dataset.applyZoneTpl),g=A.floors.find(w=>w.id===r.dataset.tplFloor);if(!(!u||!g))try{for(const w of u.items)await e.upsertZone?.({floorId:g.id,name:`${g.name} ${w.suffix}`,category:w.category});at=`已按「${u.label}」模板为 ${g.name} 创建 ${u.items.length} 个功能区。`,await Dt()}catch(w){st(w),L()}})}),t.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const u=r.currentTarget,g=u.dataset.attachDoc,w=u.files?.[0],z=A.floors.find(me=>me.id===g);if(!g||!w||!z||!e.attachFloorDoc)return;const X=w.size>=1024*1024?`${(w.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(w.size/1024))} KB`;try{if(!w.size||w.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const me=await ni(w);await e.attachFloorDoc({floorId:g,name:w.name,category:nl(w.name),boundScope:`${z.name} ｜ 工程资料`,planVersion:z.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:X,fileUrl:me,mimeType:w.type||void 0}),at=`已为 ${z.name} 关联文档「${w.name}」。`,await it(),L()}catch(me){st(me),L()}}),t.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const u=r.dataset.docCategory;if(!(!u||!e.updateFloorDocCategory))try{await e.updateFloorDocCategory(u,r.value),at=`已更新资料分类为「${r.value}」。`,await it(),L()}catch(g){st(g),L()}})}),t.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delDoc,g=Ie.find(w=>w.id===u);!u||!g||(Ke(),qt={title:`移除工程资料「${g.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},L())})}),t.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const u=Ie.find(w=>w.id===r.dataset.previewDoc);if(!u)return;let g=u.fileUrl;if(e.getFloorDocContent)try{if(g=(await e.getFloorDocContent(u.id)).fileUrl,!g||!/^data:[\w.+/-]*;base64,/i.test(g))throw new Error("附件内容不可用，请重新打开资料。");if(x!==u.floorId||!Ie.some(w=>w.id===u.id))return}catch(w){st(w),L();return}if(g&&(u.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(u.name))){ca={title:u.name,imageUrl:g},L();return}if(g){const w=document.createElement("a");w.href=g,w.download=u.name,w.target="_blank",w.rel="noopener noreferrer",w.click(),at=`已打开 / 下载工程附件「${u.name}」。`,L();return}at=`「${u.name}」（${u.category} ｜ ${u.size} ｜ 更新于 ${u.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,L()})}),t.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget.dataset.addZone,g=new FormData(r.currentTarget),w=String(g.get("zoneName")??"").trim(),z=String(g.get("zoneCat")??"office");if(w)try{await e.upsertZone?.({floorId:u,name:w,category:z}),at=`已添加功能区「${w}」。`,await Dt()}catch(X){st(X),L()}}),t.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const u=A.floors.find(w=>w.id===x),g=A.zones.find(w=>w.id===r.dataset.zoneListDraw&&w.floorId===x);!u||!g||!bo(u).canWrite(g.id)||(d.open(u,g),L(),t.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),t.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{_=r.dataset.editZone??null,L()})}),t.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{_=null,L()}),t.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,g=new FormData(u),w=String(g.get("zName")??"").trim(),z=String(g.get("zCat")??"office");if(w)try{await e.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:w,category:z,expectedRevision:A.zones.find(X=>X.id===u.dataset.saveEditZone)?.revision??0}),_=null,at=`已更新功能区「${w}」。`,await Dt()}catch(X){st(X),L()}}),t.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delZone,g=A.zones.find(w=>w.id===u);g&&Wo(g)})}),t.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openCopyZones??null;Ke(),wt=u,Jt=new Set,L()})}),t.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.copyPreset,g=Qt(Ce).filter(w=>w.id!==wt);u==="empty"?Jt=new Set(g.filter(w=>w.kind==="above"&&A.zones.filter(z=>z.floorId===w.id).length===0).map(w=>w.id)):u==="above"?Jt=new Set(g.filter(w=>w.kind==="above").map(w=>w.id)):Jt.clear(),L()})}),t.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.copyTargetFloor;u&&(r.checked?Jt.add(u):Jt.delete(u),L())})}),t.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.confirmCopyZones,g=Array.from(Jt);if(!(!u||g.length===0))try{const w=await e.copyZonesToFloors?.(u,g)??0;Ke(),Jt.clear(),at=`已将当前层功能区复用至 ${g.length} 个目标楼层（共新增 ${w} 个功能区）。`,await Dt()}catch(w){st(w),L()}}),t.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.scrubberFloor;u&&(Xt(u),await it(),L(),t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),t.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Ve=!0,L(),t.querySelector("[data-dep-canvas-search]")?.focus()});const Re=t.querySelector("[data-dep-canvas-search]");Re?.addEventListener("focus",()=>{Ve||(Ve=!0,L(),t.querySelector("[data-dep-canvas-search]")?.focus())}),Re?.addEventListener("input",r=>{Y=r.currentTarget.value,Ve=!0,L();const u=t.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(Y.length,Y.length))}),t.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Ve=!Ve,L()}),t.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Ve=!1,L();const r=t.querySelector("[data-compact-search]");(r?.getClientRects().length?r:t.querySelector("[data-toggle-hud-pool]"))?.focus()}),t.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{$e=r.dataset.devFilter??"all",L()})}),t.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{T=r.dataset.brush??"device",L()})}),t.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.depZoom;u==="in"?Lt=Math.min(2.6,Number((Lt+.2).toFixed(2))):u==="out"?Lt=Math.max(.6,Number((Lt-.2).toFixed(2))):(Lt=1,Gt=0,Kt=0),qn()})});const be=t.querySelector('[data-role="dep-stage"]');if(be&&!vt){let r=!1,u=0,g=0,w=0,z=0;be.addEventListener("pointerdown",me=>{me.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,u=me.clientX,g=me.clientY,w=Gt,z=Kt,be.classList.add("is-panning"),be.setPointerCapture?.(me.pointerId))}),be.addEventListener("pointermove",me=>{r&&(Gt=w+(me.clientX-u),Kt=z+(me.clientY-g),qn())});const X=()=>{r&&(r=!1,be.classList.remove("is-panning"))};be.addEventListener("pointerup",X),be.addEventListener("pointercancel",X),be.addEventListener("wheel",me=>{me.preventDefault();const $t=me.deltaY<0?.12:-.12;Lt=Math.max(.6,Math.min(2.6,Number((Lt+$t).toFixed(2)))),qn()},{passive:!1}),be.addEventListener("dblclick",me=>{me.target?.closest("button")||(Lt=1,Gt=0,Kt=0,qn())})}t.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",u=>{if(u.button!==0||vt||T!=="device"||!o.scope.canEditDeployment)return;const g=t.querySelector('[data-role="deploy-plan"]');if(!g)return;const w=r.dataset.dragPin,z=r.style.left,X=r.style.top,me=u.clientX,$t=u.clientY;let St=!1,gt=.5,ut=.5;const Pt=Zt=>{const Aa=Math.hypot(Zt.clientX-me,Zt.clientY-$t);if(!St&&Aa<5)return;St=!0,r.classList.add("is-dragging");const Ha=g.getBoundingClientRect();gt=Math.max(.02,Math.min(.98,(Zt.clientX-Ha.left)/Ha.width)),ut=Math.max(.02,Math.min(.98,(Zt.clientY-Ha.top)/Ha.height)),r.style.left=`${(gt*100).toFixed(2)}%`,r.style.top=`${(ut*100).toFixed(2)}%`},Ht=()=>{window.removeEventListener("pointermove",Pt),window.removeEventListener("pointerup",Jo),window.removeEventListener("pointercancel",ba),r.classList.remove("is-dragging")},ba=()=>{Ht(),r.style.left=z,r.style.top=X},Jo=async()=>{if(Ht(),!St)return;Z=!0,window.setTimeout(()=>{Z=!1},120);const Zt=W.find(Aa=>Aa.id===w);if(Zt){if(Zt.planPoint&&Math.abs(Zt.planPoint.x-gt)<.001&&Math.abs(Zt.planPoint.y-ut)<.001){r.style.left=z,r.style.top=X;return}try{const Aa=A.floors.find(Ha=>Ha.id===x)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:Zt.id,floorId:x,planVersion:Aa,x:gt,y:ut,expectedVersion:Zt.version}),xt(`已拖拽微调「${Zt.name}」坐标（硬件绑定与物理复核保持不变）。`),await it(),L()}catch(Aa){r.style.left=z,r.style.top=X,st(Aa),L()}}};window.addEventListener("pointermove",Pt),window.addEventListener("pointerup",Jo),window.addEventListener("pointercancel",ba)})}),t.querySelector("[data-list-search]")?.addEventListener("input",r=>{Ut=r.currentTarget.value,L();const u=t.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(Ut.length,Ut.length))}),t.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Et=r.currentTarget.value??"all",L()}),t.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{Yt=r.currentTarget.value??"all",L()}),t.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Ut="",Et="all",Yt="all",L()}),t.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Dt(),t.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),t.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.createDeploymentDevice)return;const u=new FormData(r.currentTarget),g=String(u.get("devName")??"").trim(),w=String(u.get("devPreset")??"sensor"),z=String(u.get("devZone")??"")||null,X=Oo.find(me=>me.key===w)??Oo[0];if(!(!g||!x))try{const me=await e.createDeploymentDevice({projectId:ke,buildingId:Ce,floorId:x,logicalZoneId:z,name:g,category:X.category,defaultProxy:X.defaultProxy,defaultRelay:X.defaultRelay});Ke(),ie=me.id,He=!0,tt="binding",ot=!1;const $t=!!A.floors.find(St=>St.id===x)?.plan;vt=m==="device_marking"&&$t,!$t&&m==="device_marking"&&(Ve=!0),xt(vt?`已新增「${g}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${g}」（待入网 ｜ 未标记，${X.hint}）。`),await it(),zt(W.find(St=>St.id===me.id)),L()}catch(me){mt=Vt(me),L()}}),t.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",u=>{if(u.stopPropagation(),Z)return;ie=r.dataset.pickDev??null,He=!0,tt="binding",ot=!1;const g=W.find(w=>w.id===ie);zt(g),L()})}),t.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button"))return;ie=r.dataset.openDevDrawer??null,He=!0,tt="binding",ot=!1;const g=W.find(w=>w.id===ie);zt(g),L()})}),t.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),yo="more",ie=r.dataset.openDevParams??null,He=!0,tt="params",ot=!1;const g=W.find(w=>w.id===ie);zt(g),L()})}),t.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const g=W.find(w=>w.id===r.dataset.quickVerifyDev);if(!(!g||!g.hardwareBinding))try{await e.updateDeviceHardwareBinding({deviceId:g.id,gatewayId:g.hardwareBinding.gatewayId,protocol:g.hardwareBinding.protocol,networkAddress:g.hardwareBinding.networkAddress,portOrChannel:g.hardwareBinding.portOrChannel,modbusUnitId:g.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:g.version}),at=`已完成「${g.name}」现场物理安装一键复核。`,await it(),ie===g.id&&zt(W.find(w=>w.id===g.id)),L()}catch(w){st(w),L()}})}),t.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{ot=!ot,L()})}),t.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.updateDeploymentDevice)return;const u=r.currentTarget,g=u.dataset.saveDevMeta,w=new FormData(u),z=String(w.get("editDevName")??"").trim(),X=String(w.get("editDevZone")??"")||null;if(z)try{await e.updateDeploymentDevice(g,{name:z,logicalZoneId:X}),ot=!1,at=`已更新设备基础信息「${z}」。`,await it(),L()}catch(me){st(me),L()}}),t.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.delDev,g=W.find(w=>w.id===u);!u||!g||(Ke(),qt={title:`删除设备「${g.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},L())}),t.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.openPlanSwapReview??x;Ke(),Dn=u,L()}),t.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.clearPlanAlert;if(!(!u||!e.clearPlanChangeAlert))try{const g=De[u];if(!g||u!==x)return;await e.clearPlanChangeAlert(u,{expectedPlanVersion:g.currentVersion,devices:W.filter(w=>w.floorId===u&&w.planPoint).map(w=>({deviceId:w.id,version:w.version})),lightMarkers:de.filter(w=>w.floorId===u).map(({id:w,x:z,y:X})=>({id:w,x:z,y:X}))}),await it(),delete De[u],Ke(),xt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),L()}catch(g){st(g),L()}}),t.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{tt=r.dataset.drawerTab??"binding",L()})}),t.querySelector("[data-close-sel]")?.addEventListener("click",Yo),t.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{m!=="device_marking"?(m="device_marking",vt=!0):vt=!vt,L()})}),t.querySelectorAll("[data-binding-field]").forEach(r=>{const u=()=>{const g=W.find(z=>z.id===ie);if(!g||((!Be||Be.deviceId!==g.id)&&zt(g),!Be))return;const w=r.dataset.bindingField;if(w==="protocol"?Be.protocol=r.value:w==="gatewayId"?Be.gatewayId=r.value:w==="networkAddress"?Be.networkAddress=r.value:w==="portOrChannel"?Be.portOrChannel=r.value:w==="modbusUnitId"&&(Be.modbusUnitId=r.value),w==="protocol"){const z=t.querySelector("[data-modbus-unit]");z&&(z.hidden=!r.value.startsWith("modbus_"))}ge.set(g.id,{draft:{...Be},version:ge.get(g.id)?.version??g.version})};r.addEventListener("input",u),r.addEventListener("change",u)}),t.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=W.find(u=>u.id===ie);r&&((!Be||Be.deviceId!==r.id)&&zt(r),Be&&(Be.physicalInstalled=!Be.physicalInstalled,ge.set(r.id,{draft:{...Be},version:ge.get(r.id)?.version??r.version})),L())}),t.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const g=W.find(w=>w.id===r.dataset.pingDev);g&&Wa("identify",g.id,[g.id],g.floorId)})}),t.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!e.addLightMarker)return;const u=r.currentTarget.dataset.addLightMarker,g=de.filter(w=>w.deviceId===u).length+1;try{await e.addLightMarker({deviceId:u,floorId:x,channel:`回路 ${g}`,label:`照明点位 ${g}`,x:Math.min(.86,.35+g*.1),y:.42}),T="light_marker",xt(`已新增「回路 ${g}」可视化灯点。`),await it(),L()}catch(w){st(w),L()}}),t.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.deleteLightMarker)return;const u=r.dataset.delLightMarker;if(u)try{await e.deleteLightMarker(u),await it(),L()}catch(g){st(g),L()}})}),t.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.updateMeshRole)return;const u=r.dataset.meshDev,g=r.dataset.toggleMeshRole,w=se[u]??{proxy:!1,relay:!1,meshUuid:ai(x)};try{await e.updateMeshRole(u,x,{[g]:!w[g]}),Rt?.floorId===x&&(Rt=null),xt(`已更新节点 ${g.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await it(),L()}catch(z){st(z),L()}})}),t.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(Z)return;const u=W.find(X=>X.id===ie),g=r.currentTarget.getBoundingClientRect(),w=Math.max(.02,Math.min(.98,(r.clientX-g.left)/g.width)),z=Math.max(.02,Math.min(.98,(r.clientY-g.top)/g.height));if(vt&&u){try{const X=A.floors.find(me=>me.id===x)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:u.id,floorId:x,planVersion:X,x:w,y:z,expectedVersion:u.version}),vt=!1,xt(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await it(),L()}catch(X){st(X),L()}return}if(T==="light_marker"&&u?.category==="lighting"&&o.scope.canEditDeployment&&e.addLightMarker){const X=de.filter(me=>me.deviceId===u.id).length+1;try{await e.addLightMarker({deviceId:u.id,floorId:x,channel:`回路 ${X}`,label:`灯点 ${X}`,x:Number(w.toFixed(4)),y:Number(z.toFixed(4))}),xt(`已为「${u.name}」布置「回路 ${X}」可视化灯点。`),await it(),L()}catch(me){st(me),L()}}}),t.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=ie;r&&(ge.delete(r),await it(),zt(W.find(u=>u.id===r)),L(),t.querySelector('[data-binding-field="networkAddress"]')?.focus())}),t.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const u=W.find(me=>me.id===ie);if(!u)return;const g=new FormData(r.currentTarget),w=String(g.get("gatewayId")??"").trim(),z=String(g.get("networkAddress")??"").trim(),X=String(g.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!w){Ot="请先为本层登记并选择所属上游网关，再保存硬件绑定。",L();return}if(!z){Ot="请填写设备网络地址或通信主题后再保存硬件绑定。",L();return}try{await e.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:w,protocol:String(g.get("protocol")),networkAddress:z,portOrChannel:X,modbusUnitId:String(g.get("protocol")).startsWith("modbus_")&&g.get("modbusUnitId")?Number(g.get("modbusUnitId")):void 0,physicalInstalled:Be?.deviceId===u.id?Be.physicalInstalled:u.physicalInstalled,expectedVersion:ge.get(u.id)?.version??u.version}),ge.delete(u.id),Ot="",Rt?.floorId===x&&(Rt=null),xt(`已保存「${u.name}」硬件绑定与物理复核状态。`),await it(),ie===u.id&&zt(W.find(me=>me.id===u.id)),L()}catch(me){st(me),L()}}),t.querySelector("[data-save-dev-params]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.saveDeviceParams)return;const u=r.currentTarget,g=u.dataset.saveDevParams,w=u.dataset.devCat??"sensor",z=new FormData(u),X=Ne.get(g)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},me={...X};w==="hvac"?(me.coolMinC=Number(z.get("coolMinC")??X.coolMinC??22),me.heatMaxC=Number(z.get("heatMaxC")??X.heatMaxC??26),me.unoccupiedDelayMin=Number(z.get("unoccupiedDelayMin")??X.unoccupiedDelayMin??20),me.minCycleMin=Number(z.get("minCycleMin")??X.minCycleMin??5)):w==="gateway"?(me.heartbeatSec=Number(z.get("heartbeatSec")??X.heartbeatSec??30),me.offlineHoldMin=Number(z.get("offlineHoldMin")??X.offlineHoldMin??120),me.cacheFlushSec=Number(z.get("cacheFlushSec")??X.cacheFlushSec??60)):w==="meter"?(me.pollSec=Number(z.get("pollSec")??X.pollSec??15),me.ctRatio=Number(z.get("ctRatio")??X.ctRatio??1),me.demandWindowMin=Number(z.get("demandWindowMin")??X.demandWindowMin??15)):(me.offDelayMin=Number(z.get("offDelayMin")??X.offDelayMin),me.restoreMin=Number(z.get("restoreMin")??X.restoreMin),me.luxOn=Number(z.get("luxOn")??X.luxOn),me.luxOff=Number(z.get("luxOff")??X.luxOff));try{await e.saveDeviceParams(g,x,me),Rt?.floorId===x&&(Rt=null),xt("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await it(),L()}catch($t){st($t),L()}}),t.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=W.find(u=>u.id===ie);r&&No(r)}),t.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const g=W.find(w=>w.id===r.dataset.fttDev);g&&No(g)})}),t.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void zo(x))}),t.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.floorFtt;u&&zo(u)})}),t.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Rt=null,L()}),t.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>$i())}),t.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!jt)return;const r=W.filter(g=>ja(g)&&(g.category==="lighting"||g.category==="sensor")).map(g=>g.id),u=new Set([...jt.draftMemberIds,...r]);jt.draftMemberIds=Array.from(u),mt="",L()}),t.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertDeviceGroup)return;const u=r.currentTarget,g=u.dataset.saveGroup||void 0,w=new FormData(u),z=String(w.get("gName")??"").trim(),X=w.get("gTrack")??"mesh_auto",me=String(w.get("gType")??"灯光联动组"),$t=Array.from(new Set(w.getAll("gMemberIds").map(gt=>String(gt)).filter(Boolean)));if(!z)return;const St=$t.map(gt=>W.find(ut=>ut.id===gt)).filter(gt=>!!(gt&&gt.category!=="gateway"));if(X==="mesh_auto"&&me.includes("灯")&&!St.some(gt=>gt.category==="lighting")){mt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",L();return}if(St.length===0){mt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",L();return}try{await e.upsertDeviceGroup({id:g,track:X,groupType:me,name:z,floorId:x,includesAdapter:X==="mesh_auto",deviceIds:$t}),Ke(),xt(`${g?"已更新":"已新建"}${X==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${z}」（${$t.length} 台成员）。`),await it(),L()}catch(gt){mt=Vt(gt),L()}}),t.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delGroup,g=Le.find(w=>w.id===u);!u||!g||(Ke(),qt={title:`删除设备分组「${g.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},L())})}),t.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const u=Le.find(w=>w.id===r.dataset.testGroup);if(!u)return;const g=W.filter(w=>u.deviceIds.includes(w.id)&&w.category!=="gateway");g.length&&Wa("group_test",u.id,g.map(w=>w.id),x)})}),t.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>yi()),t.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Pa=[],L()}),t.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!e.syncEdgeGateway||!x){st("当前未选中可同步的楼层或后端同步接口未就绪。"),L();return}const r=je.version,u=je.dirty;try{const g=await e.syncEdgeGateway(x);je=g,Te[x]=g,!u&&g.version===r?xt(`本层已是最新边缘基线 v${g.version}（无新增配置变更），已重新校验网关连通。`):(delete Pe[x],Rt?.floorId===x&&(Rt=null),xt(`已将本层配置下发至边缘网关（基线 v${g.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),L()}catch(g){st(g,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),L()}}),t.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{ln=r.dataset.topoMode??"mesh",L()})}),t.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{Wt=r.dataset.inventoryView==="topology"?"topology":"list",L(),t.querySelector(`[data-inventory-view="${Wt}"]`)?.focus()}});const We=t.querySelector("[data-group-search]");We?.addEventListener("input",()=>{aa=We.value,L(),t.querySelector("[data-group-search]")?.focus()}),t.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{da=r.dataset.selectGroup??null,L(),t.querySelector(`[data-select-group="${CSS.escape(da??"")}"]`)?.focus()}}),t.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{yo="binding",ie=r.dataset.viewBinding??null,He=!0,tt="binding",zt(W.find(u=>u.id===ie)),L()}});async function ft(r,u){const g=[...ee.values()].flat().find(X=>X.id===r);if(!g||!o.scope.allowedFloorIds.includes(g.floorId))return;const w=h,z=m;m=u,Xt(g.floorId),await it(),!(x!==g.floorId||!W.some(X=>X.id===r))&&(ie=r,He=!0,tt="binding",yt={nav:z,label:fn[z].title,scope:w,deviceId:r},zt(g),L(),t.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}t.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{ft(r.dataset.openScopedDevice,"device_list")}}),t.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(h.level!=="floor"){ft(r.dataset.topoJump,"device_marking");return}ie=r.dataset.topoJump??null,He=!0,tt="binding",ot=!1,yt={nav:m,label:fn[m].title},m="device_marking";const u=W.find(g=>g.id===ie);zt(u),L()})}),t.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await Ca(),L(),(t.querySelector("[data-retry-connections]")??t.querySelector("[data-conn-status-filter]"))?.focus()}),t.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{_t=r.currentTarget.dataset.inspectConnection??null,oa="attention",na="",L(),_t&&t.querySelector(`[data-select-topo-conn="${CSS.escape(_t)}"],[data-expand-conn="${CSS.escape(_t)}"]`)?.focus()}),t.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),Mt=!Mt,Tt=null,L()}),t.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const g=r.dataset.toggleConnRowMenu??null;Tt=Tt===g?null:g,Mt=!1,L()})}),t.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{_t=r.dataset.selectTopoConn??null,L()})}),t.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.connJumpDev??null,g=r.dataset.connJumpFloor??"",w=h;g&&Xt(g),ie=u,He=!0,tt="binding",yt={nav:"connections",label:"系统接入",scope:w},m="device_list",await it(),zt(W.find(z=>z.id===u)),L()})}),t.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Mt=!1,Ke(),qt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:ke}},L()}),t.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{rn=r.dataset.connView??"list",L()})}),t.querySelector("[data-conn-search]")?.addEventListener("input",r=>{na=r.currentTarget.value,L();const u=t.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(na.length,na.length))}),t.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{oa=r.currentTarget.value??"all",L()}),t.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const u=r.currentTarget.value,g=t.querySelector("[data-save-conn]"),w=new FormData(g);za={projectId:u,buildingId:"",floorId:"",name:String(w.get("cName")??""),protocol:String(w.get("cProto")??"bacnet_ip"),endpoint:String(w.get("cEndpoint")??"")},L(),t.querySelector("[data-conn-project]")?.focus()}),t.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const u=r.currentTarget.value,g=t.querySelector('[data-save-conn] select[name="cFloor"]');if(!g)return;if(!u){g.disabled=!0,g.innerHTML='<option value="">全项目不限楼层</option>';return}g.disabled=!1;const w=Qt(u);g.innerHTML=`<option value="">整栋 / 不限楼层</option>${w.map(z=>`<option value="${s(z.id)}">${s(z.name)}</option>`).join("")}`}),t.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertConnection)return;const u=r.currentTarget,g=u.dataset.saveConn||void 0,w=new FormData(u),z=String(w.get("cName")??"").trim(),X=String(w.get("cProto")??"bacnet_ip"),me=String(w.get("cEndpoint")??"").trim(),$t=String(w.get("cBuilding")??"").trim(),St=String(w.get("cFloor")??"").trim(),gt=le.find(ut=>ut.id===g)?.projectId??String(w.get("cProject")??za?.projectId??"");if(za={projectId:gt,name:z,buildingId:$t,floorId:St,protocol:X,endpoint:me},!z||!me||!A.projects.some(ut=>ut.id===gt)||$t&&!A.buildings.some(ut=>ut.id===$t&&ut.projectId===gt)||St&&!A.floors.some(ut=>ut.id===St&&ut.buildingId===$t)){mt="请选择有效的项目和服务范围。",L();return}try{const ut=await e.upsertConnection({id:g,projectId:gt,buildingId:$t,floorId:St,name:z,protocol:X,endpoint:me});Ke(),Ot="";const Pt=Xa([ut],h,o.scope).length>0;if(at=`已保存通道「${z}」。${eo[ut.status]?.label??""}`,Pt)na="",oa="all",_t=ut.id;else{const Ht=[A.projects.find(ba=>ba.id===ut.projectId)?.name,A.buildings.find(ba=>ba.id===ut.buildingId)?.name,A.floors.find(ba=>ba.id===ut.floorId)?.name].filter(Boolean).join(" / ");at+=` · 归属 ${Ht}，超出当前查看范围。`}await Ca(),L(),Pt&&t.querySelector(`[data-expand-conn="${CSS.escape(ut.id)}"],[data-select-topo-conn="${CSS.escape(ut.id)}"]`)?.focus()}catch(ut){mt=Vt(ut),L(),t.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),t.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delConn,g=le.find(w=>w.id===u);!u||!g||(Ke(),Tt=null,qt={title:`删除接入通道「${g.name}」`,body:`删除后将停止对端点 ${g.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},L())})}),t.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.expandConn??null;_t=_t===u?null:u,L()})}),t.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=le.find(g=>g.id===r.dataset.pingConn);u&&Wa("connection_probe",u.id,[],u.floorId||void 0)})}),t.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.endpointVal??"",g=r.dataset.copyEndpoint??null;Tt=null;try{await navigator.clipboard.writeText(u),dn=g,at=`已复制接入端点：${u}`,L(),window.setTimeout(()=>{dn=null,L()},1600)}catch{}})}),t.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{jn=r.dataset.accFilter??"all",L()})}),t.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleDeferFloor,g=r.dataset.deferNext==="1";if(!(!u||!e.toggleFloorDeferred))try{const w=await e.toggleFloorDeferred(u,g);Me=new Set(w);const z=A.floors.find(X=>X.id===u)?.name??u;at=g?`已将「${z}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${z}」恢复纳入本期交付范围。`,L()}catch(w){st(w),L()}})}),t.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.openSnapshot,g=O.find(z=>z.id===u);if(!u||!g)return;Ke();const w=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(u).catch(()=>null):null;if(w)Ct={batch:g,meta:w};else{const z=A.floors.find(X=>X.id===g.floorId)?.name??g.floorId;Ct={batch:g,meta:{batchId:g.id,floorId:g.floorId,floorName:z,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}L()})}),t.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.signOffDeliveryBatch||!o.scope.canReceiveDelivery)return;const u=r.currentTarget,g=u.dataset.signOffDelivery,w=new FormData(u),z=String(w.get("signRecipient")??"").trim(),X=String(w.get("signNote")??"").trim();if(!z){mt="请填写接收方签收人姓名与部门后再确认签收。",L();return}try{const me=Ct?.meta;if(!me||me.batchId!==g||!me.configSignature||!Ct||!on(sa(),Ct.batch,me).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const $t=await e.signOffDeliveryBatch(g,z,X,me.configSignature);await ea();const St=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(g).catch(()=>null):null;St&&(Ct={batch:$t,meta:St}),mt="",xt(`交付基线 ${$t.versionTag} 已由「${z}」正式签收交付（状态：已交付）。`),L()}catch(me){mt=Vt(me),L()}}),t.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Ua=!Ua,mt="",L(),Ua&&t.querySelector("[data-reject-reason-input]")?.focus()}),t.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Ua=!1,pn="",mt="",L()}),t.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{pn=r.currentTarget.value}),t.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.rejectDeliveryBatch||!o.scope.canReceiveDelivery)return;const u=r.currentTarget,g=u.dataset.confirmRejectDelivery,w=String(new FormData(u).get("rejectReason")??"").trim();if(pn=w,!w){mt="请填写具体退回整改原因后再确认退回。",L(),t.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!Ct||Ct.batch.id!==g||Ct.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const z=Ct.batch,X=Ct.meta?.configSignature;if(!X)throw new Error("缺少冻结版本，请刷新交付记录。");const me=await e.rejectDeliveryBatch(g,w,X);if(me.id!==z.id||me.floorId!==z.floorId||me.projectId!==z.projectId||me.versionTag!==z.versionTag||me.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(Ct?.batch.id!==g||!u.isConnected)return;await ea(),Ke(),xt(`基线 ${me.versionTag} 已退回整改（原因：${w}）。`),L()}catch(z){mt=Vt(z),L()}}),t.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Ct&&Si(Ct.batch,Ct.meta)}),t.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{xa=r.dataset.progressView==="history"?"history":"checks",L(),t.querySelector(`[data-progress-view="${xa}"]`)?.focus({preventScroll:!0})}),t.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.matrixFloor,g=r.dataset.matrixNav??"device_marking",w=r.dataset.matrixOffline==="1",z=h;m=g,u&&Xt(u),yt={nav:"acceptance",label:"配置进度",scope:z,deviceId:r.dataset.matrixDevice,floorId:u},ie=r.dataset.matrixDevice||null,He=!!ie,ie&&(tt="binding"),g==="project_config"&&(F=u?"floor":"overview"),g==="device_list"&&w&&(Et="offline"),await it(),L()})}),t.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async r=>{if(!e.saveDeliveryStageSnapshot)return;const u=r.currentTarget.dataset.submitStageSnapshot||Cn;if(!u)return;const g=t.querySelector("[data-confirm-freeze]"),w=g?String(new FormData(g).get("freezeNote")??"").trim():"";try{const z=await e.saveDeliveryStageSnapshot(u,w||"阶段性施工留档");Ke(),Ot="",at=`已保存阶段留档 ${z.versionTag}（已核验 ${z.verifiedCount}/${z.deviceCount} 台，状态：阶段留档）。`,await ea(),await it(),L()}catch(z){mt=Vt(z),L()}}),t.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,g=u.dataset.confirmFreeze||Cn||x;if(!g)return;const w=new FormData(u),z=String(w.get("freezeNote")??"").trim();try{const X=pe[g];if(!X||!sn(sa(),g).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const me=await e.freezeDeliveryBatch(g,z||"全层自检通过，正式交付冻结",X);Ke(),xt(`已生成正式交付冻结基线 ${me.versionTag}（核验 ${me.verifiedCount}/${me.deviceCount}），可在下方记录中执行「去签收」。`),await ea(),await it(),L()}catch(X){mt=Vt(X),L()}})}return await Dt(),Ye&&(Ot="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",L()),()=>{te+=1,Ln+=1,mo+=1,document.removeEventListener("keydown",vo),document.removeEventListener("click",_n),K=xo(),Mn?.(),i.destroy()}}const Dl=new Set(["lighting","hvac","alarm_rules"]),Fs={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Hn=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Al(t){const e=new Set;for(const a of t.actions)a.command.startsWith("lighting")?e.add("照明"):a.command.startsWith("hvac")?e.add("暖通"):e.add("综合");return Array.from(e)}function Ll(t,e,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Cs(t,e){return t?e.startsWith("lighting.")&&t.category!=="lighting"?{ok:!1,error:`设备「${t.name}」不支持照明指令（${e}）。`}:e.startsWith("hvac.")&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」不支持暖通空调指令（${e}）。`}:t.category!=="lighting"&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function vi(t){return t?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:t?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Zn(t){const a=vi(t)[0];return{deviceId:t?.id??"",command:a.value,targetValue:a.defaultVal}}function _l(t){return t.receipts.length?t.receipts.some(e=>e.status==="timeout"||e.status==="failed"||e.status==="rejected")?"timeout":t.receipts.every(e=>e.status==="verified_success")?"verified":"pending":"pending"}function ql(t,e){const a=e.trim();if(t==="lighting.power"){const n=a.toLowerCase();return n==="true"?{ok:!0,value:!0}:n==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(t==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const n=Number(a);return Number.isFinite(n)?n<0||n>100?{ok:!1,error:`照明调光目标值 ${n} 超出允许范围（0–100%）。`}:{ok:!0,value:n}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(t==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const n=Number(a);return Number.isFinite(n)?n<16||n>32?{ok:!1,error:`空调设定温度 ${n}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:n}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${t} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${t} 的目标值「${a}」无效。`}}function Ol(t,e){const a=t.floors.find(i=>i.id===e);if(!a)return e;const o=t.buildings.find(i=>i.id===a.buildingId);return[(o?t.projects.find(i=>i.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function gi(t,e){const a=t.floors.find(n=>n.id===e);return a?t.buildings.find(n=>n.id===a.buildingId)?.projectId??"":""}function Ds(t,e){if(e.level==="floor"&&t.floors.some(i=>i.id===e.floorId)){const i=t.floors.find(c=>c.id===e.floorId),l=t.buildings.find(c=>c.id===i.buildingId);return{projectId:l?.projectId??"",scopeFloorIds:[i.id],defaultCreateFloorId:i.id,scopeLabel:[l?.name,i.name].filter(Boolean).join(" ")||i.name}}if(e.level==="building"&&t.buildings.some(i=>i.id===e.buildingId)){const i=t.buildings.find(d=>d.id===e.buildingId),l=t.floors.filter(d=>d.buildingId===i.id).map(d=>d.id);return{projectId:i.projectId,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:i.name}}if(e.level==="project"&&t.projects.some(i=>i.id===e.projectId)){const i=t.projects.find(c=>c.id===e.projectId),l=new Set(t.buildings.filter(c=>c.projectId===i.id).map(c=>c.id)),d=t.floors.filter(c=>l.has(c.buildingId)).map(c=>c.id);return{projectId:i.id,scopeFloorIds:d,defaultCreateFloorId:d[0]??"",scopeLabel:i.name}}const a=t.floors.map(i=>i.id),o=a[0]??"";return{projectId:o?gi(t,o):t.projects[0]?.id??"",scopeFloorIds:a,defaultCreateFloorId:o,scopeLabel:t.projects.length>1?`全部项目（${t.projects.length}）`:t.projects[0]?.name??"当前范围"}}const Gn={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Ml(t,e,a){let o=En(),n=!1,i="";const l=await e.getSpatialTree(),d=Ma(l,a.scope);let c=Ds(d,o),p=c.projectId,v=c.scopeFloorIds,b=c.defaultCreateFloorId,k=c.scopeLabel,m=[],F=Gn,h=[];const I=new Map;let f=[],S=0,j=!1,V=!1,A="",W="manual",ee="balanced",ae="all",U=null,de="",se=!1,he="",je="",Te=!1,Ne=!1,Le="all",Ie=null,le="",C="";const O=e.mode==="demo",J=new Set,pe=new Map;let De=0,Pe="",Me=O?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const G=O?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],te=O?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let Z=[];function R(){return b?I.get(b)??[]:[]}function N(){return O?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${F.calendar.workdayStart} – ${F.calendar.workdayEnd}（节假日跳过）`,scope:`${k} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${k} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${F.calendar.nightGuardStart} – 次日 ${F.calendar.nightGuardEnd}`,scope:`${k} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let re=[];function Ee(Ye,ke){if(!Ye.batchId||Ye.floorId!==ke.floorId)throw new Error("场景回执范围不一致。");const Ce=[...ke.actions];for(const P of Ye.receipts){const Q=Ce.findIndex(ye=>ye.deviceId===P.deviceId&&ye.command===P.command&&ye.targetValue===P.targetValue);if(Q<0)throw new Error("场景回执的设备、指令或目标值不一致。");Ce.splice(Q,1)}const x=_l(Ye);return Ce.length&&x==="verified"?"pending":x}async function Ge(){const Ye=++S,ke=[...v],Ce=p;V=!0,f.forEach(ne=>ne()),f=[];let x=!1;const[P,Q,ye]=await Promise.all([Promise.allSettled(ke.map(ne=>e.listScenes(ne))),Ce?e.getRuntimeSettings(Ce).catch(()=>(x=!0,Gn)):Promise.resolve(Gn),Promise.allSettled(ke.map(ne=>e.getFloorDevices(ne)))]);if(j||Ye!==S)return;J.clear();const ve=[];Ce&&(Q.projectId!==Ce||Q.rules.some(ne=>ne.projectId!==Ce))&&(x=!0),De=P.filter(ne=>ne.status==="rejected").length,x&&ve.push("项目策略读取失败");const _e=new Map;P.forEach((ne,M)=>{const y=ke[M];ne.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ye[M]?.status==="rejected"&&De++,ne.status==="rejected"&&ve.push(`${d.floors.find(Y=>Y.id===y)?.name??y} 场景读取失败`);const _=ye[M],T=new Set(Do(_?.status==="fulfilled"?_.value:[],y,a.scope).map(Y=>Y.id));if(ne.status==="fulfilled")for(const Y of ne.value)Y.floorId!==y||a.scope.allowedZoneIds?.length&&!Y.actions.every(ce=>T.has(ce.deviceId))||_e.has(Y.id)||_e.set(Y.id,Y)}),m=Array.from(_e.values()),F=x?Gn:Q,A=x?"":Ce,I.clear();const $=[];ke.forEach((ne,M)=>{const y=ye[M];y?.status!=="fulfilled"&&(J.add(ne),ve.push(`${d.floors.find(T=>T.id===ne)?.name??ne} 设备读取失败`));const _=y?.status==="fulfilled"?Do(y.value,ne,a.scope):[];I.set(ne,_),$.push(..._)}),h=$,Pe=ve.join("；"),(!b||!ke.includes(b))&&(b=ke[0]??"");const B=R();Z=[Zn(B[0])],re=N(),V=!1;for(const ne of ke){const M=e.subscribeFloorEvents(ne,async y=>{if(j||Ye!==S||y.type!=="control.receipt.updated")return;const _=pe.get(y.batchId);if(!_||_.scene.floorId!==ne)return;const T=++_.revision;try{const Y=await e.getControlBatch(y.batchId);if(j||Ye!==S||T!==_.revision)return;if(Y.batchId!==y.batchId)throw new Error("返回的回执批次不一致。");const ce=Ee(Y,_.scene),$e=G.find(Ve=>Ve.batchId===y.batchId);$e&&($e.status=ce),U?.batchId===y.batchId&&(U=Y)}catch(Y){if(j||Ye!==S||T!==_.revision)return;C=Y instanceof Error?Y.message:"回执读取失败。"}Fe()});f.push(M)}}await Ge();function Fe(){const Ye=de.trim().toLowerCase(),ke=Ye?m.filter(y=>`${y.name} ${y.description}`.toLowerCase().includes(Ye)):m,Ce=F.rules.filter(y=>Dl.has(y.category)),x=ae==="all"?Ce:ae==="cbm"?[]:Ce.filter(y=>y.category===ae),P=ae==="all"||ae==="cbm",Q=Le==="issues"?G.filter(y=>y.status!=="verified"):G,ye=Hn.find(y=>y.id===ee)??Hn[1],ve=a.scope.canControlDevices,_e=a.scope.canEditScenes,$=a.scope.canEditSettings,B=a.scope.activeOverrides.find(y=>y.module==="settings"&&y.status==="active");In(t,"scenes",{scrollContext:[W,o],body:`
          <div class="pacom-workspace-tools">
            ${io({placement:"content",tree:d,session:a,scope:o,isOpen:n,searchKeyword:i})}
            <div class="pacom-workspace-actions">
              ${W==="rules"?$?B?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${O?`<button type="button" class="pacom-badge ${Me.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${Me.length>0?`人工覆盖中：${Me.length} 台 ${xe("chevron-down",12)}`:`全部自动托管 ${xe("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Ne?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${G.length}）</button>
              ${W==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${_e?"":"disabled"}>${se?"收起表单":"+ 新建场景"}</button>`:W==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Te?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${Me.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${xe("x",16)}</button>
              </div>
              ${Me.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':Me.map(y=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${s(y.name)}</div>
                            <div class="pacom-row-sub">${s(y.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${s(y.id)}" ${ve?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${Me.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${ve?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${W==="manual"}" data-scene-tab="manual">快捷场景${De===0?`（${m.length}）`:De<v.length?`（已读 ${m.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${W==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${W==="rules"}" data-scene-tab="rules">条件联动（${Ce.length+te.length}）</button>
          </nav>

        ${Ne?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${xe("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${Le==="all"}" data-log-filter="all">全部（${G.length}）</button>
                  <button class="pacom-tab" aria-selected="${Le==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${Q.length} 条</span>
              </div>
              ${!O&&!Q.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${Q.map(y=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${s(y.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${s(y.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${s(y.action)} ｜ ${s(y.at)}</span>
                      </div>
                      <span class="pacom-badge ${y.status==="verified"?"pacom-badge--online":y.status==="pending"?"pacom-badge--accent":y.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${y.status==="verified"?"回读确认":y.status==="pending"?"等待回读":y.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${s(le)}</span></div>`:""}
          ${Pe?`<div class="pacom-alert-banner" role="status">${s(Pe)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${C?`<div class="pacom-alert-banner">${s(C)}</div>`:""}

          ${W==="manual"?`
              ${U?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${s(U.batchId)}</span>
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
                            ${U.receipts.map(y=>`
                                <tr>
                                  <td><code style="font-size:12px;">${s(y.deviceId)}</code></td>
                                  <td>${s(y.command)}</td>
                                  <td>${s(String(y.targetValue))}${y.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${s(y.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${y.status==="verified_success"?"pacom-badge--online":y.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${s(y.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${se?(()=>{const y=R();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${v.length>1?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${V?"disabled":""}>
                                ${v.map(_=>`<option value="${s(_)}" ${_===b?"selected":""}>${s(Ol(d,_))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${s(he)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${s(je)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${Z.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${V||y.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${y.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':Z.map((_,T)=>{const Y=y.find($e=>$e.id===_.deviceId)??y[0],ce=vi(Y);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${T}" data-draft-dev="${T}" aria-label="目标设备" ${V?"disabled":""}>
                                ${y.map($e=>`<option value="${s($e.id)}" ${$e.id===_.deviceId?"selected":""}>${s($e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${T}" data-draft-cmd="${T}" aria-label="执行指令" ${V?"disabled":""}>
                                ${ce.map($e=>`<option value="${$e.value}" ${_.command===$e.value?"selected":""}>${s($e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${T}" data-draft-val="${T}" value="${s(_.targetValue)}" placeholder="目标值" aria-label="目标值" ${V?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${T}" ${Z.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!_e||V||!b||y.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${s(de)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${De?"已读取的场景":`共 ${ke.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ke.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${De?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ke.map(y=>{const _=Al(y),T=y.actions.slice(0,3).map(Y=>{const ce=h.find(Ve=>Ve.id===Y.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Y.deviceId,$e=Y.command==="lighting.dimming"?`亮度 ${Y.targetValue}%`:Y.command==="hvac.setpoint"?`设温 ${Y.targetValue}°C`:Y.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${s(ce)} → ${s($e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${s(y.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${_.map(Y=>`<span class="pacom-badge pacom-badge--accent">${s(Y)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${y.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${s(y.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${T}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${s(y.lastExecutedAt?y.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${s(y.id)}" ${ve?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:W==="schedule_oss"?O?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ye.title}</div>
                    <span class="pacom-kpi-delta">${ye.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ye.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ye.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${Me.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Hn.map(y=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${ee===y.id}" data-oss-mode="${y.id}" ${ve?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${y.title}</strong>
                          <span class="pacom-badge ${ee===y.id?"pacom-badge--online":"pacom-badge--neutral"}">${ee===y.id?"当前生效":y.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${y.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${y.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${s(k)} 自动排程时间表</h2>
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
                          ${re.map(y=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${s(y.name)}</span>
                                    ${y.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${s(y.windowLabel)}</div>
                                </td>
                                <td>${Ll(y.startHour,y.endHour,y.enabled)}</td>
                                <td><span class="pacom-row-sub">${s(y.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${y.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${y.enabled}"
                                      aria-label="切换排程 ${s(y.name)}"
                                      data-toggle-schedule="${s(y.id)}"
                                      ${ve?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(y=>{const _=y==="all"?"全部":Fs[y]??y,T=y==="all"?Ce.length+te.length:y==="cbm"?te.length:Ce.filter(Y=>Y.category===y).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${ae===y}" data-rule-cat="${y}">
                              <span>${_}</span><span class="pacom-count-num">${T}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${x.map(y=>{const _=Ie===y.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${s(Fs[y.category]??y.category)}</span>
                                  <span>${s(y.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${y.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${s(y.summary)} ｜ 范围：${s(y.scopeLabel)} ｜ 回执：${s(y.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${s(y.id)}">${_?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${y.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${y.enabled?"true":"false"}"
                                  aria-label="切换 ${s(y.name)}"
                                  data-toggle-strategy-rule="${s(y.id)}"
                                  data-rule-ver="${y.version}"
                                  data-rule-next="${!y.enabled}"
                                  ${$?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${_?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${O?`<div><strong>IF 触发条件：</strong>${y.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":y.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${s(y.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${s(y.scopeLabel)} ｜ 当前版本：v${y.version} ｜ 最近同步：${s(y.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${P?te.map(y=>{const _=Math.min(100,Math.round(y.runtimeHours/y.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${s(y.name)}</span>
                                      <span class="pacom-badge ${_>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${y.runtimeHours} / ${y.thresholdHours} h（${_}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${_}%; background:${_>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${s(y.equipment)} ｜ 上次重置：${s(y.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${y.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${y.enabled}" data-toggle-cbm="${s(y.id)}" aria-label="切换 ${s(y.name)}" ${$?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),lo(t,{onToggle:()=>{n=!n,Fe(),n&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:y=>{i=y,Fe();const _=t.querySelector("[data-global-space-search]");_&&(_.focus(),_.setSelectionRange(y.length,y.length))},onPick:y=>{o=y,n=!1,c=Ds(d,y),p=c.projectId,v=c.scopeFloorIds,b=c.defaultCreateFloorId,k=c.scopeLabel,U=null,O||(G.length=0),pe.clear(),Pe="",le="",C="",V=!0,Fe(),Ge().then(()=>Fe())}}),t.querySelectorAll("[data-scene-tab]").forEach(y=>{y.addEventListener("click",()=>{W=y.dataset.sceneTab??"manual",le="",Fe()})}),t.querySelectorAll("[data-toggle-overrides]").forEach(y=>{y.addEventListener("click",()=>{Te=!Te,Fe()})}),t.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{ve&&(Me=[],le="已释放全部人工覆盖设备，自动节能策略已恢复托管。",Fe())}),t.querySelectorAll("[data-release-one]").forEach(y=>{y.addEventListener("click",()=>{if(!ve)return;const _=y.dataset.releaseOne;Me=Me.filter(T=>T.id!==_),le="已恢复该设备的自动策略托管。",Fe()})}),t.querySelectorAll("[data-toggle-cmdlog]").forEach(y=>{y.addEventListener("click",()=>{Ne=!Ne,Fe()})}),t.querySelectorAll("[data-log-filter]").forEach(y=>{y.addEventListener("click",()=>{Le=y.dataset.logFilter??"all",Fe()})}),t.querySelector("[data-close-batch]")?.addEventListener("click",()=>{U=null,Fe()}),t.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),t.querySelectorAll("[data-oss-mode]").forEach(y=>{y.addEventListener("click",()=>{if(!ve)return;const _=y.dataset.ossMode;if(!_)return;ee=_;const T=Hn.find(Y=>Y.id===_);le=`已切换至「${T?.title??_}」模式（明日预测启动 ${T?.predictedStart??""}）。`,Fe()})}),t.querySelectorAll("[data-toggle-schedule]").forEach(y=>{y.addEventListener("click",()=>{if(!ve)return;const _=y.dataset.toggleSchedule,T=re.find(Y=>Y.id===_);T&&(T.enabled=!T.enabled,le=`排程「${T.name}」已${T.enabled?"恢复启用":"临时暂停"}。`,Fe())})}),t.querySelectorAll("[data-rule-cat]").forEach(y=>{y.addEventListener("click",()=>{ae=y.dataset.ruleCat??"all",Fe()})}),t.querySelectorAll("[data-expand-rule]").forEach(y=>{y.addEventListener("click",()=>{const _=y.dataset.expandRule??null;Ie=Ie===_?null:_,Fe()})}),t.querySelectorAll("[data-toggle-cbm]").forEach(y=>{y.addEventListener("click",()=>{if(!$)return;const _=te.find(T=>T.id===y.dataset.toggleCbm);_&&(_.enabled=!_.enabled,le=`工时维保规则「${_.name}」已${_.enabled?"启用":"停用"}。`,Fe())})}),t.querySelectorAll("[data-toggle-strategy-rule]").forEach(y=>{y.addEventListener("click",async()=>{const _=p,T=S,Y=y.dataset.toggleStrategyRule,ce=F.rules.find($e=>$e.id===Y&&$e.projectId===_);if(!(!$||!ce||V||A!==_||o.level==="all-projects"&&d.projects.length!==1)){C="";try{if(await e.toggleRuntimeRule(ce.id,y.dataset.ruleNext==="true",ce.version),j||T!==S)return;const $e=await e.getRuntimeSettings(_);if(j||T!==S)return;if($e.projectId!==_||$e.rules.some(Ve=>Ve.projectId!==_))throw new Error("返回的规则范围与当前项目不一致。");F=$e,le="条件联动规则已更新。"}catch($e){if(j||T!==S)return;C=$e instanceof Error?$e.message:String($e)}Fe()}})}),t.querySelectorAll("[data-toggle-create]").forEach(y=>{y.addEventListener("click",()=>{!_e&&!se||(se=!se,Fe())})}),t.querySelector("[data-create-floor]")?.addEventListener("change",y=>{const _=y.currentTarget.value;if(v.includes(_)){b=_;const T=R();Z=[Zn(T[0])],C="",Fe()}});const ne=t.querySelector('[data-role="new-scene-form"]');ne?.querySelector('input[name="name"]')?.addEventListener("input",y=>{he=y.currentTarget.value}),ne?.querySelector('input[name="description"]')?.addEventListener("input",y=>{je=y.currentTarget.value}),t.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!_e||V)return;const y=R();Z.push(Zn(y[0])),Fe()}),t.querySelectorAll("[data-del-draft-action]").forEach(y=>{y.addEventListener("click",()=>{if(!_e)return;const _=Number(y.dataset.delDraftAction);Z.length>1&&(Z.splice(_,1),Fe())})}),t.querySelectorAll("[data-draft-dev]").forEach(y=>{y.addEventListener("change",()=>{if(!_e)return;const _=Z[Number(y.dataset.draftDev)];if(!_)return;_.deviceId=y.value;const T=R().find(Y=>Y.id===y.value);if(T&&!Cs(T,_.command).ok){const Y=Zn(T);_.command=Y.command,_.targetValue=Y.targetValue}Fe()})}),t.querySelectorAll("[data-draft-cmd]").forEach(y=>{y.addEventListener("change",()=>{if(!_e)return;const _=Z[Number(y.dataset.draftCmd)];_&&(_.command=y.value)})}),t.querySelectorAll("[data-draft-val]").forEach(y=>{y.addEventListener("change",()=>{if(!_e)return;const _=Z[Number(y.dataset.draftVal)];_&&(_.targetValue=y.value)})}),t.querySelector("[data-scene-search]")?.addEventListener("input",y=>{const _=y.currentTarget,T=_.selectionStart??_.value.length;de=_.value,Fe();const Y=t.querySelector("[data-scene-search]");Y&&(Y.focus(),Y.setSelectionRange(T,T))}),t.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ge().then(Fe)),t.querySelectorAll("[data-exec-scene]").forEach(y=>{y.addEventListener("click",async()=>{if(!ve)return;C="";const _=m.find(Y=>Y.id===y.dataset.execScene),T=S;try{if(!_||V||J.has(_.floorId)||y.disabled)return;y.disabled=!0;const Y=await e.executeScene(_.id);if(j||T!==S)return;const ce=Ee(Y,_);pe.set(Y.batchId,{scene:_,revision:0}),U=Y,_.lastExecutedAt=Y.createdAt,G.unshift({id:`cmd-${Date.now()}`,batchId:U.batchId,at:"刚刚",source:"快捷场景",device:_?.name??"快捷场景",action:`${U.receipts.length} 台设备联动下发`,status:ce}),Fe()}catch(Y){if(j||T!==S)return;C=Y instanceof Error?Y.message:String(Y),Fe()}})}),t.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async y=>{if(y.preventDefault(),!_e||V)return;const _=new FormData(y.currentTarget);he=String(_.get("name")??he),je=String(_.get("description")??je),C="";const T=b,Y=T?gi(d,T):"";if(!Y||!T||!v.includes(T)){C="当前无可用的已授权项目或楼层，无法创建场景。",Fe();return}const ce=R(),$e=[];for(let Ve=0;Ve<Z.length;Ve++){const He=Z[Ve];if(!He.deviceId){C=`第 ${Ve+1} 条动作未选择有效目标设备。`,Fe();return}const tt=ce.find(ge=>ge.id===He.deviceId);if(!tt||tt.floorId&&tt.floorId!==T){C=`第 ${Ve+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,Fe();return}const ie=Cs(tt,He.command);if(!ie.ok){C=`第 ${Ve+1} 条动作指令与设备能力不匹配：${ie.error}`,Fe();return}const Be=ql(He.command,He.targetValue);if(!Be.ok){C=`第 ${Ve+1} 条动作参数无效：${Be.error}`,Fe();return}$e.push({deviceId:He.deviceId,command:He.command,targetValue:Be.value})}try{await e.createScene({projectId:Y,floorId:T,name:he,description:je,actions:$e}),he="",je="",await Ge(),se=!1,le=`快捷场景已保存（共绑定 ${$e.length} 条联动动作）。`,Fe()}catch(Ve){C=Ve instanceof Error?Ve.message:String(Ve),Fe()}})}Fe();const rt=()=>{j||(j=!0,S+=1,f.forEach(Ye=>Ye()),f=[])};return window.addEventListener("hashchange",rt,{once:!0}),rt}const As={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function gn(t,e){return t.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':t.map(a=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${s(a.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${a.version}</span>
            <span class="pacom-badge pacom-badge--accent">${s(a.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${s(a.summary)} ｜ 回执：${s(a.receiptSummary??"暂无回执")}</span>
        </div>
        <div class="pacom-setting-control">
          <span class="pacom-row-sub">${a.enabled?"已启用":"已停用"}</span>
          <button
            type="button"
            class="pacom-switch"
            role="switch"
            aria-checked="${a.enabled?"true":"false"}"
            aria-label="切换 ${s(a.name)}"
            data-toggle-rule="${s(a.id)}"
            data-rule-ver="${a.version}"
            data-rule-next="${!a.enabled}"
            ${e?"":"disabled"}
          >
            <span class="pacom-switch-thumb"></span>
          </button>
        </div>
      </div>`).join("")}async function Rl(t,e,a){let o="calendar",n=En(),i=!1,l="";const d=Ma(await e.getSpatialTree(),a.scope);function c(le){return le.level!=="all-projects"&&d.projects.some(C=>C.id===le.projectId)?le.projectId:d.projects[0]?.id??""}function p(le=""){return{projectId:le,calendar:{projectId:le,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function v(le){const C=d.projects.find(Me=>Me.id===le)?.name??"当前项目",J=d.buildings.filter(Me=>Me.projectId===le)[0],pe=J?d.floors.find(Me=>Me.buildingId===J.id):void 0,De=J?`${C} / ${J.name}`:C,Pe=J&&pe?`${J.name} ${pe.name}`:De;return[{id:"nr-1",groupName:"暖通运维组",scope:De,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Pe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${C}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let b=c(n),k="",m=0,F=!1,h="",I=p(""),f=I.calendar.workdayStart,S=I.calendar.workdayEnd,j=!0,V=[];const A=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let W="flat";const ee=e.mode!=="demo",ae={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},U={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},de={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},se={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let he=v(b),je="",Te="";async function Ne(le,C=!0){const O=++m;if(b=le,k="",F=!!le,h="",V=[],je="",Te="",he=v(le),!le){I=p(""),f=I.calendar.workdayStart,S=I.calendar.workdayEnd,F=!1,Ie();return}C&&Ie();try{const J=await e.getRuntimeSettings(le);if(O!==m||b!==le)return;I={...J,projectId:le,calendar:{...J.calendar,projectId:le}},k=le,f=I.calendar.workdayStart,S=I.calendar.workdayEnd,F=!1,Ie()}catch(J){if(O!==m||b!==le)return;const pe=la(J);k="",I=p(""),F=!1,h=pe.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${pe.detail}`,Ie()}}function Le(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(C=>{const O=As[C];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===C}" data-stab="${C}">
                  ${xe(O.icon,16)}
                  <span>${O.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Ie(){const le=!!b&&!F&&!h&&k===b&&I.projectId===b,C=a.scope.canEditSettings&&le,O=a.scope.activeOverrides.find(G=>G.module==="settings"&&G.status==="active"),J=d.projects.find(G=>G.id===b)?.name??"当前项目",pe=le?I.rules.filter(G=>G.category==="weather_area"):[],De=le?I.rules.filter(G=>G.category==="metering_carbon"):[],Pe=le?I.rules.filter(G=>G.category==="templates"):[],Me=As[o];In(t,"settings",{scrollContext:[o,b,n],menu:Le(),status:F?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?O?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Me.label}</h2>
                <p class="pacom-unified-subtitle">${Me.subtitle}</p>
              </div>
              ${io({placement:"content",tree:d,session:a,scope:n,maxGranularity:"project",isOpen:i,searchKeyword:l})}
              ${O?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${O.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${s(O.approvedBy)} ｜ 到期自动收回：${s(O.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${s(O.reason)}</span>
                      </div>
                    </div>`:""}
              ${je?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${s(je)}</span></div>`:""}
              ${h?`<div class="pacom-alert-banner">${s(h)}</div>`:""}
              ${Te?`<div class="pacom-alert-banner">${s(Te)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${le?`版本 v${I.calendar.version}`:F?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${s(f)}" aria-label="工作日上班时间" ${C?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${s(S)}" aria-label="工作日下班时间" ${C?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${s(I.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${s(I.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ee?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${j?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${j}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${C?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${le?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${C?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ee?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${A.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${A.map(G=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${s(G.date)}</span><span class="pacom-badge pacom-badge--accent">${s(G.mode)}</span></span>
                              <span class="pacom-setting-desc">${s(G.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${s(G.id)}" ${C?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${C?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${C?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${C?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${C?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${V.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${V.length} 条</span>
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
                                ${V.map(G=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${s(G.ruleName)}</div>
                                        ${G.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${s(G.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${s(G.beforeWindow)}</td>
                                      <td><strong>${s(G.afterWindow)}</strong></td>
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
                      </section>`:""}`:ee?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?gn([...pe,...De],C):o==="guardrails"?gn(Pe,C):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!C||ee?"disabled":""}>
                              <option value="regional_station" ${ae.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ae.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${s(J)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${s(ae.billingArea)}" aria-label="计费面积" ${C?"":"disabled"} />
                          </div>
                        </div>
                        ${gn(pe,C)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${W==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${W==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${W==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${s(ae.tariffYuan)}" aria-label="综合电价" ${C?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${s(ae.tariffPeak)}" aria-label="峰段电价" ${C?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${s(ae.tariffFlat)}" aria-label="平段电价" ${C?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${s(ae.tariffValley)}" aria-label="谷段电价" ${C?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${C?"":"disabled"}>
                              <option value="0.5271" ${ae.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ae.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${gn(De,C)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ee?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!C||ee?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${s(U.minTemp)}" aria-label="最低设定温度" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${s(U.maxTemp)}" aria-label="最高设定温度" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${C?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${s(U.readbackTimeoutSec)}" aria-label="回读超时阈值" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ee?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!C||ee?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${gn(Pe,C)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${s(se.dailyDigestTime)}" aria-label="每日简报发送时间" ${C?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${se.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${C?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${se.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${C?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${s(de.delayMin)}" aria-label="自动派单延迟分钟数" ${C?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${de.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${C?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${C?"":"disabled"}>
                                <option value="暖通运维组" ${de.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${de.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${de.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${de.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${C?"":"disabled"}>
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
                                ${he.map(G=>`
                                    <tr>
                                      <td><strong>${s(G.groupName)}</strong></td>
                                      <td>${s(G.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${s(G.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${s(G.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${G.enabled}" data-toggle-nr="${s(G.id)}" aria-label="切换 ${s(G.groupName)} 通知规则" ${C?"":"disabled"}>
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
          </div>`}),lo(t,{onToggle:()=>{i=!i,Ie(),i&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:G=>{l=G,Ie();const te=t.querySelector("[data-global-space-search]");te&&(te.focus(),te.setSelectionRange(G.length,G.length))},onPick:G=>{n=G,i=!1;const te=c(G);if(te!==b||!le){Ne(te,!0);return}Ie()}}),t.querySelectorAll("[data-stab]").forEach(G=>{G.addEventListener("click",()=>{o=G.dataset.stab??"calendar",je="",Te="",Ie()})}),t.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!C||ee||(j=!j,je=`法定节假日自动跳过已${j?"开启":"关闭"}。`,Ie())}),t.querySelector("[data-add-sd-form]")?.addEventListener("submit",G=>{if(G.preventDefault(),!C||ee)return;const te=new FormData(G.currentTarget);A.push({id:`sd-${Date.now()}`,date:String(te.get("date")??""),label:String(te.get("label")??""),mode:String(te.get("mode")??"保持工作日工况")}),je="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Ie()}),t.querySelectorAll("[data-del-sd]").forEach(G=>{G.addEventListener("click",()=>{if(!C||ee)return;const te=A.findIndex(Z=>Z.id===G.dataset.delSd);te>=0&&A.splice(te,1),Ie()})}),t.querySelectorAll("[data-tariff-mode]").forEach(G=>{G.addEventListener("click",()=>{W=G.dataset.tariffMode??"flat",Ie()})}),t.querySelectorAll("[data-energy-field]").forEach(G=>{G.addEventListener("change",()=>{if(!C||ee)return;const te=G.dataset.energyField;te&&(ae[te]=G.value)})}),t.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!C||ee||(je=W==="flat"?`能耗计费与气象口径已保存（面积 ${ae.billingArea} m² ｜ 综合电价 ¥${ae.tariffYuan}/kWh ｜ 因子 ${ae.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ae.tariffPeak} / 平 ¥${ae.tariffFlat} / 谷 ¥${ae.tariffValley}）。`,Ie())}),t.querySelectorAll("[data-guard-field]").forEach(G=>{G.addEventListener("change",()=>{if(!C||ee)return;const te=G.dataset.guardField;te&&(U[te]=G.value)})}),t.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!C||ee||(je=`控制保护参数已保存（温区 ${U.minTemp}–${U.maxTemp}°C ｜ 超时 ${U.readbackTimeoutSec}s）。`,Ie())}),t.querySelectorAll("[data-auto-wo]").forEach(G=>{G.addEventListener("change",()=>{if(!C)return;const te=G.dataset.autoWo;te&&(de[te]=G.value),je="超时自动派单配置已更新。",Ie()})}),t.querySelectorAll("[data-toggle-autowo]").forEach(G=>{G.addEventListener("click",()=>{if(!C)return;const te=G.dataset.toggleAutowo;te&&(de[te]=!de[te],je="自动派单保护策略已更新。",Ie())})}),t.querySelector("[data-digest-time]")?.addEventListener("change",G=>{C&&(se.dailyDigestTime=G.currentTarget.value,je=`每日晨间简报发送时刻已更新为 ${se.dailyDigestTime}。`,Ie())}),t.querySelectorAll("[data-notify-key]").forEach(G=>{G.addEventListener("click",()=>{if(!C)return;const te=G.dataset.notifyKey;te&&(se[te]=!se[te],je="消息通知偏好已更新。",Ie())})}),t.querySelectorAll("[data-toggle-nr]").forEach(G=>{G.addEventListener("click",()=>{if(!C)return;const te=he.find(Z=>Z.id===G.dataset.toggleNr);te&&(te.enabled=!te.enabled,je=`工作组「${te.groupName}」的分流推送规则已${te.enabled?"启用":"停用"}。`,Ie())})}),t.querySelector("[data-cal-start]")?.addEventListener("change",G=>{C&&(f=G.currentTarget.value)}),t.querySelector("[data-cal-end]")?.addEventListener("change",G=>{C&&(S=G.currentTarget.value)}),t.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!le||!b)return;const G=m,te=b;Te="";try{const Z=await e.previewCalendarImpact(te,f,S);if(G!==m||b!==te)return;V=Z,Ie()}catch(Z){if(G!==m||b!==te)return;Te=Z instanceof Error?Z.message:String(Z),Ie()}}),t.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!C||!b||k!==b||I.projectId!==b)return;const G=m,te=b,Z=I.calendar.version;Te="";try{const R=await e.saveWorkCalendar(te,f,S,Z);if(G!==m||b!==te)return;I={...I,calendar:{...R,projectId:te}},f=R.workdayStart,S=R.workdayEnd,je=`工作时间配置已保存至 v${R.version}（工作日 ${R.workdayStart}–${R.workdayEnd}）`,V=[],Ie()}catch(R){if(G!==m||b!==te)return;Te=R instanceof Error?R.message:String(R),Ie()}}),t.querySelectorAll("[data-toggle-rule]").forEach(G=>{G.addEventListener("click",async()=>{if(!C||!b||k!==b||I.projectId!==b)return;const te=G.dataset.toggleRule,Z=I.rules.find(re=>re.id===te);if(!Z)return;const R=m,N=b;Te="";try{if(await e.toggleRuntimeRule(te,G.dataset.ruleNext==="true",Z.version),R!==m||b!==N)return;const re=await e.getRuntimeSettings(N);if(R!==m||b!==N)return;I={...re,projectId:N,calendar:{...re.calendar,projectId:N}},k=N,je="策略状态与版本回执已更新。",Ie()}catch(re){if(R!==m||b!==N)return;Te=re instanceof Error?re.message:String(re),Ie()}})})}await Ne(b,!1)}const Ls="pacom.web.sidebar.collapsed",Tl=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,_s=[{id:"home",label:ia.home,icon:"building-2"},{id:"analysis",label:ia.analysis,icon:"chart-column"},{id:"alarms",label:ia.alarms,icon:"triangle-alert"},{id:"scenes",label:ia.scenes,icon:"sparkles"},{id:"settings",label:ia.settings,icon:"settings-2"},{id:"deployment",label:ia.deployment,icon:"network"}];function Fo(){const t=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(ia,t)?t:"home"}function ht(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const hn=new WeakMap;function Bl(t){hn.get(t)?.()}async function Pl(t,e,a,o,n,i){hn.get(t)?.(),t.classList.remove("bare-login");const{adapter:l,clear:d}=Ti(e);let c=a,p=Fo(),v=localStorage.getItem(Ls)==="1";const b=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",k=window.matchMedia("(max-width: 850px)");let m=!1,F=!1,h=!1,I="",f=!1,S=!1,j=!1;function V(M){return c.orgId||c.orgName?[{id:c.orgId??"org-current",name:c.orgName??"当前机构",projectCount:M}]:M===0&&c.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:M}]}let A=l.listOrganizations?await l.listOrganizations().catch(()=>V(c.scope.allowedProjectIds.length)):V(c.scope.allowedProjectIds.length),W=l.getActiveOrganizationId?.()||A[0]?.id||"",ee="",ae=!1,U=null,de=0,se={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function he(M){return c.scope.visibleModules.includes(M)}he(p)||(p="home",window.location.hash="#home");function je(){return A.find(M=>M.id===W)??A[0]??{id:c.orgId??"",name:c.orgName??"暂无机构信息",projectCount:0}}function Te(M){if(l.mode==="demo"&&M.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const y=M.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${ht(y)}</span>`}async function Ne(M,y=Le){if(l.listOrganizations){const _=await l.listOrganizations().catch(()=>V(M??c.scope.allowedProjectIds.length));if(y!==Le||S||j)return;A=_,W=l.getActiveOrganizationId?.()||A[0]?.id||""}else A=V(M??c.scope.allowedProjectIds.length),W=A[0]?.id??""}let Le=0,Ie="loading",le=[],C=[],O=new Map;async function J(){if(S||j)return;const M=++Le;Ie="loading";let y=!1;const _=T=>T.catch(()=>(y=!0,[]));le=[],C=[],O=new Map,se={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const T=Ma(await l.getSpatialTree(),c.scope);if(M!==Le)return;const Y=new Map(T.projects.map(ge=>[ge.id,ge.name])),ce=new Map(T.buildings.map(ge=>[ge.id,[Y.get(ge.projectId),ge.name].join(" / ")]));C=[...T.projects.map(ge=>({id:ge.id,title:ge.name,category:"项目",hash:"#home?project="+encodeURIComponent(ge.id)})),...T.buildings.map(ge=>({id:ge.id,title:ce.get(ge.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(ge.id)})),...T.floors.map(ge=>({id:ge.id,title:[ce.get(ge.buildingId),ge.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(ge.id)}))],Pe(),await Ne(T.projects.length,M);const $e=[],Ve=[],He=[],tt=[],ie=new Map,Be=[];for(let ge=0;ge<T.floors.length;ge+=6){if(M!==Le)return;await Promise.all(T.floors.slice(ge,ge+6).map(async ot=>{const[vt,Lt,Gt,Kt]=await Promise.all([_(l.getFloorDevices(ot.id)),he("alarms")?_(l.listAlarms(ot.id)):[],he("alarms")?_(l.listWorkOrders(ot.id)):[],he("scenes")?_(l.listScenes(ot.id)):[]]),Wt=T.buildings.find(Et=>Et.id===ot.buildingId),aa=[T.projects.find(Et=>Et.id===Wt?.projectId)?.name,Wt?.name,ot.name].filter(Boolean).join(" / ");if(he("deployment")){const Et="#deployment?sec=floors&floor="+encodeURIComponent(ot.id);ot.plan&&Be.push({id:ot.id,title:aa+" · 楼层图",category:"图纸",hash:Et});for(const Yt of l.listFloorDocs?await _(l.listFloorDocs(ot.id)):[])Be.push({id:Yt.id,title:aa+" · "+Yt.name,category:Yt.category,hash:Et+"&tab=docs"})}for(const Et of vt)Et.floorId===ot.id&&(!c.scope.allowedZoneIds?.length||c.scope.allowedZoneIds.includes(Et.logicalZoneId??""))&&($e.push(Et),ie.set(Et.id,aa));const da=Ts(ot.id,c.scope,vt,Lt,Gt);Ve.push(...da.alarms),He.push(...da.orders);const Ut=new Set($e.map(Et=>Et.id));tt.push(...Kt.filter(Et=>Et.floorId===ot.id&&(!c.scope.allowedZoneIds?.length||Et.actions.every(Yt=>Ut.has(Yt.deviceId)))))}))}if(M!==Le)return;le=Be.sort((ge,ot)=>ge.title.localeCompare(ot.title,"zh-CN",{numeric:!0})),O=ie,se={devices:$e,zones:T.zones,alarms:Ve,workOrders:He,scenes:tt},de=Ve.filter(ge=>ge.status==="active").length,Ce()}catch{y=!0}finally{M===Le&&(Ie=y?"partial":"ready",Pe())}}function pe(){const M=_s.filter(_=>he(_.id));let y=!1;return M.map(_=>`
        ${(_.id==="settings"||_.id==="deployment")&&!y?(y=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${_.id}" data-route="${_.id}" aria-current="${p===_.id?"page":"false"}" aria-label="${_.label}" title="${_.label}">
          ${xe(_.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${_.label}</span>
          ${_.id==="alarms"&&de>0?`<span class="pacom-nav-count" title="待处理告警 ${de} 条">${de}</span>`:""}
        </a>`).join("")}function De(){const M=ee.trim().toLowerCase(),y=_s.filter(ie=>he(ie.id)),_=M?y.filter(ie=>ie.label.toLowerCase().includes(M)).slice(0,4):y,T=M?se.devices.filter(ie=>`${ie.name} ${ie.id} ${ie.category} ${O.get(ie.id)??""}`.toLowerCase().includes(M)).slice(0,5):se.devices.slice(0,3),Y=M?se.zones.filter(ie=>ie.name.toLowerCase().includes(M)).slice(0,3):[],ce=he("alarms")?M?se.alarms.filter(ie=>`${ie.title} ${ie.message} ${ie.id}`.toLowerCase().includes(M)).slice(0,4):se.alarms.filter(ie=>ie.status==="active").slice(0,2):[],$e=he("alarms")?M?se.workOrders.filter(ie=>`${ie.title} ${ie.id}`.toLowerCase().includes(M)).slice(0,3):[]:[],Ve=he("scenes")?M?se.scenes.filter(ie=>`${ie.name} ${ie.description}`.toLowerCase().includes(M)).slice(0,3):[]:[],He=he("deployment")?M?le.filter(ie=>`${ie.title} ${ie.category}`.toLowerCase().includes(M)).slice(0,4):le.slice(0,2):[],tt=[];if(M){const ie=M.split(/\s+/),Be=C.filter(ge=>ie.every(ot=>ge.title.toLowerCase().includes(ot))).slice(0,6);Be.length&&tt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Be.map(ge=>`<button type="button" class="pacom-search-hit" data-search-hash="${ht(ge.hash)}"><span>${ht(ge.title)}</span><span class="pacom-badge pacom-badge--neutral">${ge.category}</span></button>`).join(""))}return T.length&&tt.push(`<div class="pacom-search-group">${M?"设备（首页）":"常用设备直达"}</div>`+T.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ie.floorId)}&amp;device=${encodeURIComponent(ie.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(ie.name)}<small class="pacom-row-sub" style="display:block">${ht(O.get(ie.id)??"")}</small></span><span class="pacom-badge ${ie.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${ie.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Y.length&&tt.push('<div class="pacom-search-group">功能区</div>'+Y.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(ie.floorId)}&amp;zone=${encodeURIComponent(ie.id)}"><span>${ht(ie.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ce.length&&tt.push(`<div class="pacom-search-group">${M?"告警":"待处理告警"}</div>`+ce.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(ie.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(ie.title)}</span><span class="pacom-badge pacom-badge--warning">${ie.status==="active"?"待处理":"已确认"}</span></button>`).join("")),$e.length&&tt.push('<div class="pacom-search-group">运维工单</div>'+$e.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(ie.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(ie.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Ve.length&&tt.push('<div class="pacom-search-group">场景</div>'+Ve.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${ht(ie.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),He.length&&tt.push('<div class="pacom-search-group">图纸与工程文档</div>'+He.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="${ie.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ht(ie.title)}</span><span class="pacom-badge pacom-badge--neutral">${ht(ie.category)}</span></button>`).join("")),_.length&&tt.push('<div class="pacom-search-group">工作区</div>'+_.map(ie=>`<button type="button" class="pacom-search-hit" data-search-hash="#${ie.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${xe(ie.icon,14)}${ht(ie.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Ie!=="ready"&&tt.push(`<div class="pacom-nav-empty" role="status">${Ie==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),tt.length?tt.join(""):`<div class="pacom-nav-empty">未找到与「${ht(ee)}」匹配的设备、区域、告警、工单或图纸</div>`}function Pe(){const M=t.querySelector('[data-role="cmd-body"]');if(!ae||!M)return;const y=document.activeElement,_=y&&M.contains(y)?y.dataset.searchHash:void 0;M.innerHTML=De(),Me(M),_&&(M.querySelector(`[data-search-hash="${CSS.escape(_)}"]`)??t.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Me(M){M.querySelectorAll("[data-search-hash]").forEach(y=>{y.addEventListener("click",()=>{const _=y.dataset.searchHash||"#home";ae=!1,ee="",Z(),m=!1,window.location.hash===_?(p=Fo(),ye(!0)):window.location.hash=_})})}function G(){ae=!1,Z();const M=k.matches&&!m?"mobile-menu-btn":"open-cmd";(U?.isConnected?U:t.querySelector(`[data-role="${M}"]`))?.focus(),U=null}function te(){const M=document.activeElement;U=M instanceof HTMLElement&&M!==document.body?M:null,F=!1,x(),ae=!0,Z()}function Z(){if(t.querySelector('[data-role="cmd-scrim"]')?.remove(),!ae)return;const M=document.createElement("div");M.className="pacom-cmd-scrim",M.dataset.role="cmd-scrim",M.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${xe("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${ht(ee)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${De()}
        </div>
      </div>
    `,t.appendChild(M),M.addEventListener("click",T=>{T.target===M&&G()});const y=M.querySelector('[data-role="cmd-input"]'),_=M.querySelector('[data-role="cmd-body"]');_&&Me(_),M.addEventListener("keydown",T=>{const Y=Array.from(M.querySelectorAll("[data-search-hash]")),ce=Y.indexOf(document.activeElement);if(Y.length&&(T.key==="ArrowDown"||T.key==="ArrowUp"))T.preventDefault(),Y[T.key==="ArrowDown"?(ce+1)%Y.length:ce<=0?Y.length-1:ce-1]?.focus();else if(T.key==="Tab"){const $e=Y.at(-1)??y;T.shiftKey&&document.activeElement===y?(T.preventDefault(),$e?.focus()):!T.shiftKey&&document.activeElement===$e&&(T.preventDefault(),y?.focus())}}),y?.focus(),y?.addEventListener("input",T=>{ee=T.currentTarget.value,Pe()})}function R(){if(!F)return"";const M=c.displayName.slice(0,1)||"U",y=!!(l.createOrganization&&c.role==="org_admin");return`
      <div class="pacom-org-popover ${v?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${I?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${ht(I)}</div>`:""}
        ${A.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':A.map(_=>{const T=_.id===W;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${T}" data-pop-org="${ht(_.id)}" ${f?"disabled":""}>
                    ${Te(_)}
                    <span class="pacom-pop-text">
                      <b>${ht(_.name)}</b>
                      <small>${_.projectCount>0?`${_.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${T?xe("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${y?h?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${f?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${xe("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${xe("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${ht(M)}</span>
          <span class="pacom-pop-text">
            <b>${ht(c.displayName)}</b>
            <small>${ht(c.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${xe("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let N=null,re=0,Ee=null;function Ge(){const M=t.querySelector(".pacom-skip-to-content");M&&(M.hidden=!Ee);const y=k.matches&&Ee?t.querySelector(".pacom-mobile-bar"):Ee;i?.(y)}function Fe(M){M.target instanceof HTMLElement&&(Ee=M.target,Ge())}function rt(){re++,Ee=null,Ge(),N?.(),N=null}async function Ye(M){rt();const y=re,_=new Proxy(l,{get(Y,ce){const $e=Reflect.get(Y,ce);if(typeof $e!="function")return $e;const Ve=()=>{if(y!==re)throw new DOMException("工作区已关闭","AbortError")};return(...He)=>{Ve();const tt=$e.apply(Y,He);return tt instanceof Promise?tt.then(ie=>(Ve(),ie)):tt}}}),T=Y=>{y===re?N=Y??null:Y?.()};he(p)||(p="home",window.location.hash="#home"),document.title=`${ia[p]} ｜ PACOM Station`;try{switch(p){case"home":T(await Di(M,_,c));return;case"analysis":await Ci(M,_,c);return;case"alarms":await Wi(M,_,c);return;case"scenes":T(await Ml(M,_,c));return;case"settings":await Rl(M,_,c);return;case"deployment":T(await Cl(M,_,c));return;case"account":await Pi(M,_,c,Y=>{y===re&&(c=Y,n?.(Y),Ce(),x())},ke);return}}catch(Y){if(y===re)throw Y}}async function ke(){F=!1,m=!1,ae=!1,Qo(),ne();try{await l.logout()}finally{window.location.hash="#login",o()}}function Ce(){const M=t.querySelector('[data-role="nav-list"]');if(!M)return;const y=document.activeElement,_=y instanceof HTMLElement&&M.contains(y)?y.dataset.route:void 0;M.innerHTML=pe(),_&&M.querySelector(`[data-route="${CSS.escape(_)}"]`)?.focus({preventScroll:!0})}function x(){t.querySelector('[data-role="org-popover"]')?.remove();const M=t.querySelector('[data-role="org-menu-btn"]');if(M&&M.setAttribute("aria-expanded",String(F)),!F)return;const y=document.createElement("div");y.innerHTML=R().trim();const _=y.firstElementChild;_&&(t.appendChild(_),Q())}async function P(M){if(!l.switchOrganization||f)return;f=!0,I="";const y=En();let _=!1;S=!0,Le++,rt(),d(),F=!1,ae=!1,de=0,le=[],C=[],O.clear(),se={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Qo();const T=(ce,$e=!1)=>{j||(t.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${ht(ce)}</p>${$e?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,t.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Y()),t.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ke()))},Y=async()=>{T("正在确认机构和访问范围…");try{const ce=await l.getSession();if(j)return;if(!ce){ne(),window.location.hash="#login",o();return}if(_&&(ce.orgId??(l.mode==="demo"?l.getActiveOrganizationId?.():""))!==M)throw new Error("会话尚未确认目标机构，请重新读取。");const[$e,Ve]=await Promise.all([l.getSpatialTree(),l.listOrganizations?.()]);if(j)return;c=ce,n?.(ce),A=Ve??V($e.projects.length),W=ce.orgId??l.getActiveOrganizationId?.()??"";const He=Ma($e,ce.scope).projects;Ao(He.length===1?{level:"project",projectId:He[0].id}:{level:"all-projects"}),S=!1,f=!1,m=!1,h=!1,p="home",history.replaceState(null,"","#home"),await ye(!0),J()}catch(ce){T(ce instanceof Error?ce.message:"机构权限加载失败。",!0)}};T("正在切换机构…");try{await l.switchOrganization(M),_=!0,j||await Y()}catch(ce){if(j)return;typeof ce=="object"&&ce!==null&&"status"in ce&&ce.status===403?(S=!1,f=!1,F=!0,I=ce instanceof Error?ce.message:"无权切换机构",Ao(y),await ye(!0),J()):T(ce instanceof Error?ce.message:"未能确认机构切换结果。",!0)}}function Q(){t.querySelectorAll("[data-pop-org]").forEach(M=>{M.addEventListener("click",()=>{const y=M.dataset.popOrg;if(y){if(y===W){F=!1,I="",x();return}P(y)}})}),t.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",M=>{M.stopPropagation(),I="",h=!h,x(),h&&t.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),t.querySelector("[data-create-org-form]")?.addEventListener("submit",async M=>{if(M.preventDefault(),!l.createOrganization||f)return;const y=new FormData(M.currentTarget),_=String(y.get("orgName")??"").trim();if(!_)return;f=!0,I="",x();let T;try{T=await l.createOrganization(_)}catch(Y){f=!1,I=Y instanceof Error&&Y.message.trim()?Y.message.trim():"新建机构失败，请稍后重试。",x();return}f=!1,await P(T.id)}),t.querySelectorAll('[data-pop-act="go-account"]').forEach(M=>{M.addEventListener("click",()=>{F=!1,h=!1,m=!1,p="account",window.location.hash==="#account"?ye(!0):window.location.hash="#account"})}),t.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ke()})}async function ye(M){if(S||j)return;const y=t.querySelector('[data-role="main-stage"]');if(!M&&y){const T=t.querySelector(".pacom-nav-rail");T&&(T.classList.toggle("is-collapsed",v&&!k.matches),T.classList.toggle("is-mobile-open",m),T.inert=k.matches&&!m);const Y=t.querySelector('[data-role="mobile-scrim"]');Y&&Y.classList.toggle("is-open",m),t.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(m)),x();return}t.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${p}-content" hidden>跳至${p==="deployment"?"部署":ia[p]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${m}" aria-label="打开导航菜单">
            ${xe("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${ia[p]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${ht(c.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${m?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${v&&!k.matches?"is-collapsed":""} ${m?"is-mobile-open":""}" aria-label="主导航" ${k.matches&&!m?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Tl}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${v?"展开侧栏":"收起侧栏"}" aria-label="${v?"展开侧栏":"收起侧栏"}">
              ${xe("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${b}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${xe("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${b}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${pe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${p==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${F}" aria-label="${ht(je().name)}，机构与账户" title="${ht(je().name)} ｜ ${ht(c.displayName)}">
              ${Te(je())}
              <span class="pacom-org-name">${ht(je().name)}</span>
              ${xe("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,t.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{v=!v,F=!1,localStorage.setItem(Ls,v?"1":"0");const T=t.querySelector(".pacom-nav-rail"),Y=t.querySelector('[data-role="toggle-sidebar"]');T&&T.classList.toggle("is-collapsed",v),Y&&(Y.title=v?"展开侧栏":"收起侧栏",Y.setAttribute("aria-label",Y.title),Y.innerHTML=xe("panel-left",16)),x()}),t.querySelector('[data-role="open-cmd"]')?.addEventListener("click",te),t.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{m=!m,ye(!1)}),t.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{m=!1,F=!1,ye(!1)}),t.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",T=>{T.stopPropagation(),F=!F,F||(I=""),x()}),t.querySelector('[data-role="nav-list"]')?.addEventListener("click",T=>{if(T.button!==0||T.ctrlKey||T.metaKey||T.shiftKey||T.altKey)return;const Y=T.target instanceof Element?T.target.closest("a[data-route]"):null;Y?.dataset.route===p&&(m&&Y.hash!==window.location.hash||(T.preventDefault(),m&&(m=!1,ye(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),t.querySelector(".pacom-skip-to-content")?.addEventListener("click",T=>{T.preventDefault(),m&&(m=!1,ye(!1));const Y=t.querySelector(".pacom-workspace-content");Y&&(Y.scrollTop=0,Y.focus())}),x(),Z();const _=t.querySelector('[data-role="main-stage"]');_&&await Ye(_)}const ve=M=>{const y=M.target;F&&!y?.closest('[data-role="org-popover"]')&&!y?.closest('[data-role="org-menu-btn"]')&&(F=!1,I="",x())},_e=M=>{if(S||j)return;const y=(M.metaKey||M.ctrlKey)&&M.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){y&&M.preventDefault();return}if(y){M.preventDefault(),ae?G():te();return}M.key==="Escape"&&(ae?(M.preventDefault(),M.stopImmediatePropagation(),G()):F?(M.preventDefault(),M.stopImmediatePropagation(),F=!1,I="",x(),t.querySelector('[data-role="org-menu-btn"]')?.focus()):m&&(M.preventDefault(),M.stopImmediatePropagation(),m=!1,ye(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},$=()=>{if(S||j)return;d(),p=Fo(),F=!1,m=!1,ae=!1,ye(!0),J()},B=()=>{m=!1,Ge(),ye(!1)};function ne(){j=!0,Le++,rt(),d(),t.removeEventListener("pacom-workspace-header",Fe),document.removeEventListener("click",ve),document.removeEventListener("keydown",_e,!0),k.removeEventListener("change",B),window.removeEventListener("hashchange",$),hn.get(t)===ne&&hn.delete(t)}hn.set(t,ne),t.addEventListener("pacom-workspace-header",Fe),document.addEventListener("click",ve),document.addEventListener("keydown",_e,!0),k.addEventListener("change",B),window.addEventListener("hashchange",$),await ye(!0),J()}const fa=["password","sms"];function Co(t){const e=Ai(t);return e==="cn"||e==="phone"}const yn=new WeakMap;function qs(t){yn.get(t)?.()}function Nl(t,e,a,o){yn.get(t)?.(),t.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let n=!1,i=!1,l=(o?.prefillAccount??"").trim(),d="",c=Co(l)?l:"",p="",v=!1,b=(o?.notice??"").trim(),k={},m="",F=!1,h="",I=0,f=null,S=0,j=null,V=1,A="",W="",ee="",ae="",U=!1,de=!1,se={},he="",je=0,Te=null,Ne=0,Le=null,Ie=null,le=null,C=null,O=!1;const J=Ps();function pe($){if($.key==="Escape"){if(J.isOpen()){$.preventDefault(),J.close(!0);return}j&&($.preventDefault(),Ce())}}function De($){const B=t.querySelector('[data-role="mode-seg"]'),ne=B?.querySelector(".au-mode-indicator"),M=B?.querySelector('.au-mode-tab[aria-selected="true"]');!ne||!M||(ne.style.transition=$?"":"none",ne.style.transform=`translateX(${M.offsetLeft}px)`,ne.style.width=`${M.offsetWidth}px`,$||(ne.offsetWidth,ne.style.transition=""))}function Pe(){De(!1)}function Me(){I=0,f!==null&&(window.clearInterval(f),f=null)}function G(){je=0,Te!==null&&(window.clearInterval(Te),Te=null)}function te(){Ie?.(),Ie=null,le?.(),le=null}function Z(){O=!0,C?.(),C=null,te(),J.destroy(),Me(),G(),document.removeEventListener("keydown",pe),window.removeEventListener("resize",Pe),t.classList.remove("bare-login"),yn.get(t)===Z&&yn.delete(t)}document.addEventListener("keydown",pe),window.addEventListener("resize",Pe),yn.set(t,Z);function R($=60){Me(),I=$,f=window.setInterval(()=>{I-=1,I<=0&&Me();const B=t.querySelector('[data-act="send-sms"]');B&&(B.disabled=I>0,B.textContent=I>0?`${I} 秒后重发`:h?"重新获取":"获取验证码")},1e3)}function N($=60){G(),je=$,Te=window.setInterval(()=>{je-=1,je<=0&&G();const B=t.querySelector('[data-act="reset-resend"]');B&&(B.disabled=je>0||de,B.textContent=je>0?`${je} 秒后重发`:"重新获取")},1e3)}function re($){b=$.trim();const B=t.querySelector('[data-role="login-notice"]');if(!b){B?.remove();return}if(B){const M=B.querySelector("span");M&&(M.textContent=b);return}const ne=t.querySelector(".au-h1");ne&&ne.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Qn}<span>${s(b)}</span></div>`)}function Ee(){const $=t.querySelector("#au-login-ferr");if($)if(m){$.hidden=!1;const B=$.querySelector('[data-role="ferr-text"]');B&&(B.textContent=m)}else $.hidden=!0}function Ge($){const B=t.querySelector(`.au-field[data-f="${$}"]`),ne=t.querySelector(`#au-${$}`),M=t.querySelector(`#au-${$}-err`),y=k[$]??"";B?.classList.toggle("bad",!!y),ne?.setAttribute("aria-invalid",y?"true":"false"),M&&(M.textContent=y)}function Fe($,B){const ne=$.querySelector(`.au-field[data-f="${B}"]`),M=$.querySelector(`#au-${B}`),y=$.querySelector(`#au-${B}-err`),_=se[B]??"";ne?.classList.toggle("bad",!!_),M?.setAttribute("aria-invalid",_?"true":"false"),y&&(y.textContent=_)}function rt($){const B=$.querySelector("#au-rs-ferr");if(B)if(he){B.hidden=!1;const ne=B.querySelector('[data-role="rs-ferr-text"]');ne&&(ne.textContent=he)}else B.hidden=!0}function Ye(){const $=t.querySelector('form[data-form="login"] fieldset'),B=t.querySelector('form[data-form="login"] button[type="submit"]');$&&($.disabled=F),B&&(B.disabled=F,B.innerHTML=F?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function ke($,B){J.close(!1),Le=B??(document.activeElement instanceof HTMLElement?document.activeElement:null),j=$,Q(),$==="reset"?t.querySelector(V===1?"#au-rs_id":"#au-rs_code")?.focus():t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ce($=!0){if(!j)return;J.close(!1),j=null,Ne+=1,de=!1,G(),te(),Q();const B=Le;Le=null,$&&B&&document.contains(B)&&B.focus({preventScroll:!0})}function x($){const B=$?"au-account-scrim is-no-anim":"au-account-scrim";if(V===1){const M=A.trim().length>0&&!de;return`
        <div class="${B}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ao}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${de?"disabled":""}>
                  <div class="au-field ${se.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(A)}" aria-invalid="${se.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${s(se.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${he?"":"hidden"}>
                    ${wa}
                    <span data-role="rs-ferr-text">${s(he)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${M?"":"disabled"}>
                ${de?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${B}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ao}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Qn}<span>如该账户已注册，验证码已发送至 ${s(W)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${de?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${de?"disabled":""}>
                <div class="au-field ${se.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(ee)}" aria-invalid="${se.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${je>0||de?"disabled":""}>
                      ${je>0?`${je} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${s(se.rs_code??"")}</p>
                </div>

                <div class="au-field ${se.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Ja("au-rs-pwd-info","设置新密码说明",_o)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${U?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(ae)}" aria-invalid="${se.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${U?"隐藏密码":"显示密码"}">
                      ${U?Ea:Ia}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${s(se.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${he?"":"hidden"}>
                  ${wa}
                  <span data-role="rs-ferr-text">${s(he)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${de?"disabled":""}>
              ${de?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function P($){return j?j==="reset"?x($):j==="contact"?Hs():"":""}function Q(){const $=t.querySelector('[data-role="modal-host"]');if(!$)return;const B=$.childElementCount>0;if(te(),J.close(!1),$.innerHTML=P(B),!j)return;J.bind($),Ie=Vs($.querySelector(".au-account-dlg")),le=Ws($),$.querySelectorAll('[data-act="close-modal"]').forEach(T=>{T.addEventListener("click",()=>Ce())}),$.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",T=>{T.target===T.currentTarget&&Ce()});const ne=$.querySelector("#au-rs_id"),M=$.querySelector('[data-role="reset-submit"]');ne?.addEventListener("input",()=>{A=ne.value,M&&(M.disabled=A.trim().length===0||de),(se.rs_id||he)&&(delete se.rs_id,he="",Fe($,"rs_id"),rt($))}),$.querySelector("#au-reset-form")?.addEventListener("submit",async T=>{if(T.preventDefault(),de)return;se={},he="";const Y=Ft(ne?.value??A);A=Y;const ce=Xn(Y);if(ce){se.rs_id=ce,Fe($,"rs_id"),ne?.focus({preventScroll:!0});return}const $e=++Ne;de=!0,Q();try{const Ve=await e.sendVerificationCode({target:Y,purpose:"reset"});if(O||j!=="reset"||$e!==Ne)return;de=!1,W=Ve.maskedTarget||Sa(Y),ee="",ae="",se={},he="",V=2,N(Ve.cooldownSeconds||60),Q(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Ve){if(O||j!=="reset"||$e!==Ne)return;de=!1,he=Ve instanceof Error?Ve.message:"暂时无法发送验证码，请稍后再试。",Q(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),$.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{de||(Ne+=1,G(),V=1,ee="",ae="",se={},he="",Q(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const y=$.querySelector("#au-rs_code"),_=$.querySelector("#au-rs_pwd");y?.addEventListener("input",()=>{ee=y.value.replace(/\D/g,"").slice(0,6),y.value=ee,(se.rs_code||he)&&(delete se.rs_code,he="",Fe($,"rs_code"),rt($))}),_?.addEventListener("input",()=>{ae=_.value,(se.rs_pwd||he)&&(delete se.rs_pwd,he="",Fe($,"rs_pwd"),rt($))}),$.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",T=>{U=!U;const Y=T.currentTarget;if(_){const ce=_.selectionStart,$e=_.selectionEnd;_.type=U?"text":"password",_.focus({preventScroll:!0}),ce!==null&&$e!==null&&_.setSelectionRange(ce,$e)}Y.setAttribute("aria-label",U?"隐藏密码":"显示密码"),Y.innerHTML=U?Ea:Ia}),$.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(je>0||de)return;const T=Ft(A),Y=++Ne,ce=$.querySelector('[data-act="reset-resend"]');ce&&(ce.disabled=!0,ce.textContent="发送中…"),he="",rt($);try{const $e=await e.sendVerificationCode({target:T,purpose:"reset"});if(O||j!=="reset"||V!==2||Y!==Ne)return;W=$e.maskedTarget||Sa(T),N($e.cooldownSeconds||60),ce&&(ce.disabled=!0,ce.textContent=`${je} 秒后重发`),y?.focus({preventScroll:!0})}catch($e){if(O||j!=="reset"||V!==2||Y!==Ne)return;ce&&(ce.disabled=!1,ce.textContent="重新获取"),he=$e instanceof Error?$e.message:"暂时无法发送验证码，请稍后再试。",rt($)}}),$.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async T=>{if(T.preventDefault(),de)return;se={},he="",/^\d{6}$/.test(ee.trim())||(se.rs_code="请输入 6 位验证码");const Y=Lo(ae);if(Y&&(se.rs_pwd=Y),Fe($,"rs_code"),Fe($,"rs_pwd"),rt($),Object.keys(se).length>0){const $e=Object.keys(se)[0];$.querySelector(`#au-${$e}`)?.focus({preventScroll:!0});return}const ce=Ft(A);de=!0,Q();try{if(await e.confirmPasswordReset({account:ce,verificationCode:ee.trim(),newPassword:ae}),O)return;Ce(!1),l=ce,d="",Co(ce)&&(c=ce),m="",k={},n?ve("password",!1):(ye(),Ee()),re("密码已重置，请使用新密码登录"),t.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch($e){if(O||j!=="reset")return;de=!1,he=$e instanceof Error?$e.message:"验证码不正确或已过期，请检查后重试。",Q(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function ye(){J.close(!1);const $=`
      <span data-role="login-novcode-wrap" ${h?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,B=n?`
        <div class="au-field ${k.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(c)}" aria-invalid="${k.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${I>0?"disabled":""}>
              ${I>0?`${I} 秒后重发`:h?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${s(k.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${h?`验证码已发送至 ${s(h)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${k.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(l)}" aria-invalid="${k.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${s(k.id??"")}</p>
        </div>
      `,ne=n?`
        <div class="au-field ${k.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${$}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(p)}" aria-invalid="${k.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${s(k.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${k.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${i?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(d)}" aria-invalid="${k.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${i?"隐藏密码":"显示密码"}">
              ${i?Ea:Ia}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${s(k.pwd??"")}</p>
        </div>
      `,M=t.querySelector('[data-role="fields-host"]');M&&(M.innerHTML=`${B}${ne}`,_e(M))}function ve($,B=!1){const ne=$==="sms";n===ne||F||(ne&&!c.trim()&&Co(l)?c=l.trim():!ne&&!l.trim()&&c.trim()&&(l=c.trim()),n=ne,k={},m="",t.querySelectorAll('[data-act="switch-mode"]').forEach(M=>{const y=M.dataset.mode===$;M.setAttribute("aria-selected",String(y)),M.tabIndex=y?0:-1,y&&B&&M.focus({preventScroll:!0})}),De(!0),ye(),Ee(),B||(n?h?t.querySelector("#au-scode")?.focus({preventScroll:!0}):c.trim()?t.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):t.querySelector("#au-sphone")?.focus({preventScroll:!0}):t.querySelector(l.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function _e($){J.bind($);const B=$.querySelector("#au-id"),ne=$.querySelector("#au-pwd"),M=$.querySelector("#au-sphone"),y=$.querySelector("#au-scode");B?.addEventListener("input",()=>{l=B.value,(k.id||m)&&(delete k.id,m="",Ge("id"),Ee())}),ne?.addEventListener("input",()=>{d=ne.value,(k.pwd||m)&&(delete k.pwd,m="",Ge("pwd"),Ee())}),M?.addEventListener("input",()=>{if(c=M.value,S+=1,h||I>0){h="",Me();const _=$.querySelector("#au-sphone-hint");_&&(_.textContent="");const T=$.querySelector('[data-role="login-novcode-wrap"]');T&&(T.hidden=!0),J.close(!1);const Y=$.querySelector('[data-act="send-sms"]');Y&&(Y.disabled=!1,Y.textContent="获取验证码")}(k.sphone||m)&&(delete k.sphone,m="",Ge("sphone"),Ee())}),y?.addEventListener("input",()=>{p=y.value.replace(/\D/g,"").slice(0,6),y.value=p,(k.scode||m)&&(delete k.scode,m="",Ge("scode"),Ee())}),$.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",_=>{i=!i;const T=_.currentTarget,Y=$.querySelector("#au-pwd");if(Y){const ce=Y.selectionStart,$e=Y.selectionEnd;Y.type=i?"text":"password",Y.focus({preventScroll:!0}),ce!==null&&$e!==null&&Y.setSelectionRange(ce,$e)}T.setAttribute("aria-label",i?"隐藏密码":"显示密码"),T.innerHTML=i?Ea:Ia}),$.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const _=$a(c);if(_){k={...k,sphone:_},Ge("sphone"),$.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete k.sphone,Ge("sphone");const T=Ft(c),Y=++S,ce=$.querySelector('[data-act="send-sms"]');ce&&(ce.disabled=!0,ce.textContent="发送中…");try{const $e=await e.sendVerificationCode({target:T,purpose:"login"});if(O||Y!==S||Ft(c)!==T)return;h=$e.maskedTarget||Sa(T);const Ve=$.querySelector("#au-sphone-hint");Ve&&(Ve.textContent=`验证码已发送至 ${h}`);const He=$.querySelector('[data-role="login-novcode-wrap"]');He&&(He.hidden=!1),R($e.cooldownSeconds||60),ce&&(ce.disabled=!0,ce.textContent=`${I} 秒后重发`),$.querySelector("#au-scode")?.focus({preventScroll:!0})}catch($e){if(O||Y!==S||Ft(c)!==T)return;ce&&(ce.disabled=!1,ce.textContent=h?"重新获取":"获取验证码"),m=$e instanceof Error?$e.message:"暂时无法发送验证码，请稍后再试。",Ee()}}),$.querySelector('[data-act="open-reset"]')?.addEventListener("click",_=>{V=1,A=(n?c:l).trim(),W="",ee="",ae="",U=!1,de=!1,se={},he="",G(),ke("reset",_.currentTarget)})}t.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Ns}</div>
            <h1 class="au-h1">登录</h1>
            ${b?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Qn}<span>${s(b)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${wa}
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
        ${zs()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,t.querySelector('input[name="keep"]')?.addEventListener("change",$=>{v=$.currentTarget.checked}),t.querySelector('form[data-form="login"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!F){if(k={},m="",n){const B=$a(c);B&&(k.sphone=B),/^\d{6}$/.test(p.trim())||(k.scode="请输入 6 位验证码"),Ge("sphone"),Ge("scode")}else l.trim()||(k.id="请输入电子邮箱或手机号码"),d||(k.pwd="请输入密码"),Ge("id"),Ge("pwd");if(Ee(),Object.keys(k).length>0){const B=Object.keys(k)[0];t.querySelector(`#au-${B}`)?.focus({preventScroll:!0});return}F=!0,Ye();try{const B=await e.login({method:n?"sms":"password",account:Ft(n?c:l),...n?{smsCode:p.trim()}:{password:d},rememberMe:v});if(O)return;Z(),a(B)}catch(B){if(O)return;F=!1,m=B instanceof Error?B.message:n?"验证码不正确或已过期":"账户或密码不正确",Ye(),Ee()}}}),t.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{o?.onOpenRegister?(Z(),o.onOpenRegister()):window.location.hash="#register"}),t.querySelectorAll('[data-act="switch-mode"]').forEach($=>{$.addEventListener("click",()=>{const B=$.dataset.mode;B&&ve(B,!1)}),$.addEventListener("keydown",B=>{const ne=n?"sms":"password",M=fa.indexOf(ne);B.key==="ArrowRight"?(B.preventDefault(),ve(fa[(M+1)%fa.length],!0)):B.key==="ArrowLeft"?(B.preventDefault(),ve(fa[(M-1+fa.length)%fa.length],!0)):B.key==="Home"?(B.preventDefault(),ve(fa[0],!0)):B.key==="End"&&(B.preventDefault(),ve(fa[fa.length-1],!0))})}),t.querySelector('[data-act="open-contact"]')?.addEventListener("click",$=>{ke("contact",$.currentTarget)}),ye(),De(!1),C=Us(t),l.trim()&&t.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{O||De(!1)})}const va=["join","apply"],_a=1e3,Ya=50,Kn=60,Os=110,$n=new WeakMap;function Ms(t){$n.get(t)?.()}function zl(t,e,a){$n.get(t)?.(),t.classList.add("bare-login");let o=!1,n=a.initialMode??"join",i=null,l=null,d=null,c=null,p=null,v=a.initialJoinReceipt??null,b=a.initialApplyReceipt??null,k="",m=!1,F=null;const h=(a.inviteToken??"").trim(),I=!!(a.isInviteRoute||h),f=a.currentSession??null;let S=!!(I&&h),j=null,V="",A="",W="",ee="",ae="",U=0,de=null,se=0,he="",je=!1,Te=!1,Ne=Xo(a.prefillCode??""),Le="",Ie=!1,le=0,C="",O="",J="",pe="",De="",Pe=!1,Me=!1,G="",te=0,Z=null,R=0,N="",re="",Ee="",Ge="",Fe="",rt="",Ye="",ke="",Ce="",x=!1,P="",Q=0,ye=null,ve=0,_e=null,$={},B="",ne=!1;const M=Ps();function y(q){if(q.key==="Escape"){if(M.isOpen()){q.preventDefault(),M.close(!0);return}i&&(q.preventDefault(),Lt())}}function _(q){const K=t.querySelector('[data-role="reg-seg"]'),we=K?.querySelector(".au-mode-indicator"),Se=K?.querySelector('.au-mode-tab[aria-selected="true"]');!we||!Se||(we.style.transition=q?"":"none",we.style.transform=`translateX(${Se.offsetLeft}px)`,we.style.width=`${Se.offsetWidth}px`,q||(we.offsetWidth,we.style.transition=""))}function T(){_(!1)}function Y(){te=0,Z!==null&&(window.clearInterval(Z),Z=null)}function ce(){Q=0,ye!==null&&(window.clearInterval(ye),ye=null)}function $e(){U=0,de!==null&&(window.clearInterval(de),de=null)}function Ve(){c?.(),c=null,p?.(),p=null}function He(){o=!0,F?.(),F=null,Ve(),M.destroy(),Y(),ce(),$e(),_e!==null&&(window.clearTimeout(_e),_e=null),document.removeEventListener("keydown",y),window.removeEventListener("resize",T),t.classList.remove("bare-login"),$n.get(t)===He&&$n.delete(t)}document.addEventListener("keydown",y),window.addEventListener("resize",T),$n.set(t,He);function tt(q){Y(),te=q,Z=window.setInterval(()=>{te-=1,te<=0&&Y();const K=t.querySelector('[data-act="jn-send-code"]');K&&(K.disabled=te>0,K.textContent=te>0?`${te} 秒后重发`:G?"重新获取":"获取验证码")},1e3)}function ie(q){ce(),Q=q,ye=window.setInterval(()=>{Q-=1,Q<=0&&ce();const K=t.querySelector('[data-act="ap-send-code"]');K&&(K.disabled=Q>0,K.textContent=Q>0?`${Q} 秒后重发`:P?"重新获取":"获取验证码")},1e3)}function Be(){const q=t.querySelector("#au-reg-ferr");if(q)if(B){q.hidden=!1;const K=q.querySelector('[data-role="ferr-text"]');K&&(K.textContent=B)}else q.hidden=!0}function ge(q){const K=t.querySelector(`.au-field[data-f="${q}"]`),we=t.querySelector(`#au-${q}`),Se=t.querySelector(`#au-${q}-err`),qe=$[q]??"";K?.classList.toggle("bad",!!qe),we?.setAttribute("aria-invalid",qe?"true":"false"),Se&&(Se.textContent=qe)}function ot(q,K){const we=t.querySelector("form[data-reg-form] fieldset"),Se=t.querySelector('form[data-reg-form] button[type="submit"]');we&&(we.disabled=ne),Se&&(Se.disabled=ne,Se.innerHTML=ne?`<span class="au-spinner" aria-hidden="true"></span><span>${s(q)}</span>`:`<span>${s(K)}</span>`)}function vt(q,K){M.close(!1),l=K??(document.activeElement instanceof HTMLElement?document.activeElement:null),i=q,Wt(),t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Lt(){if(!i)return;i=null,d=null,Ve(),Wt();const q=l;l=null,q&&document.contains(q)&&q.focus({preventScroll:!0})}function Gt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ao}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Za?`<a class="au-consent-link" href="${s(Za)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${s(Za)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Kt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ao}</button>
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
    `}function Wt(){const q=t.querySelector('[data-role="modal-host"]');if(q){if(Ve(),!i){q.innerHTML="";return}q.innerHTML=i==="contact"?Hs():i==="withdraw_confirm"?Kt():Gt(),c=Vs(q.querySelector(".au-account-dlg")),p=Ws(q),q.querySelectorAll('[data-act="close-modal"]').forEach(K=>{K.addEventListener("click",()=>Lt())}),q.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",K=>{K.target===K.currentTarget&&Lt()}),q.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const K=d;d=null,i=null,Ve(),Wt(),K?.()}),q.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!v||!e.withdrawJoinApplication||m)){i=null,Ve(),Wt(),m=!0,B="",Bt();try{if(await e.withdrawJoinApplication(v.requestId,v.withdrawToken),o)return;m=!1,v=null,pe="",G="",R+=1,Y(),k="申请已撤回，修改信息并重新验证后即可再次提交。",Bt()}catch(K){if(o)return;m=!1,B=K instanceof Error?K.message:"暂时无法撤回申请，请稍后再试。",Bt()}}})}}function aa(q,K,we,Se){return`
      <div class="au-field au-consent-field ${$[Se]?"bad":""}" data-f="${Se}">
        <div class="au-check au-consent-row">
          <input id="${q}" type="checkbox" name="${K}" ${we?"checked":""} aria-invalid="${$[Se]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${q}">我已阅读并同意 PACOM </label>${Za?`<a class="au-consent-link" href="${s(Za)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${q}">和</label><a class="au-consent-link" href="${s(Za)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${q}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${Se}-err" aria-live="polite">${s($[Se]??"")}</p>
      </div>
    `}async function da(q){const K=q.replace(/\D/g,"");if(K.length!==9){Le="",Ie=!1,Ut();return}const we=++le;Ie=!0,Le="",Ut();try{const Se=await e.resolveInviteCode(K);if(o||we!==le)return;Ie=!1,Se.valid&&Se.organizationName?(Le=Se.organizationName,delete $.jn_code):(Le="",$.jn_code=Se.message??"邀请码不正确或已失效，请向机构管理员确认。"),ge("jn_code"),Ut()}catch(Se){if(o||we!==le)return;Ie=!1,Le="",$.jn_code=Se instanceof Error?Se.message:"暂时无法核验邀请码，请稍后再试。",ge("jn_code"),Ut()}}function Ut(){const q=t.querySelector('[data-role="jn-code-match"]'),K=t.querySelector('[data-role="jn-nocode-wrap"]');q&&(Le?(q.hidden=!1,q.innerHTML=`${as}<span>目标机构：${s(Le)}</span>`):(q.hidden=!0,q.innerHTML="")),K&&(K.hidden=!!Le)}function Et(){const q=`
      <span data-role="jn-nocode-wrap" ${Le?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,K=`
      <span data-role="jn-novcode-wrap" ${G?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${k?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Qn}<span>${s(k)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${ne?"disabled":""}>
          <div class="au-field ${$.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${q}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(Ne)}" aria-invalid="${$.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Le?"":"hidden"}>
              ${Le?`${as}<span>目标机构：${s(Le)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${s($.jn_code??"")}</p>
          </div>

          <div class="au-field ${$.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${s(C)}" aria-invalid="${$.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${s($.jn_name??"")}</p>
          </div>

          <div class="au-field ${$.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${s(O)}" aria-invalid="${$.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${s($.jn_dept??"")}</p>
          </div>

          <div class="au-field ${$.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(J)}" aria-invalid="${$.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${te>0?"disabled":""}>
                ${te>0?`${te} 秒后重发`:G?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${s($.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${G?`验证码已发送至 ${s(G)}`:""}</p>
          </div>

          <div class="au-field ${$.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${K}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(pe)}" aria-invalid="${$.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${s($.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${$.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Ja("au-jn-pwd-info","设置密码说明",_o)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Pe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(De)}" aria-invalid="${$.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Pe?"隐藏密码":"显示密码"}">
                ${Pe?Ea:Ia}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${s($.jn_pwd??"")}</p>
          </div>

          ${aa("au-jn_consent","jn_consent",Me,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${B?"":"hidden"}>
            ${wa}
            <span data-role="ferr-text">${s(B)}</span>
          </div>

          <button type="submit" class="au-primary" ${ne?"disabled":""}>
            ${ne?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Yt(){const q=ns(re),K=pa(Ce),we=K>=_a*.8?`${K} / ${_a}`:"",Se=`
      <span data-role="ap-novcode-wrap" ${P?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${ne?"disabled":""}>
          <div class="au-field ${$.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Ja("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${s(N)}" aria-invalid="${$.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${s($.ap_org??"")}</p>
          </div>

          <div class="au-field ${$.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${re?"":"is-placeholder"}" aria-label="省份" aria-invalid="${$.ap_region?"true":"false"}">
                  <option value="" ${re?"":"selected"}>省份</option>
                  ${_i.map(([qe])=>`<option value="${s(qe)}" ${re===qe?"selected":""}>${s(qe)}</option>`).join("")}
                </select>
                ${os}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${Ee?"":"is-placeholder"}" aria-label="城市" ${re?"":"disabled"} aria-invalid="${$.ap_region?"true":"false"}">
                  <option value="" ${Ee?"":"selected"}>城市</option>
                  ${q.map(qe=>`<option value="${s(qe)}" ${Ee===qe?"selected":""}>${s(qe)}</option>`).join("")}
                </select>
                ${os}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${s($.ap_region??"")}</p>
          </div>

          <div class="au-field ${$.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${s(Ge)}" aria-invalid="${$.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${s($.ap_name??"")}</p>
          </div>

          <div class="au-field ${$.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${s(Fe)}" aria-invalid="${$.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${s($.ap_dept??"")}</p>
          </div>

          <div class="au-field ${$.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Ja("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(rt)}" aria-invalid="${$.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${s($.ap_email??"")}</p>
          </div>

          <div class="au-field ${$.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(Ye)}" aria-invalid="${$.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Q>0?"disabled":""}>
                ${Q>0?`${Q} 秒后重发`:P?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${s($.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${P?`验证码已发送至 ${s(P)}`:""}</p>
          </div>

          <div class="au-field ${$.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${Se}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(ke)}" aria-invalid="${$.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${s($.ap_sms??"")}</p>
          </div>

          <div class="au-field ${$.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${$.ap_overview?"true":"false"}">${s(Ce)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${s($.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${we?"":"hidden"}>${s(we)}</p>
          </div>

          ${aa("au-ap_consent","ap_consent",x,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${B?"":"hidden"}>
            ${wa}
            <span data-role="ferr-text">${s(B)}</span>
          </div>

          <button type="submit" class="au-primary" ${ne?"disabled":""}>
            ${ne?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ln(){const q=Xn(J);if(q){$.jn_account=q,ge("jn_account"),t.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete $.jn_account,ge("jn_account");const K=Ft(J),we=++R,Se=t.querySelector('[data-act="jn-send-code"]');Se&&(Se.disabled=!0,Se.textContent="发送中…");try{const qe=await e.sendVerificationCode({target:K,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||we!==R||Ft(J)!==K)return;G=qe.maskedTarget||Sa(K);const dt=t.querySelector("#au-jn_account-hint");dt&&(dt.textContent=`验证码已发送至 ${G}`);const pt=t.querySelector('[data-role="jn-novcode-wrap"]');pt&&(pt.hidden=!1),tt(qe.cooldownSeconds||60),Se&&(Se.disabled=!0,Se.textContent=`${te} 秒后重发`),t.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(qe){if(o||we!==R||Ft(J)!==K)return;Se&&(Se.disabled=!1,Se.textContent=G?"重新获取":"获取验证码"),B=qe instanceof Error?qe.message:"暂时无法发送验证码，请稍后再试。",Be()}}async function Pa(){const q=$a(Ye);if(q){$.ap_phone=q,ge("ap_phone"),t.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete $.ap_phone,ge("ap_phone");const K=Ft(Ye),we=++ve,Se=t.querySelector('[data-act="ap-send-code"]');Se&&(Se.disabled=!0,Se.textContent="发送中…");try{const qe=await e.sendVerificationCode({target:K,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||we!==ve||Ft(Ye)!==K)return;P=qe.maskedTarget||Sa(K);const dt=t.querySelector("#au-ap_phone-hint");dt&&(dt.textContent=`验证码已发送至 ${P}`);const pt=t.querySelector('[data-role="ap-novcode-wrap"]');pt&&(pt.hidden=!1),ie(qe.cooldownSeconds||60),Se&&(Se.disabled=!0,Se.textContent=`${Q} 秒后重发`),t.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(qe){if(o||we!==ve||Ft(Ye)!==K)return;Se&&(Se.disabled=!1,Se.textContent=P?"重新获取":"获取验证码"),B=qe instanceof Error?qe.message:"暂时无法发送验证码，请稍后再试。",Be()}}function rn(q){M.bind(q);const K=q.querySelector("#au-jn_code"),we=q.querySelector("#au-jn_name"),Se=q.querySelector("#au-jn_dept"),qe=q.querySelector("#au-jn_account"),dt=q.querySelector("#au-jn_vcode"),pt=q.querySelector("#au-jn_pwd"),kt=q.querySelector("#au-jn_consent");K?.addEventListener("input",()=>{Ne=Xo(K.value),K.value=Ne,($.jn_code||B)&&(delete $.jn_code,B="",ge("jn_code"),Be()),da(Ne)}),we?.addEventListener("input",()=>{C=we.value,($.jn_name||B)&&(delete $.jn_name,B="",ge("jn_name"),Be())}),Se?.addEventListener("input",()=>{O=Se.value,$.jn_dept&&(delete $.jn_dept,ge("jn_dept"))}),qe?.addEventListener("input",()=>{if(J=qe.value,R+=1,G||te>0){G="",Y();const ct=q.querySelector("#au-jn_account-hint");ct&&(ct.textContent="");const et=q.querySelector('[data-role="jn-novcode-wrap"]');et&&(et.hidden=!0),M.close(!1);const Ae=q.querySelector('[data-act="jn-send-code"]');Ae&&(Ae.disabled=!1,Ae.textContent="获取验证码")}($.jn_account||B)&&(delete $.jn_account,B="",ge("jn_account"),Be())}),dt?.addEventListener("input",()=>{pe=dt.value.replace(/\D/g,"").slice(0,6),dt.value=pe,($.jn_vcode||B)&&(delete $.jn_vcode,B="",ge("jn_vcode"),Be())}),pt?.addEventListener("input",()=>{De=pt.value,($.jn_pwd||B)&&(delete $.jn_pwd,B="",ge("jn_pwd"),Be())}),kt?.addEventListener("change",()=>{Me=kt.checked,Me&&$.jn_consent&&(delete $.jn_consent,ge("jn_consent"))}),q.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ct=>{Pe=!Pe;const et=ct.currentTarget;if(pt){const Ae=pt.selectionStart,Je=pt.selectionEnd;pt.type=Pe?"text":"password",pt.focus({preventScroll:!0}),Ae!==null&&Je!==null&&pt.setSelectionRange(Ae,Je)}et.setAttribute("aria-label",Pe?"隐藏密码":"显示密码"),et.innerHTML=Pe?Ea:Ia}),q.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ct=>{const et=Xn(J);if(et){$.jn_account=et,ge("jn_account"),qe?.focus({preventScroll:!0});return}if(!Me){d=()=>{Me=!0,kt&&(kt.checked=!0),delete $.jn_consent,ge("jn_consent"),ln()},vt("consent_ask",ct.currentTarget);return}ln()}),q.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ct=>{if(ct.preventDefault(),ne)return;$={},B="",k&&(k="",q.querySelector('[data-role="jn-form-notice"]')?.remove());const et=Ne.replace(/\D/g,"");if(et.length!==9)$.jn_code="请输入 9 位机构邀请码";else if(!Le){const Ze=++le;Ie=!0;try{const lt=await e.resolveInviteCode(et);if(o||Ze!==le)return;Ie=!1,lt.valid&&lt.organizationName?(Le=lt.organizationName,Ut()):$.jn_code=lt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(lt){if(o||Ze!==le)return;Ie=!1,$.jn_code=lt instanceof Error?lt.message:"暂时无法核验邀请码，请稍后再试。"}}C.trim()?pa(C.trim())>Ya&&($.jn_name=`姓名不超过 ${Ya} 个字`):$.jn_name="请输入姓名",pa(O.trim())>Kn&&($.jn_dept=`部门 / 职务不超过 ${Kn} 个字`);const Ae=Xn(J);Ae&&($.jn_account=Ae),/^\d{6}$/.test(pe.trim())||($.jn_vcode="请输入 6 位验证码");const Je=Lo(De);Je&&($.jn_pwd=Je),Me||($.jn_consent="请阅读并同意隐私政策和使用条款");for(const Ze of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])ge(Ze);if(Be(),Object.keys($).length>0){const Ze=Object.keys($)[0];q.querySelector(`#au-${Ze}`)?.focus({preventScroll:!0});return}ne=!0,ot("正在提交…","注册并申请加入");try{if(v=await e.registerAndJoin({inviteCode:et,displayName:C.trim(),departmentTitle:O.trim()||void 0,account:Ft(J),verificationCode:pe.trim(),password:De,consentAcceptedAt:new Date().toISOString()}),o)return;ne=!1,Bt()}catch(Ze){if(o)return;ne=!1,B=Ze instanceof Error?Ze.message:"暂时无法提交申请，请稍后再试。",ot("正在提交…","注册并申请加入"),Be()}})}function na(q){M.bind(q),qi(q);const K=q.querySelector("#au-ap_org"),we=q.querySelector("#au-ap_prov"),Se=q.querySelector("#au-ap_city"),qe=q.querySelector("#au-ap_name"),dt=q.querySelector("#au-ap_dept"),pt=q.querySelector("#au-ap_email"),kt=q.querySelector("#au-ap_phone"),ct=q.querySelector("#au-ap_sms"),et=q.querySelector("#au-ap_overview"),Ae=q.querySelector("#au-ap_overview-count"),Je=q.querySelector("#au-ap_consent");K?.addEventListener("input",()=>{N=K.value,($.ap_org||B)&&(delete $.ap_org,B="",ge("ap_org"),Be())}),we?.addEventListener("change",()=>{re=we.value,we.classList.toggle("is-placeholder",!re);const Ze=ns(re);Ee=Ze.length===1?Ze[0]:"",Se&&(Se.disabled=!re,Se.innerHTML=`<option value="" ${Ee?"":"selected"}>城市</option>`+Ze.map(lt=>`<option value="${s(lt)}" ${Ee===lt?"selected":""}>${s(lt)}</option>`).join(""),Se.classList.toggle("is-placeholder",!Ee)),re&&Ee&&$.ap_region&&(delete $.ap_region,ge("ap_region"))}),Se?.addEventListener("change",()=>{Ee=Se.value,Se.classList.toggle("is-placeholder",!Ee),re&&Ee&&$.ap_region&&(delete $.ap_region,ge("ap_region"))}),qe?.addEventListener("input",()=>{Ge=qe.value,($.ap_name||B)&&(delete $.ap_name,B="",ge("ap_name"),Be())}),dt?.addEventListener("input",()=>{Fe=dt.value,$.ap_dept&&(delete $.ap_dept,ge("ap_dept"))}),pt?.addEventListener("input",()=>{rt=pt.value,($.ap_email||B)&&(delete $.ap_email,B="",ge("ap_email"),Be())}),kt?.addEventListener("input",()=>{if(Ye=kt.value,ve+=1,P||Q>0){P="",ce();const Ze=q.querySelector("#au-ap_phone-hint");Ze&&(Ze.textContent="");const lt=q.querySelector('[data-role="ap-novcode-wrap"]');lt&&(lt.hidden=!0),M.close(!1);const wt=q.querySelector('[data-act="ap-send-code"]');wt&&(wt.disabled=!1,wt.textContent="获取验证码")}($.ap_phone||B)&&(delete $.ap_phone,B="",ge("ap_phone"),Be())}),ct?.addEventListener("input",()=>{ke=ct.value.replace(/\D/g,"").slice(0,6),ct.value=ke,($.ap_sms||B)&&(delete $.ap_sms,B="",ge("ap_sms"),Be())}),et?.addEventListener("input",()=>{Ce=et.value;const Ze=pa(Ce);Ae&&(Ze>=_a*.8?(Ae.textContent=`${Ze} / ${_a}`,Ae.hidden=!1):Ae.hidden=!0),$.ap_overview&&Ze<=_a&&(delete $.ap_overview,ge("ap_overview"))}),Je?.addEventListener("change",()=>{x=Je.checked,x&&$.ap_consent&&(delete $.ap_consent,ge("ap_consent"))}),q.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Ze=>{const lt=$a(Ye);if(lt){$.ap_phone=lt,ge("ap_phone"),kt?.focus({preventScroll:!0});return}if(!x){d=()=>{x=!0,Je&&(Je.checked=!0),delete $.ap_consent,ge("ap_consent"),Pa()},vt("consent_ask",Ze.currentTarget);return}Pa()}),q.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Ze=>{if(Ze.preventDefault(),ne)return;$={},B="",N.trim()?pa(N.trim())>Os&&($.ap_org=`机构名称不超过 ${Os} 个字`):$.ap_org="请输入机构名称",(!re||!Ee)&&($.ap_region="请选择所在地区"),Ge.trim()?pa(Ge.trim())>Ya&&($.ap_name=`姓名不超过 ${Ya} 个字`):$.ap_name="请输入姓名",pa(Fe.trim())>Kn&&($.ap_dept=`部门 / 职务不超过 ${Kn} 个字`),Tn(rt)||($.ap_email="请输入有效的电子邮箱");const lt=$a(Ye);lt&&($.ap_phone=lt),/^\d{6}$/.test(ke.trim())||($.ap_sms="请输入 6 位短信验证码"),pa(Ce)>_a&&($.ap_overview=`项目概况不超过 ${_a} 个字`),x||($.ap_consent="请阅读并同意隐私政策和使用条款");for(const wt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])ge(wt);if(Be(),Object.keys($).length>0){const wt=Object.keys($)[0],Jt=wt==="ap_region"?re?"au-ap_city":"au-ap_prov":`au-${wt}`;q.querySelector(`#${Jt}`)?.focus({preventScroll:!0});return}ne=!0,ot("正在提交…","提交开通申请");try{if(b=await e.submitOrgApplication({organizationName:N.trim(),province:re,city:Ee,contactName:Ge.trim(),departmentTitle:Fe.trim()||void 0,email:Ft(rt),phone:Ft(Ye),smsCode:ke.trim(),projectOverview:Ce.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;ne=!1,Bt()}catch(wt){if(o)return;ne=!1,B=wt instanceof Error?wt.message:"暂时无法提交开通申请，请稍后再试。",ot("正在提交…","提交开通申请"),Be()}})}function oa(){M.close(!1);const q=t.querySelector('[data-role="reg-body-host"]');q&&(n==="join"?(q.innerHTML=Et(),rn(q)):(q.innerHTML=Yt(),na(q)))}function _t(q,K=!1){n===q||ne||(n=q,$={},B="",k="",t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(we=>{const Se=we.dataset.tab===q;we.setAttribute("aria-selected",String(Se)),we.tabIndex=Se?0:-1,Se&&K&&we.focus({preventScroll:!0})}),_(!0),oa(),t.querySelector(".au-left")?.scrollTo({top:0}))}function Tt(){if(b)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${s(b.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${s(b.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${$o}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${s(b.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${s(b.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const q=v;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${s(q.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${s(q.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${s(q.requestId)}" aria-label="复制申请单号" title="复制申请单号">${$o}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${s(q.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${s(q.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${B?"":"hidden"}>
          ${wa}
          <span data-role="ferr-text">${s(B)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${e.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${m?"disabled":""}>${m?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function dn(q){$e(),U=q,de=window.setInterval(()=>{U-=1,U<=0&&$e();const K=t.querySelector('[data-act="iv-send-sec"]');K&&(K.disabled=U>0,K.textContent=U>0?`${U} 秒后重发`:ae?"重新获取":"获取验证码")},1e3)}function Mt(q){return q.requiredSecondaryChannel!==void 0?q.requiredSecondaryChannel:Qa(q.kind,q.role,q.targetChannel)}function xa(q){return Ft(q).toLowerCase().replace(/[\s\-()]/g,"")}function jn(q,K){if(!q)return!1;const we=xa(K.targetValue);if(!we)return!1;const Se=K.targetChannel==="email"?q.email:q.phone;return!!Se&&xa(Se)===we}async function Rt(q){const K=q==="phone"?$a(W):Tn(W)?"":"请输入有效的电子邮箱";if(K){$.iv_sec=K,ge("iv_sec"),t.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete $.iv_sec,ge("iv_sec");const we=Ft(W),Se=++se,qe=t.querySelector('[data-act="iv-send-sec"]');qe&&(qe.disabled=!0,qe.textContent="发送中…");try{const dt=await e.sendVerificationCode({target:we,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||Se!==se||Ft(W)!==we)return;ae=dt.maskedTarget||Sa(we);const pt=t.querySelector("#au-iv_sec-hint");pt&&(pt.textContent=`验证码已发送至 ${ae}`);const kt=t.querySelector('[data-role="iv-novcode-wrap"]');kt&&(kt.hidden=!1),dn(dt.cooldownSeconds||60),qe&&(qe.disabled=!0,qe.textContent=`${U} 秒后重发`),t.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(dt){if(o||Se!==se||Ft(W)!==we)return;qe&&(qe.disabled=!1,qe.textContent=ae?"重新获取":"获取验证码"),B=dt instanceof Error?dt.message:"暂时无法发送验证码，请稍后再试。",Be()}}function mt(){if(S)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(j&&j.status==="accepted"){const Ae=j.kind==="owner",Je=Ae?"机构已完成开通":"邀请已被接受",Ze=f?`该${Ae?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${s(j.organizationName)}</b>。`:`该${Ae?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${s(j.organizationName)}</b>。`;return{title:`${Je} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Je}</h1>
          <p class="au-lead">${Ze}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"进入工作区":"前往登录"}</span></button>
        `}}if(V||!j||j.status!=="pending"){const Ae=j?.kind==="owner",Je=j?.organizationName?s(j.organizationName):"",Ze=j?.inviterName?s(j.inviterName):"机构管理员";let lt="邀请链接已失效",wt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return V?wt=s(V):j?.status==="expired"?(lt=Ae?"开通链接已过期":"邀请链接已过期",wt=Ae?`开通${Je?`<b>${Je}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Je?`<b>${Je}</b>的`:""}邀请链接已过期，请联系${Ze}重新发送。`):j?.status==="revoked"&&(lt=Ae?"开通链接已撤销":"邀请已撤销",wt=Ae?`开通${Je?`<b>${Je}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Je?`<b>${Je}</b>的`:""}邀请已被撤销，如需加入请联系${Ze}重新发送。`),{title:`${lt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${lt}</h1>
          <p class="au-lead">${wt}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"返回工作区":"返回登录"}</span></button>
        `}}const q=j,K=q.kind==="owner",we=K?"开通机构":"加入机构",Se=q.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",qe=q.targetChannel==="phone"?es(q.targetValue):q.targetValue;if(f){if(jn(f,q)){const lt=K?`<b>${s(q.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${s(q.expiresAt)}</span>`:`${s(q.inviterName||"机构管理员")}邀请你以${s(q.roleLabel||"成员")}身份加入<b>${s(q.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${s(q.expiresAt)}</span>`;return{title:`${we} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${we}</h1>
            <p class="au-lead">${lt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${s(q.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${s(q.roleLabel||(K?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${s(f.displayName)} ｜ ${s(qe)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${B?"":"hidden"}>
              ${wa}
              <span data-role="ferr-text">${s(B)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${ne?"disabled":""}>
              ${ne?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${K?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ae=Sa(q.targetValue),Je=f.email||(f.phone?es(f.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${K?`该开通链接面向 <b>${s(Ae)}</b> 开通${s(q.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${s(Ae)}</b> 加入${s(q.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${s(f.displayName)}${Je?` ｜ ${s(Je)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${s(Ae)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(q.accountExists){const Ae=K?`<b>${s(q.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${s(q.expiresAt)}</span>`:`${s(q.inviterName||"机构管理员")}邀请你以${s(q.roleLabel||"成员")}身份加入<b>${s(q.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${s(q.expiresAt)}</span>`;return{title:`${we} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${we}</h1>
          <p class="au-lead">${Ae}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${s(q.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${s(q.roleLabel||(K?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${s(qe)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${K?"登录并开通":"登录并加入"}</span></button>
        `}}const dt=K?`<b>${s(q.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${s(q.expiresAt)}</span>`:`${s(q.inviterName||"机构管理员")}邀请你以${s(q.roleLabel||"成员")}身份加入<b>${s(q.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${s(q.expiresAt)}</span>`,pt=K?"完成开通":"注册并加入",kt=Mt(q),ct=K?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${ts}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${q.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${s(qe)}</span>
            </div>
            ${q.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${q.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${s(q.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${Se}</span>
            <span class="au-lab-status">${ts}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${s(qe)}</span>
          </div>
        </div>`,et=kt?(()=>{const Ae=kt==="phone",Je=Ae?"手机号码":"电子邮箱",Ze=Ae?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",lt=Ae?"短信验证码":"邮件验证码",wt=Ae?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${$.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Je}</label>
                  ${Ja("au-iv-sec-info",`${Je}说明`,[Ze])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ae?"tel":"email"}" inputmode="${Ae?"tel":"email"}" autocomplete="${Ae?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(W)}" aria-invalid="${$.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${U>0?"disabled":""}>
                  ${U>0?`${U} 秒后重发`:ae?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${s($.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ae?`验证码已发送至 ${s(ae)}`:""}</p>
            </div>

            <div class="au-field ${$.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${lt}</label>
                <span data-role="iv-novcode-wrap" ${ae?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${wt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(ee)}" aria-invalid="${$.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${s($.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${we} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${we}</h1>
        <p class="au-lead">${dt}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${ne?"disabled":""}>
            ${ct}

            <div class="au-field ${$.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${s(A)}" aria-invalid="${$.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${s($.iv_name??"")}</p>
            </div>

            ${et}

            <div class="au-field ${$.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Ja("au-iv-pwd-info","设置密码说明",_o)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${je?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${s(he)}" aria-invalid="${$.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${je?"隐藏密码":"显示密码"}">
                  ${je?Ea:Ia}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${s($.iv_pwd??"")}</p>
            </div>

            ${aa("au-iv_consent","iv_consent",Te,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${B?"":"hidden"}>
              ${wa}
              <span data-role="ferr-text">${s(B)}</span>
            </div>

            <button type="submit" class="au-primary" ${ne?"disabled":""}>
              ${ne?`<span class="au-spinner" aria-hidden="true"></span><span>${K?"正在开通…":"正在提交…"}</span>`:`<span>${pt}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function yt(){M.bind(t),t.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{He(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),t.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!j)return;const et=`#invite?token=${encodeURIComponent(j.token)}`,Ae=j.kind==="owner"?`登录后即可开通${j.organizationName}`:`登录后即可加入${j.organizationName}`;He(),a.onGoLoginForInvite?a.onGoLoginForInvite(j.targetValue,Ae,et):a.onBackToLogin()}),t.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!j)return;const et=`#invite?token=${encodeURIComponent(j.token)}`,Je=`请使用 ${Sa(j.targetValue)} 登录以${j.kind==="owner"?"开通机构":"接受邀请"}`;He(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(et,Je):a.onBackToLogin()}),t.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(ne||!j)){ne=!0,B="",Bt();try{const et=await e.acceptInvitation({token:j.token});if(o)return;He(),a.onAuthenticated(et)}catch(et){if(o)return;ne=!1,B=et instanceof Error?et.message:"暂时无法确认加入，请稍后再试。",Bt()}}});const q=t.querySelector('form[data-reg-form="invite"]');if(!q||!j)return;const K=t.querySelector("#au-iv_name"),we=t.querySelector("#au-iv_sec"),Se=t.querySelector("#au-iv_seccode"),qe=t.querySelector("#au-iv_pwd"),dt=t.querySelector("#au-iv_consent"),pt=j.kind==="owner",kt=pt?"完成开通":"注册并加入",ct=Mt(j);K?.addEventListener("input",()=>{A=K.value,($.iv_name||B)&&(delete $.iv_name,B="",ge("iv_name"),Be())}),we?.addEventListener("input",()=>{if(W=we.value,se+=1,ae||U>0){ae="",$e();const et=t.querySelector("#au-iv_sec-hint");et&&(et.textContent="");const Ae=t.querySelector('[data-role="iv-novcode-wrap"]');Ae&&(Ae.hidden=!0),M.close(!1);const Je=t.querySelector('[data-act="iv-send-sec"]');Je&&(Je.disabled=!1,Je.textContent="获取验证码")}($.iv_sec||B)&&(delete $.iv_sec,B="",ge("iv_sec"),Be())}),Se?.addEventListener("input",()=>{ee=Se.value.replace(/\D/g,"").slice(0,6),Se.value=ee,($.iv_seccode||B)&&(delete $.iv_seccode,B="",ge("iv_seccode"),Be())}),qe?.addEventListener("input",()=>{he=qe.value,($.iv_pwd||B)&&(delete $.iv_pwd,B="",ge("iv_pwd"),Be())}),dt?.addEventListener("change",()=>{Te=dt.checked,Te&&$.iv_consent&&(delete $.iv_consent,ge("iv_consent"))}),t.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",et=>{if(!ct)return;const Ae=ct==="phone"?$a(W):Tn(W)?"":"请输入有效的电子邮箱";if(Ae){$.iv_sec=Ae,ge("iv_sec"),we?.focus({preventScroll:!0});return}if(!Te){d=()=>{Te=!0,dt&&(dt.checked=!0),delete $.iv_consent,ge("iv_consent"),Rt(ct)},vt("consent_ask",et.currentTarget);return}Rt(ct)}),t.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",et=>{je=!je;const Ae=et.currentTarget;if(qe){const Je=qe.selectionStart,Ze=qe.selectionEnd;qe.type=je?"text":"password",qe.focus({preventScroll:!0}),Je!==null&&Ze!==null&&qe.setSelectionRange(Je,Ze)}Ae.setAttribute("aria-label",je?"隐藏密码":"显示密码"),Ae.innerHTML=je?Ea:Ia}),q.addEventListener("submit",async et=>{if(et.preventDefault(),ne||!j)return;if($={},B="",A.trim()?pa(A.trim())>Ya&&($.iv_name=`姓名不超过 ${Ya} 个字`):$.iv_name="请输入姓名",ct){const Ze=ct==="phone"?$a(W):Tn(W)?"":"请输入有效的电子邮箱";Ze&&($.iv_sec=Ze),/^\d{6}$/.test(ee.trim())||($.iv_seccode=ct==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ae=Lo(he);Ae&&($.iv_pwd=Ae),Te||($.iv_consent="请阅读并同意隐私政策和使用条款");const Je=ct?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Ze of Je)ge(Ze);if(Be(),Object.keys($).length>0){const Ze=Object.keys($)[0];t.querySelector(`#au-${Ze}`)?.focus({preventScroll:!0});return}ne=!0,ot(pt?"正在开通…":"正在提交…",kt);try{const Ze=await e.acceptInvitation({token:j.token,displayName:A.trim(),password:he,consentAcceptedAt:new Date().toISOString(),...ct?{secondaryContact:Ft(W),secondaryVerificationCode:ee.trim()}:{}});if(o)return;He(),a.onAuthenticated(Ze)}catch(Ze){if(o)return;ne=!1,B=Ze instanceof Error?Ze.message:"暂时无法完成激活，请稍后再试。",ot(pt?"正在开通…":"正在提交…",kt),Be()}})}function Bt(){F?.(),F=null,M.close(!1);let q="";if(v||b){const K=Tt();document.title=K.title,q=K.bodyHtml}else if(I){const K=mt();document.title=K.title,q=K.bodyHtml}else document.title="注册 ｜ PACOM Station",q=`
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
              <div class="au-logo">${Ns}</div>
              ${q}
            </main>
          </div>
          ${zs()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,t.querySelectorAll('[data-act="back-login"]').forEach(K=>{K.addEventListener("click",()=>{He(),a.onBackToLogin()})}),t.querySelectorAll('[data-act="open-contact"]').forEach(K=>{K.addEventListener("click",we=>{vt("contact",we.currentTarget)})}),t.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",K=>{!v||!e.withdrawJoinApplication||m||vt("withdraw_confirm",K.currentTarget)}),t.querySelectorAll('[data-act="copy-receipt"]').forEach(K=>{K.addEventListener("click",()=>{const we=K.dataset.copyVal??"";we&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(we).catch(()=>{}),K.classList.add("is-copied"),K.setAttribute("aria-label","已复制申请单号"),K.innerHTML=Li,_e!==null&&window.clearTimeout(_e),_e=window.setTimeout(()=>{_e=null,K.classList.remove("is-copied"),K.setAttribute("aria-label","复制申请单号"),K.innerHTML=$o},1800))})}),!v&&!b&&!I?(t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(K=>{K.addEventListener("click",()=>{const we=K.dataset.tab;we&&_t(we,!1)}),K.addEventListener("keydown",we=>{const Se=va.indexOf(n);we.key==="ArrowRight"?(we.preventDefault(),_t(va[(Se+1)%va.length],!0)):we.key==="ArrowLeft"?(we.preventDefault(),_t(va[(Se-1+va.length)%va.length],!0)):we.key==="Home"?(we.preventDefault(),_t(va[0],!0)):we.key==="End"&&(we.preventDefault(),_t(va[va.length-1],!0))})}),oa(),_(!1),document.fonts?.ready.then(()=>{o||_(!1)})):I&&!S&&yt(),F=Us(t)}Bt(),I&&h&&!v&&!b?(async()=>{try{const q=await e.getInvitationPreview(h);if(o)return;if(j=q,A=q.prefillName??"",S=!1,Bt(),!f&&q.status==="pending"&&!q.accountExists){const K=Mt(q),we=A.trim()?K?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";t.querySelector(we)?.focus({preventScroll:!0})}}catch(q){if(o)return;S=!1,V=q instanceof Error?q.message:"暂时无法读取邀请信息，请稍后再试。",Bt()}})():!I&&!v&&!b&&Ne.replace(/\D/g,"").length===9&&(da(Ne),t.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function bn(t){const e=t.replace(/^#\/?/,"").split("?")[0]??"";return e==="login"||e==="register"||e==="join"||e==="apply"||e==="invite"}function Yn(t){const e=t.replace(/^#\/?/,""),[a="",o=""]=e.split("?"),n=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(n.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const i=n.get("tab");return{kind:"register",initialMode:a==="apply"||i==="apply"?"apply":"join",prefillCode:n.get("code")??void 0}}return{kind:"login"}}const Ul=["org_admin","project_admin","operator","space_user"],Jn=[{key:"login",label:"登录",group:"auth",hash:"#login",sessionRole:null},{key:"reg-join",label:"加入已有机构",group:"auth",hash:"#register",sessionRole:null},{key:"status-join",label:"加入申请已提交",group:"auth",hash:"#register",sessionRole:null,joinReceipt:{requestId:"JR-20261127-8421",organizationName:"广州国家实验室",maskedAccount:"138 •••• 8000",status:"pending_approval",submittedAt:"2026-11-27T09:30:00Z",withdrawToken:"demo-preset-wt-8421"}},{key:"reg-apply",label:"申请开通机构",group:"auth",hash:"#apply",sessionRole:null},{key:"status-apply",label:"开通申请已提交",group:"auth",hash:"#apply",sessionRole:null,applyReceipt:{applicationId:"APP-20261127-3902",organizationName:"广州天环智能科技有限公司",region:"广东省 广州市",maskedEmail:"c•••@company.com",status:"pending_review",submittedAt:"2026-11-27T09:35:00Z"}},{key:"inv-member",label:"成员邀请 ｜ 新账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:null},{key:"inv-admin-email",label:"机构管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=admin-email",sessionRole:null},{key:"inv-admin-phone",label:"机构管理员邀请 ｜ 补绑邮箱",group:"invite",hash:"#invite?token=admin-phone",sessionRole:null},{key:"inv-proj-email",label:"项目管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=project-admin-email",sessionRole:null},{key:"inv-owner",label:"机构审核通过 ｜ 开通机构",group:"invite",hash:"#invite?token=owner-demo",sessionRole:null},{key:"inv-existing",label:"已有账户受邀 ｜ 引导登录",group:"invite",hash:"#invite?token=existing-demo",sessionRole:null},{key:"inv-signed-match",label:"已登录 ｜ 确认加入",group:"invite",hash:"#invite?token=existing-demo",sessionRole:"operator"},{key:"inv-signed-mismatch",label:"已登录 ｜ 切换受邀账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:"org_admin"},{key:"inv-expired",label:"邀请链接已过期",group:"terminal",hash:"#invite?token=expired",sessionRole:null},{key:"inv-revoked",label:"邀请已撤销",group:"terminal",hash:"#invite?token=revoked",sessionRole:null},{key:"inv-accepted",label:"邀请已被接受",group:"terminal",hash:"#invite?token=accepted",sessionRole:null},{key:"inv-invalid",label:"邀请链接已失效",group:"terminal",hash:"#invite",sessionRole:null}];async function Vl(t){const e=new Ri;let a=await e.getSession(),o="login",n="",i="",l="",d=window.location.hash&&!bn(window.location.hash)?window.location.hash:"",c=!1;document.querySelector("[data-demo-fab-root]")?.remove();const p=document.createElement("div");p.className="pacom-demo-fab-wrap",p.dataset.demoFabRoot="1",document.body.appendChild(p);function v(h){const I=h??document.body;p.parentElement!==I&&I.appendChild(p),p.classList.toggle("is-docked",!!h)}function b(h,I){const f=h.trim();if(f==="#login")return"login";if(f==="#apply"||f==="#register?tab=apply")return"reg-apply";if(f.startsWith("#register")||f.startsWith("#join"))return"reg-join";if(f.startsWith("#invite")){const j=Yn(f).inviteToken??"";return j?j==="expired"?"inv-expired":j==="revoked"?"inv-revoked":j==="accepted"?"inv-accepted":j.startsWith("owner")?"inv-owner":j==="admin-email"?"inv-admin-email":j==="admin-phone"?"inv-admin-phone":j==="project-admin-email"?"inv-proj-email":j==="existing-demo"?I?"inv-signed-match":"inv-existing":I?"inv-signed-mismatch":"inv-member":"inv-invalid"}return""}function k(){const h=Jn.filter(j=>j.group==="auth"),I=Jn.filter(j=>j.group==="invite"),f=Jn.filter(j=>j.group==="terminal"),S=j=>{const V=o!=="app"&&i===j.key;return`
        <button type="button" class="pacom-demo-role-btn" aria-pressed="${V}" data-demo-preset="${j.key}">
          <span>${j.label}</span>
          ${V?xe("check",14):"<span>→</span>"}
        </button>`};p.innerHTML=`
      ${c?`
          <div class="pacom-demo-fab-panel" role="dialog" aria-label="演示视角切换">
            <div class="pacom-demo-fab-head">
              <span class="pacom-demo-fab-title">演示视角</span>
              <span class="pacom-badge pacom-badge--neutral">模拟数据</span>
            </div>
            <span class="pacom-demo-fab-sub">测试邀请码 482 916 305 ｜ 验证码任意 6 位数字</span>
            <div class="pacom-demo-fab-roles">
              <span class="pacom-demo-fab-sec-title">工作区角色</span>
              ${Ul.map(j=>`
                  <button type="button" class="pacom-demo-role-btn" aria-pressed="${o==="app"&&a?.role===j}" data-demo-pick="${j}">
                    <span>${At[j]}</span>
                    ${o==="app"&&a?.role===j?xe("check",14):""}
                  </button>`).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">登录与注册</span>
              ${h.map(S).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">邀请与开通激活</span>
              ${I.map(S).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">链接异常与终态</span>
              ${f.map(S).join("")}
            </div>
            <div class="pacom-demo-fab-foot">
              <a class="pacom-demo-link" href="./index.html">
                <span>进入生产入口（index.html）</span>
                <span>→</span>
              </a>
            </div>
          </div>`:""}
      <button type="button" class="pacom-demo-fab-pill" aria-expanded="${c}" data-demo-fab-toggle="1" title="切换演示视角">
        <span class="pacom-demo-fab-dot" aria-hidden="true"></span>
        <span>演示</span>
      </button>
    `,p.querySelector("[data-demo-fab-toggle]")?.addEventListener("click",j=>{j.stopPropagation(),c=!c,k(),(c?p.querySelector("[aria-pressed=true]")??p.querySelector("[data-demo-pick]"):p.querySelector("[data-demo-fab-toggle]"))?.focus()}),p.querySelectorAll("[data-demo-pick]").forEach(j=>{j.addEventListener("click",async()=>{const V=j.dataset.demoPick;V&&(c=!1,a=await e.switchDemoRole(V),await F(a))})}),p.querySelectorAll("[data-demo-preset]").forEach(j=>{j.addEventListener("click",async()=>{const V=j.dataset.demoPreset,A=Jn.find(W=>W.key===V);A&&(c=!1,l="",A.sessionRole&&(a=await e.switchDemoRole(A.sessionRole)),await m(A.hash,A.sessionRole===null,{presetKey:A.key,initialJoinReceipt:A.joinReceipt??null,initialApplyReceipt:A.applyReceipt??null}))})})}document.addEventListener("click",h=>{c&&(h.target?.closest("[data-demo-fab-root]")||(c=!1,k()))}),p.addEventListener("keydown",h=>{h.key==="Escape"&&c&&(h.preventDefault(),h.stopPropagation(),c=!1,k(),p.querySelector("[data-demo-fab-toggle]")?.focus())}),p.addEventListener("focusout",h=>{c&&h.relatedTarget instanceof HTMLElement&&!p.contains(h.relatedTarget)&&(c=!1,k())});async function m(h,I,f){Bl(t),qs(t),Ms(t),I&&a&&(await e.logout(),a=null);const S=Yn(h);if(o=S.kind,n=h,i=f?.presetKey??b(h,!!a),window.location.hash!==h&&(window.location.hash=h),k(),S.kind==="register"||S.kind==="invite"){zl(t,e,{initialMode:S.initialMode,prefillCode:S.prefillCode,isInviteRoute:S.kind==="invite",inviteToken:S.inviteToken,currentSession:S.kind==="invite"?a:null,initialJoinReceipt:f?.initialJoinReceipt??null,initialApplyReceipt:f?.initialApplyReceipt??null,onBackToLogin:()=>{l="",m("#login",!1)},onGoLoginForInvite:(j,V,A)=>{l=A,m("#login",!1,{prefillAccount:j,notice:V})},onSwitchAccountForInvite:(j,V)=>{l=j,m("#login",!0,{notice:V})},onBackToWorkspace:()=>{a?F(a):m("#login",!1)},onAuthenticated:j=>{l="",F(j)}});return}Nl(t,e,j=>{if(a=j,l){const V=l;l="",m(V,!1);return}F(j)},{prefillAccount:f?.prefillAccount,notice:f?.notice,onOpenRegister:()=>{l="",m("#register",!1)}})}async function F(h){qs(t),Ms(t),a=h,o="app",n="",i="",k(),(!window.location.hash||bn(window.location.hash))&&(window.location.hash=d||"#home"),d="",await Pl(t,e,h,()=>{l="",d="",m("#login",!0)},void 0,v)}if(window.addEventListener("hashchange",()=>{if(bn(window.location.hash)){if(window.location.hash===n)return;const h=Yn(window.location.hash);(o!==h.kind||window.location.hash!==n)&&m(window.location.hash,o==="app"&&h.kind!=="invite")}}),!a||bn(window.location.hash)){const h=bn(window.location.hash)?window.location.hash:"#login",I=Yn(h);await m(h,!!(a&&I.kind!=="invite"));return}await F(a)}async function Wl(){const t=document.getElementById("app");if(t)try{await Vl(t)}catch(e){t.innerHTML=`<div class="pacom-shell"><div class="pacom-alert-banner">演示环境初始化失败：${String(e)}</div></div>`}}Wl();
