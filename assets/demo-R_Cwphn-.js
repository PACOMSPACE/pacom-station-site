import{E as P,r as me,a as fn,e as o,b as gn,g as bn,c as ks,s as eo,d as Zt,m as to,f as ao,h as xs,P as Fs,I as rn,A as Qt,i as Cs,n as ut,j as js,k as no,l as ea,t as As,o as Ds,v as cn,p as Xt,q as ta,u as _n,w as Jt,x as Ls,C as pn,y as Ca,z as Mn,B as Kn,D as so,F as In,G as Yn,L as Jn,H as Ya,J as Nt,K as Qn,M as Ja,N as Xn,O as es,Q as oo,R as io}from"./auth-shared-B4J-JjOl.js";import{R as bt,g as ja,n as Rt,i as ts,c as kn,a as un,b as lo,z as _s,d as _a,B as dt,e as as,M as Va}from"./contracts-LD0oR717.js";function ro(){const t="2026-11-25T09:00:00Z",e=[];for(let i=1;i<=22;i+=1){const c=i===7?P.floorId:i===8?P.lockedFloor8Id:i===6?P.lockedFloor6Id:`structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-${i}`,m=String(i).padStart(2,"0");e.push({id:c,buildingId:P.buildingId,kind:"above",level:i,name:`${i}F`,areaSqm:i===7?1383.1:i===1?2680:i<=4?1920:1480,plan:{floorId:c,imageUrl:`./media/floors/e/${m}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const a="structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-roof-1";e.push({id:a,buildingId:P.buildingId,kind:"roof",level:99,name:"RF",areaSqm:1260,plan:{floorId:a,imageUrl:"./media/floors/e/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}});const s=[];for(let i=1;i<=12;i+=1){const c=`structure-f-above-${i}`,m=String(i).padStart(2,"0");s.push({id:c,buildingId:P.buildingFId,kind:"above",level:i,name:`${i}F`,areaSqm:i===1?2450:i<=3?2100:1580,plan:{floorId:c,imageUrl:`./media/floors/f/${m}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const n="structure-f-roof-1";return s.push({id:n,buildingId:P.buildingFId,kind:"roof",level:99,name:"RF",areaSqm:960,plan:{floorId:n,imageUrl:"./media/floors/f/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}}),{projects:[{id:P.projectId,name:"广实2号园",city:"广州市",address:"官洲街道星际四路",timezone:"Asia/Shanghai",location:{lat:23.0652,lng:113.3824,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.jpg"},{id:P.project1Id,name:"广实1号园",city:"广州市",address:"官洲街道寰宇一路",timezone:"Asia/Shanghai",location:{lat:23.0681,lng:113.3792,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.jpg"}],buildings:[{id:P.buildingId,projectId:P.projectId,name:"E栋",aboveFloors:22,belowFloors:0,hasRoof:!0,areaSqm:34656.3,imageUrl:"./media/building-e.webp"},{id:P.buildingFId,projectId:P.projectId,name:"F栋",aboveFloors:12,belowFloors:0,hasRoof:!0,areaSqm:21400,imageUrl:"./media/building-f.webp"}],floors:[...e,...s],zones:[{id:"zone-e1f-lobby",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 首层大堂与庭院入口",category:"corridor"},{id:"zone-e1f-power",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 配电房与后勤区",category:"utility"},{id:"zone-e7f-lab-east",floorId:P.floorId,name:"7F 东侧实验区",category:"lab"},{id:"zone-e7f-office-west",floorId:P.floorId,name:"7F 西侧办公区",category:"office"},{id:"zone-e7f-meeting-702",floorId:P.floorId,name:"702 会议室",category:"meeting"},{id:"zone-e7f-corridor",floorId:P.floorId,name:"核心走廊与弱电井",category:"corridor"},{id:"zone-erf-hvac",floorId:a,name:"RF 屋面空调主机与稳压泵区",category:"utility"},{id:"zone-f1f-lobby",floorId:"structure-f-above-1",name:"1F 南入口大堂与弧形展示翼",category:"corridor"},{id:"zone-f8f-office",floorId:"structure-f-above-8",name:"8F 会议与行政办公区",category:"office"},{id:"zone-f11f-sports",floorId:"structure-f-above-11",name:"11F 体育活动与茶歇区",category:"outdoor"},{id:"zone-f12f-lounge",floorId:"structure-f-above-12",name:"12F 休息区、母婴室与桌球室",category:"office"},{id:"zone-frf-plant",floorId:n,name:"RF 屋面设备基础与机房区",category:"utility"}]}}const Ms=ro(),ns=Ms.floors.map(t=>t.id),kt={org_admin:{userId:"demo-org-admin",displayName:"林致远",email:"lin.zhiyuan@pacom.cn",phone:"13800138001",role:"org_admin",roleLabel:bt.org_admin,authMode:"demo",scope:{allowedProjectIds:[P.projectId,P.project1Id],allowedBuildingIds:[P.buildingId,P.buildingFId],allowedFloorIds:[...ns],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},project_admin:{userId:"demo-project-admin",displayName:"陈明轩",email:"chen.mingxuan@pacom.cn",phone:"13800138002",role:"project_admin",roleLabel:bt.project_admin,authMode:"demo",scope:{allowedProjectIds:[P.projectId],allowedBuildingIds:[P.buildingId,P.buildingFId],allowedFloorIds:[...ns],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},operator:{userId:"demo-operator-e7f",displayName:"周宁",email:"zhou.ning@pacom.cn",phone:"13800138003",role:"operator",roleLabel:bt.operator,authMode:"demo",scope:{allowedProjectIds:[P.projectId],allowedBuildingIds:[P.buildingId],allowedFloorIds:[P.floorId],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}},space_user:{userId:"demo-space-user-e7f",displayName:"沈嘉",email:"shen.jia@pacom.cn",phone:"13800138004",role:"space_user",roleLabel:bt.space_user,authMode:"demo",scope:{allowedProjectIds:[P.projectId],allowedBuildingIds:[P.buildingId],allowedFloorIds:[P.floorId],allowedZoneIds:["zone-e7f-lab-east","zone-e7f-meeting-702"],visibleModules:["home","account"],canControlDevices:!0,canManageAlarms:!1,canEditScenes:!1,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}}},Ia="pacom.web.demo.role",ss="pacom.web.demo.spatial.v5",Ut="pacom.web.demo.orgs.v1",os="pacom.web.demo.activeOrg.v1",Qa="pacom.web.demo.deployExt.v1",nt="org-gzlab";function is(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ls(){return{extraDevices:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{[P.floorId]:1},layoutRevisionByFloor:{[P.floorId]:1},deliverySnapshotMeta:{},deferredFloorIds:[],lightMarkers:[{id:"lm-1",deviceId:"dev-e7f-lt-01",floorId:P.floorId,channel:"回路 1",label:"东侧实验台主灯",x:.68,y:.28},{id:"lm-2",deviceId:"dev-e7f-lt-01",floorId:P.floorId,channel:"回路 2",label:"东侧靠窗辅灯",x:.78,y:.36},{id:"lm-3",deviceId:"dev-e7f-lt-02",floorId:P.floorId,channel:"回路 1",label:"702 会议室主灯",x:.24,y:.34}],meshRoles:{"dev-e7f-gw-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-02":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-env-01":{proxy:!0,relay:!0,meshUuid:"mesh-e7f-01"}},edgeSyncByFloor:{[P.floorId]:{version:3,dirty:!1,lastSyncedAt:"2026-11-25T09:00:00Z"}},deviceParams:{},groups:[{id:"grp-mesh-auto-1",track:"mesh_auto",groupType:"灯光联动组（传感-面板）",name:"7F 东侧实验区人感自治联动",floorId:P.floorId,includesAdapter:!0,deviceIds:["dev-e7f-env-01","dev-e7f-lt-01","dev-e7f-gw-01"]},{id:"grp-mesh-dim-1",track:"mesh_auto",groupType:"调光器群控组",name:"7F 照明统一节能群控",floorId:P.floorId,includesAdapter:!0,deviceIds:["dev-e7f-lt-01","dev-e7f-lt-02","dev-e7f-gw-01"]},{id:"grp-cloud-hvac-1",track:"cloud_biz",groupType:"空调业务组",name:"7F 暖通末端统调组",floorId:P.floorId,includesAdapter:!1,deviceIds:["dev-e7f-hvac-01","dev-e7f-hvac-02"]},{id:"grp-cloud-dept-1",track:"cloud_biz",groupType:"行政 / 标牌管控组",name:"702 会议室标牌管控集",floorId:P.floorId,includesAdapter:!1,deviceIds:["dev-e7f-lt-02","dev-e7f-hvac-01"]}],docs:[{id:"doc-hvac-7f",floorId:P.floorId,name:"E7F_暖通空调与末端竣工图_v2.3.pdf",category:"竣工图纸",boundScope:"E栋 7F ｜ 空调末端",updatedAt:"2026-09-12",size:"4.8 MB"},{id:"doc-light-7f",floorId:P.floorId,name:"E7F_强电照明与调光回路拓扑.pdf",category:"回路图纸",boundScope:"E栋 7F ｜ 东侧实验区 / 702 会议室",updatedAt:"2026-09-10",size:"2.6 MB"},{id:"doc-point-map",floorId:P.floorId,name:"E7F_协议点位与蓝牙Mesh映射表.xlsx",category:"点位清单",boundScope:"E栋 7F ｜ 主控网关",updatedAt:"2026-10-04",size:"640 KB"},{id:"doc-fcu-manual",floorId:P.floorId,name:"风机盘管维保与排障手册.pdf",category:"设备手册",boundScope:"东侧实验区 ｜ FCU-01",updatedAt:"2026-08-21",size:"3.1 MB"}]}}class co{mode="demo";batches=new Map;listeners=new Set;traces=[];activeSession=null;inviteMissTimestamps=[];inviteLockedUntil=0;sentCodeTargets=new Set;joinReceipts=new Map;joinWithdrawTokens=new Map;joinAccountByRequestId=new Map;pendingApprovalAccounts=new Set;orgs;activeOrgId;spatial;devices;alarms;workOrders;connections;deliveryBatches;scenes;calendar;rules;members;auditLogs;overrides;deployExt;constructor(){this.orgs=this.loadOrgs();const e=typeof localStorage<"u"?localStorage.getItem(os):null,a=this.orgs.find(i=>i.id===e)??this.orgs[0];this.activeOrgId=a.id,this.spatial=a.spatial,this.overrides=[],this.syncAdminScopesFromSpatial();const s=typeof sessionStorage<"u"?sessionStorage.getItem(Ia):null;s&&kt[s]&&(this.activeSession=structuredClone(kt[s]),this.applyOverridesToSession());const n=new Date().toISOString();this.devices=[{id:"dev-e7f-gw-01",name:"E7F 主控网关-01",category:"gateway",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,logicalZoneId:"zone-e7f-corridor",planPoint:{floorId:P.floorId,planVersion:1,x:.48,y:.52},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.10",portOrChannel:"UDP/47808",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:3,telemetry:{cpuLoad:{key:"cpuLoad",label:"网关负载",value:24,unit:"%",writable:!1,collectedAt:n,stale:!1},subDevicesOnline:{key:"subDevicesOnline",label:"在线子设备",value:"5 / 6",writable:!1,collectedAt:n,stale:!1}}},{id:"dev-e7f-lt-01",name:"东侧实验区主照明回路",category:"lighting",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:P.floorId,planVersion:1,x:.72,y:.34},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G01",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:5,telemetry:{power:{key:"power",label:"开关状态",value:!0,writable:!0,collectedAt:n,stale:!1},dimming:{key:"dimming",label:"亮度",value:80,unit:"%",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-lt-02",name:"702 会议室调光回路",category:"lighting",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,logicalZoneId:"zone-e7f-meeting-702",planPoint:{floorId:P.floorId,planVersion:1,x:.28,y:.38},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G04",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{power:{key:"power",label:"开关状态",value:!1,writable:!0,collectedAt:n,stale:!1},dimming:{key:"dimming",label:"亮度",value:0,unit:"%",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",category:"hvac",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:P.floorId,planVersion:1,x:.66,y:.62},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.21",portOrChannel:"AI-1 / AO-1",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:4,telemetry:{power:{key:"power",label:"运行状态",value:!0,writable:!0,collectedAt:n,stale:!1},mode:{key:"mode",label:"模式",value:"cooling",writable:!0,collectedAt:n,stale:!1},temp:{key:"temp",label:"室内温度",value:23.4,unit:"°C",writable:!1,collectedAt:n,stale:!1},setpoint:{key:"setpoint",label:"设定温度",value:24,unit:"°C",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-hvac-02",name:"西侧办公区 VAV-02",category:"hvac",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,logicalZoneId:"zone-e7f-office-west",planPoint:{floorId:P.floorId,planVersion:1,x:.24,y:.68},physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"modbus_tcp",networkAddress:"10.7.1.32",portOrChannel:"Slave 12",boundAt:n,boundBy:"commissioning-lead"},connectivity:"offline",version:1,telemetry:{power:{key:"power",label:"运行状态",value:!1,writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0},setpoint:{key:"setpoint",label:"设定温度",value:25,unit:"°C",writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0}}},{id:"dev-e7f-env-01",name:"东侧环境传感（温湿/CO₂）",category:"sensor",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:P.floorId,planVersion:1,x:.78,y:.54},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"mqtt",networkAddress:"pacom/e7f/env-01",portOrChannel:"QoS1",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{temp:{key:"temp",label:"温度",value:23.2,unit:"°C",writable:!1,collectedAt:n,stale:!1},humidity:{key:"humidity",label:"湿度",value:52,unit:"%RH",writable:!1,collectedAt:n,stale:!1},co2:{key:"co2",label:"CO₂",value:640,unit:"ppm",writable:!1,collectedAt:n,stale:!1}}}],this.alarms=[{id:"alm-e7f-001",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,deviceId:"dev-e7f-hvac-02",severity:"major",status:"active",title:"西侧办公区 VAV-02 通讯离线",message:"Modbus TCP (10.7.1.32 / Slave 12) 超过 3 个采集周期无心跳响应。",triggeredAt:"2026-11-22T13:15:00Z",workOrderId:"wo-e7f-101"},{id:"alm-e7f-002",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,deviceId:"dev-e7f-env-01",severity:"minor",status:"active",title:"东侧实验区 CO₂ 接近提示阈值",message:"当前 CO₂ 为 640 ppm，建议检查新风联动策略。",triggeredAt:"2026-11-22T13:42:00Z",workOrderId:null}],this.workOrders=[{id:"wo-e7f-101",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,deviceId:"dev-e7f-hvac-02",alarmId:"alm-e7f-001",title:"排查 E7F 西侧 VAV-02 网关链路与物理安装状态",description:"现场确认设备已接线但未完成物理安装复核，需排查终端电阻与地址冲突。",status:"assigned",assigneeId:"eng-field-02",createdAt:"2026-11-22T13:20:00Z",updatedAt:"2026-11-22T13:25:00Z"}],this.connections=[{id:"conn-e7f-bacnet",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,name:"E7F BACnet/IP 暖通采集通道",protocol:"bacnet_ip",endpoint:"10.7.1.10:47808",status:"connected",collectedPoints:48,calculatedPoints:12,lastHeartbeatAt:n},{id:"conn-e7f-dali",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,name:"E7F DALI-2 照明总线",protocol:"dali",endpoint:"DALI-BUS-1 (GW-01)",status:"connected",collectedPoints:24,calculatedPoints:4,lastHeartbeatAt:n},{id:"conn-e7f-modbus",projectId:P.projectId,buildingId:P.buildingId,floorId:P.floorId,name:"E7F 西侧 VAV Modbus TCP",protocol:"modbus_tcp",endpoint:"10.7.1.32:502",status:"degraded",collectedPoints:16,calculatedPoints:2,lastHeartbeatAt:"2026-11-22T12:10:00Z"}],this.deployExt=this.loadDeployExtensions(),this.deployExt.seedDevicesOverride&&this.activeOrgId===nt&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),this.deployExt.connectionsOverride&&(this.connections=structuredClone(this.deployExt.connectionsOverride)),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):[{id:"dlv-e7f-20261120",projectId:P.projectId,floorId:P.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}],this.scenes=[{id:"scn-e7f-morning",projectId:P.projectId,floorId:P.floorId,name:"E7F 晨间科研开启",description:"开启东侧实验区主照明至 80%，并将 FCU-01 设定为 24.0°C 制冷",enabled:!0,scheduleSummary:"工作日 08:30 自动触发",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.dimming",targetValue:80},{deviceId:"dev-e7f-hvac-01",command:"hvac.setpoint",targetValue:24}],lastExecutedAt:"2026-11-22T00:30:00Z"},{id:"scn-e7f-meeting",projectId:P.projectId,floorId:P.floorId,name:"702 会议投影模式",description:"将 702 会议室调光降至 30% 柔光",enabled:!0,scheduleSummary:"手动触发",actions:[{deviceId:"dev-e7f-lt-02",command:"lighting.dimming",targetValue:30}],lastExecutedAt:null},{id:"scn-e7f-night",projectId:P.projectId,floorId:P.floorId,name:"E7F 夜间节能全关",description:"关闭实验区与会议室照明并关闭空调机组",enabled:!0,scheduleSummary:"每日 21:30 夜间巡检",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-lt-02",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-hvac-01",command:"hvac.power",targetValue:!1},{deviceId:"dev-e7f-hvac-02",command:"hvac.power",targetValue:!1}],lastExecutedAt:null}],this.calendar={projectId:P.projectId,version:3,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:"2026-11-20T08:00:00Z"},this.rules=[{id:"rule-lt-01",projectId:P.projectId,category:"lighting",name:"工作日照明定时开启",scopeLabel:"广实2号园 / E栋 7F",summary:"随运行日历上班前 15 分钟开启主照明",enabled:!0,version:2,lastAppliedAt:n,receiptSummary:"2/2 设备回读确认"},{id:"rule-hvac-01",projectId:P.projectId,category:"hvac",name:"实验区暖通预冷与下班关闭",scopeLabel:"广实2号园 / E栋 7F",summary:"上班前 30 分钟预冷至 24°C，下班后 30 分钟关闭",enabled:!0,version:4,lastAppliedAt:n,receiptSummary:"1/2 确认，1 离线待重试"},{id:"rule-wx-01",projectId:P.projectId,category:"weather_area",name:"广州官洲气象源与计费面积口径",scopeLabel:"广实2号园",summary:"采用官洲气象站实况；E栋 34,656.3 m²",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"已同步报表引擎"},{id:"rule-mtr-01",projectId:P.projectId,category:"metering_carbon",name:"电网碳排放因子（南方电网）",scopeLabel:"广实2号园",summary:"0.5271 kgCO₂/kWh ｜ 计量支路自动去重",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"生效中"},{id:"rule-alm-01",projectId:P.projectId,category:"alarm_rules",name:"关键暖通离线 5 分钟升级工单",scopeLabel:"广实2号园 / E栋 7F",summary:"连续 3 周期无心跳触发重要告警，响应 SLA 30 分钟",enabled:!0,version:2,lastAppliedAt:n,receiptSummary:"已生效"},{id:"rule-tpl-01",projectId:P.projectId,category:"templates",name:"实验室标准 FCU 参数模板",scopeLabel:"项目模板库",summary:"制冷 23–25°C，防冻保护 6°C，回读超时 10s",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"已绑定 2 台设备"}],this.members=Object.values(kt).map((i,c)=>({userId:i.userId,displayName:i.displayName,email:`${i.role.replaceAll("_",".")}@gzlab.ac.cn`,role:i.role,roleLabel:i.roleLabel,scopeSummary:i.scope.allowedZoneIds?.length?`E栋 7F（${i.scope.allowedZoneIds.length} 个授权功能区）`:`${i.scope.allowedProjectIds.length} 项目 / ${i.scope.allowedFloorIds.length} 授权楼层`,status:"active",lastActiveAt:c===0?n:"2026-11-22T12:40:00Z"})),this.auditLogs=[{id:"aud-001",at:"2026-11-22T13:20:00Z",actor:"周宁",role:"operator",action:"work_order.create",target:"wo-e7f-101",result:"success",detail:"由告警 alm-e7f-001 转单"},{id:"aud-002",at:"2026-11-22T13:05:00Z",actor:"陈明轩",role:"project_admin",action:"device.hardware_binding",target:"dev-e7f-lt-01",result:"success",detail:"绑定 DALI-BUS-1 / G01"},{id:"aud-003",at:"2026-11-22T12:50:00Z",actor:"沈嘉",role:"space_user",action:"floor.read",target:"E栋 8F",result:"denied",detail:"403 FORBIDDEN 超出授权楼层"}]}reconcileOverrides(){const e=Date.now();for(const a of this.overrides)a.status==="active"&&new Date(a.expiresAt).getTime()<=e&&(a.status="expired")}applyOverridesToSession(){if(this.reconcileOverrides(),!this.activeSession)return;const e=kt[this.activeSession.role].scope,a=this.overrides.filter(s=>s.targetUserId===this.activeSession.userId&&s.status==="active");this.activeSession.scope.activeOverrides=structuredClone(a),this.activeSession.scope.canEditDeployment=e.canEditDeployment||a.some(s=>s.module==="deployment"),this.activeSession.scope.canEditSettings=e.canEditSettings||a.some(s=>s.module==="settings")}record(e,a,s,n,i){this.traces.unshift({at:new Date().toISOString(),channel:e,operation:a,endpoint:s,request:i,response:n}),this.traces.length>40&&this.traces.pop()}pushAudit(e,a,s,n){const i=this.activeSession;this.auditLogs.unshift({id:`aud-${Date.now().toString(36)}`,at:new Date().toISOString(),actor:i?.displayName??"anonymous",role:i?.role??"space_user",action:e,target:a,result:s,detail:n})}requireSession(){if(!this.activeSession)throw new Error("401 UNAUTHORIZED: 当前未登录");return this.applyOverridesToSession(),this.activeSession}async getSession(){return this.applyOverridesToSession(),this.record("REST","getSession","GET /api/v1/auth/me",this.activeSession??{authenticated:!1}),this.activeSession?structuredClone(this.activeSession):null}async login(e){const a=e.method??"password",s=e.account.trim(),n=this.normalizeContactKey(s);if(!s)throw new Error("400 BAD_REQUEST: 请输入电子邮箱或手机号码");if(a==="sms"){const p=(e.smsCode??e.password??"").trim();if(!/^\d{6}$/.test(p))throw new Error("验证码不正确或已过期");const u=`login:${n}`;if(!this.sentCodeTargets.has(u))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(u)}else if(!(e.password??"").trim())throw new Error("400 BAD_REQUEST: 请输入账户和密码");if(this.pendingApprovalAccounts.has(n))throw new Error("你的加入申请正在等待机构管理员审批，批准后即可登录。");const i=Object.values(kt).find(p=>{const u=!!p.email&&this.normalizeContactKey(p.email)===n,v=!!p.phone&&this.normalizeContactKey(p.phone)===n;return u||v}),c=s.toLowerCase(),m=i?i.role:c.includes("org")||c.includes("admin")?"org_admin":c.includes("proj")?"project_admin":c.includes("space")||c.includes("member")?"space_user":"operator";return this.activeSession=structuredClone(kt[m]),this.applyOverridesToSession(),sessionStorage.setItem(Ia,m),this.record("REST","login","POST /api/v1/auth/login",this.activeSession,{method:a,account:s,rememberMe:!!e.rememberMe}),this.pushAudit("auth.login",this.activeSession.userId,"success",a==="sms"?"短信验证码登录":"密码登录"),structuredClone(this.activeSession)}async logout(){this.pushAudit("auth.logout",this.activeSession?.userId??"-","success"),this.activeSession=null,sessionStorage.removeItem(Ia),this.record("REST","logout","POST /api/v1/auth/logout",{ok:!0})}maskTarget(e){const a=e.trim();if(a.includes("@")){const[n,i]=a.split("@");return n&&i?`${n[0]}•••@${i}`:"••••"}const s=a.replace(/\D/g,"");return s.length===11?`${s.slice(0,3)} •••• ${s.slice(7)}`:s.length>=6?`${s.slice(0,3)} •••• ${s.slice(-4)}`:"••••"}async sendVerificationCode(e){const a=e.target.trim(),s=a.includes("@")?"email":"sms";this.sentCodeTargets.add(`${e.purpose}:${this.normalizeContactKey(a)}`);const n={maskedTarget:this.maskTarget(a),channel:s,cooldownSeconds:60};return this.record("REST","sendVerificationCode","POST /api/v1/auth/verification-codes",n,{purpose:e.purpose,channel:s}),n}async confirmPasswordReset(e){const a=e.account.trim(),s=this.normalizeContactKey(a);if(!a)throw new Error("请输入电子邮箱或手机号码");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const n=`reset:${s}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");if(!e.newPassword||e.newPassword.length<8)throw new Error("密码至少需要 8 个字符");this.sentCodeTargets.delete(n),this.record("REST","confirmPasswordReset","POST /api/v1/auth/password-reset/confirm",{ok:!0},{account:this.maskTarget(a)}),this.pushAudit("auth.password_reset",this.maskTarget(a),"success")}async resolveInviteCode(e){const a=Date.now();if(this.inviteLockedUntil>a)return{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const s=e.replace(/\D/g,""),i={482916305:this.orgs[0]?.name??"广州国家实验室",618204917:"天环智慧园区"}[s];if(!i){if(this.inviteMissTimestamps=this.inviteMissTimestamps.filter(p=>a-p<36e5),this.inviteMissTimestamps.push(a),this.inviteMissTimestamps.length>=10)return this.inviteLockedUntil=a+36e5,this.inviteMissTimestamps=[],{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const m={valid:!1,message:"邀请码不正确或已失效，请向机构管理员确认。"};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",m,{code:s}),m}const c={valid:!0,organizationName:i};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",c,{code:s}),c}async registerAndJoin(e){const a=await this.resolveInviteCode(e.inviteCode);if(!a.valid||!a.organizationName)throw new Error(a.message??"邀请码不正确或已失效，请向机构管理员确认。");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const s=this.normalizeContactKey(e.account),n=`register_join:${s}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");const i=e.account.includes("@")?"email":"phone";if(this.isContactOccupied(i,e.account))throw new Error("该账户已注册，请直接登录或联系机构管理员发送定向邀请。");if(this.pendingApprovalAccounts.has(s))throw new Error("该账户已提交加入申请，正在等待机构管理员审批。");this.sentCodeTargets.delete(n);const c=`JR-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,m=`wt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,p={requestId:c,organizationName:a.organizationName,maskedAccount:this.maskTarget(e.account),status:"pending_approval",submittedAt:new Date().toISOString(),withdrawToken:m};return this.joinReceipts.set(c,p),this.joinWithdrawTokens.set(c,m),this.joinAccountByRequestId.set(c,s),this.pendingApprovalAccounts.add(s),this.record("REST","registerAndJoin","POST /api/v1/auth/register-join",p,{organizationName:a.organizationName,displayName:e.displayName}),p}async withdrawJoinApplication(e,a){const s=this.joinWithdrawTokens.get(e);if(s&&a!==s)throw new Error("撤回凭证无效或已失效，请刷新后重试。");this.joinReceipts.delete(e),this.joinWithdrawTokens.delete(e);const n=this.joinAccountByRequestId.get(e);n&&(this.pendingApprovalAccounts.delete(n),this.joinAccountByRequestId.delete(e)),this.record("REST","withdrawJoinApplication",`DELETE /api/v1/org/join-requests/${e}`,{ok:!0})}async submitOrgApplication(e){if(!/^\d{6}$/.test(e.smsCode.trim()))throw new Error("验证码不正确或已过期");const a=`org_apply:${this.normalizeContactKey(e.phone)}`;if(!this.sentCodeTargets.has(a))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(a);const s=e.province===e.city?e.province:`${e.province} ${e.city}`,n={applicationId:`APP-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,organizationName:e.organizationName.trim(),region:s,maskedEmail:this.maskTarget(e.email),status:"pending_review",submittedAt:new Date().toISOString()};return this.record("REST","submitOrgApplication","POST /api/v1/org/applications",n,{organizationName:n.organizationName,region:s}),n}async getInvitationPreview(e){const a=e.trim(),s=this.orgs[0]?.name??"广州国家实验室",n=new Date(Date.now()+7*864e5).toISOString().slice(0,10);return a==="expired"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"operator",roleLabel:bt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:"2026-11-20",status:"expired"}:a==="revoked"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"operator",roleLabel:bt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"revoked"}:a==="accepted"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"operator",roleLabel:bt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"accepted"}:a.startsWith("owner")?{token:a,kind:"owner",organizationName:"广州天环智能科技有限公司",role:"org_admin",roleLabel:bt.org_admin,targetChannel:"email",targetValue:"chen@company.com",prefillName:"陈志远",accountExists:!1,requiredSecondaryChannel:null,verifiedSecondaryMasked:"139 •••• 9000",expiresAt:n,status:"pending"}:a==="admin-email"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"org_admin",roleLabel:bt.org_admin,targetChannel:"email",targetValue:"zhao.admin@pacom.cn",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:ja("member","org_admin","email"),expiresAt:n,status:"pending"}:a==="admin-phone"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"org_admin",roleLabel:bt.org_admin,targetChannel:"phone",targetValue:"13900139088",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:ja("member","org_admin","phone"),expiresAt:n,status:"pending"}:a==="project-admin-email"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"project_admin",roleLabel:bt.project_admin,targetChannel:"email",targetValue:"wu.proj@pacom.cn",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:ja("member","project_admin","email"),expiresAt:n,status:"pending"}:a==="project-admin-phone"?{token:a,kind:"member",organizationName:s,inviterName:"林致远",role:"project_admin",roleLabel:bt.project_admin,targetChannel:"phone",targetValue:"13700137066",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:ja("member","project_admin","phone"),expiresAt:n,status:"pending"}:a==="existing-demo"?{token:a,kind:"member",organizationName:"天环智慧园区",inviterName:"林致远",role:"operator",roleLabel:bt.operator,targetChannel:"email",targetValue:"zhou.ning@pacom.cn",prefillName:"周宁",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}:{token:a||"member-demo",kind:"member",organizationName:s,inviterName:"林致远",role:"operator",roleLabel:bt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",prefillName:"林明远",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}}normalizeContactKey(e){return e.trim().toLowerCase().replace(/[\s\-()]/g,"")}isContactOccupied(e,a){const s=this.normalizeContactKey(a);return Object.values(kt).some(n=>{const i=e==="email"?n.email:n.phone;return!!i&&this.normalizeContactKey(i)===s})}async acceptInvitation(e){const a=await this.getInvitationPreview(e.token);if(a.status!=="pending")throw new Error("邀请已过期或已失效，请联系邀请人重新发送。");const s=a.kind==="owner"?"org_admin":a.role??"operator",n=this.activeSession;if(!!n&&(a.targetChannel==="email"&&!!n?.email&&this.normalizeContactKey(n.email)===this.normalizeContactKey(a.targetValue)||a.targetChannel==="phone"&&!!n?.phone&&this.normalizeContactKey(n.phone)===this.normalizeContactKey(a.targetValue))&&n){const u=structuredClone(n);return this.activeSession=u,this.applyOverridesToSession(),sessionStorage.setItem(Ia,u.role),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,u),this.pushAudit("auth.invite.accept",u.userId,"success","已有账户确认加入"),structuredClone(u)}if(a.accountExists)throw new Error("该账户已注册，请使用原账户登录后再接受邀请。");const c=a.requiredSecondaryChannel!==void 0?a.requiredSecondaryChannel:ja(a.kind,a.role,a.targetChannel);let m="";if(c){const u=(e.secondaryContact??"").trim(),v=(e.secondaryVerificationCode??"").trim();if(!u)throw new Error(c==="phone"?"请补充并验证手机号码":"请补充并验证电子邮箱");if(!/^\d{6}$/.test(v))throw new Error("验证码不正确或已过期");const y=`bind:${this.normalizeContactKey(u)}`;if(!this.sentCodeTargets.has(y))throw new Error("请先获取验证码");if(this.isContactOccupied(c,u))throw new Error(c==="phone"?"该手机号码已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。":"该电子邮箱已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。");this.sentCodeTargets.delete(y),m=u}const p=structuredClone(kt[s]);return e.displayName?.trim()&&(p.displayName=e.displayName.trim()),a.targetChannel==="email"?(p.email=a.targetValue,p.phone=m||(a.kind==="owner"?"13900139000":void 0)):(p.phone=a.targetValue,p.email=m||void 0),this.activeSession=p,this.applyOverridesToSession(),sessionStorage.setItem(Ia,s),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,p),this.pushAudit("auth.invite.accept",p.userId,"success"),structuredClone(p)}async switchDemoRole(e){return this.activeSession=structuredClone(kt[e]),this.applyOverridesToSession(),sessionStorage.setItem(Ia,e),this.record("REST","switchDemoRole",`POST /api/v1/auth/demo-role/${e}`,this.activeSession),structuredClone(this.activeSession)}loadLegacySpatial(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(ss);if(e){const a=JSON.parse(e);if(Array.isArray(a?.projects)&&Array.isArray(a?.buildings)&&Array.isArray(a?.floors)&&Array.isArray(a?.zones))return a}}}catch{}return structuredClone(Ms)}loadOrgs(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(Ut);if(e){const a=JSON.parse(e);if(Array.isArray(a)&&a.length>0&&a.every(s=>s?.id&&s?.name&&Array.isArray(s?.spatial?.projects)))return a}}}catch{}return[{id:nt,name:"广州国家实验室",spatial:this.loadLegacySpatial()}]}persistSpatial(){const e=this.orgs.find(a=>a.id===this.activeOrgId);e&&(e.spatial=this.spatial),this.syncAdminScopesFromSpatial();try{typeof localStorage<"u"&&(localStorage.setItem(Ut,JSON.stringify(this.orgs)),localStorage.setItem(os,this.activeOrgId),this.activeOrgId===nt&&localStorage.setItem(ss,JSON.stringify(this.spatial)))}catch{}}async listOrganizations(){return this.orgs.map(e=>({id:e.id,name:e.name,projectCount:e.spatial.projects.length}))}getActiveOrganizationId(){return this.activeOrgId}loadDeployExtensions(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(`${Qa}.${this.activeOrgId}`);if(e){const a=JSON.parse(e),s=this.activeOrgId===nt?ls():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]};return{extraDevices:Array.isArray(a.extraDevices)?a.extraDevices:s.extraDevices,seedDevicesOverride:Array.isArray(a.seedDevicesOverride)?a.seedDevicesOverride:void 0,lightMarkers:Array.isArray(a.lightMarkers)?a.lightMarkers:s.lightMarkers,meshRoles:a.meshRoles&&typeof a.meshRoles=="object"?a.meshRoles:s.meshRoles,edgeSyncByFloor:a.edgeSyncByFloor&&typeof a.edgeSyncByFloor=="object"?a.edgeSyncByFloor:s.edgeSyncByFloor,deviceParams:a.deviceParams&&typeof a.deviceParams=="object"?a.deviceParams:s.deviceParams,groups:Array.isArray(a.groups)?a.groups:s.groups,docs:Array.isArray(a.docs)?a.docs:s.docs,connectionsOverride:Array.isArray(a.connectionsOverride)?a.connectionsOverride:void 0,deliveryBatchesOverride:Array.isArray(a.deliveryBatchesOverride)?a.deliveryBatchesOverride:void 0,planChangeAlerts:a.planChangeAlerts&&typeof a.planChangeAlerts=="object"?a.planChangeAlerts:s.planChangeAlerts,floorFttRecords:a.floorFttRecords&&typeof a.floorFttRecords=="object"?a.floorFttRecords:s.floorFttRecords,configRevisionByFloor:a.configRevisionByFloor&&typeof a.configRevisionByFloor=="object"?a.configRevisionByFloor:s.configRevisionByFloor,layoutRevisionByFloor:a.layoutRevisionByFloor&&typeof a.layoutRevisionByFloor=="object"?a.layoutRevisionByFloor:s.layoutRevisionByFloor,deliverySnapshotMeta:a.deliverySnapshotMeta&&typeof a.deliverySnapshotMeta=="object"?a.deliverySnapshotMeta:s.deliverySnapshotMeta,deferredFloorIds:Array.isArray(a.deferredFloorIds)?a.deferredFloorIds:s.deferredFloorIds}}}}catch{}return this.activeOrgId===nt?ls():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]}}persistDeployExtensions(){try{typeof localStorage<"u"&&localStorage.setItem(`${Qa}.${this.activeOrgId}`,JSON.stringify(this.deployExt))}catch{}}findAllDevices(){return[...this.activeOrgId===nt?this.devices:[],...this.deployExt.extraDevices]}markEdgeSyncDirty(e,a=this.deployExt){const s=a.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};a.edgeSyncByFloor[e]={...s,dirty:!0}}getFloorElectricalSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,s=this.spatial.floors.find(n=>n.id===e)?.plan?.planVersion??0;return`cfg-${a}-plan-${s}`}getFloorConfigSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,s=this.deployExt.layoutRevisionByFloor[e]??1,n=this.spatial.floors.find(m=>m.id===e),i=n?.plan?.planVersion??0,c=n?.managementBoundary?.revision;return`cfg-${a}-lay-${s}-plan-${i}${c?`-boundary-${c}`:""}${n?.zoneLayoutRevision?`-zones-${n.zoneLayoutRevision}`:""}`}invalidateFloorVerification(e,a=!0,s=this.deployExt){s.configRevisionByFloor[e]=(s.configRevisionByFloor[e]??1)+1,delete s.floorFttRecords[e],a&&this.markEdgeSyncDirty(e,s)}summarizeDeviceParams(e){const a=this.deployExt.deviceParams[e.id];return a?e.category==="hvac"?`制冷≥${a.coolMinC??22}°C / 制热≤${a.heatMaxC??26}°C / 节能${a.unoccupiedDelayMin??20}分`:e.category==="gateway"?`心跳${a.heartbeatSec??30}s / 断网自治${a.offlineHoldMin??120}分`:e.category==="meter"?`轮询${a.pollSec??15}s / CT×${a.ctRatio??1}`:`关灯${a.offDelayMin}分 / 恢复${a.restoreMin}分 / ${a.luxOn}–${a.luxOff}lx`:"默认出厂参数"}buildSnapshotMetaForFloor(e,a){const s=this.spatial.floors.find(u=>u.id===a),n=this.findAllDevices().filter(u=>u.floorId===a),i=new Map(n.map(u=>[u.id,u.name])),c=new Map(this.spatial.zones.map(u=>[u.id,u.name])),m=this.deployExt.edgeSyncByFloor[a]??{version:1},p=this.deployExt.floorFttRecords[a]??null;return{batchId:e,floorId:a,floorName:s?.name??a,planVersion:s?.plan?.planVersion??0,edgeSyncVersion:m.version,configSignature:this.getFloorConfigSignature(a),fttPassedAt:p?.passedAt??null,snapshotSource:"recorded",devices:n.map(u=>({id:u.id,name:u.name,category:u.category,zoneId:u.logicalZoneId,zoneLabel:u.logicalZoneId?c.get(u.logicalZoneId)??"未分配功能区":"未分配功能区",placed:!!u.planPoint,planX:u.planPoint?.x,planY:u.planPoint?.y,bound:!!u.hardwareBinding,gatewayName:u.hardwareBinding?.gatewayId?i.get(u.hardwareBinding.gatewayId)??u.hardwareBinding.gatewayId:void 0,protocol:u.hardwareBinding?.protocol,address:u.hardwareBinding?.networkAddress,portOrChannel:u.hardwareBinding?.portOrChannel,paramsSummary:this.summarizeDeviceParams(u),physicalInstalled:u.physicalInstalled,connectivity:u.connectivity}))}}async switchOrganization(e){const a=this.orgs.find(s=>s.id===e);if(!a)throw new Error(`404 NOT_FOUND: 机构 ${e} 不存在`);this.activeOrgId=a.id,this.spatial=a.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):this.activeOrgId===nt?[{id:"dlv-e7f-20261120",projectId:P.projectId,floorId:P.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}]:[],this.persistSpatial()}async createOrganization(e){if(this.requireSession().role!=="org_admin")throw new Error("403 FORBIDDEN: 仅机构管理员可新建机构");const s=e.trim()||"新建机构",n={id:`org-${Date.now().toString(36)}`,name:s,spatial:{projects:[],buildings:[],floors:[],zones:[]}};return this.orgs.push(n),this.activeOrgId=n.id,this.spatial=n.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=[],this.persistSpatial(),this.pushAudit("org.create",n.id,"success",s),{id:n.id,name:n.name,projectCount:0}}syncAdminScopesFromSpatial(){const e=this.spatial.projects.map(n=>n.id),a=this.spatial.buildings.map(n=>n.id),s=this.spatial.floors.map(n=>n.id);this.activeOrgId===nt&&(kt.org_admin.scope.allowedProjectIds=[...e],kt.org_admin.scope.allowedBuildingIds=[...a],kt.org_admin.scope.allowedFloorIds=[...s],kt.project_admin.scope.allowedProjectIds=[...e],kt.project_admin.scope.allowedBuildingIds=[...a],kt.project_admin.scope.allowedFloorIds=[...s]),this.activeSession&&(this.activeOrgId!==nt||this.activeSession.role==="org_admin"||this.activeSession.role==="project_admin")&&(this.activeSession.scope.allowedProjectIds=[...e],this.activeSession.scope.allowedBuildingIds=[...a],this.activeSession.scope.allowedFloorIds=[...s])}async getSpatialTree(){const e=this.requireSession();if(typeof localStorage<"u"&&localStorage.getItem(Ut)){const u=this.loadOrgs(),v=u.find(y=>y.id===this.activeOrgId);v&&(this.orgs=u,this.spatial=v.spatial)}if(this.activeOrgId!==nt){const u=structuredClone(this.spatial);return this.record("REST","getSpatialTree","GET /api/v1/spatial/tree",{projects:u.projects.length,buildings:u.buildings.length,floors:u.floors.length}),u}const a=this.spatial.projects.filter(u=>e.scope.allowedProjectIds.includes(u.id)),s=this.spatial.buildings.filter(u=>e.scope.allowedBuildingIds.includes(u.id)),n=new Set(s.map(u=>u.id)),i=this.spatial.floors.filter(u=>n.has(u.buildingId)),c=new Set(i.map(u=>u.id)),m=this.spatial.zones.filter(u=>c.has(u.floorId)&&e.scope.allowedFloorIds.includes(u.floorId)&&(!e.scope.allowedZoneIds?.length||e.scope.allowedZoneIds.includes(u.id))),p=structuredClone({projects:a,buildings:s,floors:i,zones:m});return this.record("REST","getSpatialTree","GET /api/v1/spatial/tree",{projects:p.projects.length,buildings:p.buildings.length,floors:p.floors.length}),p}async createProject(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建项目`);const s={id:`project-${crypto.randomUUID()}`,name:e.name.trim()||"新建项目",city:e.city?.trim()||void 0,address:e.address?.trim()||void 0,timezone:"Asia/Shanghai",location:e.location,imageUrl:e.imageUrl};return this.spatial.projects.push(s),a.scope.allowedProjectIds.includes(s.id)||a.scope.allowedProjectIds.push(s.id),this.persistSpatial(),this.record("REST","createProject","POST /api/v1/projects",s,e),this.pushAudit("project.create",s.id,"success",s.name),structuredClone(s)}async updateProject(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权修改项目配置`);const n=this.spatial.projects.find(i=>i.id===e);if(!n)throw new Error(`404 NOT_FOUND: 项目 ${e} 不存在`);return a.name!==void 0&&(n.name=a.name.trim()||n.name),a.city!==void 0&&(n.city=a.city.trim()),a.address!==void 0&&(n.address=a.address.trim()),a.location!==void 0&&(n.location=a.location),a.imageUrl!==void 0&&(n.imageUrl=a.imageUrl),this.persistSpatial(),this.record("REST","updateProject",`PATCH /api/v1/projects/${e}`,n,a),this.pushAudit("project.update",e,"success",n.name),structuredClone(n)}async deleteProject(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除项目`);if(e===P.projectId)throw new Error("400 BAD_REQUEST: 当前项目包含运行中设备，请先清理后再删除");const s=new Set(this.spatial.buildings.filter(i=>i.projectId===e).map(i=>i.id)),n=new Set(this.spatial.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id));this.spatial.projects=this.spatial.projects.filter(i=>i.id!==e),this.spatial.buildings=this.spatial.buildings.filter(i=>i.projectId!==e),this.spatial.floors=this.spatial.floors.filter(i=>!s.has(i.buildingId)),this.spatial.zones=this.spatial.zones.filter(i=>!n.has(i.floorId)),this.persistSpatial(),this.record("REST","deleteProject",`DELETE /api/v1/projects/${e}`,{ok:!0}),this.pushAudit("project.delete",e,"success")}async createBuildingWithFloors(e){const a=()=>{const s=this.requireSession();if(!s.scope.canEditDeployment||!s.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 当前角色无权在该项目创建楼宇。");let n=this.orgs;if(typeof localStorage<"u"){const l=localStorage.getItem(Ut);if(l){const x=JSON.parse(l);if(!Array.isArray(x)||!x.every(I=>I?.id&&Array.isArray(I.spatial?.projects)))throw new Error("409 CONFLICT: 机构资料已变化，请重新加载后创建。");n=x}}const i=n.find(l=>l.id===this.activeOrgId);if(!i?.spatial.projects.some(l=>l.id===e.projectId))throw new Error("404 NOT_FOUND: 当前机构不存在目标项目。");const c=e.requestId?.trim(),m=e.name?.trim(),p=l=>l==null||Number.isFinite(l)&&l>=0;if(!c||!m||!Number.isInteger(e.aboveFloors)||e.aboveFloors<0||e.aboveFloors>dt.above||!Number.isInteger(e.belowFloors)||e.belowFloors<0||e.belowFloors>dt.below||typeof e.hasRoof!="boolean"||!["whole","selected"].includes(e.managedFloorMode)||!p(e.areaSqm)||!Array.isArray(e.floors)||e.floors.length>dt.total)throw new Error("400 BAD_REQUEST: 请核对楼宇名称、请求编号、地上及地下层数和面积。");const u=new Set,v=new Set,y=e.floors.map(l=>{const x=l.name?.trim(),I=Number.isInteger(l.level)&&(l.kind==="above"?l.level>=1&&l.level<=e.aboveFloors:l.kind==="below"?l.level<=-1&&l.level>=-e.belowFloors:l.kind==="roof"&&e.hasRoof&&l.level===dt.roofLevel),N=`${l.kind}:${l.level}`,Q=x?.normalize("NFKC").toLocaleLowerCase();if(!I||!x||!p(l.areaSqm)||u.has(N)||v.has(Q))throw new Error("400 BAD_REQUEST: 楼层名称或层号重复、超出楼宇结构范围，或面积无效。");return u.add(N),v.add(Q),{kind:l.kind,level:l.level,name:x,areaSqm:l.areaSqm??null}}),$=e.aboveFloors+e.belowFloors+Number(e.hasRoof);if(!y.length||e.managedFloorMode==="whole"&&y.length!==$)throw new Error("400 BAD_REQUEST: 整栋管理须包含全部声明楼层，指定楼层至少选择一层。");const h={projectId:e.projectId,name:m,aboveFloors:e.aboveFloors,belowFloors:e.belowFloors,hasRoof:e.hasRoof,managedFloorMode:e.managedFloorMode,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl,floors:y},F=JSON.stringify({...h,floors:[...y].sort((l,x)=>l.kind.localeCompare(x.kind)||l.level-x.level)}),S=Object.hasOwn(i.buildingCreationRequests??{},c)?i.buildingCreationRequests[c]:void 0;let g;if(S){if(S.userId!==s.userId||!s.scope.allowedBuildingIds.includes(S.result.building.id)||!S.result.floors.every(l=>s.scope.allowedFloorIds.includes(l.id)))throw new Error("403 FORBIDDEN: 当前会话无权读取该楼宇创建记录。");if(S.signature!==F)throw new Error("409 CONFLICT: 请求编号已用于其他楼宇创建内容。");if(g=structuredClone(S.result),!i.spatial.buildings.some(l=>l.id===g.building.id)||g.floors.some(l=>!i.spatial.floors.some(x=>x.id===l.id&&x.buildingId===g.building.id)))throw new Error("409 CONFLICT: 该请求创建的楼宇或楼层已移除，请重新核对。")}else{const l=m.normalize("NFKC").toLocaleLowerCase();if(i.spatial.buildings.some(ee=>ee.projectId===e.projectId&&ee.name.trim().normalize("NFKC").toLocaleLowerCase()===l))throw new Error("409 CONFLICT: 当前项目已存在同名楼宇。");const x=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,I={id:`building-${x}`,projectId:h.projectId,name:h.name,aboveFloors:h.aboveFloors,belowFloors:h.belowFloors,hasRoof:h.hasRoof,managedFloorMode:h.managedFloorMode,areaSqm:h.areaSqm,imageUrl:h.imageUrl};g={building:I,floors:y.map(ee=>({...ee,id:`floor-${x}-${ee.kind}-${Math.abs(ee.level)}`,buildingId:I.id,plan:null}))};const N={...i.spatial,buildings:[...i.spatial.buildings,g.building],floors:[...i.spatial.floors,...g.floors]},Q={...i,spatial:N,buildingCreationRequests:{...i.buildingCreationRequests,[c]:{userId:s.userId,signature:F,result:structuredClone(g)}}},J=n.map(ee=>ee.id===i.id?Q:ee);typeof localStorage<"u"&&localStorage.setItem(Ut,JSON.stringify(J)),n=J}return this.orgs=n,this.spatial=this.orgs.find(l=>l.id===this.activeOrgId).spatial,s.scope.allowedBuildingIds=[...new Set([...s.scope.allowedBuildingIds,g.building.id])],s.scope.allowedFloorIds=[...new Set([...s.scope.allowedFloorIds,...g.floors.map(l=>l.id)])],this.record("REST","createBuildingWithFloors","POST /api/v1/buildings/with-floors",g,e),S||this.pushAudit("building.create_with_floors",g.building.id,"success",`${g.building.name} · ${g.floors.length} 层`),structuredClone(g)};return typeof window<"u"&&typeof navigator<"u"&&navigator.locks?navigator.locks.request(Ut,a):a()}async upsertBuilding(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护楼宇`);let s=e.id?this.spatial.buildings.find(n=>n.id===e.id):void 0;return s?(s.name=e.name.trim()||s.name,s.aboveFloors=Math.max(0,e.aboveFloors),s.belowFloors=Math.max(0,e.belowFloors),s.hasRoof=e.hasRoof,e.areaSqm!==void 0&&(s.areaSqm=e.areaSqm),e.imageUrl!==void 0&&(s.imageUrl=e.imageUrl)):(s={id:`building-${Date.now().toString(36)}`,projectId:e.projectId,name:e.name.trim()||"新建楼宇",aboveFloors:Math.max(1,e.aboveFloors),belowFloors:Math.max(0,e.belowFloors),hasRoof:e.hasRoof,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl??"./media/building-e.webp"},this.spatial.buildings.push(s)),this.persistSpatial(),this.record("REST","upsertBuilding","PUT /api/v1/buildings",s,e),this.pushAudit("building.upsert",s.id,"success",s.name),structuredClone(s)}async deleteBuilding(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除楼宇`);if(e===P.buildingId)throw new Error("400 BAD_REQUEST: 当前楼宇包含运行中设备，请先解绑后再删除");const s=new Set(this.spatial.floors.filter(n=>n.buildingId===e).map(n=>n.id));this.spatial.buildings=this.spatial.buildings.filter(n=>n.id!==e),this.spatial.floors=this.spatial.floors.filter(n=>n.buildingId!==e),this.spatial.zones=this.spatial.zones.filter(n=>!s.has(n.floorId)),this.persistSpatial(),this.record("REST","deleteBuilding",`DELETE /api/v1/buildings/${e}`,{ok:!0}),this.pushAudit("building.delete",e,"success")}requireFloorWriteScope(e,a,s=this.spatial){const n=this.requireSession(),i=s.buildings.find(c=>c.id===e);if(!i)throw new Error("404 NOT_FOUND: 目标楼宇不存在。");if(a&&!s.floors.some(c=>c.id===a&&c.buildingId===e))throw new Error("404 NOT_FOUND: 目标楼层不存在或不属于当前楼宇。");if(!n.scope.canEditDeployment||this.activeOrgId===nt&&(!n.scope.allowedProjectIds.includes(i.projectId)||!n.scope.allowedBuildingIds.includes(e)||a&&!n.scope.allowedFloorIds.includes(a)))throw new Error("403 FORBIDDEN: 当前角色无权维护该楼宇或楼层。")}requireManagedFloorPoint(e,a){const s=e.managementBoundary;if(s?.mode==="partial"){if(Rt(e))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");if(!ts(a)||!kn(s.vertices,a))throw new Error("400 BAD_REQUEST: 点位须在当前楼层的管理边界内。")}}async upsertFloor(e){return this.withSpatialOrg((a,s)=>{const{spatial:n}=a;this.requireFloorWriteScope(e.buildingId,e.id,n);const i=n.floors.find(u=>u.id===e.id),c=i?{...i}:{id:`floor-${crypto.randomUUID()}`,buildingId:e.buildingId,plan:null,name:"",kind:e.kind,level:e.level};c.name=e.name.trim()||i?.name||`${e.level}F`,c.kind=e.kind,c.level=e.level,e.areaSqm!==void 0&&(c.areaSqm=e.areaSqm);const m=i?.plan?.planVersion??0;let p;if(e.planImageUrl!==void 0){if(e.expectedPlanVersion!==void 0&&e.expectedPlanVersion!==m)throw new Error("409 CONFLICT: 图纸版本已变化，请重新载入该楼层。");if(e.planImageUrl===null&&(c.managementBoundary?.mode==="partial"||n.zones.some(u=>u.floorId===c.id&&u.outline)))throw new Error("409 CONFLICT: 当前楼层带有已绘制的区域，不能清空基础图纸。请更换图纸后复核。");if(e.planImageUrl!==(i?.plan?.imageUrl??null)){const u=new Date().toISOString(),v=m+1;if(c.plan=e.planImageUrl?{floorId:c.id,imageUrl:e.planImageUrl,planVersion:v,updatedAt:u}:null,i?.plan){const y=this.latestDeployExtensions();(this.orgDevices(y).some(h=>h.floorId===c.id)||!c.plan)&&(p=structuredClone(y),c.plan?p.planChangeAlerts[c.id]={floorId:c.id,planChangedAt:u,previousVersion:m,currentVersion:v}:delete p.planChangeAlerts[c.id],delete p.floorFttRecords[c.id],p.configRevisionByFloor[c.id]=(p.configRevisionByFloor[c.id]??1)+1)}}}return this.saveSpatialChange(s,{...n,floors:i?n.floors.map(u=>u.id===c.id?c:u):[...n.floors,c]},p),i||(this.syncAdminScopesFromSpatial(),this.activeSession&&!this.activeSession.scope.allowedFloorIds.includes(c.id)&&this.activeSession.scope.allowedFloorIds.push(c.id)),this.record("REST","upsertFloor","PUT /api/v1/floors",{id:c.id,name:c.name,hasPlan:!!c.plan}),this.pushAudit("floor.upsert",c.id,"success",c.name),structuredClone(c)})}latestDeployExtensions(){const e=`${Qa}.${this.activeOrgId}`;return typeof localStorage<"u"&&localStorage.getItem(e)?this.loadDeployExtensions():this.deployExt}orgDevices(e){return[...this.activeOrgId===nt?e.seedDevicesOverride??this.devices:[],...e.extraDevices]}async saveFloorManagementBoundary(e){return this.withSpatialOrg((a,s)=>this.commitFloorManagementBoundary(e,a,s))}async withSpatialOrg(e){const a=this.activeOrgId,s=this.requireSession().userId,n=()=>{if(a!==this.activeOrgId||s!==this.requireSession().userId)throw new Error("409 CONFLICT: 当前机构或账号已切换。");const c=typeof localStorage>"u"?null:localStorage.getItem(Ut),m=c?JSON.parse(c):this.orgs,p=m.find(u=>u.id===a);if(!p)throw new Error("404 NOT_FOUND: 目标机构不存在。");return e(p,m)},i=typeof window>"u"?void 0:window.navigator.locks;return i?i.request(Ut,n):n()}saveSpatialChange(e,a,s){const n=e.map(i=>i.id===this.activeOrgId?{...i,spatial:a}:i);if(typeof localStorage<"u"){const i=`${Qa}.${this.activeOrgId}`,c=s?localStorage.getItem(i):null;let m=!1;try{s&&(localStorage.setItem(i,JSON.stringify(s)),m=!0),localStorage.setItem(Ut,JSON.stringify(n))}catch{throw m&&(c===null?localStorage.removeItem(i):localStorage.setItem(i,c)),new Error("507 INSUFFICIENT_STORAGE: 本地存储不可用，更改未保存。")}}this.orgs=n,this.spatial=a,s&&(this.deployExt=s,s.seedDevicesOverride&&this.activeOrgId===nt&&(this.devices=structuredClone(s.seedDevicesOverride)))}commitFloorManagementBoundary(e,a,s){const n=a.spatial.floors.find(I=>I.id===e.floorId);if(!n)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(n.buildingId,n.id,a.spatial),this.requireSession().scope.allowedZoneIds?.length)throw new Error("403 FORBIDDEN: 当前仅有部分功能区权限。");const i=n.plan?.planVersion??0,c=n.managementBoundary,m=c?.revision??0;if(e.expectedPlanVersion!==i||e.expectedBoundaryRevision!==m)throw new Error("409 CONFLICT: 楼层图纸或管理边界已变更，请刷新后重新核对。");const p=e.boundary;if(p.mode==="whole"&&c?.mode!=="partial")return structuredClone(n);if(p.mode==="partial"&&(!n.plan||!un(p.vertices)))throw new Error("400 BAD_REQUEST: 先上传楼层图，再沿管理区域绘制至少 3 个不交叉的边界顶点。");const u=p.mode==="partial"?p.areaName.trim():"";if(p.mode==="partial"&&(!u||u.length>80))throw new Error("400 BAD_REQUEST: 管理区域名称应为 1 到 80 个字符。");const v=p.mode==="partial"&&c?.mode==="partial"&&c.vertices.length===p.vertices.length&&c.vertices.every((I,N)=>I.x===p.vertices[N]?.x&&I.y===p.vertices[N]?.y);if(v&&c?.mode==="partial"&&c.areaName===u&&c.planVersion===i)return structuredClone(n);const y=this.latestDeployExtensions(),$=this.orgDevices(y).filter(I=>I.floorId===n.id),h=y.lightMarkers.filter(I=>I.floorId===n.id),F=a.spatial.zones.filter(I=>I.floorId===n.id),S=(c?.mode??"whole")!==p.mode;if(!v&&(S&&(F.length||$.length||h.length)||F.some(I=>!I.outline)))throw new Error("409 CONFLICT: 本层已有功能区或设备。请先核对现有配置并迁移，再调整管理范围。");if(!v&&p.mode==="partial"&&F.some(I=>I.outline&&!lo(p.vertices,I.outline.vertices)))throw new Error("409 CONFLICT: 新管理边界会截断已有功能区。请先核对其轮廓。");if(p.mode==="partial"&&($.some(I=>I.planPoint&&!kn(p.vertices,I.planPoint))||h.some(I=>!kn(p.vertices,I))))throw new Error("409 CONFLICT: 新边界会排除已有设备或回路灯点。请先核对点位。");const g=p.mode==="whole"?{mode:"whole",revision:m+1}:{mode:"partial",revision:m+1,areaName:u,planVersion:i,vertices:structuredClone(p.vertices)},l={...n,managementBoundary:g},x={...a.spatial,floors:a.spatial.floors.map(I=>I.id===n.id?l:I)};return this.saveSpatialChange(s,x),this.record("REST","saveFloorManagementBoundary",`PUT /api/v1/floors/${n.id}/management-boundary`,l),this.pushAudit("floor.management_boundary",n.id,"success",p.mode==="whole"?"整层":u),structuredClone(l)}async deleteFloor(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除楼层`);const s=this.findAllDevices().filter(n=>n.floorId===e).length;if(s>0)throw new Error(`400 BAD_REQUEST: 当前楼层已关联 ${s} 台设备，请先清理或解绑后再删除`);this.spatial.floors=this.spatial.floors.filter(n=>n.id!==e),this.spatial.zones=this.spatial.zones.filter(n=>n.floorId!==e),delete this.deployExt.planChangeAlerts[e],delete this.deployExt.floorFttRecords[e],this.persistSpatial(),this.persistDeployExtensions(),this.record("REST","deleteFloor",`DELETE /api/v1/floors/${e}`,{ok:!0}),this.pushAudit("floor.delete",e,"success")}requireZoneScope(e,a,s){this.requireFloorWriteScope(e.buildingId,e.id,a);const n=this.requireSession().scope.allowedZoneIds;if(n?.length&&(!s||!n.includes(s)))throw new Error("403 FORBIDDEN: 功能区不在授权范围内。")}async upsertZone(e){return this.withSpatialOrg((a,s)=>{const{spatial:n}=a,i=n.floors.find(h=>h.id===e.floorId);if(!i)throw new Error("404 NOT_FOUND: 目标楼层不存在。");this.requireZoneScope(i,n,e.id);const c=e.id?n.zones.find(h=>h.id===e.id&&h.floorId===i.id):void 0;if(e.id&&!c)throw new Error("404 NOT_FOUND: 该功能区不属于当前楼层或已删除。");const m=c?.revision??0,{drawing:p}=e;if((p||e.expectedRevision!==void 0)&&e.expectedRevision!==m)throw new Error("409 CONFLICT: 功能区已变更，请重新载入楼层。");const u=e.name.trim();if(!u||u.length>80||!["lab","office","corridor","meeting","utility","outdoor"].includes(e.category))throw new Error("400 BAD_REQUEST: 请填写 1 至 80 个字符的功能区名称并选择有效类型。");let v=c?.outline;if(p){if(p.expectedPlanVersion!==i.plan?.planVersion||p.expectedBoundaryRevision!==(i.managementBoundary?.revision??0))throw new Error("409 CONFLICT: 楼层图或管理边界已变更，请重新核对。");const h=_s(i,n.zones,p.vertices,c?.id);if(h)throw new Error(`400 BAD_REQUEST: ${h}`);v={planVersion:p.expectedPlanVersion,vertices:structuredClone(p.vertices)}}if(c&&c.name===u&&c.category===e.category&&(!p||c.outline?.planVersion===v?.planVersion&&c.outline?.vertices.length===p.vertices.length&&c.outline.vertices.every((h,F)=>h.x===p.vertices[F]?.x&&h.y===p.vertices[F]?.y)))return structuredClone(c);const y={id:c?.id??`zone-${crypto.randomUUID()}`,floorId:i.id,name:u,category:e.category,revision:m+1,...v?{outline:v}:{}},$=c?n.zones.map(h=>h.id===c.id?y:h):[...n.zones,y];return this.saveSpatialChange(s,{...n,zones:$,floors:n.floors.map(h=>h.id===i.id?{...h,zoneLayoutRevision:(h.zoneLayoutRevision??0)+1}:h)}),this.record("REST","upsertZone","PUT /api/v1/zones",y),this.pushAudit("zone.upsert",y.id,"success",u),structuredClone(y)})}async deleteZone(e,a){await this.withSpatialOrg((s,n)=>{const{spatial:i}=s,c=i.zones.find(h=>h.id===e),m=i.floors.find(h=>h.id===c?.floorId);if(!c||!m)throw new Error("404 NOT_FOUND: 功能区已删除。");if(this.requireZoneScope(m,i,c.id),a!==void 0&&a!==(c.revision??0))throw new Error("409 CONFLICT: 功能区已变更，请重新确认删除。");const p=this.latestDeployExtensions(),u=s.id===nt?p.seedDevicesOverride??this.devices:[],v=h=>h.floorId===m.id&&h.logicalZoneId===e,y=h=>v(h)?{...h,logicalZoneId:null,version:h.version+1}:h,$=u.some(v)||p.extraDevices.some(v)?{...p,extraDevices:p.extraDevices.map(y),...u.some(v)?{seedDevicesOverride:u.map(y)}:{}}:void 0;this.saveSpatialChange(n,{...i,zones:i.zones.filter(h=>h.id!==e),floors:i.floors.map(h=>h.id===m.id?{...h,zoneLayoutRevision:(h.zoneLayoutRevision??0)+1}:h)},$),this.record("REST","deleteZone",`DELETE /api/v1/zones/${e}`,{ok:!0}),this.pushAudit("zone.delete",e,"success",c.name)})}async copyZonesToFloors(e,a){return this.withSpatialOrg((s,n)=>{const{spatial:i}=s,c=i.floors.find(v=>v.id===e);if(!c)throw new Error("404 NOT_FOUND: 找不到来源楼层。");this.requireZoneScope(c,i);const m=i.zones.filter(v=>v.floorId===c.id),p=[],u=new Set;for(const v of new Set(a)){if(v===c.id)continue;const y=i.floors.find(h=>h.id===v&&h.buildingId===c.buildingId);if(!y)throw new Error("404 NOT_FOUND: 目标楼层不属于当前楼宇。");this.requireZoneScope(y,i);const $=new Set(i.zones.filter(h=>h.floorId===v).map(h=>h.name));for(const h of m){const F=h.name.startsWith(c.name+" ")?h.name.slice(c.name.length).trimStart():h.name,S=`${y.name} ${F}`;$.has(S)||(p.push({id:`zone-${crypto.randomUUID()}`,floorId:v,name:S,category:h.category,revision:1}),$.add(S),u.add(v))}}return p.length&&this.saveSpatialChange(n,{...i,zones:[...i.zones,...p],floors:i.floors.map(v=>u.has(v.id)?{...v,zoneLayoutRevision:(v.zoneLayoutRevision??0)+1}:v)}),this.record("REST","copyZonesToFloors","POST /api/v1/zones/copy",{sourceFloorId:e,added:p.length}),p.length})}async getFloorDevices(e){const a=this.requireSession();if(!e)return[];if(this.activeOrgId===nt&&!a.scope.allowedFloorIds.includes(e)){const n={code:"FORBIDDEN",status:403,message:`当前角色「${a.roleLabel}」无权访问目标楼层`};throw this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,n),this.pushAudit("floor.read",e,"denied",n.message),new Error(`403 FORBIDDEN: ${n.message}`)}let s=structuredClone(this.findAllDevices().filter(n=>n.floorId===e));return a.scope.allowedZoneIds?.length&&(s=s.filter(n=>n.logicalZoneId&&a.scope.allowedZoneIds.includes(n.logicalZoneId))),this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,{count:s.length}),s}async dispatchControlBatch(e){const a=this.requireSession();if(!a.scope.canControlDevices||!a.scope.allowedFloorIds.includes(e.floorId))throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权下发控制指令`);const s=`batch-e7f-${Date.now().toString(36)}`,n={batchId:s,floorId:e.floorId,createdBy:a.userId,createdAt:new Date().toISOString(),receipts:e.targets.map(i=>({deviceId:i.deviceId,command:i.command,targetValue:i.targetValue,status:"queued"}))};return this.batches.set(s,n),this.record("REST","dispatchControlBatch","POST /api/v1/control/batches",n,e),this.pushAudit("control.dispatch",s,"success",`下发 ${e.targets.length} 台设备`),n.receipts.forEach((i,c)=>{const m=this.devices.find(p=>p.id===i.deviceId);setTimeout(()=>{i.status="dispatched",i.dispatchedAt=new Date().toISOString(),this.emit({type:"control.receipt.updated",batchId:s,deviceId:i.deviceId,status:"dispatched",at:i.dispatchedAt})},280+c*120),setTimeout(()=>{const p=new Date().toISOString();!m||m.connectivity==="offline"?(i.status="timeout",i.errorCode="GATEWAY_READBACK_TIMEOUT",i.errorMessage="设备离线，网关未收到回读确认",i.verifiedAt=p):(i.status="verified_success",i.observedValue=i.targetValue,i.verifiedAt=p,this.applyObservedTelemetry(m,i.command,i.targetValue,p)),this.emit({type:"control.receipt.updated",batchId:s,deviceId:i.deviceId,status:i.status,observedValue:i.observedValue,at:p})},900+c*220)}),structuredClone(n)}applyObservedTelemetry(e,a,s,n){a==="lighting.dimming"&&e.telemetry.dimming?(e.telemetry.dimming={...e.telemetry.dimming,value:s,collectedAt:n,stale:!1},e.telemetry.power&&(e.telemetry.power={...e.telemetry.power,value:Number(s)>0,collectedAt:n,stale:!1})):(a==="lighting.power"||a==="hvac.power")&&e.telemetry.power?e.telemetry.power={...e.telemetry.power,value:s,collectedAt:n,stale:!1}:a==="hvac.setpoint"&&e.telemetry.setpoint&&(e.telemetry.setpoint={...e.telemetry.setpoint,value:s,collectedAt:n,stale:!1}),this.emit({type:"telemetry.updated",floorId:e.floorId,deviceId:e.id,collectedAt:n,values:{[a]:s}})}async getControlBatch(e){this.requireSession();const a=this.batches.get(e);if(!a)throw new Error(`404 NOT_FOUND: 批次 ${e} 不存在`);return structuredClone(a)}async listAlarms(e){const a=this.requireSession();return this.activeOrgId!==nt?[]:!a.scope.allowedFloorIds.includes(e)||e!==P.floorId?[]:structuredClone(this.alarms)}async acknowledgeAlarm(e,a){const s=this.requireSession();if(!s.scope.canManageAlarms){const i=`角色「${s.roleLabel}」仅可查看告警，无权确认`;throw this.pushAudit("alarm.acknowledge",e,"denied",i),new Error(`403 FORBIDDEN: ${i}`)}const n=this.alarms.find(i=>i.id===e);if(!n)throw new Error(`404 NOT_FOUND: 告警 ${e} 不存在`);return n.status="acknowledged",n.acknowledgedAt=new Date().toISOString(),n.acknowledgedBy=s.displayName,this.record("REST","acknowledgeAlarm",`POST /api/v1/alarms/${e}/acknowledge`,n,{note:a}),this.pushAudit("alarm.acknowledge",e,"success",a),this.emit({type:"alarm.changed",floorId:n.floorId,alarmId:e,status:"acknowledged",at:n.acknowledgedAt}),structuredClone(n)}async listWorkOrders(e){const a=this.requireSession();return this.activeOrgId!==nt?[]:!a.scope.allowedFloorIds.includes(e)||e!==P.floorId?[]:structuredClone(this.workOrders)}async createWorkOrder(e){const a=this.requireSession();if(!a.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建工单`);const s=new Date().toISOString(),n={id:`wo-e7f-${Date.now().toString(36)}`,projectId:P.projectId,buildingId:P.buildingId,floorId:e.floorId,deviceId:e.deviceId??null,alarmId:e.alarmId??null,title:e.title,description:e.description,status:"open",assigneeId:null,createdAt:s,updatedAt:s};if(this.workOrders.unshift(n),e.alarmId){const i=this.alarms.find(c=>c.id===e.alarmId);i&&(i.workOrderId=n.id)}return this.record("REST","createWorkOrder","POST /api/v1/work-orders",n,e),this.pushAudit("work_order.create",n.id,"success",n.title),structuredClone(n)}async updateWorkOrderStatus(e,a){const s=this.requireSession();if(!s.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权流转工单`);const n=this.workOrders.find(i=>i.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工单 ${e} 不存在`);return n.status=a,n.updatedAt=new Date().toISOString(),this.record("REST","updateWorkOrderStatus",`PATCH /api/v1/work-orders/${e}`,n,{status:a}),this.pushAudit("work_order.update",e,"success",`状态更新为 ${a}`),structuredClone(n)}editFloorDevice(e,a,s){return this.withSpatialOrg((n,i)=>{const c=this.latestDeployExtensions(),m=n.id===nt?c.seedDevicesOverride??this.devices:[],p=m.find(F=>F.id===e)??c.extraDevices.find(F=>F.id===e),u=n.spatial.floors.find(F=>F.id===p?.floorId&&F.buildingId===p.buildingId);if(!p||!u)throw new Error("404 NOT_FOUND: 找不到设备或其所属楼层。");if(this.requireZoneScope(u,n.spatial,p.logicalZoneId??void 0),a!==void 0&&p.version!==a)throw new Error(`409 CONFLICT: 设备版本已变更为 v${p.version}，请刷新后重试。`);const v=structuredClone(c),y=s(p,u,v,n.spatial);if(y===p)return structuredClone(p);const $={...y,version:p.version+1},h=F=>F.id===e?$:F;return m.includes(p)?v.seedDevicesOverride=m.map(h):v.extraDevices=v.extraDevices.map(h),this.saveSpatialChange(i,n.spatial,v),structuredClone($)})}async updateDevicePlanPoint(e){const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(s,n,i)=>{if(s.floorId!==e.floorId)throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");if(!n.plan||n.plan.planVersion!==e.planVersion)throw new Error("409 CONFLICT: 楼层图纸版本已变更，请刷新后重试。");if(!ts(e))throw new Error("400 BAD_REQUEST: 坐标须在楼层图内。");const c=Number(e.x.toFixed(4)),m=Number(e.y.toFixed(4));this.requireManagedFloorPoint(n,{x:c,y:m});const p=s.planPoint;return p?.floorId===n.id&&p.planVersion===e.planVersion&&Math.abs(p.x-c)<1e-4&&Math.abs(p.y-m)<1e-4?s:(i.layoutRevisionByFloor[n.id]=(i.layoutRevisionByFloor[n.id]??1)+1,{...s,planPoint:{floorId:n.id,planVersion:e.planVersion,x:c,y:m}})});return a.version!==e.expectedVersion&&(this.record("REST","updateDevicePlanPoint",`PATCH /api/v1/devices/${e.deviceId}/plan-point`,a,e),this.pushAudit("device.plan_point",e.deviceId,"success",`坐标更新 (${a.planPoint.x}, ${a.planPoint.y})`)),a}async updateDeviceHardwareBinding(e){const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(s,n,i)=>{const c=new Date().toISOString();return this.invalidateFloorVerification(n.id,!0,i),{...s,physicalInstalled:e.physicalInstalled,physicalVerifiedAt:e.physicalInstalled?c:null,hardwareBinding:{gatewayId:e.gatewayId,protocol:e.protocol,networkAddress:e.networkAddress,portOrChannel:e.portOrChannel,boundAt:c,boundBy:this.requireSession().displayName},connectivity:s.connectivity==="unknown"?"online":s.connectivity}});return this.record("REST","updateDeviceHardwareBinding",`PUT /api/v1/devices/${e.deviceId}/hardware-binding`,a,e),this.pushAudit("device.hardware_binding",e.deviceId,"success",`${e.protocol} ${e.networkAddress}`),a}async listConnections(e){this.requireSession();const a=this.deployExt.connectionsOverride??(this.activeOrgId===nt?this.connections:[]);return structuredClone(e?a.filter(s=>s.projectId===e):a)}async listDeliveryBatches(e){const a=this.requireSession(),s=new Set(a.scope.allowedFloorIds),n=this.activeOrgId===nt;if(e&&n&&!s.has(e))return[];const i=e?this.deliveryBatches.filter(c=>c.floorId===e):n?this.deliveryBatches.filter(c=>s.has(c.floorId)):this.deliveryBatches;return structuredClone(i)}async freezeDeliveryBatch(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权冻结交付批次`);const n=this.spatial.floors.find(J=>J.id===e),i=n?this.spatial.buildings.find(J=>J.id===n.buildingId):void 0,c=this.findAllDevices().filter(J=>J.floorId===e);if(c.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，无法生成正式交付冻结快照。");const m=c.filter(J=>J.physicalInstalled&&J.hardwareBinding).length,p=c.filter(J=>!!J.planPoint).length,u=c.filter(J=>J.connectivity==="online").length,v=this.deployExt.planChangeAlerts[e],y=this.deployExt.edgeSyncByFloor[e]??{dirty:!1},$=this.getFloorConfigSignature(e),h=this.getFloorElectricalSignature(e),F=this.deployExt.floorFttRecords[e],S=F&&!y.dirty&&(!F.electricalSignature||F.electricalSignature===h)?F:null,g=[];if(n?.plan||g.push("缺少平面底图"),Rt(n)&&g.push("管理边界待复核"),n&&this.spatial.zones.some(J=>J.floorId===n.id&&_a(J,n))&&g.push("功能区轮廓待复核"),p<c.length&&g.push(`尚有 ${c.length-p} 台设备未标记`),m<c.length&&g.push(`尚有 ${c.length-m} 台设备未完成硬件绑定与物理复核`),u<c.length&&g.push(`尚有 ${c.length-u} 台设备未在线入网`),y.dirty&&g.push("存在待同步边缘配置"),v&&g.push("更换底图后尚未复核点位"),S||g.push("配置变更或同步后尚未重新通过全层自检（FTT）"),g.length>0)throw new Error(`400 BAD_REQUEST: 尚未满足正式冻结门槛（${g.join("；")}），可先保存为「阶段留档」。`);const l=this.deliveryBatches.find(J=>{if(J.floorId!==e||J.status==="draft")return!1;const ee=this.deployExt.deliverySnapshotMeta[J.id];return ee&&ee.snapshotSource!=="legacy_missing"&&ee.configSignature===$});if(l)throw l.status==="delivered"?new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已完成签收交付（${l.versionTag}），无新增变更无需重复冻结，可在下方记录中「查看交付」。`):new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已正式冻结为「${l.versionTag}」，无新增变更无需重复冻结；如需移交请对既有基线执行「去签收」。`);const x=`${i?.name??"FL"}-${n?.name??e.slice(-4)}`.replace(/\s+/g,""),I=this.deliveryBatches.filter(J=>J.floorId===e).map(J=>{const ee=J.versionTag.match(/-v1\.(\d+)$/);return ee?Number(ee[1]):-1}).filter(J=>J>=0),N=I.length>0?Math.max(...I)+1:0,Q={id:`dlv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:i?.projectId??this.spatial.projects[0]?.id??P.projectId,floorId:e,versionTag:`${x}-v1.${N}`,deviceCount:c.length,verifiedCount:m,status:"frozen",frozenAt:new Date().toISOString(),frozenBy:s.displayName,note:a||"全层自检通过，正式交付冻结"};return this.deliveryBatches.unshift(Q),this.deployExt.deliverySnapshotMeta[Q.id]=this.buildSnapshotMetaForFloor(Q.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.record("REST","freezeDeliveryBatch",`POST /api/v1/floors/${e}/deliveries/freeze`,Q,{note:a}),this.pushAudit("delivery.freeze",Q.id,"success",`${m}/${c.length} 正式冻结`),structuredClone(Q)}async saveDeliveryStageSnapshot(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权生成阶段留档`);const n=this.spatial.floors.find(y=>y.id===e),i=n?this.spatial.buildings.find(y=>y.id===n.buildingId):void 0,c=this.findAllDevices().filter(y=>y.floorId===e);if(c.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，请先添加并配置设备后再留档。");const m=c.filter(y=>y.physicalInstalled&&y.hardwareBinding).length,p=`${i?.name??"FL"}-${n?.name??e.slice(-4)}`.replace(/\s+/g,""),u=this.deliveryBatches.filter(y=>y.floorId===e&&y.status==="draft").length+1,v={id:`stg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:i?.projectId??this.spatial.projects[0]?.id??P.projectId,floorId:e,versionTag:`${p}-stage-${u}`,deviceCount:c.length,verifiedCount:m,status:"draft",frozenAt:new Date().toISOString(),frozenBy:s.displayName,note:a||"阶段性施工留档（待补齐剩余门控项后正式冻结）"};return this.deliveryBatches.unshift(v),this.deployExt.deliverySnapshotMeta[v.id]=this.buildSnapshotMetaForFloor(v.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.stage_snapshot",v.id,"success",`${m}/${c.length} 阶段留档`),structuredClone(v)}async signOffDeliveryBatch(e,a,s){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权执行交付签收`);const i=this.deliveryBatches.find(h=>h.id===e);if(!i)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(i.status!=="frozen")throw new Error(i.status==="delivered"?"400 BAD_REQUEST: 该基线已完成签收交付。":"400 BAD_REQUEST: 阶段留档（草稿）不可直接签收，请先满足门控并生成正式冻结基线。");const c=a.trim();if(!c)throw new Error("400 BAD_REQUEST: 请填写接收方签收人姓名与部门后再确认签收。");const m=this.deployExt.deliverySnapshotMeta[i.id];if(!m||m.snapshotSource==="legacy_missing"||m.devices.length===0)throw new Error("400 BAD_REQUEST: 该历史基线缺失冻结时刻的原始逐设备证据，禁止直接签收；请完成现场复核与全层自检后重新冻结新版再签收。");if(i.verifiedCount<i.deviceCount)throw new Error(`400 BAD_REQUEST: 该基线核验不完整（${i.verifiedCount}/${i.deviceCount}），禁止正式签收交付；请补齐剩余设备核验后重新冻结。`);const p=this.getFloorConfigSignature(i.floorId);if(this.deliveryBatches.some(h=>h.floorId===i.floorId&&h.id!==i.id&&h.status!=="draft"&&h.frozenAt>i.frozenAt)||!!this.deployExt.planChangeAlerts[i.floorId]||!!this.deployExt.edgeSyncByFloor[i.floorId]?.dirty||m.configSignature!==p)throw new Error("400 BAD_REQUEST: 该冻结基线已过期（现场配置、图纸或点位已发生变更），禁止签收旧版本，请完成新版核验与冻结后再签收。");const y=new Date().toISOString();i.status="delivered";const $=m;return $.signedOffBy=c,$.signedOffAt=y,$.signOffNote=s?.trim()||"现场验收通过，正式签收移交运维",this.deployExt.deliverySnapshotMeta[i.id]=$,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.sign_off",i.id,"success",`签收人：${c}`),structuredClone(i)}async rejectDeliveryBatch(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权退回整改`);const n=this.deliveryBatches.find(p=>p.id===e);if(!n)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(n.status!=="frozen")throw new Error("400 BAD_REQUEST: 仅处于「已冻结（待签收）」状态的基线支持退回整改。");const i=this.deployExt.deliverySnapshotMeta[n.id];if(!i||i.snapshotSource==="legacy_missing")throw new Error("400 BAD_REQUEST: 历史缺证基线仅支持只读查阅，请重新核验后冻结新版。");const c=a.trim();if(!c)throw new Error("400 BAD_REQUEST: 请填写具体退回整改原因后再提交。");const m=new Date().toISOString();return n.status="draft",n.note=`退回整改：${c}`,i.rejectedBy=s.displayName,i.rejectedAt=m,i.rejectReason=c,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.reject",n.id,"success",c),structuredClone(n)}async getDeliverySnapshotMeta(e){const a=this.requireSession(),s=this.deliveryBatches.find(m=>m.id===e);if(!s||this.activeOrgId===nt&&!a.scope.allowedFloorIds.includes(s.floorId))return null;const n=m=>{const p=a.scope.allowedZoneIds;if(!p||p.length===0)return m;const u=new Set(this.spatial.zones.filter(v=>p.includes(v.id)).map(v=>v.name));return{...m,devices:m.devices.filter(v=>v.zoneId?p.includes(v.zoneId):u.has(v.zoneLabel))}},i=this.deployExt.deliverySnapshotMeta[e];if(i)return n(structuredClone(i));const c=this.spatial.floors.find(m=>m.id===s.floorId);return{batchId:s.id,floorId:s.floorId,floorName:c?.name??s.floorId,planVersion:c?.plan?.planVersion??0,edgeSyncVersion:this.deployExt.edgeSyncByFloor[s.floorId]?.version??1,configSignature:"legacy-seed",fttPassedAt:null,snapshotSource:"legacy_missing",devices:[]}}async listDeliverySnapshotMeta(e){const a=this.requireSession(),s=new Set(a.scope.allowedFloorIds),n=this.activeOrgId===nt,i=new Set(this.spatial.floors.filter(m=>m.buildingId===e&&(!n||s.has(m.id))).map(m=>m.id)),c={};for(const m of this.deliveryBatches){if(!i.has(m.floorId))continue;const p=await this.getDeliverySnapshotMeta(m.id);p&&(c[m.id]=p)}return c}async getFloorCurrentSignature(e){return this.requireSession(),this.getFloorConfigSignature(e)}async listDeferredFloorIds(e){this.requireSession();const a=new Set(this.spatial.floors.filter(s=>s.buildingId===e).map(s=>s.id));return this.deployExt.deferredFloorIds.filter(s=>a.has(s))}async toggleFloorDeferred(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权调整本期验收范围`);const n=new Set(this.deployExt.deferredFloorIds);a?n.add(e):n.delete(e),this.deployExt.deferredFloorIds=Array.from(n),this.persistDeployExtensions();const i=this.spatial.floors.find(c=>c.id===e);return i?this.listDeferredFloorIds(i.buildingId):this.deployExt.deferredFloorIds}async createDeploymentDevice(e){return this.withSpatialOrg((a,s)=>{const n=a.spatial.floors.find(p=>p.id===e.floorId&&p.buildingId===e.buildingId);if(!n||!a.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId))throw new Error("404 NOT_FOUND: 目标楼层不属于该项目或楼宇。");this.requireDeviceZone(n,a.spatial,e.logicalZoneId);const i=structuredClone(this.latestDeployExtensions()),c=`dev-custom-${crypto.randomUUID()}`,m={id:c,name:e.name.trim(),category:e.category,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId,logicalZoneId:e.logicalZoneId,planPoint:null,physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:null,connectivity:"unknown",version:1,telemetry:{}};return i.extraDevices.push(m),e.category!=="hvac"&&e.category!=="meter"&&(i.meshRoles[c]={proxy:!!e.defaultProxy,relay:!!e.defaultRelay,meshUuid:is(e.floorId)}),this.invalidateFloorVerification(e.floorId,!0,i),this.saveSpatialChange(s,a.spatial,i),this.pushAudit("device.create",c,"success",m.name),structuredClone(m)})}requireDeviceZone(e,a,s){if(this.requireZoneScope(e,a,s??void 0),s&&!a.zones.some(n=>n.floorId===e.id&&n.id===s))throw new Error("404 NOT_FOUND: 所选功能区不属于该设备所在楼层。")}async updateDeploymentDevice(e,a){const s=await this.editFloorDevice(e,void 0,(n,i,c,m)=>(a.logicalZoneId!==void 0&&this.requireDeviceZone(i,m,a.logicalZoneId),this.invalidateFloorVerification(i.id,!0,c),{...n,name:a.name?.trim()||n.name,logicalZoneId:a.logicalZoneId===void 0?n.logicalZoneId:a.logicalZoneId}));return this.pushAudit("device.update",e,"success",s.name),s}async deleteDeploymentDevice(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备`);const s=this.findAllDevices().find(n=>n.id===e);if(!s)throw new Error(`404 NOT_FOUND: 设备 ${e} 不存在`);this.devices=this.devices.filter(n=>n.id!==e),this.deployExt.extraDevices=this.deployExt.extraDevices.filter(n=>n.id!==e),this.activeOrgId===nt&&(this.deployExt.seedDevicesOverride=structuredClone(this.devices)),this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.deviceId!==e),this.deployExt.groups=this.deployExt.groups.map(n=>({...n,deviceIds:n.deviceIds.filter(i=>i!==e)})),delete this.deployExt.meshRoles[e],delete this.deployExt.deviceParams[e],this.invalidateFloorVerification(s.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device.delete",e,"success",s.name)}async listLightMarkers(e){return this.requireSession(),structuredClone(this.deployExt.lightMarkers.filter(a=>a.floorId===e))}async addLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权编辑回路灯点`);const s=this.spatial.floors.find(i=>i.id===e.floorId);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(s.buildingId,s.id),!this.findAllDevices().some(i=>i.id===e.deviceId&&i.floorId===s.id))throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");this.requireManagedFloorPoint(s,e);const n={...e,id:`lm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`};return this.deployExt.lightMarkers.push(n),this.deployExt.layoutRevisionByFloor[e.floorId]=(this.deployExt.layoutRevisionByFloor[e.floorId]??1)+1,this.persistDeployExtensions(),structuredClone(n)}async deleteLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除回路灯点`);const s=this.deployExt.lightMarkers.find(n=>n.id===e);this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.id!==e),s&&(this.deployExt.layoutRevisionByFloor[s.floorId]=(this.deployExt.layoutRevisionByFloor[s.floorId]??1)+1),this.persistDeployExtensions()}async listMeshRoles(e){this.requireSession();const a=new Set(this.findAllDevices().filter(n=>n.floorId===e).map(n=>n.id)),s={};for(const[n,i]of Object.entries(this.deployExt.meshRoles))a.has(n)&&(s[n]={...i});return s}async updateMeshRole(e,a,s){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权修改蓝牙 Mesh 节点角色`);const c={...this.deployExt.meshRoles[e]??{proxy:!1,relay:!1,meshUuid:is(a)},...s};return this.deployExt.meshRoles[e]=c,this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...c}}async getEdgeSyncState(e){return this.requireSession(),{...this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null}}}async syncEdgeGateway(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权执行边缘同步`);if(!this.findAllDevices().filter(m=>m.floorId===e).some(m=>m.category==="gateway"&&m.connectivity==="online"&&!!m.hardwareBinding))throw new Error("400 BAD_REQUEST: 本层尚无已绑定且在线的边缘网关 / 蓝牙适配器，请先完成网关硬件绑定后再执行同步。");const i=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1};if(!i.dirty){const m={version:i.version,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=m,this.persistDeployExtensions(),this.pushAudit("edge.sync_verify",e,"success",`边缘基线 v${m.version} 无变更校验通过`),{...m}}const c={version:i.version+1,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=c,delete this.deployExt.floorFttRecords[e],this.persistDeployExtensions(),this.pushAudit("edge.sync",e,"success",`边缘基线同步至 v${c.version}`),{...c}}async getDeviceParams(e){return this.requireSession(),{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15,...this.deployExt.deviceParams[e]??{}}}async saveDeviceParams(e,a,s){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权下发设备参数`);return this.deployExt.deviceParams[e]={...s},this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...s}}async listDeviceGroups(e){return this.requireSession(),structuredClone(this.deployExt.groups.filter(a=>a.floorId===e))}async upsertDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护设备分组`);const s=e.id?this.deployExt.groups.find(i=>i.id===e.id):void 0;let n;return s?(s.name=e.name.trim()||s.name,s.track=e.track,s.groupType=e.groupType,s.includesAdapter=e.includesAdapter,s.deviceIds=[...e.deviceIds],n=s):(n={...e,id:`grp-${Date.now().toString(36)}`,name:e.name.trim(),deviceIds:[...e.deviceIds]},this.deployExt.groups.unshift(n)),n.track==="mesh_auto"&&this.invalidateFloorVerification(n.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.upsert",n.id,"success",n.name),structuredClone(n)}async deleteDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备分组`);const s=this.deployExt.groups.find(n=>n.id===e);this.deployExt.groups=this.deployExt.groups.filter(n=>n.id!==e),s?.track==="mesh_auto"&&this.invalidateFloorVerification(s.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.delete",e,"success")}async listFloorDocs(e){return this.requireSession(),structuredClone(this.deployExt.docs.filter(a=>a.floorId===e))}async attachFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权关联工程资料`);const s={...e,id:`doc-${Date.now().toString(36)}`};return this.deployExt.docs.unshift(s),this.persistDeployExtensions(),structuredClone(s)}async updateFloorDocCategory(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权修改工程资料分类`);const n=this.deployExt.docs.find(i=>i.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工程资料 ${e} 不存在`);return n.category=a.trim()||n.category,this.persistDeployExtensions(),structuredClone(n)}async deleteFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除工程资料`);this.deployExt.docs=this.deployExt.docs.filter(s=>s.id!==e),this.persistDeployExtensions()}async upsertConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护系统接入通道`);const s=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===nt?structuredClone(this.connections):[],n=e.endpoint.trim(),i=s.find(y=>y.endpoint===n&&y.id!==e.id&&y.projectId===e.projectId);if(i)throw new Error(`端口冲突警告：局域网端点「${n}」已被通道「${i.name}」占用，请更换端口后重试。`);const c=this.findAllDevices().filter(y=>y.projectId===e.projectId&&(!e.buildingId||y.buildingId===e.buildingId)&&(!e.floorId||y.floorId===e.floorId)&&y.hardwareBinding?.protocol===e.protocol),m=c.length*4,p=c.length>0?Math.max(1,c.length):0;let u;const v=e.id?s.find(y=>y.id===e.id):void 0;if(v){const y=v.endpoint!==n;v.name=e.name.trim()||v.name,v.protocol=e.protocol,v.endpoint=n,v.buildingId=e.buildingId,v.floorId=e.floorId??"",y&&v.status!=="connected"&&(v.status="connected"),v.collectedPoints===0&&m>0&&(v.collectedPoints=m,v.calculatedPoints=p),v.lastHeartbeatAt=new Date().toISOString(),u=v}else u={id:`conn-${Date.now().toString(36)}`,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId??"",name:e.name.trim(),protocol:e.protocol,endpoint:n,status:"connected",collectedPoints:m,calculatedPoints:p,lastHeartbeatAt:new Date().toISOString()},s.unshift(u);return this.deployExt.connectionsOverride=s,this.connections=structuredClone(s),this.persistDeployExtensions(),this.pushAudit("connection.upsert",u.id,"success",`${u.name} (${u.endpoint})`),structuredClone(u)}async deleteConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除系统接入通道`);const n=(this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===nt?structuredClone(this.connections):[]).filter(i=>i.id!==e);this.deployExt.connectionsOverride=n,this.connections=structuredClone(n),this.persistDeployExtensions(),this.pushAudit("connection.delete",e,"success")}async restartEdgeService(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权重启边缘服务`);this.pushAudit("edge.restart",e,"success","已下发重启边缘服务指令")}async listPlanChangeAlerts(e){const{scope:a}=this.requireSession();if(!a.allowedBuildingIds.includes(e))return{};const s=new Set(a.allowedFloorIds),n=this.spatial.floors.filter(m=>m.buildingId===e&&s.has(m.id)),{planChangeAlerts:i}=this.latestDeployExtensions(),c={};for(const{id:m}of n)i[m]&&(c[m]={...i[m]});return c}async clearPlanChangeAlert(e,a){await this.withSpatialOrg((s,n)=>{const i=s.spatial.floors.find(h=>h.id===e);if(!i)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireZoneScope(i,s.spatial),!i.plan||i.plan.planVersion!==a.expectedPlanVersion||Rt(i))throw new Error("409 CONFLICT: 请先核对当前图纸及管理边界。");const c=this.latestDeployExtensions();if(!c.planChangeAlerts[e])return;const m=this.orgDevices(c).filter(h=>h.floorId===e&&h.planPoint),p=c.lightMarkers.filter(h=>h.floorId===e),u=new Map(a.devices.map(h=>[h.deviceId,h.version])),v=new Map(a.lightMarkers.map(h=>[h.id,h]));if(u.size!==m.length||m.some(h=>u.get(h.id)!==h.version)||v.size!==p.length||p.some(h=>v.get(h.id)?.x!==h.x||v.get(h.id)?.y!==h.y))throw new Error("409 CONFLICT: 待核对的设备或灯点已变更，请重新打开核对清单。");for(const h of m)this.requireManagedFloorPoint(i,h.planPoint);for(const h of p)this.requireManagedFloorPoint(i,h);const y=structuredClone(c),$=h=>h.floorId===e&&h.planPoint&&h.planPoint.planVersion!==a.expectedPlanVersion?{...h,planPoint:{...h.planPoint,planVersion:a.expectedPlanVersion},version:h.version+1}:h;y.extraDevices=y.extraDevices.map($),s.id===nt&&(y.seedDevicesOverride=(y.seedDevicesOverride??this.devices).map($)),delete y.planChangeAlerts[e],this.saveSpatialChange(n,s.spatial,y),this.pushAudit("floor.plan_point_review",e,"success",`v${a.expectedPlanVersion} · ${m.length} 台设备`)})}async getFloorFttRecord(e){this.requireSession();const a=this.deployExt.floorFttRecords[e];if(!a)return null;const s=this.deployExt.edgeSyncByFloor[e]??{dirty:!1},n=this.getFloorElectricalSignature(e);return s.dirty||this.deployExt.planChangeAlerts[e]||a.electricalSignature&&a.electricalSignature!==n?null:{...a}}async recordFloorFttPass(e,a){const s=this.requireSession();if(!s.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权登记全层自检凭证`);const n=this.spatial.floors.find(m=>m.id===e);if(!n)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(n.buildingId,n.id),Rt(n))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");const i=this.deployExt.edgeSyncByFloor[e]??{version:1},c={floorId:e,passedAt:new Date().toISOString(),deviceCount:a,edgeSyncVersion:i.version,configSignature:this.getFloorConfigSignature(e),electricalSignature:this.getFloorElectricalSignature(e),mode:"demo_sim"};return this.deployExt.floorFttRecords[e]=c,this.persistDeployExtensions(),{...c}}async getAnalysisReport(e,a,s){this.requireSession();const n=a==="today"?1:a==="7d"?7:30,c={energy:{unit:"kWh",kpis:[{key:"total",label:"累计用电量",value:String(Math.round(318*n)),unit:"kWh",delta:"-6.4%",trend:"down"},{key:"hvac",label:"暖通占比",value:"54.2",unit:"%",delta:"-2.1%",trend:"down"},{key:"lighting",label:"照明占比",value:"28.6",unit:"%",delta:"-4.8%",trend:"down"},{key:"eui",label:"单位面积能耗",value:(.23*n).toFixed(2),unit:"kWh/m²",delta:"优于基准",trend:"flat"}],base:[28,34,48,52,49,44,38,25]},environment:{unit:"ppm",kpis:[{key:"temp",label:"平均室内温度",value:"23.3",unit:"°C",delta:"达标 98%",trend:"flat"},{key:"hum",label:"平均相对湿度",value:"52.0",unit:"%RH",delta:"舒适区间",trend:"flat"},{key:"co2",label:"峰值 CO₂",value:"640",unit:"ppm",delta:"< 800 ppm",trend:"up"},{key:"pm25",label:"室内 PM2.5",value:"14",unit:"μg/m³",delta:"优",trend:"down"}],base:[420,480,560,640,610,590,520,450]},occupancy:{unit:"%",kpis:[{key:"peak",label:"峰值工位占用率",value:"76",unit:"%",delta:"+4.2%",trend:"up"},{key:"avg",label:"工作日均值",value:"58",unit:"%",delta:"+1.5%",trend:"up"},{key:"meeting",label:"702 会议室利用率",value:"64",unit:"%",delta:"4 场/日",trend:"flat"},{key:"idle",label:"空置能耗浪费",value:"3.1",unit:"%",delta:"-1.8%",trend:"down"}],base:[12,45,72,76,68,74,52,18]},health:{unit:"%",kpis:[{key:"online",label:"设备在线率",value:"83.3",unit:"%",delta:"5 / 6 在线",trend:"down"},{key:"ack",label:"指令回读成功率",value:"96.2",unit:"%",delta:"排除离线 100%",trend:"flat"},{key:"mttr",label:"平均修复时长",value:"28",unit:"min",delta:"-12%",trend:"down"},{key:"alarms",label:"活跃告警数",value:String(this.alarms.filter(u=>u.status==="active").length),unit:"条",delta:"1 重要",trend:"up"}],base:[100,100,100,83,83,83,83,83]},carbon:{unit:"kgCO₂",kpis:[{key:"total",label:"累计碳排放",value:(167.6*n).toFixed(1),unit:"kgCO₂",delta:"-6.4%",trend:"down"},{key:"factor",label:"电网排放因子",value:"0.5271",unit:"kg/kWh",delta:"南方电网",trend:"flat"},{key:"saved",label:"策略减排估算",value:(19.4*n).toFixed(1),unit:"kgCO₂",delta:"照明+暖通",trend:"up"},{key:"intensity",label:"碳排强度",value:(.12*n).toFixed(2),unit:"kg/m²",delta:"达标",trend:"down"}],base:[15,18,25,27,26,23,20,13]}}[e],m=a==="today"?["08:00","10:00","12:00","14:00","16:00","18:00","20:00","22:00"]:["D1","D2","D3","D4","D5","D6","D7","D8"],p={category:e,range:a,scopeId:s,scopeLabel:"广实2号园 / E栋 / 7F",updatedAt:new Date().toISOString(),kpis:c.kpis,unit:c.unit,series:c.base.map((u,v)=>({label:m[v],value:Math.round(u*(e==="energy"||e==="carbon"?n/2+.5:1)),baseline:Math.round(u*1.08)})),zoneBreakdown:[{zoneId:"zone-e7f-lab-east",zoneName:"7F 东侧实验区",value:c.base[3],unit:c.unit,status:"normal"},{zoneId:"zone-e7f-office-west",zoneName:"7F 西侧办公区",value:c.base[4],unit:c.unit,status:e==="health"?"warning":"normal"},{zoneId:"zone-e7f-meeting-702",zoneName:"702 会议室",value:c.base[1],unit:c.unit,status:"normal"}]};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${s}`,{kpis:p.kpis.length}),p}async listScenes(e){return this.requireSession(),this.activeOrgId!==nt?[]:structuredClone(this.scenes)}async createScene(e){const a=this.requireSession();if(!a.scope.canEditScenes)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建场景`);const s={id:`scn-e7f-${Date.now().toString(36)}`,projectId:e.projectId,floorId:e.floorId,name:e.name,description:e.description,enabled:!0,scheduleSummary:"手动触发",actions:e.actions,lastExecutedAt:null};return this.scenes.unshift(s),this.record("REST","createScene","POST /api/v1/scenes",s,e),this.pushAudit("scene.create",s.id,"success",s.name),structuredClone(s)}async executeScene(e){const a=this.scenes.find(n=>n.id===e);if(!a)throw new Error(`404 NOT_FOUND: 场景 ${e} 不存在`);const s=await this.dispatchControlBatch({floorId:a.floorId,idempotencyKey:`scene-${e}-${Date.now()}`,targets:a.actions,reason:`触发场景：${a.name}`});return a.lastExecutedAt=new Date().toISOString(),a.lastBatchId=s.batchId,s}async getRuntimeSettings(e){return this.requireSession(),structuredClone({projectId:P.projectId,calendar:this.calendar,rules:this.rules})}async previewCalendarImpact(e,a,s){this.requireSession();const n=s>=this.calendar.nightGuardStart?`下班时间 ${s} 与夜间巡检起点 ${this.calendar.nightGuardStart} 存在交叠冲突`:void 0,i=[{ruleId:"rule-lt-01",ruleName:"工作日照明定时开启",category:"lighting",beforeWindow:`${this.calendar.workdayStart} - ${this.calendar.workdayEnd}`,afterWindow:`${a} - ${s}`},{ruleId:"rule-hvac-01",ruleName:"实验区暖通预冷与下班关闭",category:"hvac",beforeWindow:`${this.calendar.workdayStart} (-30m) ~ ${this.calendar.workdayEnd} (+30m)`,afterWindow:`${a} (-30m) ~ ${s} (+30m)`,conflictWarning:n},{ruleId:"scn-e7f-night",ruleName:"夜间节能巡检窗口",category:"night_guard",beforeWindow:`${this.calendar.nightGuardStart} - ${this.calendar.nightGuardEnd}`,afterWindow:`${this.calendar.nightGuardStart} - ${this.calendar.nightGuardEnd}`,conflictWarning:n}];return this.record("REST","previewCalendarImpact","POST /api/v1/settings/calendar/impact-preview",i,{workdayStart:a,workdayEnd:s}),i}async saveWorkCalendar(e,a,s,n){const i=this.requireSession();if(!i.scope.canEditSettings)throw this.pushAudit("settings.calendar",P.projectId,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${i.roleLabel}」无权修改应用设置`);if(this.calendar.version!==n)throw new Error(`409 CONFLICT: 运行日历已被更新至 v${this.calendar.version}`);if(a>=s)throw new Error("400 BAD_REQUEST: 上班时间必须早于下班时间");return this.calendar={...this.calendar,workdayStart:a,workdayEnd:s,version:this.calendar.version+1,updatedAt:new Date().toISOString()},this.record("REST","saveWorkCalendar","PUT /api/v1/settings/calendar",this.calendar,{workdayStart:a,workdayEnd:s,expectedVersion:n}),this.pushAudit("settings.calendar",P.projectId,"success",`${a}-${s}`),structuredClone(this.calendar)}async toggleRuntimeRule(e,a,s){const n=this.requireSession();if(!n.scope.canEditSettings)throw this.pushAudit("settings.rule_toggle",e,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权启停应用设置规则`);const i=this.rules.find(c=>c.id===e);if(!i)throw new Error(`404 NOT_FOUND: 规则 ${e} 不存在`);if(i.version!==s)throw new Error(`409 CONFLICT: 规则版本冲突（当前 v${i.version}）`);return i.enabled=a,i.version+=1,i.lastAppliedAt=new Date().toISOString(),this.record("REST","toggleRuntimeRule",`PATCH /api/v1/settings/rules/${e}`,i,{enabled:a,expectedVersion:s}),this.pushAudit("settings.rule_toggle",e,"success",a?"启用":"停用"),structuredClone(i)}async listOrgMembers(){return this.requireSession(),structuredClone(this.members)}async inviteOrgMember(e,a){if(!this.requireSession().scope.canManageMembers)throw this.pushAudit("org.invite",e,"denied","仅管理员可邀请成员"),new Error("403 FORBIDDEN: 仅管理员可邀请成员");const n=kt[a],i={userId:`inv-${Date.now().toString(36)}`,displayName:e.split("@")[0]||e,email:e,role:a,roleLabel:n.roleLabel,scopeSummary:"广实2号园 / E栋 7F（待激活）",status:"invited",lastActiveAt:null};return this.members.unshift(i),this.record("REST","inviteOrgMember","POST /api/v1/org/invites",i,{email:e,role:a}),this.pushAudit("org.invite",e,"success",n.roleLabel),structuredClone(i)}async listAuditLogs(){if(!this.requireSession().scope.canViewAuditLogs)throw this.pushAudit("audit.read","org.audit_logs","denied","仅授权管理员可只读查阅审计日志"),new Error("403 FORBIDDEN: 仅授权管理员可查阅审计日志");return structuredClone(this.auditLogs)}async listOverrides(){const e=this.requireSession();return this.reconcileOverrides(),e.scope.canGrantOverride?structuredClone(this.overrides):structuredClone(this.overrides.filter(a=>a.targetUserId===e.userId))}async grantOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.grant",e.targetUserId,"denied","仅机构/项目管理员可审批临时提权"),new Error("403 FORBIDDEN: 仅管理员可授予限时提权");const s=e.reason.trim();if(!s)throw new Error("400 BAD_REQUEST: 必须填写提权事由");if(![2,8,24].includes(e.durationHours))throw new Error("400 BAD_REQUEST: 提权有效期必须为 2h / 8h / 24h");const n=this.members.find(m=>m.userId===e.targetUserId);if(!n)throw new Error(`404 NOT_FOUND: 目标成员 ${e.targetUserId} 不存在`);if(n.role!=="operator")throw new Error("400 BAD_REQUEST: 仅支持为运营人员授予临时提权");const i=Date.now(),c={id:`ovr-${i.toString(36)}`,targetUserId:n.userId,targetUserName:n.displayName,module:e.module,durationHours:e.durationHours,grantedAt:new Date(i).toISOString(),expiresAt:new Date(i+e.durationHours*36e5).toISOString(),approvedBy:a.displayName,reason:s,status:"active",revokedAt:null,revokedBy:null};return this.overrides.unshift(c),this.applyOverridesToSession(),this.record("REST","grantOverride","POST /api/v1/org/overrides",c,e),this.pushAudit("override.grant",`${n.displayName} ｜ ${e.module==="deployment"?"系统部署":"应用设置"}`,"success",`${e.durationHours}h ｜ ${s}`),structuredClone(c)}async revokeOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.revoke",e,"denied","仅管理员可收回临时提权"),new Error("403 FORBIDDEN: 仅管理员可收回限时提权");const s=this.overrides.find(n=>n.id===e);if(!s)throw new Error(`404 NOT_FOUND: 提权记录 ${e} 不存在`);return s.status="revoked",s.revokedAt=new Date().toISOString(),s.revokedBy=a.displayName,this.applyOverridesToSession(),this.record("REST","revokeOverride",`POST /api/v1/org/overrides/${e}/revoke`,s),this.pushAudit("override.revoke",`${s.targetUserName} ｜ ${s.module==="deployment"?"系统部署":"应用设置"}`,"success","管理员提前收回"),structuredClone(s)}subscribeFloorEvents(e,a){return e!==P.floorId?()=>{}:(this.listeners.add(a),()=>{this.listeners.delete(a)})}emit(e){this.record("WS",e.type,`WS /ws/v1/stream?floorId=${P.floorId}`,e),this.listeners.forEach(a=>a(e))}}const xn=["org_admin","project_admin","operator","space_user"],po=[{module:"空间总览与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警中心与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"智能策略与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"应用设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function Ae(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Fn(t){return t?t.slice(0,16).replace("T"," "):"—"}function Xa(t){return t==="deployment"?"系统部署":"应用设置"}async function uo(t,e,a,s,n){const i=a.scope.canManageMembers,c=a.scope.canGrantOverride,m=a.scope.canViewAuditLogs,p=c||a.role==="operator",u=a.role!=="space_user";let v="profile",y=u?await e.listOrgMembers().catch(()=>[]):[],$=p?await e.listOverrides().catch(()=>[]):[],h=m?await e.listAuditLogs().catch(()=>[]):[],F="",S="all",g="all",l="all",x=!1,I=!1,N=a.displayName,Q=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",J="138-0013-8072",ee="",oe="";const fe={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function se(){const[B,k,L,K]=await Promise.all([e.getSession(),u?e.listOrgMembers().catch(()=>[]):Promise.resolve([]),p?e.listOverrides().catch(()=>[]):Promise.resolve([]),m?e.listAuditLogs().catch(()=>[]):Promise.resolve([])]);y=k,$=L,h=K,B&&(a=B,s(B)),G()}function H(){const B=["profile"];return u&&B.push("members","roles"),p&&B.push("overrides"),m&&B.push("audit"),`
      <aside class="pacom-unified-rail" aria-label="机构与账户菜单">
        <div class="pacom-unified-group">
          ${B.map(k=>{const L=fe[k],K=k==="overrides"?$.filter(E=>E.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${v===k}" data-anav="${k}">
                  ${me(L.icon,16)}
                  <span>${L.label}</span>
                  ${K>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${K}</span>`:""}
                </button>`}).join("")}
        </div>
      </aside>
    `}function ae(){return v==="members"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':v==="overrides"&&c?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':v==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function $e(){const B=a.scope.activeOverrides.filter(L=>L.status==="active"),k=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${Ae(a.roleLabel)}</span>
        </div>
        <form class="pacom-settings-card" data-role="profile-form">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">唯一身份与职务</span>
              <span class="pacom-setting-desc">账号编号：${Ae(a.userId)}（独立实名账号，禁止共用）</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <input class="pacom-input" style="width:140px;" name="displayName" value="${Ae(N)}" aria-label="显示姓名" required />
              <input class="pacom-input" style="width:170px;" name="jobTitle" value="${Ae(Q)}" aria-label="岗位职务" />
            </div>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">告警接收手机号</span>
              <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
            </div>
            <div class="pacom-setting-control">
              <input class="pacom-input" style="width:170px;" name="phone" value="${Ae(J)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
              <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
            </div>
          </div>
        </form>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${Ae(k)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${Ae(as[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${Ae(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">应用设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${B.length>0?B.map(L=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${Ae(Xa(L.module))}（${L.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${Ae(L.approvedBy)} ｜ 到期时间：${Ae(Fn(L.expiresAt))} ｜ 事由：${Ae(L.reason)}</span>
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
    `}function Ve(){const B=F.trim().toLowerCase(),k=y.filter(L=>S!=="all"&&L.role!==S?!1:B?`${L.displayName} ${L.email} ${L.roleLabel} ${L.scopeSummary}`.toLowerCase().includes(B):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${Ae(F)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${S==="all"?"selected":""}>全部角色（${y.length}）</option>
            ${xn.map(L=>`<option value="${L}" ${S===L?"selected":""}>${Ae(bt[L])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${k.length} / ${y.length} 人</span>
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
              ${k.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':k.map(L=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${Ae(L.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${Ae(L.displayName)}</div>
                                ${i?`<div class="pacom-row-sub">${Ae(L.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${L.role==="org_admin"||L.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${Ae(L.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${Ae(L.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${L.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${L.status==="active"?"正常":L.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ve(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${xn.map(B=>{const k=y.filter(L=>L.role===B).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${Ae(bt[B])}</span>
                  <span class="pacom-setting-desc">${Ae(as[B])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${k} 人</span>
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
                ${po.map(B=>`
                  <tr>
                    <td><strong style="font-weight:450;">${Ae(B.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${B.org_admin.tone}">${Ae(B.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${B.project_admin.tone}">${Ae(B.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${B.operator.tone}">${Ae(B.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${B.space_user.tone}">${Ae(B.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function z(){return`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${$.filter(k=>k.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
          <span class="pacom-row-sub">${c?"可为运营人员开启「系统部署」或「应用设置」限时修改权":"展示管理员为你授予的临时提权记录"}</span>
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
                  ${c?'<th style="text-align:right;">操作</th>':""}
                </tr>
              </thead>
              <tbody>
                ${$.length===0?`<tr><td colspan="${c?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${c?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「应用设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:$.map(k=>`
                          <tr>
                            <td><strong style="font-weight:450;">${Ae(k.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${Ae(Xa(k.module))}</span></td>
                            <td>
                              <div>${k.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${Ae(Fn(k.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${Ae(k.approvedBy)}</div>
                              <div class="pacom-row-sub">${Ae(k.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${k.status==="active"?"pacom-badge--online":k.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${k.status==="active"?"生效中":k.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${c?`<td style="text-align:right;">
                                    ${k.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${Ae(k.id)}">提前收回</button>`:`<span class="pacom-row-sub">${k.revokedBy?`${Ae(k.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ge(){const B=h.filter(k=>{if(g==="success"&&k.result!=="success"||g==="denied"&&k.result==="success")return!1;if(l!=="all"){const L=`${k.action} ${k.target}`.toLowerCase();if(l==="control"&&!L.includes("control")&&!L.includes("scene")||l==="alarm"&&!L.includes("alarm")&&!L.includes("work")||l==="deploy"&&!L.includes("deploy")&&!L.includes("plan")&&!L.includes("hardware")&&!L.includes("project")&&!L.includes("building")&&!L.includes("floor")&&!L.includes("zone")||l==="settings"&&!L.includes("settings")||l==="override"&&!L.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${l==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${l==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${l==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${l==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${l==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${l==="settings"?"selected":""}>应用设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${g==="all"}" data-audit-filter="all">全部（${h.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${g==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${g==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${B.length} 条只读记录</span>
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
              ${B.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':B.map(k=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${Ae(k.action)}</div>
                            ${k.detail?`<div class="pacom-row-sub">${Ae(k.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${Ae(k.target)}</code></td>
                          <td>
                            <div>${Ae(k.actor)}</div>
                            <div class="pacom-row-sub">${Ae(bt[k.role]??k.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${Ae(Fn(k.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${k.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${k.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function R(){const B=[];if(x&&i){const k=a.role==="org_admin"?xn:["project_admin","operator","space_user"];B.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="colleague@gzlab.ac.cn" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${k.map(L=>`<option value="${L}">${Ae(bt[L])}</option>`).join("")}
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
        </div>`)}if(I&&c){const k=y.filter(L=>L.role==="operator");B.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${k.length===0?'<option value="">暂无运营人员</option>':k.map(L=>`<option value="${Ae(L.userId)}">${Ae(L.displayName)}（${Ae(L.email)}）</option>`).join("")}
                </select>
              </label>
              <div class="dep-param-grid">
                <label class="dep-field">
                  <span class="dep-field-label">提权模块</span>
                  <select class="pacom-select" name="module">
                    <option value="deployment">系统部署（修改权限）</option>
                    <option value="settings">应用设置（修改权限）</option>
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
              <span class="pacom-row-sub">审批人：${Ae(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${k.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return B.join("")}function G(){const B=fe[v],k=ae();t.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">机构与账户</h1>
            </div>
            <div class="pacom-header-meta">
              <span class="pacom-badge pacom-badge--neutral">${Ae(a.roleLabel)}</span>
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${H()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${k?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${B.label}</h2>
                  <p class="pacom-unified-subtitle">${B.subtitle}</p>
                </div>
                ${k?`<div class="pacom-unified-head-actions">${k}</div>`:""}
              </div>
              ${ee?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${Ae(ee)}</span></div>`:""}
              ${oe?`<div class="pacom-alert-banner">${Ae(oe)}</div>`:""}
              ${v==="profile"?$e():v==="members"?Ve():v==="roles"?ve():v==="overrides"?z():ge()}
            </div>
          </div>
        </div>
      </div>
      ${R()}
    `,Z()}function Z(){t.querySelectorAll("[data-anav]").forEach(k=>{k.addEventListener("click",()=>{v=k.dataset.anav??"profile",ee="",oe="",G()})}),t.querySelector('[data-role="profile-form"]')?.addEventListener("submit",k=>{k.preventDefault();const L=new FormData(k.currentTarget);N=String(L.get("displayName")??"").trim()||a.displayName,Q=String(L.get("jobTitle")??"").trim()||Q,J=String(L.get("phone")??"").trim()||J,ee=`已保存个人资料：${N}（${Q}）｜ ${J}`,G()}),t.querySelector('[data-role="logout-btn"]')?.addEventListener("click",async()=>{await e.logout(),window.location.hash="#login",n()}),t.querySelector("[data-open-invite]")?.addEventListener("click",()=>{x=!0,I=!1,G()}),t.querySelector("[data-open-grant]")?.addEventListener("click",()=>{I=!0,x=!1,G()}),t.querySelectorAll("[data-close-modals]").forEach(k=>{k.addEventListener("click",()=>{x=!1,I=!1,G()})}),t.querySelectorAll("[data-modal-scrim]").forEach(k=>{k.addEventListener("click",L=>{L.target===k&&(x=!1,I=!1,G())})}),t.querySelector("[data-member-search]")?.addEventListener("input",k=>{const L=k.currentTarget,K=L.selectionStart??L.value.length;F=L.value,G();const E=t.querySelector("[data-member-search]");E&&(E.focus(),E.setSelectionRange(K,K))}),t.querySelector("[data-role-filter]")?.addEventListener("change",k=>{S=k.currentTarget.value,G()}),t.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async k=>{k.preventDefault(),oe="";const L=new FormData(k.currentTarget);try{const K=await e.inviteOrgMember(String(L.get("email")??""),String(L.get("role")));x=!1,ee=`已向 ${K.email} 发送「${K.roleLabel}」邀请。`,await se()}catch(K){oe=K instanceof Error?K.message:String(K),G()}}),t.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async k=>{k.preventDefault(),oe="";const L=new FormData(k.currentTarget);try{const K=await e.grantOverride({targetUserId:String(L.get("targetUserId")??""),module:String(L.get("module")??"deployment"),durationHours:Number(L.get("durationHours")??8),reason:String(L.get("reason")??"")});I=!1,ee=`已为「${K.targetUserName}」开启「${Xa(K.module)}」${K.durationHours} 小时限时修改权，到期自动收回。`,await se()}catch(K){oe=K instanceof Error?K.message:String(K),G()}}),t.querySelectorAll("[data-revoke-override]").forEach(k=>{k.addEventListener("click",async()=>{const L=k.dataset.revokeOverride;if(L){oe="";try{const K=await e.revokeOverride(L);ee=`已提前收回「${K.targetUserName}」的「${Xa(K.module)}」限时修改权。`,await se()}catch(K){oe=K instanceof Error?K.message:String(K),G()}}})}),t.querySelectorAll("[data-audit-filter]").forEach(k=>{k.addEventListener("click",()=>{g=k.dataset.auditFilter??"all",G()})}),t.querySelector("[data-audit-cat]")?.addEventListener("change",k=>{l=k.currentTarget.value??"all",G()})}G()}const ma={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},mo={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},vo={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function fo(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("modbus")||e.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":e.includes("co₂")||e.includes("co2")||e.includes("新风")?"建议在「空间总览」提高该区域新风/空调风速，或前往「智能策略」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到空间总览」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function go(t){return t.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:t.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Cn(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("vav")||t.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:e.includes("co₂")||e.includes("co2")||t.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function bo(t,e,a){const s=new URLSearchParams(window.location.hash.split("?")[1]??""),n=s.get("alarm"),i=s.get("wo"),c=a.scope.canManageAlarms;let m=await e.getSpatialTree(),p=bn(),u=!1,v="",y=[],$=[],h=[],F=i?"workorders":"alarms",S="all",g="all",l="all",x="impact",I=!1,N="",Q=n,J=i,ee=null,oe=null,fe="resolved";const se=new Set,H=new Map,ae=new Map,$e=new Map,Ve=new Map;let ve="",z="";function ge(k){const L=Ve.get(k.id);if(L)return L;const K=k.id.match(/(\d+)$/),E=`WO-2026-${K?K[1]:k.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,W={estCost:"¥ 450",actualCost:k.status==="closed"?"¥ 380":"--",cmmsNo:E,assigneeGroup:"暖通运维组",tasks:[{id:`${k.id}-t1`,label:"核查设备供电与现场指示灯状态",done:k.status!=="open"},{id:`${k.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:k.status==="resolved"||k.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:k.createdAt?k.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${E}）`}]};return Ve.set(k.id,W),W}async function R(){[y,$,h]=await Promise.all([e.listAlarms(P.floorId),e.listWorkOrders(P.floorId),e.getFloorDevices(P.floorId).catch(()=>[])]),$.forEach(k=>ge(k)),B()}function G(k){if(!k)return{name:"楼层通用",zone:"E7F",dev:null};const L=h.find(K=>K.id===k)??null;return L?{name:L.name,zone:(L.logicalZoneId?vo[L.logicalZoneId]:void 0)??"E7F",dev:L}:{name:k,zone:"E7F",dev:null}}function Z(k){const L=G(k.deviceId).dev;L&&L.connectivity==="offline"?$e.set(k.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${L.name}」通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：通信心跳检测失败，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先检查 E7F 主控网关端口 502 与 RS485 链路"]}):$e.set(k.id,{verdict:"pass",summary:`自检通过（PASS）：「${L?.name??k.deviceId}」前置门控通过 → 指令下发与回读一致 → 已自动安全复位。`,steps:["1. 前置检查（Pre-check）：设备在线且处于运行工况（通过）","2. 下发序列（Sequence）：试探指令回读响应 18 ms（通过）","3. 自动复位（Restore）：已恢复原自动策略设定值（通过）"]}),Q=k.id,B()}function B(){const k=y.filter(O=>O.status==="active"&&!H.has(O.id)),L=$.filter(O=>!ge(O).cancelled&&(O.status==="open"||O.status==="assigned"||O.status==="in_progress")),K=y.filter(O=>O.status!=="active").length+ae.size,E=0,W=H.size,V=N.trim().toLowerCase(),X=y.filter(O=>{const T=H.has(O.id);if(S==="snoozed"){if(!T)return!1}else if(S==="active"){if(O.status!=="active"||T)return!1}else if(S==="acknowledged"){if(O.status!=="acknowledged")return!1}else if(T)return!1;if(l!=="all"&&O.severity!==l)return!1;if(!V)return!0;const te=G(O.deviceId);return`${O.title} ${O.message} ${te.name} ${te.zone} ${O.deviceId}`.toLowerCase().includes(V)}),le=new Map;for(const O of X){const T=`${O.title} ${O.message}`.toLowerCase(),te=T.includes("离线")||T.includes("modbus")||T.includes("通信"),ye=I?te?"root-gateway-modbus":O.deviceId:O.id,xe=te?"根因：E7F 主控网关通信链路":`根因：${G(O.deviceId).name}`,Je=le.get(ye)??{rootLabel:xe,items:[]};Je.items.push(O),le.set(ye,Je)}const ot=Array.from(le.values());x==="impact"&&ot.sort((O,T)=>Cn(T.items[0]).costYuan-Cn(O.items[0]).costYuan);const Re=$.filter(O=>{const T=ge(O);if(g==="cancelled"){if(!T.cancelled)return!1}else if(T.cancelled||g==="open"&&(O.status==="resolved"||O.status==="closed")||g==="resolved"&&O.status!=="resolved"||g==="closed"&&O.status!=="closed")return!1;if(!V)return!0;const te=G(O.deviceId);return`${O.title} ${O.description} ${O.id} ${T.cmmsNo} ${te.name}`.toLowerCase().includes(V)});t.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">告警中心</h1>
              ${fn({tree:m,session:a,scope:p,activeAlarmCount:k.length,isOpen:u,searchKeyword:v})}
            </div>

            <div class="pacom-header-meta">
              ${F==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${I}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${me("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警中心视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${F==="alarms"}" data-main-tab="alarms">实时告警（${y.length-W}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${F==="workorders"}" data-main-tab="workorders">运维工单（${$.length}）</button>
          </nav>
        </header>

        <div class="pacom-content-page" style="padding:6px 4px 24px;">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${F==="alarms"&&S==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${k.length}<span class="pacom-kpi-unit">条 ｜ 预估 ¥1,420/月</span></div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${F==="workorders"&&g==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${L.length}<span class="pacom-kpi-unit">单</span></div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${F==="alarms"&&S==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${K}<span class="pacom-kpi-unit">项</span></div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${E}<span class="pacom-kpi-unit">项</span></div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ve)}</span></div>`:""}
          ${z?`<div class="pacom-alert-banner">${o(z)}</div>`:""}

          ${F==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:240px;">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(N)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${l==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${l==="critical"?"selected":""}>严重</option>
                      <option value="major" ${l==="major"?"selected":""}>重要</option>
                      <option value="minor" ${l==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${x==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${x==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${S==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${S==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${S==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${S==="snoozed"}" data-status-pill="snoozed">已忽略（${W}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${se.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${se.size}）</button>`:""}
                    <span class="pacom-row-sub">共 ${ot.length} 项</span>
                  </div>
                </div>
                ${ot.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ot.map(O=>{const T=O.items[0],te=mo[T.severity]??{label:T.severity,cls:"pacom-badge--neutral"},ye=G(T.deviceId),xe=go(T),Je=Cn(T),ht=Q===T.id,Ge=H.get(T.id),Pe=!!Ge,xt=se.has(T.id),tt=$e.get(T.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(T.id)}" data-check-alarm="${o(T.id)}" ${xt?"checked":""} ${!c||T.status!=="active"||Pe?"disabled":""} aria-label="选择 ${o(T.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${te.cls}">${o(te.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(T.title)}</span>
                                      ${I?`<span class="pacom-badge pacom-badge--accent">${o(O.rootLabel)}${O.items.length>1?` ｜ 影响 ${O.items.length} 项`:""}</span>`:""}
                                      ${tt?`<span class="pacom-badge ${tt.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(tt.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(T.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(ye.name)}</div>
                                    <div class="pacom-row-sub">${o(ye.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${o(Je.costLabel)}</div>
                                    <div class="pacom-row-sub">${o(Je.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(xe.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${xe.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(xe.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${Pe?"pacom-badge--neutral":T.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${Pe?`忽略 ${o(Ge?.duration)}`:T.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${Pe?`<button class="pacom-btn" data-unsnooze="${o(T.id)}" ${c?"":"disabled"}>恢复监控</button>`:`
                                            ${T.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(T.id)}" ${c?"":"disabled"}>标记已处置</button>`:""}
                                            ${T.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(T.id)}" ${c?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(T.id)}">${ht?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${ht?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(fo(T))}
                                            </div>
                                            ${Ge?`<div class="pacom-info-banner">忽略周期：${o(Ge.duration)} ｜ 原因备注：${o(Ge.reason)}</div>`:""}
                                            ${tt?`
                                                <div class="pacom-banner ${tt.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(tt.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${tt.steps.map(Ct=>`<span>${o(Ct)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(T.id)}</code> ｜ 设备编号 <code>${o(T.deviceId)}</code> ｜ 关联工单 ${o(T.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(T.id)}">单机自检（FTT）</button>
                                              ${!Pe&&T.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(T.id)}" ${c?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(T.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(T.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${ee===T.id?`
                                                <form data-snooze-form="${o(T.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
                                                    <button class="pacom-btn pacom-btn--primary" type="submit" style="height:28px;" ${c?"":"disabled"}>确认忽略</button>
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
              ${(()=>{const O=J?$.find(T=>T.id===J)??null:null;if(O){const T=G(O.deviceId),te=ge(O),ye=!!(!c||te.cancelled||O.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(O.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(O.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(te.cmmsNo)}</span>
                        ${te.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(O.id)}" data-wo-status="${o(O.id)}" aria-label="更新工单状态" ${ye?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(xe=>`<option value="${xe}" ${O.status===xe?"selected":""}>${ma[xe]}</option>`).join("")}
                          <option value="cancelled" ${te.cancelled?"selected":""}>已取消</option>
                        </select>
                      </div>
                    </div>
                    ${oe===O.id?`
                        <form data-close-wo-form="${o(O.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${ma[fe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(te.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(te.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(te.actualCost==="--"?"":te.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${c?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    <div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong style="font-size:14px; font-weight:500;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(O.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${te.tasks.map(xe=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(xe.id)}" data-wo-task="${o(O.id)}" data-task-id="${o(xe.id)}" ${xe.done?"checked":""} ${ye?"disabled":""} />
                                    <span>${o(xe.label)}</span>
                                  </span>
                                  ${xe.unit?`<span class="pacom-row-sub">实测：${o(xe.reading??"--")} ${o(xe.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${te.history.map(xe=>`<span>• <span class="pacom-row-sub">${o(xe.at)}</span> — ${o(xe.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(O.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(te.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(T.name)}（${o(T.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(te.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(te.estCost)} / 实际 ${o(te.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(te.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(te.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o(O.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o(O.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:220px;">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(N)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${g==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${g==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${g==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${g==="closed"}" data-wo-pill="closed">已关闭</button>
                        <button class="pacom-tab" aria-selected="${g==="cancelled"}" data-wo-pill="cancelled">已取消</button>
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Re.length} 条工单</span>
                  </div>
                  ${Re.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Re.map(T=>{const te=G(T.deviceId),ye=ge(T),xe=!!(!c||ye.cancelled||T.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(T.title)}</span>
                                        ${ye.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(T.description)} ｜ <code>${o(T.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(te.name)}</div>
                                      <div class="pacom-row-sub">${o(te.zone)}</div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;"><code>${o(ye.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(ye.assigneeGroup)} ｜ 预估 ${o(ye.estCost)}</div>
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(T.id)}" data-wo-status="${o(T.id)}" aria-label="更新工单状态" ${xe?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Je=>`<option value="${Je}" ${T.status===Je?"selected":""}>${ma[Je]}</option>`).join("")}
                                          <option value="cancelled" ${ye.cancelled?"selected":""}>已取消</option>
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(T.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${oe===T.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(T.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${ma[fe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div style="display:grid; grid-template-columns:1fr 1fr 140px; gap:8px;">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(ye.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(ye.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(ye.actualCost==="--"?"":ye.actualCost)}" />
                                            </div>
                                            <div style="display:flex; justify-content:flex-end; gap:8px;">
                                              <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                                              <button class="pacom-btn pacom-btn--primary" type="submit" ${c?"":"disabled"}>保存并更新状态</button>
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
    `,gn(t,{onToggle:()=>{u=!u,B(),u&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:O=>{v=O,B();const T=t.querySelector("[data-global-space-search]");T&&(T.focus(),T.setSelectionRange(O.length,O.length))},onPick:O=>{p=O,u=!1,B()}}),t.querySelectorAll("[data-main-tab]").forEach(O=>{O.addEventListener("click",()=>{F=O.dataset.mainTab??"alarms",ve="",B()})}),t.querySelectorAll("[data-kpi-filter]").forEach(O=>{O.addEventListener("click",()=>{const T=O.dataset.kpiFilter;ve="",T==="workorders"?(F="workorders",g=g==="open"?"all":"open"):(T==="active"||T==="acknowledged")&&(F="alarms",S=S===T?"all":T),B()})}),t.querySelectorAll("[data-status-pill]").forEach(O=>{O.addEventListener("click",()=>{S=O.dataset.statusPill??"all",B()})}),t.querySelectorAll("[data-wo-pill]").forEach(O=>{O.addEventListener("click",()=>{g=O.dataset.woPill??"all",B()})}),t.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ve="",R()}),t.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{I=!I,B()}),t.querySelector("[data-severity-filter]")?.addEventListener("change",O=>{l=O.currentTarget.value,B()}),t.querySelector("[data-alarm-sort]")?.addEventListener("change",O=>{x=O.currentTarget.value??"impact",B()}),t.querySelector("[data-alarm-search]")?.addEventListener("input",O=>{const T=O.currentTarget,te=T.selectionStart??T.value.length;N=T.value,B();const ye=t.querySelector("[data-alarm-search]");ye&&(ye.focus(),ye.setSelectionRange(te,te))}),t.querySelectorAll("[data-check-alarm]").forEach(O=>{O.addEventListener("change",()=>{if(!c)return;const T=O.dataset.checkAlarm;T&&(O.checked?se.add(T):se.delete(T),B())})}),t.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!c)return;z="";const O=Array.from(se);try{for(const T of O)await e.acknowledgeAlarm(T,"告警中心批量确认"),ae.set(T,"批量确认处置");se.clear(),ve=`已批量确认 ${O.length} 条告警，未来 24 小时持续校验无复发。`,await R()}catch(T){z=T instanceof Error?T.message:String(T),B()}}),t.querySelectorAll("[data-expand-alarm]").forEach(O=>{O.addEventListener("click",()=>{const T=O.dataset.expandAlarm??null;Q=Q===T?null:T,ee=null,B()})}),t.querySelectorAll("[data-expand-wo]").forEach(O=>{O.addEventListener("click",()=>{const T=O.dataset.expandWo??null;J=J===T?null:T,B()})}),t.querySelectorAll("[data-run-ftt]").forEach(O=>{O.addEventListener("click",()=>{const T=y.find(te=>te.id===O.dataset.runFtt);T&&Z(T)})}),t.querySelectorAll("[data-open-snooze]").forEach(O=>{O.addEventListener("click",()=>{c&&(ee=O.dataset.openSnooze??null,B())})}),t.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ee=null,B()}),t.querySelectorAll("[data-snooze-form]").forEach(O=>{O.addEventListener("submit",T=>{if(T.preventDefault(),!c)return;const te=O.dataset.snoozeForm;if(!te)return;const ye=new FormData(O),xe=String(ye.get("duration")??"24h"),Je=String(ye.get("reason")??"").trim()||"现场核查中";H.set(te,{duration:xe,reason:Je}),se.delete(te),ee=null,ve=`已限时忽略该告警（${xe} ｜ ${Je}），可在「已忽略」页签中随时恢复。`,B()})}),t.querySelectorAll("[data-unsnooze]").forEach(O=>{O.addEventListener("click",()=>{if(!c)return;const T=O.dataset.unsnooze;T&&(H.delete(T),ve="已恢复该告警的实时监控。",B())})}),t.querySelectorAll("[data-go-ts]").forEach(O=>{O.addEventListener("click",()=>{const T=O.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(T)}`})}),t.querySelectorAll("[data-locate-home]").forEach(O=>{O.addEventListener("click",()=>{const T=O.dataset.locateHome??"";window.location.hash=T?`#home?device=${encodeURIComponent(T)}`:"#home"})}),t.querySelectorAll("[data-mark-actioned]").forEach(O=>{O.addEventListener("click",async()=>{if(!c)return;z="";const T=O.dataset.markActioned;try{await e.acknowledgeAlarm(T,"现场自处理完成（Mark Actioned）"),ae.set(T,"现场自处理完成"),se.delete(T),ve="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await R()}catch(te){z=te instanceof Error?te.message:String(te),B()}})}),t.querySelectorAll("[data-to-wo]").forEach(O=>{O.addEventListener("click",async()=>{if(!c)return;z="";const T=y.find(te=>te.id===O.dataset.toWo);if(T)try{await e.createWorkOrder({floorId:T.floorId,deviceId:T.deviceId,alarmId:T.id,title:`处置告警：${T.title}`,description:T.message}),ve=`已将「${T.title}」转为运维工单并同步 CMMS。`,await R()}catch(te){z=te instanceof Error?te.message:String(te),B()}})}),t.querySelectorAll("[data-wo-status]").forEach(O=>{O.addEventListener("change",async()=>{if(!c)return;const T=O.dataset.woStatus,te=O.value;if(z="",te==="cancelled"){const ye=$.find(xe=>xe.id===T);if(ye){const xe=ge(ye);xe.cancelled=!0,xe.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ve="工单已移入「已取消」分类并锁定编辑。",B()}return}if(te==="resolved"||te==="closed"){oe=T,fe=te,B();return}try{await e.updateWorkOrderStatus(T,te);const ye=$.find(xe=>xe.id===T);ye&&ge(ye).history.unshift({at:"刚刚",text:`状态变更为「${ma[te]}」`}),ve="工单状态已更新并写入审计日志。",await R()}catch(ye){z=ye instanceof Error?ye.message:String(ye),await R()}})}),t.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{oe=null,B()}),t.querySelectorAll("[data-close-wo-form]").forEach(O=>{O.addEventListener("submit",async T=>{if(T.preventDefault(),!c)return;const te=O.dataset.closeWoForm,ye=new FormData(O),xe=String(ye.get("cause")??"").trim(),Je=String(ye.get("solution")??"").trim(),ht=String(ye.get("actualCost")??"").trim();try{await e.updateWorkOrderStatus(te,fe);const Ge=$.find(Pe=>Pe.id===te);if(Ge){const Pe=ge(Ge);Pe.cause=xe,Pe.solution=Je,ht&&(Pe.actualCost=ht),Pe.history.unshift({at:"刚刚",text:`流转至「${ma[fe]}」｜ 根因：${xe}`})}oe=null,J=te,ve=`工单已更新为「${ma[fe]}」，根因与方案已沉淀归档。`,await R()}catch(Ge){z=Ge instanceof Error?Ge.message:String(Ge),B()}})}),t.querySelectorAll("[data-wo-task]").forEach(O=>{O.addEventListener("change",()=>{if(!c)return;const T=$.find(xe=>xe.id===O.dataset.woTask);if(!T)return;const ye=ge(T).tasks.find(xe=>xe.id===O.dataset.taskId);ye&&(ye.done=O.checked),B()})})}await R()}function ho(t){return{spatial:!!(t.createProject&&t.upsertBuilding&&t.upsertFloor&&t.upsertZone),createBuilding:!!t.createBuildingWithFloors,createDevice:!!t.createDeploymentDevice,manageDevice:!!(t.updateDeploymentDevice&&t.deleteDeploymentDevice),lightMarkers:!!(t.addLightMarker&&t.deleteLightMarker),meshRoles:!!t.updateMeshRole,edgeSync:!!t.syncEdgeGateway,deviceParams:!!t.saveDeviceParams,deviceGroups:!!(t.upsertDeviceGroup&&t.deleteDeviceGroup),floorDocs:!!t.attachFloorDoc,manageDocs:!!(t.deleteFloorDoc&&t.updateFloorDocCategory),manageConnections:!!(t.upsertConnection&&t.deleteConnection),restartEdge:!!t.restartEdgeService,stageSnapshot:!!t.saveDeliveryStageSnapshot,signOffDelivery:!!t.signOffDeliveryBatch,rejectDelivery:!!t.rejectDeliveryBatch,deferredFloors:!!t.toggleFloorDeferred}}function St(t){return(t instanceof Error?t.message:String(t)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const yo={project_config:{title:"项目配置",subtitle:"管理项目档案、楼宇结构、楼层 2D 平面底图、功能区划分与工程资料。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在纯白 2D 平面底图上完成设备点位标记、回路灯点布置与硬件绑定。",granularity:"floor"},device_list:{title:"设备列表",subtitle:"核查本层四态设备清单，配置硬件绑定、自治参数或执行单机与全层自检。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"管理边缘网关与暖通、电表、照明等异构子系统接入通道与采集质量。",granularity:"project"},acceptance:{title:"交付验收",subtitle:"按 5 步部署门控核验各楼层就绪状态，执行全层自检并冻结交付基线快照。",granularity:"building"}},rs={connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Ha={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Aa={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},On=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Os=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Tn=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],$o=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function na(t){return!(t.category==="hvac"||t.category==="meter"||t.category!=="gateway"&&t.hardwareBinding&&$o.has(t.hardwareBinding.protocol))}function Ts(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function aa(t,e){return t==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:t==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:t==="unknown"||!e?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function en(t){const e=t.trim().toUpperCase();if(e==="RF"||e==="R"||e==="ROOF"||e.includes("屋面")||e.includes("屋顶")||e.includes("天面"))return 999;const a=e.match(/(-?\d+)/);if(!a)return 0;const s=Number(a[1]);return e.startsWith("B")||e.includes("地下")||e.includes("负")?-Math.abs(s):s}const cs={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},qn={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},wo=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function So(t){const e=t.toLowerCase();return e.endsWith(".xlsx")||e.endsWith(".xls")||e.endsWith(".csv")?"点位清单":e.endsWith(".doc")||e.endsWith(".docx")?"设备手册":e.endsWith(".dwg")||e.endsWith(".dxf")||e.endsWith(".png")||e.endsWith(".jpg")||e.endsWith(".jpeg")||e.endsWith(".webp")?"竣工图纸":e.endsWith(".pdf")?e.includes("手册")||e.includes("维保")?"设备手册":e.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Yt(t){const a=t.trim().replace(/\.[a-z0-9]{1,6}$/i,""),s=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(s)||/屋面|屋顶|天面/.test(a))return"RF";const n=s.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(n)return`B${Number(n[1])}`;const i=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(i){const u=/^\d+$/.test(i[1])?Number(i[1]):cs[i[1]];if(u)return`B${u}`}if(/首层|一层/.test(a))return"1F";const c=s.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const m=s.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(m)return`${Number(m[1])}F`;const p=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(p){const u=/^\d+$/.test(p[1])?Number(p[1]):cs[p[1]];if(u)return`${u}F`}return null}function qs(t){return new Promise((e,a)=>{const s=new FileReader;s.onload=()=>typeof s.result=="string"?e(s.result):a(new Error("无法读取图片内容")),s.onerror=()=>a(new Error(`读取文件「${t.name}」失败`)),s.readAsDataURL(t)})}async function ka(t,e=1600,a=.82){const s=await qs(t);return!t.type.startsWith("image/")||t.size<140*1024||typeof document>"u"?s:new Promise(n=>{const i=new Image;i.onload=()=>{try{const c=Math.min(1,e/Math.max(i.naturalWidth||1,i.naturalHeight||1)),m=Math.max(1,Math.round(i.naturalWidth*c)),p=Math.max(1,Math.round(i.naturalHeight*c)),u=document.createElement("canvas");u.width=m,u.height=p;const v=u.getContext("2d");if(!v){n(s);return}v.drawImage(i,0,0,m,p);const y=u.toDataURL("image/webp",a);n(y.length>0&&y.length<s.length?y:s)}catch{n(s)}},i.onerror=()=>n(s),i.src=s})}function ds(t){const e=t.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(e?.[1])return e[1].toUpperCase();const a=t.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||t.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Eo(t,e){return t.status!=="frozen"?!1:t.verifiedCount<t.deviceCount||!e?!0:e.snapshotSource==="legacy_missing"||e.devices.length===0}function Io(t,e){if(e.status!=="frozen")return!1;if(t.buildingDeliveries.some(i=>i.floorId===e.floorId&&i.id!==e.id&&i.status!=="draft"&&i.frozenAt>e.frozenAt)||t.planChangeAlerts[e.floorId]||t.edgeSyncByFloor[e.floorId]?.dirty)return!0;const s=t.deliverySnapshotMetaMap[e.id],n=t.floorCurrentSignatures[e.floorId];return!!(s&&s.snapshotSource!=="legacy_missing"&&n&&s.configSignature!==n)}function mn(t,e){const a=t.floorCurrentSignatures[e];if(!a||t.planChangeAlerts[e]||t.edgeSyncByFloor[e]?.dirty)return null;for(const s of t.buildingDeliveries){if(s.floorId!==e||s.status==="draft")continue;const n=t.deliverySnapshotMetaMap[s.id];if(n&&n.snapshotSource!=="legacy_missing"&&n.devices.length>0&&n.configSignature===a&&(s.status==="delivered"||s.verifiedCount>=s.deviceCount))return{batch:s,status:s.status==="delivered"?"delivered":"frozen"}}return null}function vn(t,e,a){const s=a??t.deliverySnapshotMetaMap[e.id]??null,n=Io(t,e),i=!n&&Eo(e,s),c=e.status==="draft"&&!!(s?.rejectedAt||s?.rejectReason),m=mn(t,e.floorId),p=m?.batch.versionTag??"—";return e.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:m?.batch.id===e.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:e.status==="draft"?{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:p}:n?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:i?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!0,latestEffectiveVersion:p}}function Bs(t,e,a){const s=a??Za(t,e),n=t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]),i=s.deferred?null:mn(t,e),c=s.deferred?"本期不纳入":i?.status==="delivered"?"已交付":i?.status==="frozen"?"待签收":s.readyForFormalFreeze?"可正式冻结":s.planAlert?"换图待核对":n.length>0?!s.fttRecord&&!s.syncDirty&&s.placedCount===n.length&&s.boundVerifiedCount===n.length&&s.onlineCount===n.length?"待执行自检":"实施中":"待配置",m=s.deferred?"pacom-badge--neutral":i?.status==="delivered"||s.readyForFormalFreeze?"pacom-badge--online":i?.status==="frozen"?"pacom-badge--accent":n.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:c,cls:m,currentVersionTag:i?.batch.versionTag??"",curDelivery:i}}function Za(t,e){const a=t.tree.floors.find(S=>S.id===e),s=t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]),n=t.deferredFloorIds.has(e),i=!!a?.plan,c=s.filter(S=>!!S.planPoint).length,m=s.filter(S=>S.physicalInstalled&&!!S.hardwareBinding).length,p=s.filter(S=>S.connectivity==="online").length,v=!!(t.edgeSyncByFloor[e]??(e===t.activeFloorId?t.edgeSync:void 0))?.dirty,y=t.planChangeAlerts[e]??null,$=Rt(a),h=!v&&!y&&!$?t.floorFttRecords[e]??null:null,F=[];return n||(i||F.push("待上传平面底图"),s.length===0&&F.push("本层尚无登记设备"),s.length>0&&c<s.length&&F.push(`未标记 ${s.length-c} 台`),s.length>0&&m<s.length&&F.push(`待绑定或复核 ${s.length-m} 台`),s.length>0&&p<s.length&&F.push(`待入网或离线 ${s.length-p} 台`),v&&F.push("待同步边缘配置"),y&&F.push("换图后待核对点位"),$&&F.push("管理边界待复核"),a&&t.tree.zones.some(S=>S.floorId===e&&_a(S,a))&&F.push("功能区轮廓待复核"),s.length>0&&!h&&F.push("尚未通过全层自检（FTT）")),{hasPlan:i,deviceCount:s.length,placedCount:c,boundVerifiedCount:m,onlineCount:p,syncDirty:v,planAlert:y,fttRecord:h,deferred:n,blockers:F,readyForFormalFreeze:!n&&s.length>0&&F.length===0}}function ps(t,e){const a=t.status!=="connected",s=e.filter(n=>n.hardwareBinding?.protocol===t.protocol);return s.length>0?s.map(n=>{const i=n.connectivity==="offline"||a;return{pointName:n.category==="hvac"?"送风温度 / 阀门开度":n.category==="lighting"?"回路开关 / 亮度反馈":n.category==="sensor"?"温湿度 / CO₂ / 人感":"网关心跳 / 负载",deviceName:n.name,value:i?"无上报":n.category==="hvac"?"23.4°C ｜ 62%":n.category==="lighting"?"开启 ｜ 80%":n.category==="sensor"?"23.2°C ｜ 640 ppm":"负载 24% ｜ 18ms",interval:"60s",lastSeen:i?"46 分钟前":"12 秒前",quality:i?n.connectivity==="offline"?"offline":"delayed":"online"}}):[{pointName:`${t.protocol.toUpperCase()} 采集通道汇总点`,deviceName:t.name,value:a?"采样延迟":"正常上报",interval:"60s",lastSeen:a?"38 分钟前":"9 秒前",quality:a?"delayed":"online"}]}function hn(t,e){if(t.managedFloorMode==="selected")return[];const a=new Set(e.map(n=>Yt(n.name)??n.name.toUpperCase())),s=[];for(let n=1;n<=t.aboveFloors;n+=1){const i=`${n}F`;a.has(i)||s.push({kind:"above",level:n,name:i})}for(let n=1;n<=t.belowFloors;n+=1){const i=`B${n}`;a.has(i)||s.push({kind:"below",level:-n,name:i})}return t.hasRoof&&!a.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function qt(t,e){return`<button type="button" class="dep-info-btn" data-dep-info="${o(e)}" aria-label="${o(t)}" aria-expanded="false">${me("info",14)}</button>`}function ga(t,e,a="layers"){return`
    <div class="dep-empty-card">
      <div class="dep-empty-icon">${me(a,20)}</div>
      <strong class="dep-empty-title">${t?"尚无项目":"暂无可访问的项目"}</strong>
      <span class="pacom-row-sub">${t?"创建项目后，即可添加楼宇和楼层。":"请联系机构管理员开通项目访问权限。"}</span>
      ${t&&e?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-proj="1">新建项目</button>':""}
    </div>`}function ko(t,e,a){return t?e?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function xo(t){const{tree:e,canEdit:a,caps:s,connections:n}=t;if(e.projects.length===0)return ga(a,s.spatial,"plug");const i=ko(a,s.manageConnections,"待后端系统接入写入接口对接"),c=n.reduce((S,g)=>S+g.collectedPoints,0),m=n.reduce((S,g)=>S+g.calculatedPoints,0),p=n.filter(S=>S.status==="connected").length,u=n.filter(S=>S.status!=="connected"),v=t.connSearch.trim().toLowerCase(),y=n.filter(S=>!(t.connStatusFilter!=="all"&&S.status!==t.connStatusFilter||v&&!`${S.name} ${S.protocol} ${S.endpoint}`.toLowerCase().includes(v))),$=Array.from(t.buildingDevicesByFloor.values()).flat(),h=$.length>0?$:t.floorDevices,F=t.connViewMode==="topology"?y.find(S=>S.id===t.selectedTopoConnId)??y[0]??null:null;return`
    <div class="pacom-kpi-strip" role="region" aria-label="系统接入健康度">
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">已连通通道</span>
        <div class="pacom-kpi-value">${p}<span class="pacom-kpi-unit">/ ${n.length}</span></div>
        <span class="pacom-kpi-delta">含边缘网关与非 Mesh 子系统</span>
      </div>
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">通道连通率 ${qt("通道连通率口径","按「已连通通道数 / 当前项目总接入通道数」计算，独立于单点位采集质量；点击行内「点位质量」可查看逐点读数与延迟。")}</span>
        <div class="pacom-kpi-value">${n.length?`${Math.round(p/n.length*100)}<span class="pacom-kpi-unit pacom-kpi-unit--tight">%</span>`:"—"}</div>
        <span class="pacom-kpi-delta">${n.length?`分母：${n.length} 条已建通道`:"尚未配置接入通道"}</span>
      </div>
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">原始采集点 ${qt("原始采集点说明","直接通过 BACnet / Modbus / DALI / MQTT 等协议从现场网关或子系统读取的实时遥测点位数量。")}</span>
        <div class="pacom-kpi-value">${c}<span class="pacom-kpi-unit">点</span></div>
        <span class="pacom-kpi-delta">协议直采实时遥测</span>
      </div>
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">衍生计算点 ${qt("衍生计算点说明","基于原始采集点聚合计算生成的虚拟指标（如分区平均温度、能耗累计、碳排换算），与原始点位独立计数。")}</span>
        <div class="pacom-kpi-value">${m}<span class="pacom-kpi-unit">点</span></div>
        <span class="pacom-kpi-delta">能耗与聚合虚拟点位</span>
      </div>
    </div>

    ${u.length>0?`<div class="pacom-banner pacom-banner--critical">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">检测到 ${u.length} 条采集通道通信降级（${o(u.map(S=>S.name).join("、"))}）</span>
              <span class="pacom-banner-sub">建议优先核查局域网 UDP/TCP 端口冲突、RS485 终端电阻与从站地址。</span>
            </div>
          </div>`:""}

    <div class="pacom-log-toolbar">
      <div class="pacom-log-filters">
        <div class="pacom-tabs" role="tablist" aria-label="系统接入视图切换">
          <button type="button" class="pacom-tab" role="tab" aria-selected="${t.connViewMode==="list"}" data-conn-view="list">连接清单</button>
          <button type="button" class="pacom-tab" role="tab" aria-selected="${t.connViewMode==="topology"}" data-conn-view="topology">接入拓扑</button>
        </div>
        <input class="pacom-input" name="connSearch" style="width:220px;" data-conn-search placeholder="搜索通道名称、协议或端点…" value="${o(t.connSearch)}" aria-label="搜索系统接入通道" />
        <select class="pacom-select" name="connStatusFilter" data-conn-status-filter aria-label="按连通状态筛选">
          <option value="all" ${t.connStatusFilter==="all"?"selected":""}>全部状态（${n.length}）</option>
          <option value="connected" ${t.connStatusFilter==="connected"?"selected":""}>已连通（${p}）</option>
          <option value="degraded" ${t.connStatusFilter==="degraded"?"selected":""}>通信降级（${n.filter(S=>S.status==="degraded").length}）</option>
          <option value="disconnected" ${t.connStatusFilter==="disconnected"?"selected":""}>已断开（${n.filter(S=>S.status==="disconnected").length}）</option>
        </select>
      </div>
      <span class="pacom-row-sub">显示 ${y.length} / ${n.length} 条通道</span>
    </div>

    ${t.connViewMode==="list"?`
        <div class="pacom-table-card" style="overflow:visible;">
          <div class="pacom-table-wrap dep-conn-table-wrap">
            <table class="pacom-table dep-conn-table">
              <thead>
                <tr>
                  <th>通道名称</th>
                  <th>协议</th>
                  <th>接入端点</th>
                  <th>点位规模</th>
                  <th>连通状态</th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${y.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配接入通道</strong><span>可调整筛选条件或点击右上角「+ 新增接入通道」。</span></div></td></tr>':y.map(S=>{const g=rs[S.status]??{label:S.status,cls:"pacom-badge--neutral"},l=t.expandedConnId===S.id,x=t.connMenuOpenId===S.id,I=l?ps(S,h):[],N=S.buildingId?e.buildings.find(oe=>oe.id===S.buildingId)?.name:"",Q=S.floorId?e.floors.find(oe=>oe.id===S.floorId)?.name:"",J=N?Q?`${N} ${Q}`:`${N} 整栋`:"全项目通用",ee=S.collectedPoints+S.calculatedPoints;return`
                            <tr>
                              <td>
                                <strong>${o(S.name)}</strong>
                                <div class="pacom-row-sub">${o(J)}</div>
                              </td>
                              <td><span class="pacom-badge pacom-badge--neutral">${S.protocol.toUpperCase()}</span></td>
                              <td><code style="font-size:12px; white-space:nowrap;">${o(S.endpoint)}</code></td>
                              <td style="white-space:nowrap; font-variant-numeric:tabular-nums;">${ee===0?'<span class="pacom-row-sub">待映射</span>':`${S.collectedPoints} 采 ｜ ${S.calculatedPoints} 算`}</td>
                              <td style="white-space:nowrap;">
                                <span class="pacom-badge ${g.cls}">${g.label}</span>
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; align-items:center; gap:6px; white-space:nowrap;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-expand-conn="${o(S.id)}">${l?"收起":"点位"}</button>
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-ping-conn="${o(S.id)}">测通</button>
                                  <div class="dep-row-menu-wrap">
                                    <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--icon-sm" data-toggle-conn-row-menu="${o(S.id)}" aria-label="更多通道操作" aria-expanded="${x}">
                                      ${me("more-horizontal",14)}
                                    </button>
                                    ${x?`
                                        <div class="dep-row-menu" role="menu">
                                          <button type="button" class="dep-row-menu-item" role="menuitem" data-copy-endpoint="${o(S.id)}" data-endpoint-val="${o(S.endpoint)}">${t.copiedEndpointId===S.id?"已复制端点":"复制端点"}</button>
                                          <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-conn="${o(S.id)}" ${i}>编辑通道</button>
                                          <button type="button" class="dep-row-menu-item dep-row-menu-item--danger" role="menuitem" data-del-conn="${o(S.id)}" ${i}>删除通道</button>
                                        </div>`:""}
                                  </div>
                                </div>
                              </td>
                            </tr>
                            ${l?`
                                <tr class="pacom-table-detail-row">
                                  <td colspan="6">
                                    <div style="display:flex; flex-direction:column; gap:8px;">
                                      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                                        <strong style="font-size:14px; font-weight:450;">传感器 / 子设备采集质量明细（${o(S.name)}）</strong>
                                        <span class="pacom-row-sub">${t.isDemoMode?"演示模拟采集态 ｜ ":""}在线正常 ｜ 延迟 &gt;30m ｜ 断流 &gt;3×间隔</span>
                                      </div>
                                      ${I.map(oe=>{const fe=h.find(se=>se.name===oe.deviceName);return`
                                            <div class="pacom-receipt-item">
                                              <span><strong>${o(oe.deviceName)}</strong> ｜ ${o(oe.pointName)}</span>
                                              <span style="display:inline-flex; align-items:center; gap:8px;">
                                                <span class="pacom-row-sub">当前 ${o(oe.value)} ｜ ${o(oe.lastSeen)}</span>
                                                <span class="pacom-badge ${oe.quality==="online"?"pacom-badge--online":oe.quality==="delayed"?"pacom-badge--warning":"pacom-badge--critical"}">
                                                  ${oe.quality==="online"?"在线正常":oe.quality==="delayed"?"延迟 >30m":"断流"}
                                                </span>
                                                ${fe?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-conn-jump-dev="${o(fe.id)}" data-conn-jump-floor="${o(fe.floorId)}">定位设备 →</button>`:""}
                                              </span>
                                            </div>`}).join("")}
                                    </div>
                                  </td>
                                </tr>`:""}`}).join("")}
              </tbody>
            </table>
          </div>
        </div>`:`
        <div class="dep-topo-flow">
          <div class="dep-topo-col">
            <strong class="dep-topo-col-title">1. 边缘采集网关</strong>
            ${h.filter(S=>S.category==="gateway").length===0?'<div class="pacom-row-sub">当前范围暂未登记边缘网关。</div>':h.filter(S=>S.category==="gateway").map(S=>{const g=aa(S.connectivity,!!S.hardwareBinding);return`
                        <button type="button" class="dep-topo-node ${S.connectivity==="offline"?"is-issue":""}" data-conn-jump-dev="${o(S.id)}" data-conn-jump-floor="${o(S.floorId)}">
                          <div class="dep-topo-node-head">
                            <strong class="dep-topo-node-title">${o(S.name)}</strong>
                            <span class="pacom-badge ${g.cls}">${g.label}</span>
                          </div>
                          <span class="pacom-row-sub">${o(S.hardwareBinding?.networkAddress??"未绑定地址")}</span>
                        </button>`}).join("")}
          </div>
          <div class="dep-topo-connector" aria-hidden="true"><span class="dep-topo-connector-dot">${me("chevron-right",12)}</span></div>
          <div class="dep-topo-col">
            <strong class="dep-topo-col-title">2. 协议接入通道（${y.length}）</strong>
            ${y.length===0?'<div class="pacom-row-sub">暂无匹配接入通道。</div>':y.map(S=>{const g=rs[S.status]??{label:S.status,cls:"pacom-badge--neutral"},l=F?.id===S.id;return`
                        <button type="button" class="dep-topo-node ${S.status!=="connected"?"is-issue":""} ${l?"is-selected":""}" data-select-topo-conn="${o(S.id)}">
                          <div class="dep-topo-node-head">
                            <strong class="dep-topo-node-title">${o(S.name)}</strong>
                            <span class="pacom-badge ${g.cls}">${g.label}</span>
                          </div>
                          <span class="pacom-row-sub">${S.protocol.toUpperCase()} ｜ ${o(S.endpoint)}</span>
                        </button>`}).join("")}
          </div>
          <div class="dep-topo-connector" aria-hidden="true"><span class="dep-topo-connector-dot">${me("chevron-right",12)}</span></div>
          <div class="dep-topo-col">
            <strong class="dep-topo-col-title">3. 点位采集汇总</strong>
            ${y.length===0?'<div class="pacom-row-sub">无已映射点位。</div>':y.map(S=>`
                      <button type="button" class="dep-topo-node ${S.status!=="connected"?"is-issue":""} ${F?.id===S.id?"is-linked":""}" data-select-topo-conn="${o(S.id)}">
                        <div class="dep-topo-node-head">
                          <strong class="dep-topo-node-title">${o(S.name)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${S.collectedPoints+S.calculatedPoints} 点</span>
                        </div>
                        <span class="pacom-row-sub">原始采集 ${S.collectedPoints} 点 ｜ 衍生计算 ${S.calculatedPoints} 点</span>
                      </button>`).join("")}
          </div>
        </div>
        ${F?(()=>{const S=ps(F,h),g=F.buildingId?e.buildings.find(I=>I.id===F.buildingId)?.name:"",l=F.floorId?e.floors.find(I=>I.id===F.floorId)?.name:"",x=g?l?`${g} ${l}`:`${g} 整栋`:"全项目通用";return`
                  <div class="pacom-card" style="padding:16px 20px; gap:12px;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                      <div>
                        <h3 class="pacom-section-title">通道明细：${o(F.name)}</h3>
                        <div class="pacom-row-sub">${F.protocol.toUpperCase()} ｜ ${o(F.endpoint)} ｜ 服务范围：${o(x)}</div>
                      </div>
                      <div style="display:inline-flex; gap:8px;">
                        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-conn="${o(F.id)}">连通测通</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-conn="${o(F.id)}" ${i}>编辑通道</button>
                      </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:6px;">
                      ${S.map(I=>{const N=h.find(Q=>Q.name===I.deviceName);return`
                            <div class="pacom-receipt-item">
                              <span><strong>${o(I.deviceName)}</strong> ｜ ${o(I.pointName)}</span>
                              <span style="display:inline-flex; align-items:center; gap:8px;">
                                <span class="pacom-row-sub">${o(I.value)} ｜ ${o(I.lastSeen)}</span>
                                <span class="pacom-badge ${I.quality==="online"?"pacom-badge--online":I.quality==="delayed"?"pacom-badge--warning":"pacom-badge--critical"}">
                                  ${I.quality==="online"?"正常":I.quality==="delayed"?"延迟":"断流"}
                                </span>
                                ${N?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-conn-jump-dev="${o(N.id)}" data-conn-jump-floor="${o(N.floorId)}">定位设备 →</button>`:""}
                              </span>
                            </div>`}).join("")}
                    </div>
                  </div>`})():""}`}
  `}function Fo(t){const{tree:e,canEdit:a,caps:s}=t;if(e.projects.length===0)return ga(a,s.spatial,"clipboard-check");const n=e.buildings.find(z=>z.id===t.activeBuildingId)??null,i=t.activeBuildingId?t.sortedBuildingFloors(t.activeBuildingId):[],c=new Map(i.map(z=>[z.id,Za(t,z.id)])),m=i.filter(z=>!c.get(z.id)?.deferred),p=i.length-m.length,u=m.filter(z=>!!z.plan).length,v=m.flatMap(z=>t.buildingDevicesByFloor.get(z.id)??[]),y=v.filter(z=>!!z.planPoint).length,$=v.filter(z=>z.connectivity==="online").length,h=v.filter(z=>z.connectivity==="unknown"||!z.hardwareBinding&&z.connectivity!=="offline").length,F=Math.max(0,v.length-$-h),S=v.filter(z=>z.physicalInstalled&&!!z.hardwareBinding).length,g=m.filter(z=>(t.buildingDevicesByFloor.get(z.id)?.length??0)>0),l=g.filter(z=>!t.edgeSyncByFloor[z.id]?.dirty).length,x=g.length-l,I=m.filter(z=>!!t.planChangeAlerts[z.id]).length,N=g.filter(z=>!!c.get(z.id)?.fttRecord).length,Q=m.filter(z=>!c.get(z.id)?.readyForFormalFreeze),J=new Map(i.map(z=>[z.id,Bs(t,z.id,c.get(z.id))])),ee=m.filter(z=>J.get(z.id)?.curDelivery?.status==="delivered").length,oe=m.filter(z=>J.get(z.id)?.curDelivery?.status==="frozen").length,fe=m.filter(z=>c.get(z.id)?.readyForFormalFreeze&&!J.get(z.id)?.curDelivery).length,se=[];fe>0&&se.push(`待冻结 ${fe} 层`),oe>0&&se.push(`待签收 ${oe} 层`),ee>0&&se.push(`已交付 ${ee} 层`);const H=t.acceptanceFilter==="active"&&g.length===0?"all":t.acceptanceFilter,ae=H==="active"?g:H==="pending"?Q:i,$e=[{num:1,label:"项目与底图",nav:"project_config",val:`${u}`,unit:`/ ${m.length} 层`,done:m.length>0&&u===m.length,warn:!1,sub:m.length===0?"本期暂无纳入楼层":u===m.length?p>0?`全部就绪（另 ${p} 层暂缓）`:"本期底图全部就绪":`尚缺 ${m.length-u} 层底图 →`},{num:2,label:"设备标记",nav:"device_marking",val:`${y}`,unit:`/ ${v.length} 台`,done:v.length>0&&y===v.length&&I===0,warn:I>0,sub:I>0?`${I} 层换图待核对 →`:v.length===0?"待登记设备 →":v.length-y>0?`未标记 ${v.length-y} 台 →`:"坐标全部核对就绪"},{num:3,label:"入网在线",nav:"device_network",val:`${$}`,unit:`/ ${v.length} 台`,done:v.length>0&&$===v.length,warn:F>0,sub:v.length===0?"待登记设备 →":F>0?`${F} 台离线${h>0?` ｜ ${h} 待入网`:""} →`:h>0?`${h} 台待绑定入网 →`:"全量在线可达"},{num:4,label:"边缘同步",nav:"device_network",val:`${l}`,unit:`/ ${g.length} 层`,done:g.length>0&&x===0,warn:x>0,sub:g.length===0?"待部署实施层 →":x>0?`${x} 层待同步 →`:`已同步 ｜ v${t.edgeSync.version}`},{num:5,label:"复核自检",nav:"device_list",val:`${S}`,unit:`/ ${v.length} 台`,done:v.length>0&&S===v.length&&N===g.length,warn:!1,sub:v.length===0?"待登记设备 →":S<v.length?`待复核 ${v.length-S} 台 →`:N<g.length?`已复核 ｜ 待自检 ${g.length-N} 层`:"全部复核并通过自检"}],Ve=$e.findIndex(z=>!z.done),ve=t.batchFttResult&&t.batchFttResult.buildingId===t.activeBuildingId&&!t.planChangeAlerts[t.batchFttResult.floorId]&&!t.edgeSyncByFloor[t.batchFttResult.floorId]?.dirty&&(t.batchFttResult.failed>0||t.floorFttRecords[t.batchFttResult.floorId])?t.batchFttResult:null;return`
    <div class="dep-pipeline-bar" role="region" aria-label="整栋 5 步部署门控推进条">
      ${$e.map((z,ge)=>{const R=ge===Ve;return`
            <button type="button" class="${["dep-pipeline-step",z.done?"is-done":"",z.warn?"is-warn":"",R?"is-focus":""].filter(Boolean).join(" ")}" data-dep-nav="${z.nav}">
              <div class="dep-pipeline-step-head">
                <span class="dep-pipeline-num">${z.done?me("check",12):z.num}</span>
                <span>${z.label}</span>
              </div>
              <div class="dep-pipeline-val">${z.val}<span class="pacom-kpi-unit">${z.unit}</span></div>
              <span class="dep-pipeline-sub">${z.sub}</span>
            </button>`}).join("")}
    </div>

    ${ve?`<div class="pacom-banner ${ve.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${t.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(ve.floorName)} ｜ ${ve.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${ve.passed}/${ve.total} 台${ve.failedNames.length?` ｜ 异常：${o(ve.failedNames.join("、"))}`:t.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${me("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层 × 工序交付门控矩阵</h2>
          <span class="pacom-row-sub">${se.length>0?`当前验收进展：${se.join(" ｜ ")} ｜ `:""}点击单元格直达该层修复；暂不纳入本期的楼层可显式标为「暂缓本期」</span>
        </div>
        ${v.length>0||t.showEmptyBuildingMatrix?`
            <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${H==="active"}" data-acc-filter="active">实施中 ${g.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${H==="pending"}" data-acc-filter="pending">待补缺项 ${Q.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${H==="all"}" data-acc-filter="all">全部楼层 ${i.length}</button>
            </div>`:""}
      </div>

      ${v.length===0&&!t.showEmptyBuildingMatrix?`
          <div class="dep-empty-card">
            <div class="dep-empty-icon">${me("map-pin",20)}</div>
            <strong class="dep-empty-title">${o(n?.name??"当前楼宇")} 尚未开始设备部署</strong>
            <span class="pacom-row-sub">本栋已建 ${i.length} 层（${u}/${m.length} 层底图已就绪），当前暂无已登记设备。请先前往「设备标记」登记并布置本栋设备，完成后即可回此页执行自检与正式冻结。</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
              <button type="button" class="pacom-btn pacom-btn--primary" data-dep-nav="device_marking">前往设备标记 →</button>
              <button type="button" class="pacom-btn" data-toggle-empty-matrix="1">展开全部 ${i.length} 层底图清单</button>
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
                  ${ae.length===0?'<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无楼层</strong><span>可切换至「全部楼层」查看整栋状态，或在「项目配置」中建档。</span></div></td></tr>':ae.map(z=>{const ge=t.buildingDevicesByFloor.get(z.id)??[],R=e.zones.filter(X=>X.floorId===z.id),G=c.get(z.id),Z=ge.some(X=>X.connectivity!=="online"&&!na(X)),B=Z?"device_list":"device_network",k=J.get(z.id),L=k.curDelivery,K=t.buildingDeliveries.find(X=>X.floorId===z.id&&X.status!=="draft"),E=k.label,W=k.cls,V=s.deferredFloors&&!L;return`
                              <tr style="${G.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(z.name)}</strong>
                                    <span class="pacom-row-sub">${z.areaSqm?`${z.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${k.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(k.currentVersionTag)}</div>`:K?`<div class="pacom-row-sub dep-nowrap">历史 ${o(K.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(z.id)}">
                                    <span class="pacom-dot ${G.planAlert?"pacom-dot--warning":G.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${G.planAlert?"换图待核对":G.hasPlan?`已传图 ｜ ${R.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(z.id)}">
                                    <span class="pacom-dot ${ge.length>0&&G.placedCount===ge.length&&!G.planAlert?"pacom-dot--online":ge.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${ge.length>0?`${G.placedCount}/${ge.length}`:"未标记"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="${B}" data-matrix-floor="${o(z.id)}" ${Z?'data-matrix-offline="1"':""}>
                                    <span class="pacom-dot ${ge.length>0&&G.onlineCount===ge.length?"pacom-dot--online":ge.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${ge.length>0?`${G.onlineCount}/${ge.length}`:"—"}</span>
                                  </button>
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="device_list" data-matrix-floor="${o(z.id)}">
                                    <span class="pacom-dot ${ge.length>0&&G.boundVerifiedCount===ge.length?"pacom-dot--online":ge.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                    <span>${ge.length>0?`${G.boundVerifiedCount}/${ge.length}`:"—"}</span>
                                  </button>
                                </td>
                                <td>
                                  <span class="pacom-badge ${W}" title="${o(G.blockers.join("；"))}">${E}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${V?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(z.id)}" data-defer-next="${G.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${G.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!G.deferred&&ge.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(z.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>自检</button>
                                        ${L?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(L.batch.id)}">查看交付</button>`:L?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(L.batch.id)}">${a?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(z.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${G.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
                                  </div>
                                </td>
                              </tr>`}).join("")}
                </tbody>
              </table>
            </div>
            ${v.length===0?`<div class="pacom-table-footer" style="display:flex; justify-content:space-between; align-items:center;">
                     <span>本栋暂无设备；可对预留层标记「暂缓本期」或直接前往设备标记</span>
                     <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-empty-matrix="1">收起空楼层清单</button>
                   </div>`:""}
          </div>`}
    </section>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
          <span>整栋交付冻结与签收记录</span>
          ${qt("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；满足全部 5 步门控并通过最新自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">本栋共 ${t.buildingDeliveries.length} 条记录</span>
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
              ${t.buildingDeliveries.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>本栋暂无交付冻结或阶段留档记录</strong><span>完成设备复核与自检后，点击右上角「交付冻结」生成基线快照。</span></div></td></tr>':t.buildingDeliveries.map(z=>{const ge=e.floors.find(Z=>Z.id===z.floorId)?.name??z.floorId,R=vn(t,z),G=t.deliverySnapshotMetaMap[z.id];return`
                          <tr style="${R.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(z.versionTag)}</div>
                              <div class="pacom-row-sub"><code>${o(z.id)}</code></div>
                            </td>
                            <td>${o(ge)}</td>
                            <td><strong>${z.verifiedCount}</strong> / ${z.deviceCount} 台</td>
                            <td>
                              <div>${o(z.frozenBy)}${R.isRejected&&G?.rejectedBy?` → ${o(G.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(z.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${R.badgeCls}" title="${o(R.validityLabel)}">${R.badgeLabel}</span></td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${R.canSignOff&&s.signOffDelivery&&a?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(z.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(z.id)}">${z.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `}function Da(t,e){return t==="roof"?{kind:t,level:dt.roofLevel,name:"RF"}:t==="below"?{kind:t,level:-e,name:`B${e}`}:{kind:t,level:e,name:`${e}F`}}function us(t){if(t==="RF")return Da("roof",dt.roofLevel);const e=/^(\d+)F$/.exec(t),a=/^B(\d+)$/.exec(t),s=e??a;if(!s)return null;const n=Number(s[1]),i=e?"above":"below";return!Number.isSafeInteger(n)||n<1||n>dt[i]?null:Da(i,n)}function yn(t){if(t.floorMode!=="whole"&&t.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const e=[];if(t.floorMode==="whole"){const a=t.above.trim(),s=t.below.trim();if(!/^\d+$/.test(a)||Number(a)>dt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${dt.above} 的整数；仅管理地下楼层时填 0。`};if(s&&(!/^\d+$/.test(s)||Number(s)>dt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${dt.below} 的整数，未填写表示无地下楼层。`};for(let n=1;n<=Number(a);n+=1)e.push(Da("above",n));for(let n=1;n<=Number(s);n+=1)e.push(Da("below",n));if(t.hasRoof&&e.push(Da("roof",dt.roofLevel)),!e.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=t.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const n=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(n.length>dt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${dt.total} 个楼层。`};const i=new Set;for(const c of n){const m=c.split("-"),p=us(m[0]??""),u=m.length===2?us(m[1]??""):null;if(!p||m.length>2||m.length===2&&(!u||p.kind!==u.kind||p.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${c}”不是有效楼层。支持 1F–${dt.above}F、B1–B${dt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const v=[];if(u){const y=Math.min(Math.abs(p.level),Math.abs(u.level)),$=Math.max(Math.abs(p.level),Math.abs(u.level));for(let h=y;h<=$;h+=1)v.push(Da(p.kind,h))}else v.push(p);for(const y of v){if(i.has(y.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${y.name} 重复，请删除重复项或重叠范围。`};i.add(y.name),e.push(y)}if(e.length>dt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${dt.total} 个楼层。`}}if(!e.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return e.sort((a,s)=>a.level-s.level),{ok:!0,floors:e,aboveFloors:Math.max(0,...e.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...e.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:e.some(a=>a.kind==="roof")}}function _t(t){return t?`<div class="dep-modal-error" role="alert">${o(t)}</div>`:""}function Rs(t){if(!t.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const e=yn(t);return e.ok?`<span class="dep-field-label">将创建 ${e.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(e.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(e.error)}</span>`}const ms=new WeakSet;function Co(t){if(!t.matches("[data-create-bld]")||ms.has(t))return;ms.add(t);const e=n=>t.querySelector(`[name="${n}"]`)?.value??"",a=()=>{const n=t.querySelector('[name="bFloorMode"]:checked')?.value,i=n==="whole"||n==="selected"?n:"",c=t.dataset.floorPlanReadonly==="true",m={floorMode:i,above:e("bAbove"),below:e("bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:e("bSelectedFloors")};t.querySelectorAll("[data-project-floor-panel]").forEach($=>{const h=$.dataset.projectFloorPanel===i;$.hidden=!h,$.querySelectorAll("input").forEach(F=>{F.disabled=c||!h,F.required=h&&(F.name==="bAbove"||F.name==="bSelectedFloors"),F.removeAttribute("aria-invalid")})});const p=yn(m);if(!p.ok&&i){const $={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[p.field];t.querySelector(`[name="${$}"]`)?.setAttribute("aria-invalid","true")}const u=t.querySelector("[data-project-floor-preview]"),v=Rs(m);u&&u.innerHTML!==v&&(u.innerHTML=v);const y=t.querySelector("[data-project-floor-submit]");y&&(y.disabled=c||!p.ok)},s=n=>{n.target instanceof HTMLInputElement&&n.target.matches("[data-project-floor-input]")&&a()};t.addEventListener("input",s),t.addEventListener("change",s),a()}function jo(t){const{tree:e,canEdit:a,caps:s}=t,n=[],i=e.projects.find(p=>p.id===t.activeProjectId)??e.projects[0]??null,c=e.buildings.find(p=>p.id===t.activeBuildingId)??(i?e.buildings.find(p=>p.projectId===i.id):null)??null;if(t.showNewProjectModal){const p=t.projFormDraft;n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建项目">
        <form class="dep-modal-card" data-create-project="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建项目</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${t.newProjCoverDataUrl?`<img src="${o(t.newProjCoverDataUrl)}" alt="项目封面预览" style="width:76px; height:48px; object-fit:cover; border-radius:8px;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图（选填）</div>
                <div class="pacom-row-sub">支持 JPG / PNG / WebP</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!a||!s.spatial?"not-allowed":"pointer"}; opacity:${!a||!s.spatial?"0.45":"1"};">
                <span>${t.newProjCoverDataUrl?"更换":"上传"}</span>
                <input type="file" name="newProjCover" accept="image/*" data-stage-new-proj-cover="1" style="display:none;" ${!a||!s.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" placeholder="如：广实3号园" value="${o(p?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市（选填）</span><input class="pacom-input" name="pCity" value="${o(p?.city??"")}" /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" placeholder="街道与门牌号" value="${o(p?.address??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" placeholder="如：113.3824" value="${o(p?.lng??"")}" /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" placeholder="如：23.0652" value="${o(p?.lat??"")}" /></label>
            </div>
            <span class="pacom-row-sub">经纬度可同时留空稍后补齐，或成对填写合法坐标。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.spatial?"disabled":""}>创建项目</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.showEditProjectModal&&i){const p=t.projFormDraft,v=e.buildings.filter(y=>y.projectId===i.id).reduce((y,$)=>y+t.sortedBuildingFloors($.id).reduce((h,F)=>h+(t.buildingDevicesByFloor.get(F.id)?.length??0),0),0);n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card" data-save-project="${o(i.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${o(i.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              <img src="${o(i.imageUrl??"./media/gzlab.jpg")}" alt="${o(i.name)}" style="width:84px; height:54px; object-fit:cover; border-radius:8px;" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">项目封面图</div>
                <div class="pacom-row-sub">用于空间总览的园区俯瞰展示</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!a||!s.spatial?"not-allowed":"pointer"}; opacity:${!a||!s.spatial?"0.45":"1"};">
                <span>更换封面</span>
                <input type="file" name="projCoverUpload" accept="image/*" data-upload-proj="${o(i.id)}" style="display:none;" ${!a||!s.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${o(p?.name??i.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><input class="pacom-input" name="pCity" value="${o(p?.city??i.city??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${o(p?.address??i.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="0.0001" min="-180" max="180" value="${o(p?p.lng:i.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="0.0001" min="-90" max="90" value="${o(p?p.lat:i.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-proj="${o(i.id)}" ${!a||!s.spatial||v>0?`disabled title="${v>0?`包含 ${v} 台运行中设备，请先解绑后再删除`:"当前角色只读"}"`:""}>删除项目</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.showNewBuildingModal&&i){const p=t.bldFormDraft,u={floorMode:p?.floorMode??"",above:p?.above??"",below:p?.below??"",hasRoof:p?.hasRoof??!1,selectedFloors:p?.selectedFloors??""},v=a&&s.createBuilding,y=v?"":"disabled",$=v&&u.floorMode==="whole"?"":"disabled",h=v&&u.floorMode==="selected"?"":"disabled";n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${o(i.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              ${t.newBldImageDataUrl?`<img src="${o(t.newBldImageDataUrl)}" alt="楼宇外观预览" style="width:68px; height:48px; object-fit:contain; border-radius:8px; background:#ffffff;" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图（选填）</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${v?"pointer":"not-allowed"}; opacity:${v?"1":"0.45"};">
                <span>${t.newBldImageDataUrl?"更换":"上传"}</span>
                <input type="file" name="newBldImg" accept="image/*" data-stage-new-bld-img="1" style="display:none;" ${y} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${o(p?.name??"")}" required ${y} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(p?.area??"")}" ${y} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${u.floorMode==="whole"?"checked":""} required ${y} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${u.floorMode==="selected"?"checked":""} required ${y} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${u.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${dt.above}" step="1" placeholder="填写实际层数" value="${o(u.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${u.floorMode==="whole"?"required":""} ${$} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${dt.below}" step="1" placeholder="留空表示无地下楼层" value="${o(u.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${$} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${u.hasRoof?"checked":""} ${$} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${u.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(u.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${u.floorMode==="selected"?"required":""} ${h} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Rs(u)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(p?.stdFloorArea??"")}" ${y} /></label>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" ${!v||!yn(u).ok?"disabled":""}>创建楼宇</button>
            </div>
          </div>
        </form>
      </div>`)}const m=t.editingBuildingId?e.buildings.find(p=>p.id===t.editingBuildingId)??null:null;if(m){const p=t.sortedBuildingFloors(m.id),u=m.managedFloorMode==="selected",v=p.reduce(($,h)=>$+(t.buildingDevicesByFloor.get(h.id)?.length??0),0),y=hn(m,p);n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card" data-save-building="${o(m.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${o(m.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div style="display:flex; align-items:center; gap:14px; padding:12px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
              <img src="${o(m.imageUrl??"./media/building-e.webp")}" alt="${o(m.name)}" style="width:72px; height:54px; object-fit:contain; border-radius:8px; background:#ffffff;" />
              <div style="flex:1; min-width:0;">
                <div style="font-size:14px; font-weight:450;">楼宇外观 / 白模图</div>
                <div class="pacom-row-sub">支持透明 PNG / WebP / JPG</div>
              </div>
              <label class="pacom-btn pacom-btn--sm" style="cursor:${!a||!s.spatial?"not-allowed":"pointer"}; opacity:${!a||!s.spatial?"0.45":"1"};">
                <span>替换图片</span>
                <input type="file" name="bldImgUpload" accept="image/*" data-upload-bld="${o(m.id)}" style="display:none;" ${!a||!s.spatial?"disabled":""} />
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(m.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" step="0.1" value="${o(m.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${u?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${dt.above}" value="${m.aboveFloors}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${dt.below}" value="${m.belowFloors}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${u?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${m.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${y.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-fill-missing-floors="${o(m.id)}" ${!a||!s.spatial?"disabled":""}>一键补齐缺失 ${y.length} 层</button>`:`<span class="pacom-row-sub">已建 ${p.length} 个楼层</span>`}
            </div>
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--danger" data-delete-building="${o(m.id)}" ${!a||!s.spatial||v>0?`disabled title="${v>0?"包含运行中设备，请先解绑后再删除":"当前角色只读"}"`:""}>删除楼宇</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.spatial?"disabled":""}>保存更改</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.showNewFloorModal&&c){const p=t.floorFormDraft;n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(c.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${o(p?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${o(p?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.showBatchModal&&c){const p=t.sortedBuildingFloors(c.id),u=new Map;t.pendingBatchUploads.forEach(F=>{F.matchedFloorId&&u.set(F.matchedFloorId,(u.get(F.matchedFloorId)??0)+1)});const v=new Set(Array.from(u.entries()).filter(([,F])=>F>1).map(([F])=>F)),y=u.size,$=v.size>0,h=Array.from(u.keys()).filter(F=>!!p.find(S=>S.id===F)?.plan).length;n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入 ${o(c.name)} 平面底图</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(c.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${t.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!s.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!s.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(c.id)}" style="display:none;" ${!a||!s.spatial?"disabled":""} />
              </label>
            </div>
            ${$?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请将重复项改为「未分配」或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:h>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${h} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${t.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub">已选 ${t.pendingBatchUploads.length} 张图片，匹配 ${y} 个唯一楼层：</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:8px; max-height:240px; overflow-y:auto;">
                      ${t.pendingBatchUploads.map(F=>{const S=!!(F.matchedFloorId&&v.has(F.matchedFloorId)),g=F.matchedFloorId?!!p.find(l=>l.id===F.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${S?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(F.file.name)}">${o(F.file.name)}</div>
                              ${S?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或设为未分配</span>':g?'<span class="pacom-row-sub">将覆盖已有底图</span>':""}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(F.id)}" style="width:104px; flex:none;" data-batch-override-floor="${o(F.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${p.map(l=>`<option value="${o(l.id)}" ${F.matchedFloorId===l.id?"selected":""}>${o(l.name)}</option>`).join("")}
                            </select>
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${t.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${y===0||$||!a||!s.spatial?"disabled":""}>确认导入（${y} 层）</button>
            </div>
          </div>
        </div>
      </div>`)}if(t.copyZoneSourceFloorId&&c){const p=e.floors.find(v=>v.id===t.copyZoneSourceFloorId),u=t.sortedBuildingFloors(c.id).filter(v=>v.id!==t.copyZoneSourceFloorId);p&&u.length>0&&n.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(p.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${_t(t.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${t.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${u.map(v=>{const y=t.copyTargetFloorIds.has(v.id),$=e.zones.filter(h=>h.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${y?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(v.id)}" data-copy-target-floor="${o(v.id)}" ${y?"checked":""} style="margin:0;" />
                        <span>${o(v.name)}${$>0?` (${$}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${o(p.id)}" ${t.copyTargetFloorIds.size===0||!a||!s.spatial?"disabled":""}>确认复制（${t.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </div>`)}if(t.showNewDevModal){const p=e.zones.filter(u=>u.floorId===t.activeFloorId);n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${On.map(u=>`<option value="${u.key}">${u.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${p.map(u=>`<option value="${o(u.id)}">${o(u.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <span class="pacom-row-sub">新增设备初始为「待入网 ｜ 未标记」状态，创建后将引导点图落点并完成硬件绑定。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.groupModal){const p=t.groupModal.mode==="edit"&&t.groupModal.groupId?t.groups.find(l=>l.id===t.groupModal.groupId)??null:null,u=t.groupModal.track,v=qn[u],y=v.includes(t.groupModal.draftType)?t.groupModal.draftType:v[0],$=new Set(t.groupModal.draftMemberIds),h=u==="mesh_auto"?t.floorDevices.filter(l=>l.category==="gateway"):[],F=new Set(h.map(l=>l.id));u==="mesh_auto"&&F.forEach(l=>$.add(l));const S=u==="mesh_auto"?t.floorDevices.filter(l=>na(l)&&l.category!=="gateway"):t.floorDevices,g=u==="mesh_auto"&&y.includes("灯")&&!S.some(l=>l.category==="lighting"&&$.has(l.id));n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${p?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(p?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${p?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${o(t.groupModal.draftName)}" required />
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
                  ${v.map(l=>`<option value="${l}" ${y===l?"selected":""}>${l}</option>`).join("")}
                </select>
              </label>
            </div>
            ${u==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${h.length>0?o(h.map(l=>l.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${h.map(l=>`<input type="hidden" name="gMemberIds" value="${o(l.id)}" />`).join("")}
                   </div>`:""}
            ${g?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${S.length} 台）</span>
                  ${qt("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${u==="mesh_auto"&&S.some(l=>l.category==="lighting"||l.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${S.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':S.map(l=>{const x=$.has(l.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(l.id)}" ${x?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(l.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Ha[l.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.deviceGroups?"disabled":""}>${p?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.connModal){const p=t.connModal.mode==="edit"&&t.connModal.connectionId?t.connections.find(g=>g.id===t.connModal.connectionId)??null:null,u=t.connFormDraft,v=i?e.buildings.filter(g=>g.projectId===i.id):[],y=t.connModal.fromProjectLevel!==!1,$=u?u.buildingId:p?p.buildingId:y?"":t.activeBuildingId??"",h=$?t.sortedBuildingFloors($):[],F=u?u.floorId:p?p.floorId:y?"":t.activeFloorId??"",S=u?.protocol??p?.protocol??"bacnet_ip";n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${p?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(p?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${p?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(u?.name??p?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${v.map(g=>`<option value="${o(g.id)}" ${$===g.id?"selected":""}>${o(g.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${$?"":"disabled"}>
                  <option value="">${$?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${h.map(g=>`<option value="${o(g.id)}" ${F===g.id?"selected":""}>${o(g.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([g,l])=>`<option value="${g}" ${S===g?"selected":""}>${l}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(u?.endpoint??p?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!s.manageConnections?"disabled":""}>${p?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </div>`)}if(t.showFreezeModal){const p=c?t.sortedBuildingFloors(c.id):[],u=p.some(l=>l.id===t.freezeTargetFloorId)?t.freezeTargetFloorId:p.find(l=>(t.buildingDevicesByFloor.get(l.id)?.length??0)>0)?.id??p[0]?.id??t.activeFloorId,v=e.floors.find(l=>l.id===u),y=u?Za(t,u):null,$=u&&!y?.deferred?mn(t,u):null,h=!y||y.deviceCount===0,F=!!y?.deferred,S=!!$,g=!!y?.readyForFormalFreeze&&!S;n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(u)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${g?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${qt("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">目标楼层（${o(c?.name??"当前楼宇")}）</span>
              <select class="pacom-select" name="freezeFloorId" data-freeze-floor-select="1">
                ${p.map(l=>{const x=t.buildingDevicesByFloor.get(l.id)?.length??0,I=Za(t,l.id),N=I.deferred?null:mn(t,l.id),Q=I.deferred?"本期不纳入":N?.status==="delivered"?`${x} 台 ｜ 已交付 ${N.batch.versionTag}`:N?.status==="frozen"?`${x} 台 ｜ 待签收 ${N.batch.versionTag}`:x===0?"无设备":I.readyForFormalFreeze?`${x} 台 ｜ 可正式冻结`:`${x} 台 ｜ 待补项`;return`<option value="${o(l.id)}" ${l.id===u?"selected":""}>${o(l.name)}（${Q}）</option>`}).join("")}
              </select>
            </label>
            ${F?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:h?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:S&&$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${$.status==="delivered"?`当前基线已完成签收交付（${o($.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o($.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${$.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(v?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${y.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(y.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${h||F||S?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${g?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              ${S&&$?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o($.batch.id)}">${$.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!h&&!F&&!g&&s.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(u)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${g?"pacom-btn--primary":""}" ${!a||!g?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </div>`)}if(t.snapshotDetailModal){const{batch:p,meta:u}=t.snapshotDetailModal,v=vn(t,p,u),y=u.snapshotSource==="legacy_missing";n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付基线快照与签收">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(p.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${_t(t.modalError)}
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(u.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${u.planVersion>0?`v${u.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>v${u.edgeSyncVersion}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${p.verifiedCount} / ${p.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(p.frozenBy)} ｜ 时间：${o(p.frozenAt.replace("T"," ").slice(0,19))}${u.fttPassedAt?` ｜ 自检凭证：${o(u.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${u.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':u.devices.map($=>{const h=aa($.connectivity,$.bound),F=$.placed&&$.planX!==void 0&&$.planY!==void 0?`${Math.round($.planX*100)}% / ${Math.round($.planY*100)}%`:$.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o($.name)}</strong>
                                          <div class="pacom-row-sub">${o($.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${F}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${$.bound?`${o(($.protocol??"").toUpperCase())} ${o($.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o($.gatewayName??"—")}${$.portOrChannel?` ｜ ${o($.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o($.paramsSummary??"默认参数")}</span></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${h.cls}" style="margin-left:4px;">${h.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${p.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(u.signedOffBy??p.frozenBy)}）</span>
                       <span class="pacom-banner-sub">${u.signedOffAt?`签收时间：${o(u.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(u.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:v.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:v.missingEvidence?y?`<div class="pacom-row-sub">当前记录核验进度 ${p.verifiedCount}/${p.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${p.verifiedCount}/${p.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:v.canSignOff&&s.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${o(p.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
                             <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                               <strong style="font-size:14px; font-weight:500;">接收方签收确认（待签收 → 正式交付）</strong>
                               <span class="pacom-row-sub">${t.isDemoMode?"演示环境代录接收方信息；生产端将校验独立接收角色账号":"记录接收方账号与验收意见"}</span>
                             </div>
                             <div class="dep-param-grid">
                               <label class="dep-field">
                                 <span class="dep-field-label">接收方签收人（必填）</span>
                                 <input class="pacom-input" name="signRecipient" placeholder="请填写接收方姓名与部门，如：陈主任（设施运维）" value="" required ${a?"":"disabled"} />
                               </label>
                               <label class="dep-field">
                                 <span class="dep-field-label">签收意见</span>
                                 <input class="pacom-input" name="signNote" placeholder="如：现场抽检与图纸核对一致，同意移交" value="现场核对与功能自检一致，同意正式签收移交" ${a?"":"disabled"} />
                               </label>
                             </div>
                             <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                               ${s.rejectDelivery&&a?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${t.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary" ${a?"":'disabled title="当前角色为只读权限"'}>确认签收交付</button>
                             </div>
                           </form>
                           ${t.snapshotRejectOpen&&s.rejectDelivery&&a?`<form data-confirm-reject-delivery="${o(p.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
                                    <strong style="font-size:13px; font-weight:500; color:var(--pacom-status-critical);">退回整改确认（将作废当前待签基线并记录退回事件）</strong>
                                    <label class="dep-field">
                                      <span class="dep-field-label">具体退回原因（必填）</span>
                                      <input class="pacom-input" name="rejectReason" data-reject-reason-input="1" placeholder="请明确说明需整改项，如：702 会议室驱动器接线标识缺失" value="${o(t.snapshotRejectReason)}" required />
                                    </label>
                                    <div style="display:flex; justify-content:flex-end; gap:8px;">
                                      <button type="button" class="pacom-btn pacom-btn--sm" data-cancel-reject-form="1">取消</button>
                                      <button type="submit" class="pacom-btn pacom-btn--danger pacom-btn--sm">确认退回整改</button>
                                    </div>
                                  </form>`:""}
                         </div>`:v.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${u.rejectedBy?`（退回人：${o(u.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${u.rejectedAt?`时间：${o(u.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(u.rejectReason??p.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(p.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </div>`)}if(t.planSwapReviewFloorId){const p=e.floors.find(h=>h.id===t.planSwapReviewFloorId),u=t.planChangeAlerts[t.planSwapReviewFloorId],y=(t.planSwapReviewFloorId===t.activeFloorId?t.floorDevices:t.buildingDevicesByFloor.get(t.planSwapReviewFloorId)??[]).filter(h=>!!h.planPoint),$=t.lightMarkers.filter(h=>h.floorId===t.planSwapReviewFloorId);if(p&&u){const h=Rt(p),F=a&&t.session.scope.allowedFloorIds.includes(p.id)&&!t.session.scope.allowedZoneIds?.length,S=h?"先回到该层配置，复核管理边界后再确认点位。":F?"":"确认全层点位需要该楼层的完整部署权限。",g=[...y.map(l=>({name:l.name,point:l.planPoint})),...$.map(l=>({name:l.label,point:l}))];n.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(p.name)} ｜ v${u.previousVersion} → v${u.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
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
                ${g.length?g.map(({name:l,point:x})=>`<div class="dep-check-item">
                  <span>${o(l)}</span>
                  <span class="pacom-row-sub">${Math.round(x.x*100)}%, ${Math.round(x.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${S?`<p class="pacom-row-sub">${o(S)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(p.id)}" ${S?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </div>`)}}if(t.confirmDialog){const p=t.confirmDialog;n.push(`
      <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(p.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(p.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${me("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${o(p.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${p.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${o(p.confirmLabel)}</button>
            </div>
          </div>
        </div>
      </div>`)}return t.lightboxPlan&&n.push(`
      <div class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${o(t.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${o(t.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${me("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(t.lightboxPlan.imageUrl)}" alt="${o(t.lightboxPlan.title)}" />
          </div>
        </div>
      </div>`),n.join("")}function Ao(){let t=null,e=null;function a(){t&&(t.setAttribute("aria-expanded","false"),t=null),e&&(e.remove(),e=null)}function s(p,u){const v=p.getBoundingClientRect(),y=u.getBoundingClientRect(),$=16,h=8;let F=v.left+v.width/2-y.width/2;F=Math.max($,Math.min(window.innerWidth-y.width-$,F));let S=v.bottom+h;S+y.height+$>window.innerHeight&&(S=v.top-y.height-h),S=Math.max($,Math.min(window.innerHeight-y.height-$,S)),u.style.left=`${Math.round(F)}px`,u.style.top=`${Math.round(S)}px`}function n(p){const u=p.dataset.depInfo?.trim();if(!u)return;if(t===p){a();return}a(),t=p,p.setAttribute("aria-expanded","true");const v=document.createElement("div");v.className="pacom-info-popover",v.setAttribute("role","tooltip"),v.textContent=u,document.body.appendChild(v),e=v,s(p,v)}const i=p=>{const u=p.target;e&&(e.contains(u)||t?.contains(u))||a()},c=p=>{p.key==="Escape"&&e&&a()},m=()=>{t&&e&&(document.body.contains(t)?s(t,e):a())};return document.addEventListener("click",i),document.addEventListener("keydown",c),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),{bind(p){t&&!document.body.contains(t)&&a(),p.querySelectorAll("[data-dep-info]").forEach(u=>{u.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),n(u)})})},close:a,destroy(){a(),document.removeEventListener("click",i),document.removeEventListener("keydown",c),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0)}}}function La(t,e,a){return t?e?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Ps(t,e=!1){if(!t.drawerOpen||t.activeNav!=="device_marking"&&t.activeNav!=="device_list")return"";const a=t.floorDevices.find(g=>g.id===t.selectedId)??null;if(!a)return"";const{canEdit:s,caps:n}=t,i=t.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Ts(t.activeFloorId)},c=t.lightMarkers.filter(g=>g.deviceId===a.id),m=t.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},p=aa(a.connectivity,!!a.hardwareBinding),u=La(s,n.lightMarkers,"待后端回路灯点接口对接"),v=La(s,n.meshRoles,"待后端蓝牙 Mesh 接口对接"),y=La(s,n.deviceParams,"待后端自治参数下发接口对接"),$=La(s,n.manageDevice,"待后端设备管理接口对接"),h=t.tree.zones.filter(g=>g.floorId===t.activeFloorId),F=t.floorDevices.filter(g=>g.category==="gateway"),S=t.bindingDraft&&t.bindingDraft.deviceId===a.id?t.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:F[0]?.id??""),protocol:a.hardwareBinding?.protocol??Tn[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${e?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(t.getZoneLabel(a.logicalZoneId))} ｜ ${o(Ha[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${$}>${t.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${me("x",16)}</button>
        </div>
      </div>

      ${t.editingDeviceMeta?`
          <form data-save-dev-meta="${o(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${o(a.name)}" required ${$} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${$}>
                <option value="">暂不分配</option>
                ${h.map(g=>`<option value="${o(g.id)}" ${a.logicalZoneId===g.id?"selected":""}>${o(g.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${o(a.id)}" ${$}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${$}>保存</button>
              </div>
            </div>
          </form>`:""}

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${s?"":'disabled title="当前角色为只读权限"'}>${t.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(a.id)}">Ping 闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${s?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
      </div>

      <div class="pacom-tabs" role="tablist" aria-label="设备配置分页" style="align-self:flex-start;">
        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.drawerTab==="binding"}" data-drawer-tab="binding">绑定与安装</button>
        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.drawerTab==="params"}" data-drawer-tab="params">自治参数</button>
      </div>

      ${t.drawerTab==="binding"?`
          ${a.category==="lighting"?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">回路可视化灯点（${c.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${u}>+ 添加灯点</button>
                </div>
                ${c.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':c.map(g=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(g.channel)}</strong> ｜ ${o(g.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(g.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${na(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${qt("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(i.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${i.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${v}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${i.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${v}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${s?"":"disabled"}>
                    ${F.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${F.map(g=>`<option value="${o(g.id)}" ${S.gatewayId===g.id?"selected":""}>${o(g.name)}${g.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${s?"":"disabled"}>
                  ${Tn.map(g=>`<option value="${g}" ${S.protocol===g?"selected":""}>${g.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(S.networkAddress)}" ${s?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(S.portOrChannel)}" ${s?"":"disabled"} />
            </label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${S.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${s?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${s?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${a.version}）</button>
          </form>`:`
          <form data-save-dev-params="${o(a.id)}" data-dev-cat="${o(a.category)}" class="dep-drawer-section">
            ${a.category==="hvac"?`
                <div>
                  <div class="dep-drawer-section-title">暖通温控与保护参数</div>
                  <div class="pacom-row-sub">设定温度安全边界与无人节能回退，保存后需重同步并复检</div>
                </div>
                <div class="dep-param-grid">
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${m.coolMinC??22}" ${y} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${m.heatMaxC??26}" ${y} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${m.unoccupiedDelayMin??20}" ${y} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${m.minCycleMin??5}" ${y} /></label>
                </div>`:a.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${m.heartbeatSec??30}" ${y} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${m.offlineHoldMin??120}" ${y} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${m.cacheFlushSec??60}" ${y} /></label>
                  </div>`:a.category==="meter"?`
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
    </aside>
  `}function Do(t){const{tree:e,canEdit:a,caps:s}=t;if(e.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${ga(a,s.spatial,"map-pin")}</div>
        </main>
      </div>`;const n=t.activeBuildingId?t.sortedBuildingFloors(t.activeBuildingId):[],i=n.find(l=>l.id===t.activeFloorId)??n[0],c=t.floorDevices,m=e.zones.filter(l=>l.floorId===t.activeFloorId),p=t.drawerOpen?c.find(l=>l.id===t.selectedId)??null:null,u=t.canvasSearch.trim().toLowerCase(),v=c.filter(l=>!(t.deviceFilter==="unverified"&&l.physicalInstalled||t.deviceFilter==="unplaced"&&l.planPoint||u&&!`${l.name} ${t.getZoneLabel(l.logicalZoneId)}`.toLowerCase().includes(u))),y=c.filter(l=>!l.planPoint).length,$=t.planChangeAlerts[t.activeFloorId]??null,h=c.find(l=>l.category==="lighting")??null,F=t.canvasBrush==="light_marker"&&p?.category==="lighting"&&a&&s.lightMarkers,S=!!i?.plan,g=La(a,s.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${S?`
            <div class="pacom-hud-search-wrap" style="width:min(380px, calc(100% - 28px));">
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${me("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(t.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${t.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${c.length}${y>0?` ｜ 未标记 ${y}`:""}</button>
              </div>

              ${t.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${o(i?.name??"当前楼层")} 设备池（${v.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${me("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="all"}" data-dev-filter="all">全部 ${c.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${c.filter(l=>!l.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${c.filter(l=>!l.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${v.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':v.map(l=>`
                                <div class="pacom-row ${l.id===t.selectedId&&t.drawerOpen?"is-selected":""}" data-pick-dev="${o(l.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px; font-weight:450;">${o(l.name)}</div>
                                    <div class="pacom-row-sub">${o(t.getZoneLabel(l.logicalZoneId))} ｜ ${l.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${l.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${l.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${t.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${o(t.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${me("x",12)}</button>
               </div>`:""}

        ${t.placingMode&&p?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(p.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:F?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(p.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:t.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${h?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(h.id)}">选中 ${o(ds(h))}</button>`:""}
                   </div>`:$?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${$.currentVersion}，请核对本层 ${c.filter(l=>l.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(t.activeFloorId)}">核对受影响点位</button>
                     </div>`:t.canvasBrush==="zone"&&i?.plan&&!m.some(l=>l.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(i.id)}">前往楼层配置</button></div>`:i?.plan&&c.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${t.placingMode||F?"crosshair":"grab"};">
          ${i?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${t.panX}px, ${t.panY}px) scale(${t.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" />
                  ${ks(i,m,{labels:t.canvasBrush==="zone"})}
                  ${c.filter(l=>l.planPoint).map(l=>{const x=a&&t.canvasBrush==="device"&&!t.placingMode,I=l.connectivity==="offline"?"pacom-dot--critical":l.connectivity==="unknown"||!l.hardwareBinding?"pacom-dot--offline":l.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${l.id===t.selectedId&&t.drawerOpen?"is-selected":""} ${l.connectivity==="offline"?"pacom-pin--offline":""} ${x?"is-draggable":""}"
                          style="left:${(l.planPoint.x*100).toFixed(2)}%; top:${(l.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(l.id)}" ${x?`data-drag-pin="${o(l.id)}"`:""}
                          title="${o(l.name)}${l.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${x?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${I}"></span>
                          <span>${o(ds(l))}</span>
                        </button>`}).join("")}
                  ${t.canvasBrush==="light_marker"?t.lightMarkers.filter(l=>c.some(x=>x.id===l.deviceId)).map(l=>`
                            <span class="dep-light-dot" style="left:${(l.x*100).toFixed(1)}%; top:${(l.y*100).toFixed(1)}%;" title="${o(l.label)}（${o(l.channel)}）">
                              ${me("sparkles",12)}<span>${o(l.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(t.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${me("upload",20)}</div>
                    <strong class="dep-empty-title">${o(i?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&s.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&s.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${o(i?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${o(t.activeFloorId)}" accept="image/*" data-upload-floor="${o(t.activeFloorId)}" style="display:none;" ${g} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(t.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换">
          ${n.map(l=>`
              <button type="button" class="pacom-elev-item ${l.id===t.activeFloorId?"is-active":""}" data-scrubber-floor="${o(l.id)}" title="${o(l.name)}${l.plan?" ｜ 已传底图":" ｜ 待传底图"}">
                ${l.plan?"":'<span class="pacom-elev-dot" style="background:var(--pacom-status-offline);"></span>'}
                <span>${o(l.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`).join("")}
        </nav>

        ${S?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${me("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(t.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${me("plus",16)}</button>
            </div>`:""}
      </main>
      ${Ps(t,!1)}
    </div>
  `}function Lo(t){if(t.tree.projects.length===0)return ga(t.canEdit,t.caps.spatial,"list");const e=t.floorDevices,a=t.listSearch.trim().toLowerCase(),s=u=>u.connectivity==="unknown"||!u.hardwareBinding&&u.connectivity!=="offline",n=e.filter(u=>!(t.listStatusFilter==="online"&&u.connectivity!=="online"||t.listStatusFilter==="offline"&&u.connectivity!=="offline"||t.listStatusFilter==="waiting"&&!s(u)||t.listStatusFilter==="unverified"&&u.physicalInstalled||t.listCategoryFilter!=="all"&&u.category!==t.listCategoryFilter||a&&!`${u.name} ${t.getZoneLabel(u.logicalZoneId)} ${u.hardwareBinding?.protocol??""}`.toLowerCase().includes(a))),i=e.filter(u=>u.connectivity==="online").length,c=e.filter(u=>u.connectivity==="offline").length,m=e.filter(s).length,p=!!(a||t.listStatusFilter!=="all"||t.listCategoryFilter!=="all");return`
    <div class="dep-work-row--list ${t.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(t.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${t.listStatusFilter==="all"?"selected":""}>全部状态（${e.length}）</option>
              <option value="online" ${t.listStatusFilter==="online"?"selected":""}>仅看在线（${i}）</option>
              <option value="offline" ${t.listStatusFilter==="offline"?"selected":""}>仅看离线（${c}）</option>
              ${m>0||t.listStatusFilter==="waiting"?`<option value="waiting" ${t.listStatusFilter==="waiting"?"selected":""}>待入网（${m}）</option>`:""}
              <option value="unverified" ${t.listStatusFilter==="unverified"?"selected":""}>待物理复核（${e.filter(u=>!u.physicalInstalled).length}）</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${t.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Ha).map(u=>`<option value="${u}" ${t.listCategoryFilter===u?"selected":""}>${Ha[u]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${me("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">共 ${n.length} 台 ｜ ${i} 在线${m>0?` ｜ ${m} 待入网`:""}</span>
        </div>

        <div class="pacom-table-card">
          <div class="pacom-table-wrap">
            <table class="pacom-table dep-device-table">
              <thead>
                <tr>
                  <th>设备与功能区</th>
                  <th class="dep-col-secondary">图上坐标</th>
                  <th class="dep-col-secondary">协议与绑定</th>
                  <th class="dep-col-secondary">物理复核</th>
                  <th>状态</th>
                  <th class="dep-col-secondary" style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${n.length===0?e.length===0?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>本层暂未登记设备</strong><span>点击下方按钮新增本层网关、传感或受控末端设备，随后可前往「设备标记」落点。</span>${t.canEdit&&t.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(u=>`
                          <tr style="cursor:pointer; ${u.id===t.selectedId&&t.drawerOpen?"background:var(--pacom-selected-layer);":""}" data-open-dev-drawer="${o(u.id)}">
                            <td>
                              <div style="font-weight:450;">${o(u.name)}</div>
                              <div class="pacom-row-sub">${o(t.getZoneLabel(u.logicalZoneId))} ｜ ${o(Ha[u.category])} ｜ v${u.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${u.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${u.hardwareBinding?u.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${u.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${u.physicalInstalled?"已复核":"待复核"}</span>
                                ${u.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${u.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${u.planPoint?`${Math.round(u.planPoint.x*100)}%, ${Math.round(u.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${u.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${u.hardwareBinding?u.hardwareBinding.protocol.toUpperCase():"未绑定"}</span></td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${u.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${u.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const v=aa(u.connectivity,!!u.hardwareBinding);return`<span class="pacom-badge ${v.cls}">${v.label}</span>`})()}</td>
                            <td class="dep-col-secondary">
                              <div style="display:flex; justify-content:flex-end; gap:6px;">
                                ${u.hardwareBinding&&!u.physicalInstalled&&t.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(u.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(u.id)}">Ping</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(u.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(u.id)}" ${t.canEdit?"":'disabled title="当前角色为只读权限"'}>自检</button>
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${n.length} / ${e.length} 台设备 ｜ ${i} 在线 ｜ ${c} 离线${m>0?` ｜ ${m} 待入网`:""}</span>
          </div>
        </div>
      </div>
      ${Ps(t,!0)}
    </div>
  `}function _o(t){if(t.tree.projects.length===0)return ga(t.canEdit,t.caps.spatial,"folder-kanban");const e=La(t.canEdit,t.caps.deviceGroups,"待后端设备分组接口对接"),a=t.groups.filter(m=>m.track==="mesh_auto"),s=t.groups.filter(m=>m.track==="cloud_biz"),n=new Map(t.floorDevices.map(m=>[m.id,m])),i=m=>{const p=m.map(u=>n.get(u)?.name??u).slice(0,3);return p.length===0?"暂未编排成员设备":`${p.join("、")}${m.length>3?` 等 ${m.length} 台`:""}`},c=m=>{const p=m.deviceIds.map(v=>n.get(v)).filter(Boolean),u=m.track==="mesh_auto"&&m.groupType.includes("灯")&&!p.some(v=>v?.category==="lighting");return`
    <div class="pacom-setting-row">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <span>${o(m.name)}</span>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(m.groupType)}</span>
          ${u?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">共 ${m.deviceIds.length} 台成员 ｜ ${o(i(m.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(m.id)}">组控测试</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(m.id)}" ${e}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(m.id)}" ${e}>删除</button>
      </div>
    </div>`};return`
    <div class="pacom-grid-2">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${a.length}）</span>
            ${qt("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${a.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无端侧自治分组，点击右上角「+ 新建分组」创建。</span></div>':a.map(c).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${s.length}）</span>
            ${qt("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${s.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无云端业务分组，点击右上角「+ 新建分组」创建。</span></div>':s.map(c).join("")}
        </div>
      </section>
    </div>
  `}function Mo(t){if(t.tree.projects.length===0)return ga(t.canEdit,t.caps.spatial,"waypoints");const e=t.floorDevices,a=t.tree.zones.filter(g=>g.floorId===t.activeFloorId),s=e.filter(na),n=e.filter(g=>!na(g)),i=s.filter(g=>g.category==="gateway"),c=new Set(i.map(g=>g.id)),m=s.filter(g=>!c.has(g.id)&&!!(t.meshRoles[g.id]?.proxy||t.meshRoles[g.id]?.relay)),p=new Set(m.map(g=>g.id)),u=s.filter(g=>!c.has(g.id)&&!p.has(g.id)),v=s.filter(g=>t.meshRoles[g.id]?.proxy).length,y=s.filter(g=>t.meshRoles[g.id]?.relay).length,$=s.filter(g=>g.connectivity==="online").length,h=s.filter(g=>g.connectivity==="offline").length,F=s.filter(g=>g.connectivity==="unknown"||!g.hardwareBinding&&g.connectivity!=="offline").length,S=n.filter(g=>g.connectivity==="offline").length;return`
    <div class="pacom-kpi-strip" role="region" aria-label="本层无线网络概览">
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">蓝牙 Mesh 节点</span>
        <div class="pacom-kpi-value">${s.length}<span class="pacom-kpi-unit">台</span></div>
        <span class="pacom-kpi-delta">不含 ${n.length} 台有线异构末端</span>
      </div>
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">Proxy ｜ Relay ${qt("代理与中继建议配比","每层建议开启 2–3 个 Proxy 供现场 App 接入；Relay 中继建议控制在总节点 10% 以内，减少广播风暴。")}</span>
        <div class="pacom-kpi-value">${v}<span class="pacom-kpi-unit">｜ ${y} 个</span></div>
        <span class="pacom-kpi-delta">代理与中继骨架</span>
      </div>
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">无线在线 ｜ 异常</span>
        <div class="pacom-kpi-value">${$}<span class="pacom-kpi-unit">/ ${s.length} 台</span></div>
        <span class="pacom-kpi-delta">${s.length===0?"本层暂无无线节点":h>0?`${h} 台离线${F>0?` ｜ ${F} 台待入网`:""}`:F>0?`${F} 台待绑定入网`:S>0?`无线全部在线 ｜ 另有 ${S} 台有线离线`:"无线链路全部在线可达"}</span>
      </div>
      <div class="pacom-kpi-cell">
        <span class="pacom-kpi-label">云边同步状态</span>
        <div class="pacom-kpi-value">v${t.edgeSync.version}</div>
        <span class="pacom-kpi-delta">${t.edgeSync.dirty?"有配置变更待下发":"协同锁空闲 ｜ 已同步"}</span>
      </div>
    </div>

    ${t.meshFindings.length>0?`
        <section class="pacom-section">
          <div class="pacom-section-head">
            <h2 class="pacom-section-title">无线网络体检结果</h2>
            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-clear-mesh-findings="1">清除结果</button>
          </div>
          <div class="pacom-card" style="gap:8px; padding:14px 16px;">
            ${t.meshFindings.map(g=>`
                <div class="pacom-receipt-item">
                  <div>
                    <strong>${o(g.title)}</strong>
                    <span class="pacom-row-sub"> ｜ ${o(g.detail)}</span>
                  </div>
                  <div style="display:inline-flex; align-items:center; gap:8px;">
                    ${g.deviceId?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-topo-jump="${o(g.deviceId)}">定位</button>`:""}
                    <span class="pacom-badge ${g.level==="ok"?"pacom-badge--online":g.level==="warn"?"pacom-badge--warning":"pacom-badge--critical"}">${g.level==="ok"?"通过":g.level==="warn"?"建议优化":"异常"}</span>
                  </div>
                </div>`).join("")}
          </div>
        </section>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">设备关系拓扑（点击节点直达设备标记）</h2>
        <div class="pacom-tabs" role="tablist" aria-label="拓扑视角切换">
          <button type="button" class="pacom-tab" role="tab" aria-selected="${t.topoMode==="mesh"}" data-topo-mode="mesh">蓝牙 Mesh 通信树</button>
          <button type="button" class="pacom-tab" role="tab" aria-selected="${t.topoMode==="business"}" data-topo-mode="business">业务联动与供能流向</button>
        </div>
      </div>
      ${t.topoMode==="mesh"?`
          <div class="dep-topo-flow">
            <div class="dep-topo-col">
              <strong class="dep-topo-col-title">1. 边缘网关 / 蓝牙适配器（${i.length}）</strong>
              ${i.length===0?'<div class="pacom-row-sub">本层暂未配置网关或蓝牙适配器。</div>':i.map(g=>{const l=aa(g.connectivity,!!g.hardwareBinding);return`
                          <button type="button" class="dep-topo-node ${g.connectivity==="offline"?"is-issue":""}" data-topo-jump="${o(g.id)}">
                            <div class="dep-topo-node-head">
                              <strong class="dep-topo-node-title">${o(g.name)}</strong>
                              <span class="pacom-badge ${l.cls}">${l.label}</span>
                            </div>
                            <span class="pacom-row-sub">${o(g.hardwareBinding?.networkAddress??"未绑定地址")} ｜ ${g.hardwareBinding?"网桥中心":"待配置网桥"}</span>
                          </button>`}).join("")}
            </div>
            <div class="dep-topo-connector" aria-hidden="true"><span class="dep-topo-connector-dot">${me("chevron-right",12)}</span></div>
            <div class="dep-topo-col">
              <strong class="dep-topo-col-title">2. 代理与中继骨架（${m.length}）</strong>
              ${m.length===0?'<div class="pacom-row-sub">暂未启用 Proxy / Relay 骨架节点，可在「设备标记」抽屉开启。</div>':m.map(g=>{const l=t.meshRoles[g.id],x=aa(g.connectivity,!!g.hardwareBinding);return`
                          <button type="button" class="dep-topo-node ${g.connectivity==="offline"?"is-issue":""}" data-topo-jump="${o(g.id)}">
                            <div class="dep-topo-node-head">
                              <strong class="dep-topo-node-title">${o(g.name)}</strong>
                              <span class="pacom-badge pacom-badge--accent">${l?.proxy?"Proxy":""}${l?.proxy&&l?.relay?" · ":""}${l?.relay?"Relay":""}</span>
                            </div>
                            <span class="pacom-row-sub">${o(t.getZoneLabel(g.logicalZoneId))} ｜ ${x.label}</span>
                          </button>`}).join("")}
            </div>
            <div class="dep-topo-connector" aria-hidden="true"><span class="dep-topo-connector-dot">${me("chevron-right",12)}</span></div>
            <div class="dep-topo-col">
              <strong class="dep-topo-col-title">3. 普通无线末端（${u.length}）</strong>
              ${u.length===0?'<div class="pacom-row-sub">本层暂无普通 Mesh 末端节点。</div>':u.map(g=>{const l=aa(g.connectivity,!!g.hardwareBinding),x=g.hardwareBinding?.protocol==="dali"?"Mesh 桥接 DALI":g.hardwareBinding?.protocol.toUpperCase()??"未绑定";return`
                          <button type="button" class="dep-topo-node ${g.connectivity==="offline"?"is-issue":""}" data-topo-jump="${o(g.id)}">
                            <div class="dep-topo-node-head">
                              <strong class="dep-topo-node-title">${o(g.name)}</strong>
                              <span class="pacom-badge ${l.cls}">${l.label}</span>
                            </div>
                            <span class="pacom-row-sub">${o(t.getZoneLabel(g.logicalZoneId))} ｜ ${o(x)}</span>
                          </button>`}).join("")}
            </div>
          </div>
          ${n.length>0?`<div class="pacom-banner" style="padding:12px 16px;">
                   <div class="pacom-banner-text">
                     <span class="pacom-banner-title" style="font-weight:450;">本层另有 ${n.length} 台有线异构设备（${o(n.map(g=>`${g.name}（${g.hardwareBinding?.protocol.toUpperCase()??"有线"}）`).join("、"))}）</span>
                     <span class="pacom-banner-sub">空调与电表经有线协议通道直采，不加入蓝牙 Mesh 无线网；请前往「系统接入」核查其总线健康度。</span>
                   </div>
                   <button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="connections">前往系统接入 →</button>
                 </div>`:""}`:`
          <div class="dep-topo-flow">
            <div class="dep-topo-col">
              <strong class="dep-topo-col-title">1. 上游传感与总线源</strong>
              ${e.filter(g=>g.category==="sensor"||g.category==="gateway").length===0?'<div class="pacom-row-sub">本层暂无传感或网关节点。</div>':e.filter(g=>g.category==="sensor"||g.category==="gateway").map(g=>`
                        <button type="button" class="dep-topo-node" data-topo-jump="${o(g.id)}">
                          <strong class="dep-topo-node-title">${o(g.name)}</strong>
                          <span class="pacom-row-sub">${g.category==="sensor"?"人感 / 光照 / 温湿触发源":"协议网关 / 边缘总线"}</span>
                        </button>`).join("")}
            </div>
            <div class="dep-topo-connector" aria-hidden="true"><span class="dep-topo-connector-dot">${me("chevron-right",12)}</span></div>
            <div class="dep-topo-col">
              <strong class="dep-topo-col-title">2. 受控末端（照明 / 暖通）</strong>
              ${e.filter(g=>g.category==="lighting"||g.category==="hvac").length===0?'<div class="pacom-row-sub">本层暂无受控照明或暖通末端。</div>':e.filter(g=>g.category==="lighting"||g.category==="hvac").map(g=>{const l=aa(g.connectivity,!!g.hardwareBinding);return`
                          <button type="button" class="dep-topo-node ${g.connectivity==="offline"?"is-issue":""}" data-topo-jump="${o(g.id)}">
                            <div class="dep-topo-node-head">
                              <strong class="dep-topo-node-title">${o(g.name)}</strong>
                              <span class="pacom-badge ${l.cls}">${l.label}</span>
                            </div>
                            <span class="pacom-row-sub">服务：${o(t.getZoneLabel(g.logicalZoneId))}</span>
                          </button>`}).join("")}
            </div>
            <div class="dep-topo-connector" aria-hidden="true"><span class="dep-topo-connector-dot">${me("chevron-right",12)}</span></div>
            <div class="dep-topo-col">
              <strong class="dep-topo-col-title">3. 服务功能区（影响面）</strong>
              ${a.length===0?'<div class="pacom-row-sub">本层暂未划分功能区。</div>':a.map(g=>{const l=e.filter(I=>I.logicalZoneId===g.id),x=l.some(I=>I.connectivity==="offline");return`
                          <div class="dep-topo-node ${x?"is-issue":""}" style="cursor:default;">
                            <div class="dep-topo-node-head">
                              <strong class="dep-topo-node-title">${o(g.name)}</strong>
                              <span class="pacom-badge ${l.length===0?"pacom-badge--neutral":x?"pacom-badge--warning":"pacom-badge--online"}">${l.length} 台设备</span>
                            </div>
                            <span class="pacom-row-sub">${l.length===0?"暂无关联设备":x?"存在离线末端，影响自动控制":"运行与联动覆盖完整"}</span>
                          </div>`}).join("")}
            </div>
          </div>`}
    </section>
  `}function fa(t,e,a){return t?e?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Oo(t,e,a){const{tree:s,canEdit:n,caps:i}=t;if(s.projects.length===0)return ga(n,i.spatial,"layers");const c=s.projects.find(p=>p.id===t.activeProjectId)??s.projects[0],m=s.buildings.filter(p=>p.projectId===c.id);if(t.projectDrill==="building"||t.projectDrill==="floor"){const p=m.find(u=>u.id===t.activeBuildingId)??m[0]??null;if(!p)return vs(t,c,m);if(t.projectDrill==="floor"){const u=t.sortedBuildingFloors(p.id),v=u.find(y=>y.id===t.activeFloorId)??u[0]??null;if(v)return qo(t,c,p,u,v,e,a)}return To(t,c,m,p)}return vs(t,c,m)}function zs(t,e){return t.managedFloorMode==="selected"?e.length?`指定楼层 · ${e.length>6?`${e.length} 个已建楼层`:e.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":t.managedFloorMode?`整栋 · 地上 ${t.aboveFloors} 层${t.belowFloors>0?` · 地下 ${t.belowFloors} 层`:""}${t.hasRoof?" · 含 RF":""}`:`已建 ${e.length} 个楼层 · 管理范围待确认`}function Ns(t,e,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(t)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(e)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(e)}</span>`}
  </nav>`}function vs(t,e,a){const{canEdit:s,caps:n}=t,i=fa(s,n.spatial,"待后端空间建档接口对接"),c=fa(s,n.createBuilding,"暂不支持创建楼宇与楼层"),m=a.flatMap(v=>t.sortedBuildingFloors(v.id)),p=m.filter(v=>!!v.plan).length,u=[e.city,e.address].filter(Boolean).join(" · ")||"地址待补充";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip dep-spatial-root ${a.length?"has-children":""}">
        <div class="dep-project-strip-main">
          ${e.imageUrl?`<div class="dep-project-cover"><img src="${o(e.imageUrl)}" alt="${o(e.name)}" /></div>`:""}
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${o(e.name)}</strong>
            <span class="pacom-row-sub">${o(u)}</span>
            <span class="pacom-row-sub">${a.length} 栋楼宇 · ${m.length} 个已建楼层${m.length?` · 底图 ${p}/${m.length}`:""}</span>
          </div>
        </div>
        <button type="button" class="pacom-btn" data-open-edit-proj="1" ${i}>编辑项目</button>
      </div>
      ${a.length===0?`<div class="dep-empty-card">
            <div class="dep-empty-icon">${me("building-2",20)}</div>
            <strong class="dep-empty-title">尚未添加楼宇</strong>
            <span class="pacom-row-sub">添加楼宇时，可选择管理整栋或指定楼层。</span>
            <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${c}>添加楼宇</button>
          </div>`:`<div class="dep-spatial-children-scroll" tabindex="0" aria-label="${o(e.name)}的楼宇">
            <ul class="dep-spatial-children">
              ${a.map(v=>{const y=t.sortedBuildingFloors(v.id),$=y.filter(F=>!!F.plan).length,h=v.managedFloorMode==="whole"?hn(v,y):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${o(v.id)}" aria-label="进入 ${o(v.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${v.imageUrl?`<img src="${o(v.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${me("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${o(v.name)}</span><span class="dep-building-arrow" aria-hidden="true">${me("chevron-right",14)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${o(zs(v,y))}</span>
                        <span class="pacom-row-sub">${y.length?`底图 ${$}/${y.length}${$===y.length?" · 已齐全":` · 待上传 ${y.length-$} 层`}`:"尚未添加楼层"}</span>
                      </span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${h.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${o(v.id)}" ${i}>补齐 ${h.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${o(v.id)}" ${i}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul>
          </div>`}
    </section>
  `}function To(t,e,a,s){const{canEdit:n,caps:i}=t,c=fa(n,i.spatial,"待后端空间建档接口对接"),m=t.sortedBuildingFloors(s.id),p=m.filter(l=>!l.plan),u=p.length,v=u===1?p[0]:null,y=m.filter(l=>t.tree.zones.filter(x=>x.floorId===l.id).length===0).length,$=s.managedFloorMode==="whole"?hn(s,m):[],h=m.filter(l=>!l.areaSqm),F=h.filter(l=>l.kind==="above"?!0:l.kind==="below"?t.batchAreaIncludeBelow:l.kind==="roof"?t.batchAreaIncludeRoof:!1),S=t.floorListSearch.trim().toLowerCase(),g=m.filter(l=>{if(t.floorListFilter==="missing_plan"&&l.plan||t.floorListFilter==="missing_zone"&&t.tree.zones.filter(x=>x.floorId===l.id).length>0)return!1;if(S){const x=t.tree.zones.filter(I=>I.floorId===l.id).map(I=>I.name).join(" ");if(!`${l.name} ${x}`.toLowerCase().includes(S))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Ns(e.name,s.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(l=>`<option value="${o(l.id)}" ${l.id===s.id?"selected":""}>${o(l.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${o(zs(s,m))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${t.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${me("more-horizontal",16)}
          </button>
          ${t.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(s.id)}" ${c}>楼宇参数</button>
                   ${h.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(s.id)}" ${c}>批量填面积</button>`:""}
                   ${m.length>0&&$.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(s.id)}" ${c}>补齐缺失 ${$.length} 层</button>`:""}
                   ${m.length>0&&u===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${c}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${m.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${c}>新增楼层</button>`:""}
        ${v?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!i.spatial?"0.45":"1"};">
                 <span>上传 ${o(v.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(v.id)}" accept="image/*" data-upload-floor="${o(v.id)}" ${c} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${c}>批量上传底图</button>`:""}
      </div>
    </div>

    ${m.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${me("layers",20)}</div>
          <strong class="dep-empty-title">${o(s.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${c}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${m.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${u}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${y}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${o(t.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${t.batchAreaOpen?`<form data-apply-batch-area="${o(s.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${c} />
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
                ${g.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':g.map(l=>{const x=t.tree.zones.filter(I=>I.floorId===l.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(l.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${l.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(l.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${l.areaSqm?`${l.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${l.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(l.managementBoundary.areaName)}</span>${Rt(l)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${l.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(s.name)} ${o(l.name)} 平面底图" data-lb-src="${o(l.plan.imageUrl)}" title="查看大图"><img src="${o(l.plan.imageUrl)}" alt="${o(l.name)}" /></button>
                                         <span class="pacom-badge ${t.planChangeAlerts[l.id]?"pacom-badge--warning":"pacom-badge--online"}">${t.planChangeAlerts[l.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!i.spatial?"0.45":"1"};">
                                    <span>${l.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(l.id)}" accept="image/*" data-upload-floor="${o(l.id)}" ${c} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${x.length>0?`<span>${x.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(x.slice(0,2).map(I=>I.name.replace(new RegExp(`^${l.name}\\s*`,"i"),"")).join("、"))}${x.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(l.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${g.length} / ${m.length} 层 ｜ 已传底图 ${m.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function qo(t,e,a,s,n,i,c){const{canEdit:m,caps:p}=t,u=fa(m,p.spatial,"待后端空间建档接口对接"),v=fa(m,p.floorDocs,"待后端工程资料接口对接"),y=s.findIndex(I=>I.id===n.id),$=y>0?s[y-1]:null,h=y>=0&&y<s.length-1?s[y+1]:null,F=t.tree.zones.filter(I=>I.floorId===n.id),S=t.floorDocs.filter(I=>I.floorId===n.id),g=t.floorDevices.filter(I=>I.floorId===n.id),l=s.filter(I=>I.id!==n.id),x=m&&p.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Ns(e.name,a.name,n.name)}
        <div class="dep-project-heading-meta">
        ${s.length>1?`<div class="dep-floor-pager" role="group" aria-label="连续切换楼层">
          <button type="button" class="dep-floor-pager-btn" data-drill-floor-btn="${o($?.id??"")}" ${$?`title="上一层（${o($.name)}）"`:"disabled"} aria-label="上一层">
            ${me("chevron-left",14)}
          </button>
          <select class="pacom-select" name="drillFloorSelect" data-switch-drill-floor aria-label="切换当前楼层" style="width:auto; min-width:92px;">
            ${s.map(I=>`<option value="${o(I.id)}" ${I.id===n.id?"selected":""}>${o(I.name)}${I.plan?"":"（缺图）"}</option>`).join("")}
          </select>
          <button type="button" class="dep-floor-pager-btn" data-drill-floor-btn="${o(h?.id??"")}" ${h?`title="下一层（${o(h.name)}）"`:"disabled"} aria-label="下一层">
            ${me("chevron-right",14)}
          </button>
        </div>`:""}
        <span class="pacom-badge ${t.planChangeAlerts[n.id]?"pacom-badge--warning":n.plan?"pacom-badge--online":"pacom-badge--warning"}">${t.planChangeAlerts[n.id]?"换图待核对":n.plan?"底图已就绪":"待传底图"}</span>
        </div>
      </div>
      ${n.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(n.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    ${n.plan?i(n):""}
    <div class="dep-plan-preview-box" ${x?`data-single-floor-drop="${o(n.id)}"`:""}>
      ${n.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(n.name)} 平面底图" data-lb-src="${o(n.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${x?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(n.id)}" accept="image/*" data-upload-floor="${o(n.id)}" ${u} />
        </label>
        ${n.managementBoundary?.mode==="partial"||F.some(I=>I.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(n.id)}" ${u}>移除底图</button>`}
      </div>`:""}
      ${n.plan?c(n):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${me("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${o(n.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${x?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":m?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${x?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(n.id)}" accept="image/*" data-upload-floor="${o(n.id)}" ${u} />
               </label>`:""}
             </div>`}
    </div>

    ${n.plan?"":i(n)}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${g.length} 台设备 ｜ ${F.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(n.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(n.name)}" required ${u} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(n.areaSqm??"")}" placeholder="选填" ${u} />
            </label>
            <button type="submit" class="pacom-btn" ${u}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(n.id)}" ${!m||!p.spatial||g.length>0?`disabled title="${g.length>0?`已关联 ${g.length} 台设备，请先解绑后再删除`:m?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${F.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${S.length}）</button>
            </div>
            ${qt("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${t.floorDetailTab==="zones"?F.length>0&&l.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(n.id)}" ${u}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!m||!p.floorDocs?"not-allowed":"pointer"}; opacity:${!m||!p.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(n.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(n.id)}" style="display:none;" ${v} />
                 </label>`}
        </div>

        ${t.floorDetailTab==="zones"?`
              ${F.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Os.map(I=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(I.key)}" data-tpl-floor="${o(n.id)}" ${u}>+ ${o(I.label)}</button>`).join("")}
                    </div>
                  </div>`:F.map(I=>t.editingZoneId===I.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(I.id)}" data-zone-floor="${o(n.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(I.name)}" required ${u} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${u}>
                                  ${Object.keys(Aa).map(N=>`<option value="${N}" ${I.category===N?"selected":""}>${Aa[N]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${u}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(I.name)} <span class="pacom-badge pacom-badge--neutral">${o(Aa[I.category]??I.category)}</span></span><span class="pacom-row-sub">${I.outline?_a(I,n)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${n.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(I.id)}" ${Rt(n)?'disabled title="请先复核管理边界"':u}>${I.outline?_a(I,n)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(I.id)}" ${u}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(I.id)}" ${u}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(n.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(n.name)} 东侧实验区" required ${u} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${u}>
                    ${Object.keys(Aa).map(I=>`<option value="${I}">${Aa[I]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${u}>+ 添加功能区</button>
              </form>`:S.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':S.map(I=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(I.name)}</span>
                        <span class="pacom-row-sub">${o(I.boundScope)} ｜ ${o(I.size)} ｜ ${o(I.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(I.id)}" data-doc-category="${o(I.id)}" aria-label="资料分类" style="width:108px;" ${fa(m,p.manageDocs,"待后端资料分类接口对接")}>
                          ${wo.map(N=>`<option value="${N}" ${I.category===N?"selected":""}>${N}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(I.id)}">${I.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(I.id)}" ${fa(m,p.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function jn(t,e,a){const s=t.projects.find(c=>c.id===e?.projectId);if(!s)return{level:"overview",projectId:(t.projects.find(m=>m.id===a)??t.projects[0])?.id??""};const n=t.buildings.find(c=>c.id===e?.buildingId&&c.projectId===s.id);if(!n||e?.level==="overview")return{level:"overview",projectId:s.id};const i=t.floors.find(c=>c.id===e?.floorId&&c.buildingId===n.id);return!i||e?.level!=="floor"?{level:"building",projectId:s.id,buildingId:n.id}:{level:"floor",projectId:s.id,buildingId:n.id,floorId:i.id}}function Ra(t,e){t.selected=e,t.insertAfter=void 0;const a=t.vertices[e];a&&(t.cursor={...a})}function Bo(t,{floor:e,zones:a}){const s=a.find(n=>n.id===t.id);return(!t.id||!!s)&&t.revision===(s?.revision??0)&&t.planVersion===e.plan?.planVersion&&t.boundaryRevision===(e.managementBoundary?.revision??0)}const xa=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4,Ro={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},tn=t=>`left:${t.x*100}%;top:${t.y*100}%`;function Po(){const t=new Map,e=new Map;function a(i,c){if(!i.plan)return;const m=structuredClone(c?.outline?.vertices??[]);t.set(i.id,{id:c?.id,name:c?.name??"",category:c?.category??"office",revision:c?.revision??0,planVersion:i.plan.planVersion,boundaryRevision:i.managementBoundary?.revision??0,vertices:m,history:[],selected:-1,cursor:m.at(-1)??{x:.5,y:.5},saving:!1,error:""}),c&&e.set(i.id,c.id)}function s(i){const{floor:c,zones:m,devices:p,canWrite:u}=i;if(!c.plan)return"";const v=t.get(c.id),y=v&&u(v.id)?v:void 0,$=m.find(x=>x.id===e.get(c.id)),h=Rt(c),F=!!(y&&(y.conflict||!Bo(y,i))),S=!!y&&!F,g=m.filter(x=>x.outline).length,l=y?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(c.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${y?`<strong>${y.id?"编辑功能区":"绘制功能区"}</strong>`:`<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${m.length}）</option>
            ${m.map(x=>`<option value="${o(x.id)}"${x.id===$?.id?" selected":""}>${o(x.name)}${x.outline?_a(x,c)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${$&&u($.id)?`<button type="button" class="pacom-btn" data-zone-edit${h?" disabled":""}>${$.outline?_a($,c)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${u()?`<button type="button" class="pacom-btn" data-zone-new${h?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${S?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(y.name)}"${l}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${l}>${Object.entries(Aa).map(([x,I])=>`<option value="${x}"${y.category===x?" selected":""}>${I}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(c.plan.imageUrl)}" alt="${o(c.name)} 平面底图" draggable="false">
        ${ks(c,m,{selectedId:$?.id,omitId:S?y.id:void 0,action:y?void 0:"pick-zone",labels:!y})}
        ${p.filter(x=>x.floorId===c.id&&x.planPoint).map(x=>`<span class="dep-zone-device" data-zone-device="${o(x.id)}" style="${tn(x.planPoint)}" title="${o(x.name)}"></span>`).join("")}
        ${S?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${F?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${S?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${l}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${l}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${l}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${l}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${l}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${y.saving?"保存中…":"保存功能区"}</button></div>`:!F&&(h||g<m.length)?`<p class="pacom-row-sub">${h?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${m.length-g} 个功能区待绘制。`}</p>`:""}
    </section>`}function n(i,c,m){const{floor:p,zones:u}=c,v=i.querySelector("[data-zone-workspace]");if(!v||v.dataset.zoneWorkspace!==p.id)return;const y=Z=>v.querySelector(Z),$=Z=>{v.isConnected&&(v.outerHTML=s(c),n(i,c,m),i.querySelector(Z)?.focus())},h=Z=>{e.set(p.id,Z),$("[data-zone-choice]")};y("[data-zone-choice]")?.addEventListener("change",Z=>h(Z.currentTarget.value)),v.querySelectorAll("[data-pick-zone]").forEach(Z=>Z.addEventListener("click",()=>h(Z.dataset.pickZone)));const F=u.find(Z=>Z.id===e.get(p.id));y("[data-zone-new]")?.addEventListener("click",()=>{a(p),$("[data-zone-name]")}),y("[data-zone-edit]")?.addEventListener("click",()=>{a(p,F),$("[data-zone-name]")}),y("[data-zone-remove]")?.addEventListener("click",()=>{F&&m.remove(F)}),y("[data-zone-cancel]")?.addEventListener("click",()=>{t.delete(p.id),$("[data-zone-choice]")}),y("[data-zone-reload]")?.addEventListener("click",async()=>{t.delete(p.id),await m.reload()});const S=t.get(p.id),g=y("[data-zone-canvas]");if(!S||!g)return;const l=S,x=y("[data-zone-vertex]"),I=y("[data-zone-save]"),N=y("[data-zone-name]"),Q=y("[data-zone-type]"),J=y("[data-zone-drop-vertex]"),ee=y("[data-zone-insert]"),oe=y("[data-zone-undo]"),fe=y("[data-zone-handles]"),se=y("[data-zone-line]"),H=y("[data-zone-cursor]"),ae=y("[data-zone-error]"),$e=y("[data-zone-count]");function Ve(Z){se.setAttribute("points",eo(Z)),fe.innerHTML=Z.map((B,k)=>`<i class="dep-zone-handle${k===l.selected?" is-selected":""}" style="${tn(B)}"></i>`).join(""),H.style.cssText=tn(l.cursor)}function ve(){Ve(l.vertices);const Z=l.insertAfter===void 0?"新增顶点":`在顶点 ${l.insertAfter+1} 后新增`;x.innerHTML=`<option value="-1">${Z}</option>`+l.vertices.map((k,L)=>`<option value="${L}">顶点 ${L+1}</option>`).join(""),x.value=String(l.selected),J.disabled=l.saving||l.selected<0,ee.disabled=J.disabled||l.vertices.length>=Va,oe.disabled=l.saving||!l.history.length,$e.textContent=`${l.vertices.length} 个顶点`;const B=_s(p,u,l.vertices,l.id);ae.textContent=l.error||(l.vertices.length>=3?B:""),ae.hidden=!ae.textContent,I.disabled=l.saving||!l.name.trim()||!!B}function z(Z,B){l.history.push(l.vertices),l.vertices=Z,Ra(l,B),l.error="",ve()}function ge(Z){if(!l.saving)if(l.cursor=Z,l.selected>=0){const B=l.vertices[l.selected];(B.x!==Z.x||B.y!==Z.y)&&z(l.vertices.map((k,L)=>L===l.selected?Z:k),l.selected)}else if(l.vertices.length<Va){const B=[...l.vertices];B.splice(l.insertAfter===void 0?B.length:l.insertAfter+1,0,Z),z(B,-1)}else l.error=`最多可绘制 ${Va} 个顶点。`,ve()}const R=Z=>{const B=g.getBoundingClientRect();return{x:xa((Z.clientX-B.left)/B.width),y:xa((Z.clientY-B.top)/B.height)}};let G;g.addEventListener("pointerdown",Z=>{if(Z.button!==0||l.saving||G)return;Z.preventDefault(),g.focus({preventScroll:!0});const B=R(Z),k=g.getBoundingClientRect();let L=-1,K=Z.pointerType==="touch"?13:8;l.vertices.forEach((E,W)=>{const V=Math.hypot((B.x-E.x)*k.width,(B.y-E.y)*k.height);V<K&&(L=W,K=V)}),L>=0&&Ra(l,L),G={id:Z.pointerId,vertex:L,x:Z.clientX,y:Z.clientY},g.setPointerCapture(Z.pointerId),ve()}),g.addEventListener("pointermove",Z=>{if(G?.id!==Z.pointerId||G.vertex<0)return;const B=R(Z);Ve(l.vertices.map((k,L)=>L===G.vertex?B:k))}),g.addEventListener("pointerup",Z=>{if(G?.id!==Z.pointerId)return;const B=Math.hypot(Z.clientX-G.x,Z.clientY-G.y)>2;G.vertex<0||B?ge(R(Z)):ve(),G=void 0}),g.addEventListener("pointercancel",()=>{G=void 0,ve()}),g.addEventListener("keydown",Z=>{if(l.saving)return;const B=Ro[Z.key];if(B){Z.preventDefault();const k=Z.shiftKey?.05:.01;l.cursor={x:xa(l.cursor.x+B[0]*k),y:xa(l.cursor.y+B[1]*k)},H.style.cssText=tn(l.cursor)}else(Z.key==="Enter"||Z.key===" ")&&(Z.preventDefault(),ge({...l.cursor}))}),x.addEventListener("change",()=>{Ra(l,Number(x.value)),ve(),g.focus()}),N.addEventListener("input",()=>{l.name=N.value,ve()}),Q.addEventListener("change",()=>{l.category=Q.value}),ee.addEventListener("click",()=>{const Z=l.selected,B=l.vertices[Z],k=l.vertices[(Z+1)%l.vertices.length];Ra(l,-1),l.insertAfter=Z,l.cursor={x:xa((B.x+k.x)/2),y:xa((B.y+k.y)/2)},ve(),g.focus()}),J.addEventListener("click",()=>{z(l.vertices.filter((Z,B)=>B!==l.selected),-1),g.focus()}),oe.addEventListener("click",()=>{l.vertices=l.history.pop(),Ra(l,-1),l.error="",ve(),g.focus()}),I.addEventListener("click",async()=>{if(!(I.disabled||l.saving)){l.saving=!0;for(const Z of v.querySelectorAll("input,select,button"))Z.disabled=!0;I.textContent="保存中…";try{const Z=await m.save({id:l.id,name:l.name.trim(),category:l.category,floorId:p.id,expectedRevision:l.revision,drawing:{vertices:structuredClone(l.vertices),expectedPlanVersion:l.planVersion,expectedBoundaryRevision:l.boundaryRevision}});t.get(p.id)===l&&t.delete(p.id),e.set(p.id,Z.id),m.saved(Z)}catch(Z){l.saving=!1,l.conflict=[404,409,412].includes(Number(Z?.status))||/^(404|409|412) /.test(String(Z instanceof Error?Z.message:Z)),l.error=(Z instanceof Error?Z.message:String(Z)).replace(/^\d{3} [A-Z_]+: /,""),v.isConnected?$(l.conflict?"[data-zone-reload]":"[data-zone-name]"):i.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===p.id&&await m.reload()}}}),ve()}return{render:s,bind:n,open(i,c){t.has(i.id)||a(i,c)},removed(i,c){t.get(i)?.id===c&&t.delete(i),e.get(i)===c&&e.delete(i)}}}const an=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4;function Us(t,e){const a=t.map(({x:c,y:m})=>`${c*1e3},${m*1e3}`).join(" "),s=t.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,n=t.map(({x:c,y:m})=>`<circle class="dep-boundary-vertex" cx="${c*1e3}" cy="${m*1e3}" r="7" />`).join(""),i=e?`<circle class="dep-boundary-cursor" cx="${e.x*1e3}" cy="${e.y*1e3}" r="12" />`:"";return s+n+i}function dn(t){return!t.saving&&(t.mode==="whole"||t.areaName.trim().length>0&&t.areaName.trim().length<=80&&un(t.vertices))}function fs(t){const e=t.managementBoundary,a=e?.mode==="partial"?structuredClone(e.vertices):[];return{expectedPlanVersion:t.plan?.planVersion??0,expectedBoundaryRevision:e?.revision??0,mode:t.plan?"partial":"whole",areaName:e?.mode==="partial"?e.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Vs(t,e){return e.expectedPlanVersion===(t.plan?.planVersion??0)&&e.expectedBoundaryRevision===(t.managementBoundary?.revision??0)}function zo(t,e){if(!Vs(t,e))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const s=e.mode==="partial",n=e.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${n}>
        <option value="whole"${s?"":" selected"}>整层</option>
        <option value="partial"${s?" selected":""}${t.plan?"":" disabled"}>部分区域</option>
      </select>
    </label>
    ${s&&t.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${o(e.areaName)}"${n} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${o(t.plan.imageUrl)}" alt="${o(t.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Us(e.vertices)}</svg>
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
    <p class="dep-boundary-error" data-boundary-error role="alert"${e.error?"":" hidden"}>${o(e.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${n}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${dn(e)?"":" disabled"}>${e.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function No(){const t=new Map;function e(s,n){const i=s.managementBoundary,c=n?t.get(s.id):void 0,m=Rt(s),p=i?.mode==="partial"?`${i.areaName} · 部分区域${m?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(s.id)}" data-boundary-plan-version="${s.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(p)}</p>
        </div>
        ${!c&&n&&s.plan?`<button type="button" class="pacom-btn" data-boundary-open>${m?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${s.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${m&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?zo(s,c):""}
    </section>`}function a(s,n,i,c){const m=s.querySelector("[data-floor-management-boundary]");if(!m||m.dataset.floorManagementBoundary!==n.id||!i)return;function p(N){m?.isConnected&&(m.outerHTML=e(n,i),a(s,n,i,c),N&&s.querySelector(N)?.focus())}m.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{t.set(n.id,fs(n)),p("[data-boundary-mode]")}),m.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{t.set(n.id,fs(n)),p("[data-boundary-mode]")}),m.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{t.delete(n.id),p("[data-boundary-open]")});const u=t.get(n.id);if(!u||!Vs(n,u))return;const v=u,y=m.querySelector("[data-boundary-canvas]"),$=m.querySelector("[data-boundary-save]"),h=m.querySelector("[data-boundary-undo]"),F=m.querySelector("[data-boundary-count]"),S=m.querySelector("[data-boundary-error]");let g=v.vertices.at(-1)??{x:.5,y:.5},l=!1;function x(){y&&(y.innerHTML=Us(v.vertices,l?g:void 0)),$&&($.disabled=!dn(v)),h&&(h.disabled=!v.vertices.length||v.saving),F&&(F.textContent=`${v.vertices.length} 个顶点`),S&&(S.textContent=v.error,S.hidden=!v.error)}function I(N){v.saving||(v.vertices.length>=Va?v.error=`边界最多可添加 ${Va} 个顶点。`:(v.vertices.push(N),v.error=v.vertices.length>=3&&!un(v.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),x())}m.querySelector("[data-boundary-mode]")?.addEventListener("change",N=>{v.mode=N.currentTarget.value==="whole"?"whole":"partial",v.error="",p("[data-boundary-mode]")}),m.querySelector("[data-boundary-name]")?.addEventListener("input",N=>{v.areaName=N.currentTarget.value,$&&($.disabled=!dn(v))}),m.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{v.vertices=[],v.error="",x(),y?.focus()}),h?.addEventListener("click",()=>{v.vertices.pop(),v.error=v.vertices.length>=3&&!un(v.vertices)?"请继续调整边界顶点。":"",x(),h.disabled&&y?.focus()}),y?.addEventListener("click",N=>{const Q=y.getBoundingClientRect();!Q.width||!Q.height||(g={x:an((N.clientX-Q.left)/Q.width),y:an((N.clientY-Q.top)/Q.height)},I(g))}),y?.addEventListener("focus",()=>{l=!0,x()}),y?.addEventListener("blur",()=>{l=!1,x()}),y?.addEventListener("keydown",N=>{if(v.saving)return;if(N.key==="Enter"||N.key===" "){N.preventDefault(),I({...g});return}const J={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[N.key];if(!J)return;N.preventDefault();const ee=N.shiftKey?.05:.01;g={x:an(g.x+J[0]*ee),y:an(g.y+J[1]*ee)},x()}),$?.addEventListener("click",async()=>{if(!dn(v))return;v.saving=!0,p();let N;try{N=await c({floorId:n.id,expectedPlanVersion:v.expectedPlanVersion,expectedBoundaryRevision:v.expectedBoundaryRevision,boundary:v.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:v.areaName.trim(),vertices:structuredClone(v.vertices)}}),t.get(n.id)===v&&t.delete(n.id)}catch(fe){v.error=(fe instanceof Error?fe.message:String(fe)).replace(/^\d{3} [A-Z_]+: /,""),v.saving=!1}const Q=s.querySelector("[data-floor-management-boundary]");if(!Q||Q.dataset.floorManagementBoundary!==n.id)return;const J=Number(Q.dataset.boundaryPlanVersion),ee=Number(Q.dataset.boundaryRevision);if(J!==v.expectedPlanVersion||ee!==v.expectedBoundaryRevision&&ee!==N?.managementBoundary?.revision)return;const oe=N??n;Q.outerHTML=e(oe,i),a(s,oe,i,c),s.querySelector(N?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:e,bind:a}}function Kt(t,e,a){return t?e?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function gs(t){const e=new FormData(t),a=e.get("bFloorMode");return{name:String(e.get("bName")??"").trim(),area:String(e.get("bArea")??"").trim(),stdFloorArea:String(e.get("bStdFloorArea")??"").trim(),above:String(e.get("bAbove")??"").trim(),below:String(e.get("bBelow")??"").trim(),hasRoof:e.has("bRoof"),floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:String(e.get("bSelectedFloors")??"").trim()}}const Hs="pacom.web.deployState.v1";function Uo(){try{if(typeof sessionStorage<"u"){const t=sessionStorage.getItem(Hs);if(t)return JSON.parse(t)}}catch{}return{}}async function Vo(t,e,a){let s=a;const n=ho(e),i=Ao(),c=No(),m=Po(),p=Uo(),u=new URLSearchParams(window.location.hash.split("?")[1]??""),v=u.get("sec"),y=u.get("floor");let $=v?v==="floorplan"||v==="devices"?"device_marking":v==="inventory"?"device_list":v==="groups"?"device_groups":v==="network"||v==="network_topo"?"device_network":v==="connections"?"connections":v==="overview"||v==="acceptance"?"acceptance":"project_config":p.activeNav??"project_config",h=v==="floors"?"floor":!v&&p.projectDrill?p.projectDrill:"overview",F=bn(),S=!1,g="",l=await e.getSpatialTree(),x=[];const I=new Map;let N=[],Q={},J={version:1,dirty:!1,lastSyncedAt:null},ee={};const oe=new Map;let fe=[],se=[],H=[],ae=[],$e={},Ve={},ve={},z={},ge=new Set;const R=new Map;let G=0,Z=!1;const B=F.level!=="all-projects"?F.projectId:"",k=F.level==="building"||F.level==="floor"?F.buildingId:"",L=F.level==="floor"?F.floorId:"",K=y?l.floors.find(j=>j.id===y):null,E=K?l.buildings.find(j=>j.id===K.buildingId):null,W=!!(y&&(!E||!l.projects.some(j=>j.id===E.projectId)));W&&($="project_config",h="overview");let V=(W?void 0:E?.projectId)??(B&&l.projects.some(j=>j.id===B)?B:p.activeProjectId&&l.projects.some(j=>j.id===p.activeProjectId)?p.activeProjectId:l.projects[0]?.id??""),X=(W?void 0:E?.id)??(k&&l.buildings.some(j=>j.id===k&&j.projectId===V)?k:p.activeBuildingId&&l.buildings.some(j=>j.id===p.activeBuildingId&&j.projectId===V)?p.activeBuildingId:l.buildings.find(j=>j.projectId===V)?.id??""),le=(W?void 0:K?.id)??(L&&l.floors.some(j=>j.id===L&&j.buildingId===X)?L:p.activeFloorId&&l.floors.some(j=>j.id===p.activeFloorId&&j.buildingId===X)?p.activeFloorId:""),ot="all",Re="",de=p.projectLocation;const O=new Map;let T,te=!1,ye=!1,xe=!1,Je=!1,ht="zones",Ge=null,Pe="device",xt="",tt="",Ct="all",w=!1,q=!1,ue="binding",pe=null,Oe=null,ze=!1,De=!1,Le=1,_e=0,Ne=0,mt="",Et="all",Ma="all",Wa="mesh",at=[],Te="list",Mt="",Wt="all",sa=null,Ga=null,Ft=null,Gt=null,$t=!1,Oa="active",Pt=!1,yt=null,He="",vt=null,oa=u.get("new")==="project"&&s.scope.canEditDeployment&&n.spatial,ba=null,ha=null,ia=!1,At=!1,ya=null,Ta,Ot=!1,la=!1,$a=null,ra=null,wa=!1,qa=null,It=!1,D=!1,U=[];const ce=p.markingOrigin;if($==="device_marking"&&(!v||y===p.activeFloorId)&&ce?.userId===s.userId&&ce.orgId===e.getActiveOrganizationId?.()&&ce.level==="floor"&&ce.projectId===V){const j=jn(l,ce,V),_=l.floors.find(ne=>ne.id===j.floorId&&s.scope.allowedFloorIds.includes(ne.id));_&&(vt={nav:"project_config",label:`${_.name} 配置`,projectOrigin:j})}let re=null,be=new Set,Qe=!1,Ce=null,lt=null,Xe=null,Be=!1,we="",Fe=null,Se=!1,Ze="",rt=null,wt=null,ca=null,je="",it="",zt=null;function ct(j){it="",zt=null,$==="device_marking"?(tt=j,je=""):(je=j,tt="")}function We(j,_=null){je="",tt="",it=St(j),zt=_}function Zs(){if($==="project_config"&&(de=jn(l,{level:h,projectId:V,buildingId:X,floorId:le},V)),!W&&y&&window.location.hash.startsWith("#deployment?")){const j=$==="device_marking"?"floorplan":$==="project_config"&&h==="floor"?"floors":"",_=j&&le?`#deployment?sec=${j}&floor=${encodeURIComponent(le)}`:"#deployment";_!==window.location.hash&&history.replaceState(history.state,"",_)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(Hs,JSON.stringify({activeNav:$,projectDrill:h,activeProjectId:V,activeBuildingId:X,activeFloorId:le,projectLocation:de,markingOrigin:$==="device_marking"&&vt?.projectOrigin?{...vt.projectOrigin,userId:s.userId,orgId:e.getActiveOrganizationId?.()}:void 0}))}catch{}}function Tt(j){if(!j){Oe=null;return}const _=x.filter(ne=>ne.category==="gateway");Oe={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:_[0]?.id??""),protocol:j.hardwareBinding?.protocol??Tn[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",physicalInstalled:j.physicalInstalled}}function jt(j){return[...l.floors.filter(_=>_.buildingId===j)].sort((_,ne)=>en(ne.name)-en(_.name))}function $n(j){if(!j)return"未分配功能区";const _=l.zones.find(ie=>ie.id===j);if(!_)return j;const ne=l.floors.find(ie=>ie.id===_.floorId);return ne?_.name.replace(new RegExp(`^${ne.name}\\s*`,"i"),""):_.name}function Ee(){He="",oa=!1,ba=null,ha=null,ia=!1,At=!1,ya=null,Ta=void 0,$a=null,ra=null,wa=!1,qa=null,It=!1,re=null,Qe=!1,Ce=null,lt=null,Xe=null,Be=!1,Fe=null,Se=!1,Ze="",rt=null,wt=null}function Rn(){return!!(oa||ia||At||ra||wa||It||re||Qe||Ce||lt||Be||Fe||rt||wt)}function da(){if(!V){F=Zt({level:"all-projects"});return}X&&le?F=Zt({level:"floor",projectId:V,buildingId:X,floorId:le}):X?F=Zt({level:"building",projectId:V,buildingId:X}):F=Zt({level:"project",projectId:V})}function Ba(j){const _=jt(j);if(_.length===0)return"";const ne=_.find(he=>(I.get(he.id)?.length??0)>0);if(ne)return ne.id;const ie=_.find(he=>Yt(he.name)==="1F");if(ie)return ie.id;const Ie=_.filter(he=>he.kind==="above").sort((he,et)=>he.level-et.level);return Ie.length>0?Ie[0].id:_[0].id}function pa(j){const _=l.floors.find(Ie=>Ie.id===j);if(!_)return;le&&le!==_.id&&(pe?R.set(le,{selectedId:pe,drawerOpen:q,drawerTab:ue}):R.delete(le)),le=_.id,X=_.buildingId;const ne=l.buildings.find(Ie=>Ie.id===_.buildingId);ne&&(V=ne.projectId),da();const ie=R.get(_.id);ie?(pe=ie.selectedId,q=ie.drawerOpen,ue=ie.drawerTab):(pe=null,q=!1),De=!1,Ge=null,Le=1,_e=0,Ne=0}function Sa(){if($!=="project_config")return;const j=h==="building"?X:h==="overview"?V:"",_=t.querySelector(".pacom-unified-main");j&&_&&O.set(j,_.scrollTop)}function Pn(j){const _=jn(l,j,V);V=_.projectId,X=_.buildingId??"",le=_.floorId??"",h=_.level,T=_.level==="floor"?{selector:"[data-jump-floor-marking]"}:_.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:O.get(X)}:{selector:"[data-project-config-heading]",scrollTop:O.get(V)}}async function Ke(){const j=++G,_=le;if(!_){x=[],N=[],Q={},J={version:1,dirty:!1,lastSyncedAt:null},fe=[],se=[];return}const[ne,ie,Ie,he,et,Ye,ke,r]=await Promise.all([e.getFloorDevices(_).catch(()=>[]),e.listLightMarkers?e.listLightMarkers(_).catch(()=>[]):Promise.resolve([]),e.listMeshRoles?e.listMeshRoles(_).catch(()=>({})):Promise.resolve({}),e.getEdgeSyncState?e.getEdgeSyncState(_).catch(()=>({version:1,dirty:!1,lastSyncedAt:null})):Promise.resolve({version:1,dirty:!1,lastSyncedAt:null}),e.listDeviceGroups?e.listDeviceGroups(_).catch(()=>[]):Promise.resolve([]),e.listFloorDocs?e.listFloorDocs(_).catch(()=>[]):Promise.resolve([]),e.getFloorFttRecord?e.getFloorFttRecord(_).catch(()=>null):Promise.resolve(null),e.getFloorCurrentSignature?e.getFloorCurrentSignature(_).catch(()=>""):Promise.resolve("")]);if(j!==G||_!==le||(x=ne,I.set(_,ne),N=ie,Q=Ie,J=he,ee[_]=he,fe=et,se=Ye,r&&(Ve[_]=r),ke?z[_]=ke:delete z[_],e.getDeviceParams&&await Promise.all(ne.map(async f=>{const b=await e.getDeviceParams(f.id).catch(()=>null);b&&j===G&&oe.set(f.id,b)})),j!==G||_!==le))return;pe&&!x.some(f=>f.id===pe)&&(pe=null,q=!1,ze=!1,Oe=null);const d=x.find(f=>f.id===pe);(!Oe||Oe.deviceId!==d?.id)&&Tt(d)}async function Dt(){if(I.clear(),ee={},z={},ve={},ge=new Set,ae=[],$e={},Ve={},!X)return;const j=jt(X);if(e.listPlanChangeAlerts&&(ve=await e.listPlanChangeAlerts(X).catch(()=>({}))),e.listDeferredFloorIds){const ie=await e.listDeferredFloorIds(X).catch(()=>[]);ge=new Set(ie)}e.listDeliverySnapshotMeta&&($e=await e.listDeliverySnapshotMeta(X).catch(()=>({})));const _=[];await Promise.all(j.map(async ie=>{if(!(s.scope.allowedFloorIds.includes(ie.id)||s.scope.canEditDeployment)){I.set(ie.id,[]);return}const[he,et,Ye,ke,r]=await Promise.all([e.getFloorDevices(ie.id).catch(()=>[]),e.getEdgeSyncState?e.getEdgeSyncState(ie.id).catch(()=>({version:1,dirty:!1,lastSyncedAt:null})):Promise.resolve({version:1,dirty:!1,lastSyncedAt:null}),e.getFloorFttRecord?e.getFloorFttRecord(ie.id).catch(()=>null):Promise.resolve(null),e.listDeliveryBatches(ie.id).catch(()=>[]),e.getFloorCurrentSignature?e.getFloorCurrentSignature(ie.id).catch(()=>""):Promise.resolve("")]);I.set(ie.id,he),ee[ie.id]=et,Ye&&(z[ie.id]=Ye),r&&(Ve[ie.id]=r),_.push(ke)}));const ne=new Set;ae=_.flat().filter(ie=>ne.has(ie.id)?!1:(ne.add(ie.id),!0)).sort((ie,Ie)=>Ie.frozenAt.localeCompare(ie.frozenAt))}async function st(){it="",zt=null;const j=await e.getSession().catch(()=>null);j&&(s=j),l=await e.getSpatialTree();let _=!1;if(l.projects.length===0)V="",X="",le="",h="overview";else{l.projects.some(Ie=>Ie.id===V)||(V=l.projects[0].id,h="overview");const ne=l.buildings.filter(Ie=>Ie.projectId===V);ne.some(Ie=>Ie.id===X)||(X=ne[0]?.id??"",h!=="overview"&&(h="overview"),_=!0),(X?jt(X):[]).some(Ie=>Ie.id===le)||(_=!0,h==="floor"&&(h=X?"building":"overview"))}H=V?await e.listConnections(V).catch(()=>[]):[],await Dt(),X&&(_||!le)&&(le=Ba(X)),da(),await Ke(),C()}const zn=j=>{if(!document.body.contains(t)){document.removeEventListener("keydown",zn),document.removeEventListener("click",wn),i.destroy();return}if(j.key==="Escape"){if(Ot&&At)return;ca?(ca=null,C()):Rn()?(Ee(),C()):$t||Ft||te?($t=!1,Ft=null,te=!1,C()):S?(S=!1,C()):De?(De=!1,C()):q&&(q=!1,C());return}if(j.key==="Tab"&&Rn()){const _=t.querySelector(".dep-modal-card");if(!_)return;const ne=Array.from(_.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')).filter(he=>he.offsetParent!==null);if(ne.length===0)return;const ie=ne[0],Ie=ne[ne.length-1];j.shiftKey&&document.activeElement===ie?(j.preventDefault(),Ie.focus()):!j.shiftKey&&document.activeElement===Ie&&(j.preventDefault(),ie.focus())}},wn=j=>{if(!document.body.contains(t)){document.removeEventListener("click",wn);return}const _=j.target;$t&&!_?.closest(".dep-more-wrap")&&($t=!1,C()),Ft&&!_?.closest(".dep-row-menu-wrap")&&(Ft=null,C()),te&&!_?.closest(".dep-l2-more-wrap")&&(te=!1,C()),S&&!_?.closest('[data-role="global-space-wrap"]')&&(S=!1,C())};document.addEventListener("keydown",zn),document.addEventListener("click",wn);function Ka(){const j=t.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${_e}px, ${Ne}px) scale(${Le})`);const _=t.querySelector('[data-role="dep-zoom-label"]');_&&(_.textContent=`${Math.round(Le*100)}%`)}function Nn(j){if(!s.scope.canEditDeployment){We("当前角色为只读权限，无法执行设备自检。"),C();return}const _=e.mode==="demo";j.hardwareBinding?j.connectivity!=="online"?We(`单机自检未通过（FAIL）：「${j.name}」当前${j.connectivity==="unknown"?"待入网":"离线"}，请核查网关链路或现场供电。`):ct(_?`演示单机回读自检通过（PASS）：「${j.name}」模拟状态校验一致。`:`单机回读自检通过（PASS）：「${j.name}」指令下发与状态回读一致，已安全复位。`):We(`单机自检未通过（FAIL）：「${j.name}」尚未完成硬件绑定（当前待入网），请先填写协议、地址与上游网关后再执行自检。`),C()}async function Un(j){if(!s.scope.canEditDeployment){We("当前角色为只读权限，无法执行全层自检。"),C();return}it="",zt=null;const _=e.mode==="demo",ne=l.floors.find(ke=>ke.id===j)?.name??"当前楼层",ie=I.get(j)??(j===le?x:[]);if(ie.length===0){We(`${ne} 尚无登记设备，无法执行全层自检。`),C();return}if(ee[j]?.dirty){We(`${ne} 存在未下发的配置变更，请先前往「设备网络」同步至边缘网关后再执行全层自检。`,{label:"前往同步 →",nav:"device_network"}),C();return}if(ve[j]){We(`${ne} 更换底图后尚未确认点位核对，请先在「设备标记」核对并确认点位后再执行全层自检。`,{label:"前往核对点位 →",nav:"device_marking"}),C();return}const Ie=ie.filter(ke=>ke.connectivity!=="online"||!ke.hardwareBinding),he=ie.length-Ie.length,et=new Date,Ye=`${String(et.getHours()).padStart(2,"0")}:${String(et.getMinutes()).padStart(2,"0")}:${String(et.getSeconds()).padStart(2,"0")}`;if(yt={buildingId:X,floorId:j,ranAt:Ye,floorName:ne,total:ie.length,passed:he,failed:Ie.length,failedNames:Ie.map(ke=>`${ke.name}${ke.hardwareBinding?ke.connectivity==="unknown"?"（待入网）":"（离线）":"（未绑定/待入网）"}`)},Ie.length>0)We(`${ne} 全层批量自检完成：${he}/${ie.length} 台通过，${Ie.length} 台异常（${yt.failedNames.join("、")}）。`);else{if(e.recordFloorFttPass){const ke=await e.recordFloorFttPass(j,ie.length).catch(()=>null);ke&&(z[j]=ke)}ct(_?`${ne} 演示全层自检通过（${he}/${ie.length}），已签发当前配置基线自检凭证。`:`${ne} 全层批量自检全部通过（${he}/${ie.length}），设备已自动安全复位。`)}C()}function Ws(){const j=x.filter(na),_=[],ne=j.filter(d=>d.connectivity==="offline"),ie=j.filter(d=>d.connectivity==="unknown"||!d.hardwareBinding&&d.connectivity!=="offline"),Ie=j.filter(d=>d.connectivity==="online"),he=j.filter(d=>!d.planPoint),et=j.filter(d=>Q[d.id]?.proxy).length,Ye=j.filter(d=>Q[d.id]?.relay).length,ke=j.length?Ye/j.length:0;j.length===0?_.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ne.length>0&&ne.forEach(d=>_.push({level:"fail",title:`无线节点不可达：${d.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:d.id})),ie.length>0&&_.push({level:"warn",title:`尚有 ${ie.length} 台无线节点待绑定入网`,detail:`${ie.map(d=>d.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:ie[0]?.id}),ne.length===0&&ie.length===0&&Ie.length>0&&_.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ie.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&et<1?_.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):et>0&&_.push({level:"ok",title:`代理节点配置合理（${et} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),ke>.25&&j.length>=4&&_.push({level:"warn",title:`中继比例偏高（${Math.round(ke*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),he.length>0&&_.push({level:"warn",title:`尚有 ${he.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),at=_;const r=_.filter(d=>d.level!=="ok").length;ct(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${Ie.length} 台，待处理 ${r} 项）。`),C()}function Gs(){const j=he=>`"${String(he).replaceAll('"','""')}"`;if($==="acceptance"){const he=En(),et=l.buildings.find(b=>b.id===X),Ye=X?jt(X):[],ke=[`[楼层部署门控汇总 - ${et?.name??"当前楼宇"}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ye.map(b=>{const A=Za(he,b.id),M=Bs(he,b.id,A);return[b.name,A.deferred?"本期不纳入（暂缓）":"纳入本期",A.planAlert?"换图待核对":A.hasPlan?`已就绪(v${b.plan?.planVersion??1})`:"待传底图",`${A.placedCount}/${A.deviceCount}`,`${A.boundVerifiedCount}/${A.deviceCount}`,`${A.onlineCount}/${A.deviceCount}`,A.deferred?"本期不纳入":A.deviceCount===0?"未部署":A.syncDirty?"待同步":"已同步",A.deferred?"不适用":A.deviceCount===0?"未部署":A.fttRecord?"已通过":"未自检",M.label,M.currentVersionTag||"—",A.blockers.join(" / ")||"无"].map(j).join(",")}),"","[整栋设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ye.flatMap(b=>(I.get(b.id)??[]).map(A=>[b.name,A.name,A.category,$n(A.logicalZoneId),A.planPoint?`${Math.round(A.planPoint.x*100)}%/${Math.round(A.planPoint.y*100)}%`:"未标记",A.hardwareBinding?`${A.hardwareBinding.protocol} ${A.hardwareBinding.networkAddress}`:"未绑定",A.physicalInstalled?"已复核":"待复核",A.connectivity==="online"?"在线":A.connectivity==="unknown"?"待入网":"离线"].map(j).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ae.map(b=>{const A=vn(he,b),M=$e[b.id],Y=M?.signedOffBy?`签收:${M.signedOffBy}`:M?.rejectedBy?`退回:${M.rejectedBy}`:"—";return[b.versionTag,l.floors.find(Me=>Me.id===b.floorId)?.name??b.floorId,`${b.verifiedCount}/${b.deviceCount}`,A.actionLabel,A.validityLabel,A.latestEffectiveVersion,b.frozenBy,Y,b.frozenAt,b.note??""].map(j).join(",")})],r=new Blob([`\uFEFF${ke.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(r),f=document.createElement("a");f.href=d,f.download=`pacom-deployment-checklist-${et?.name??"building"}.csv`,f.click(),URL.revokeObjectURL(d);return}const _=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...x.map(he=>[l.floors.find(et=>et.id===he.floorId)?.name??he.floorId,he.name,he.category,$n(he.logicalZoneId),he.planPoint?`${Math.round(he.planPoint.x*100)}%/${Math.round(he.planPoint.y*100)}%`:"未标记",he.hardwareBinding?`${he.hardwareBinding.protocol} ${he.hardwareBinding.networkAddress}`:"未绑定",he.physicalInstalled?"已复核":"待复核",he.connectivity==="online"?"在线":he.connectivity==="unknown"?"待入网":"离线"].map(j).join(","))],ne=new Blob([`\uFEFF${_.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ie=URL.createObjectURL(ne),Ie=document.createElement("a");Ie.href=ie,Ie.download="pacom-device-list.csv",Ie.click(),URL.revokeObjectURL(ie)}async function Ks(j){const _=l.buildings.find(ie=>ie.id===j);if(!_||!e.upsertFloor)return 0;const ne=hn(_,jt(_.id));for(const ie of ne)await e.upsertFloor({buildingId:_.id,kind:ie.kind,level:ie.level,name:ie.name});return ne.length}function Ys(j,_){const ne=ke=>`"${String(ke).replaceAll('"','""')}"`,ie=vn(En(),j,_),Ie=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,ie.actionLabel,ie.validityLabel,ie.latestEffectiveVersion,_.floorName,_.planVersion>0?`v${_.planVersion}`:"无底图",`v${_.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,_.signedOffBy??"—",_.signedOffAt??"—",_.rejectedBy??"—",_.rejectReason??"—",_.signOffNote??j.note??""].map(ne).join(","),"","[逐设备核验快照]",..._.snapshotSource==="legacy_missing"?[ne("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),..._.devices.map(ke=>[ke.name,ke.category,ke.zoneLabel,ke.placed&&ke.planX!==void 0&&ke.planY!==void 0?`${Math.round(ke.planX*100)}%/${Math.round(ke.planY*100)}%`:ke.placed?"已标记":"未标记",ke.gatewayName??"—",ke.bound?`${(ke.protocol??"").toUpperCase()} ${ke.address??""}`:"未绑定",ke.portOrChannel??"—",ke.paramsSummary??"默认参数",ke.physicalInstalled?"已复核":"待复核",ke.connectivity==="online"?"在线":ke.connectivity==="unknown"?"待入网":"离线"].map(ne).join(","))]],he=new Blob([`\uFEFF${Ie.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),et=URL.createObjectURL(he),Ye=document.createElement("a");Ye.href=et,Ye.download=`pacom-snapshot-${j.versionTag}.csv`,Ye.click(),URL.revokeObjectURL(et)}function Js(){const j=H.some(ne=>ne.status!=="connected"),_=(ne,ie,Ie,he,et)=>`
      <button type="button" class="pacom-unified-item" aria-current="${$===ne}" data-dep-nav="${ne}">
        ${me(ie,16)}
        <span>${Ie}</span>
        ${he?`<span class="dep-nav-meta"><span class="dep-nav-pip dep-nav-pip--${he}" title="${o(et??"")}" aria-hidden="true"></span></span>`:""}
      </button>`;return`
      <aside class="pacom-unified-rail" aria-label="系统部署菜单">
        <div class="pacom-unified-group">
          <div class="pacom-unified-group-title">空间建档</div>
          ${_("project_config","layers","项目配置")}
        </div>
        <div class="pacom-unified-group">
          <div class="pacom-unified-group-title">设备部署</div>
          ${_("device_marking","map-pin","设备标记")}
          ${_("device_list","list","设备列表")}
          ${_("device_groups","folder-kanban","设备分组")}
          ${_("device_network","waypoints","设备网络",J.dirty?"warn":void 0,"当前层有未同步至边缘网关的配置变更")}
        </div>
        <div class="pacom-unified-group">
          <div class="pacom-unified-group-title">接入与验收</div>
          ${_("connections","plug","系统接入",j?"crit":void 0,"当前项目存在通信降级或断开通道")}
          ${_("acceptance","clipboard-check","交付验收")}
        </div>
      </aside>
    `}function Vn(j){if(l.projects.length===0)return"";if($==="project_config"){if(h!=="overview")return"";const ie=Kt(j,n.spatial,"待后端空间建档接口对接"),Ie=l.buildings.some(he=>he.projectId===V);return`
        <button type="button" class="pacom-btn" data-open-new-proj="1" ${ie}>+ 新建项目</button>
        ${Ie?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${Kt(j,n.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if($==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Kt(j,n.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if($==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出 CSV</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||x.length===0?`disabled title="${j?"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Kt(j,n.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if($==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Kt(j,n.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if($==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Kt(j,n.edgeSync,"待后端边缘同步接口对接")}>${J.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if($==="connections"){const ie=Kt(j,n.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${$t}" aria-label="更多操作" title="更多操作">${me("more-horizontal",16)}</button>
          ${$t?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${ie}>
                     ${me("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Kt(j,n.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}const ne=(X?jt(X):[]).reduce((ie,Ie)=>ie+(I.get(Ie.id)?.length??0),0);return`
      <button type="button" class="pacom-btn" data-export-inv="1">导出部署清单</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-open-freeze-modal="1" ${!j||ne===0?`disabled title="${j?"本栋尚无已登记设备，请先前往设备标记":"当前角色为只读权限"}"`:""}>交付冻结</button>
    `}function Sn(j){return{floor:j,zones:l.zones.filter(_=>_.floorId===j.id),devices:x.filter(_=>_.floorId===j.id),canWrite:_=>!!e.upsertZone&&s.scope.canEditDeployment&&s.scope.allowedFloorIds.includes(j.id)&&(!s.scope.allowedZoneIds?.length||!!(_&&s.scope.allowedZoneIds.includes(_)))}}function Hn(j){Ee(),wt={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},C()}function Zn(j){return!!e.saveFloorManagementBoundary&&s.scope.canEditDeployment&&!s.scope.allowedZoneIds?.length&&s.scope.allowedFloorIds.includes(j)}function En(){return{session:s,canEdit:s.scope.canEditDeployment,isDemoMode:e.mode==="demo",caps:n,tree:l,activeNav:$,projectDrill:h,activeProjectId:V,activeBuildingId:X,activeFloorId:le,floorDevices:x,buildingDevicesByFloor:I,lightMarkers:N,meshRoles:Q,edgeSync:J,edgeSyncByFloor:ee,deviceParams:oe,groups:fe,floorDocs:se,connections:H,buildingDeliveries:ae,deliverySnapshotMetaMap:$e,floorCurrentSignatures:Ve,planChangeAlerts:ve,floorFttRecords:z,deferredFloorIds:ge,floorListFilter:ot,floorListSearch:Re,l2MoreOpen:te,batchAreaOpen:ye,batchAreaIncludeBelow:xe,batchAreaIncludeRoof:Je,floorDetailTab:ht,editingZoneId:Ge,canvasBrush:Pe,canvasSearch:xt,canvasNotice:tt,deviceFilter:Ct,hudPoolOpen:w,drawerOpen:q,drawerTab:ue,selectedId:pe,bindingDraft:Oe,editingDeviceMeta:ze,placingMode:De,zoom:Le,panX:_e,panY:Ne,listSearch:mt,listStatusFilter:Et,listCategoryFilter:Ma,topoMode:Wa,meshFindings:at,connViewMode:Te,connSearch:Mt,connStatusFilter:Wt,expandedConnId:sa,selectedTopoConnId:Ga,connMenuOpenId:Ft,copiedEndpointId:Gt,connMoreOpen:$t,acceptanceFilter:Oa,showEmptyBuildingMatrix:Pt,batchFttResult:yt,modalError:He,returnTrail:vt,showNewProjectModal:oa,projFormDraft:ba,newProjCoverDataUrl:ha,showEditProjectModal:ia,showNewBuildingModal:At,bldFormDraft:ya,newBldImageDataUrl:$a,editingBuildingId:ra,showNewFloorModal:wa,floorFormDraft:qa,showBatchModal:It,batchDropActive:D,pendingBatchUploads:U,copyZoneSourceFloorId:re,copyTargetFloorIds:be,showNewDevModal:Qe,groupModal:Ce,connModal:lt,connFormDraft:Xe,showFreezeModal:Be,freezeTargetFloorId:we,snapshotDetailModal:Fe,snapshotRejectOpen:Se,snapshotRejectReason:Ze,planSwapReviewFloorId:rt,confirmDialog:wt,lightboxPlan:ca,sortedBuildingFloors:jt,getZoneLabel:$n}}function C(){Zs(),i.close();const j=En(),{canEdit:_}=j,ne=s.scope.activeOverrides.find(r=>r.module==="deployment"&&r.status==="active"),ie=ne?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${ne.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(ne.approvedBy)} ｜ 到期自动收回：${o(ne.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(ne.reason)}</span>
          </div>
        </div>`:"",Ie=yo[$],he=$==="device_marking",et=$==="project_config"&&h!=="overview",Ye=!he&&$!=="device_list"&&$!=="project_config",ke=it?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(it)}</span>
           ${zt?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${zt.nav}">${o(zt.label)}</button>`:""}
         </div>`:"";if(t.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">系统部署</h1>
              ${fn({tree:l,session:s,scope:F,maxGranularity:Ie.granularity,isOpen:S,searchKeyword:g})}
            </div>
            <div class="pacom-header-meta">
              ${_?ne?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${Js()}
          ${he?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ie.title}</h2>
                        ${vt?`<button type="button" class="dep-return-pill" data-return-trail="1">${me("arrow-left",14)}<span>返回${o(vt.label)}</span></button>`:""}
                      </div>
                      <p class="pacom-unified-subtitle">${Ie.subtitle}</p>
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Vn(_)}
                    </div>
                  </div>
                  ${ie}
                  ${ke}
                  ${Do(j)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner ${Ye?"pacom-unified-inner--reading":""}">
                  ${et?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${$==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ie.title}</h2>
                              ${vt&&$==="device_list"?`<button type="button" class="dep-return-pill" data-return-trail="1">${me("arrow-left",14)}<span>返回${o(vt.label)}</span></button>`:""}
                            </div>
                            <p class="pacom-unified-subtitle">${Ie.subtitle}</p>
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Vn(_)}
                          </div>
                        </div>`}
                  ${ie}
                  ${je?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(je)}</span></div>`:""}
                  ${ke}
                  ${$==="project_config"?Oo(j,r=>c.render(r,Zn(r.id)),r=>m.render(Sn(r))):$==="device_list"?Lo(j):$==="device_groups"?_o(j):$==="device_network"?Mo(j):$==="connections"?xo(j):Fo(j)}
                </div>
              </div>`}
        </div>
      </div>
      ${jo(j)}
    `,Xs(),i.bind(t),T){const{selector:r,scrollTop:d}=T;T=void 0;const f=t.querySelector(".pacom-unified-main");f&&d!==void 0&&(f.scrollTop=d),(t.querySelector(r)??t.querySelector("[data-project-location-current]"))?.focus({preventScroll:d!==void 0})}}async function Qs(j){try{if(j.kind==="delete_project"){const _=l.projects.find(ne=>ne.id===j.projectId);await e.deleteProject?.(j.projectId),Ee(),h="overview",je=`已删除项目「${_?.name??j.projectId}」。`,await st()}else if(j.kind==="delete_building"){const _=l.buildings.find(ne=>ne.id===j.buildingId);await e.deleteBuilding?.(j.buildingId),Ee(),h="overview",je=`已删除楼宇「${_?.name??j.buildingId}」。`,await st()}else if(j.kind==="delete_floor"){const _=l.floors.find(ne=>ne.id===j.floorId);await e.deleteFloor?.(j.floorId),Ee(),h="building",je=`已删除楼层「${_?.name??j.floorId}」。`,await st()}else if(j.kind==="clear_floor_plan"){const _=l.floors.find(ne=>ne.id===j.floorId);_&&await e.upsertFloor?.({id:_.id,buildingId:_.buildingId,kind:_.kind,level:_.level,name:_.name,areaSqm:_.areaSqm,expectedPlanVersion:_.plan?.planVersion??0,planImageUrl:null}),Ee(),je=`已清空「${_?.name??""}」平面底图。`,await st()}else if(j.kind==="delete_zone"){const _=l.zones.find(ne=>ne.id===j.zoneId);await e.deleteZone?.(j.zoneId,j.revision),_&&m.removed(_.floorId,_.id),Ge===j.zoneId&&(Ge=null),T={selector:"[data-zone-choice]"},Ee(),je=`已删除功能区「${_?.name??""}」。`,await st()}else if(j.kind==="delete_doc"){const _=se.find(ne=>ne.id===j.docId);await e.deleteFloorDoc?.(j.docId),Ee(),je=`已移除工程资料「${_?.name??""}」。`,await Ke(),C()}else if(j.kind==="delete_device"){const _=x.find(ne=>ne.id===j.deviceId);await e.deleteDeploymentDevice?.(j.deviceId),pe===j.deviceId&&(pe=null,q=!1,ze=!1,Oe=null),Ee(),je=`已删除设备「${_?.name??""}」（关联分组与灯点已同步清理）。`,await Dt(),await Ke(),C()}else if(j.kind==="delete_group"){const _=fe.find(ne=>ne.id===j.groupId);await e.deleteDeviceGroup?.(j.groupId),Ee(),je=`已删除设备分组「${_?.name??""}」。`,await Ke(),C()}else if(j.kind==="delete_connection"){const _=H.find(ne=>ne.id===j.connectionId);await e.deleteConnection?.(j.connectionId),Ee(),je=`已删除接入通道「${_?.name??""}」。`,H=V?await e.listConnections(V).catch(()=>[]):[],C()}else j.kind==="restart_edge"&&(await e.restartEdgeService?.(j.projectId),Ee(),je="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",C())}catch(_){Ee(),We(_),C()}}function Xs(){if($==="project_config"&&h==="floor"){const r=l.floors.find(d=>d.id===le&&d.buildingId===X);r&&c.bind(t,r,Zn(r.id),async d=>{if(!e.saveFloorManagementBoundary||d.floorId!==le||$!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const f=await e.saveFloorManagementBoundary(d);return l={...l,floors:l.floors.map(b=>b.id===f.id?f:b)},$==="project_config"&&h==="floor"&&le===f.id&&C(),f}),r&&m.bind(t,Sn(r),{save:d=>{if(!e.upsertZone||$!=="project_config"||h!=="floor"||le!==d.floorId)throw new Error("请返回原楼层后保存功能区。");return e.upsertZone(d)},saved:d=>{l={...l,zones:l.zones.some(f=>f.id===d.id)?l.zones.map(f=>f.id===d.id?d:f):[...l.zones,d]},$==="project_config"&&h==="floor"&&le===d.floorId&&(ct(`已保存「${d.name}」的功能区轮廓。`),C(),t.querySelector("[data-zone-choice]")?.focus())},remove:Hn,reload:st})}gn(t,{onToggle:()=>{S=!S,C(),S&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:r=>{g=r,C();const d=t.querySelector("[data-global-space-search]");d&&(d.focus(),d.setSelectionRange(r.length,r.length))},onPick:async r=>{if(F=r,S=!1,je="",it="",r.level==="project")Sa(),V=r.projectId,$==="project_config"&&(h="overview",T={selector:"[data-project-config-heading]",scrollTop:O.get(V)}),X=l.buildings.find(f=>f.projectId===r.projectId)?.id??"",le="",H=await e.listConnections(V).catch(()=>[]),await Dt(),X&&(le=Ba(X)),da(),await Ke();else if(r.level==="building"){const d=l.buildings.find(f=>f.id===r.buildingId);d&&(V=d.projectId,X=d.id,pe=null,q=!1,De=!1,await Dt(),le=Ba(d.id),da(),await Ke())}else if(r.level==="floor"){const d=l.floors.find(f=>f.id===r.floorId)?.buildingId!==X;pa(r.floorId),d&&await Dt(),await Ke()}C()}}),t.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.depNav??"project_config";if(!(d==="project_config"&&$===d)){if(Sa(),$=d,q=!1,De=!1,$t=!1,Ft=null,te=!1,vt=null,je="",tt="",it="",zt=null,d==="project_config"){Pn(de),await st();return}d==="acceptance"&&await Dt(),da(),await Ke(),C()}})}),t.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!vt)return;const{nav:r,projectOrigin:d}=vt;if(vt=null,$=r,je="",tt="",it="",r==="project_config"){Pn(d),await st();return}r==="acceptance"&&await Dt(),await Ke(),C()}),t.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{tt="",C()}),t.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),te=!te,C()}),t.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{te=!1,ye=!ye,C()}),t.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(xe=r.checked),r.dataset.batchAreaOpt==="roof"&&(Je=r.checked),C()})}),t.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{ye=!1,C()}),t.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.applyBatchArea,b=Number(new FormData(d).get("batchStdArea")??0);if(!Number.isFinite(b)||b<=0)return;const A=jt(f).filter(M=>M.areaSqm?!1:M.kind==="above"?!0:M.kind==="below"?xe:M.kind==="roof"?Je:!1);if(A.length===0){We("当前勾选范围内没有空缺面积的楼层。"),C();return}try{for(const M of A)await e.upsertFloor?.({id:M.id,buildingId:M.buildingId,kind:M.kind,level:M.level,name:M.name,areaSqm:b});ye=!1,ct(`已为 ${A.length} 个楼层（${A.map(M=>M.name).slice(0,4).join("、")}${A.length>4?" 等":""}）批量填入面积 ${b} m²。`),await st()}catch(M){We(M),C()}}),t.querySelectorAll("[data-drill-building]").forEach(r=>{const d=async()=>{const f=r.dataset.drillBuilding;if(!f)return;const b=l.buildings.find(A=>A.id===f);b&&(Sa(),V=b.projectId,X=b.id,le="",pe=null,q=!1,De=!1,te=!1,ot="all",Re="",h="building",T={selector:"[data-project-location-current]",scrollTop:O.get(b.id)},await Dt(),le=Ba(b.id),da(),await Ke(),C())};r.addEventListener("click",f=>{const b=f.target?.closest("button, label, input");b&&b!==r||d()}),r.addEventListener("keydown",f=>{!(r instanceof HTMLButtonElement)&&(f.key==="Enter"||f.key===" ")&&f.target===r&&(f.preventDefault(),d())})}),t.querySelectorAll("[data-proj-drill]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.projDrill??"overview";T=d==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(le)}"]`,scrollTop:O.get(X)}:{selector:`[data-drill-building="${CSS.escape(X)}"]`,scrollTop:O.get(V)},h=d,Ge=null,te=!1,je="",it="",zt=null,C()})}),t.querySelector("[data-switch-drill-building]")?.addEventListener("change",async r=>{const d=r.currentTarget.value,f=l.buildings.find(b=>b.id===d);!d||!f||(Sa(),V=f.projectId,X=f.id,le="",pe=null,q=!1,De=!1,te=!1,ot="all",Re="",T={selector:"[data-switch-drill-building]",scrollTop:O.get(f.id)},await Dt(),le=Ba(f.id),da(),await Ke(),C())});const j=async r=>{l.floors.some(d=>d.id===r&&d.buildingId===X)&&(Sa(),pa(r),h="floor",T={selector:"[data-switch-drill-floor]"},await Ke(),C())};t.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",d=>{if(d.target?.closest("button, label, input, [data-stop-row]"))return;const f=r.dataset.drillFloor;f&&j(f)})}),t.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const f=r.dataset.drillFloorBtn;f&&j(f)})}),t.querySelector("[data-switch-drill-floor]")?.addEventListener("change",r=>{const d=r.currentTarget.value;d&&j(d)}),t.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{ot=r.dataset.floorListFilter??"all",C()})}),t.querySelector("[data-floor-list-search]")?.addEventListener("input",r=>{Re=r.currentTarget.value,C();const d=t.querySelector("[data-floor-list-search]");d&&(d.focus(),d.setSelectionRange(Re.length,Re.length))}),t.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{ht=r.dataset.floorDetailTab??"zones",C()})}),t.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async d=>{d.stopPropagation();const f=r.dataset.jumpFloorMarking,b=l.floors.find(A=>A.id===f&&A.buildingId===X);b&&(vt={nav:"project_config",label:`${b.name} 配置`,projectOrigin:{level:"floor",projectId:V,buildingId:X,floorId:b.id}},pa(b.id),$="device_marking",await Ke(),C())})}),t.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const d=r.currentTarget.dataset.jumpFloorConfig;d&&pa(d),$="project_config",h=d?"floor":"overview",vt=null,await Ke(),C()}),t.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{Ot&&At||(Ee(),C())})}),t.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",d=>{d.target===r&&!(Ot&&At)&&(Ee(),C())})}),t.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{wt&&Qs(wt.action)}),t.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{Ee(),oa=!0,C()})}),t.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Ee(),ia=!0,C()}),t.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{Ee(),At=!0,C()})}),t.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation(),te=!1,Ee(),ra=r.dataset.editBuilding??null,C()})}),t.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Ee(),wa=!0,C()}),t.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Ee(),It=!0,C()}),t.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{Ee(),Qe=!0,C()})}),t.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Ee(),Ce={mode:"create",track:"mesh_auto",draftName:"",draftType:qn.mesh_auto[0],draftMemberIds:[]},C()}),t.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const d=fe.find(f=>f.id===r.dataset.editGroup);d&&(Ee(),Ce={mode:"edit",groupId:d.id,track:d.track,draftName:d.name,draftType:d.groupType,draftMemberIds:[...d.deviceIds]},C())})}),t.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Ce&&(Ce.draftName=r.currentTarget.value)}),t.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Ce&&(Ce.draftType=r.currentTarget.value)}),t.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Ce)return;const d=new Set(Ce.draftMemberIds);r.checked?d.add(r.value):d.delete(r.value),Ce.draftMemberIds=Array.from(d),He="",C()})}),t.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Ce)return;const d=r.currentTarget.value??"mesh_auto",f=qn[d],b=f.includes(Ce.draftType)?Ce.draftType:f[0],A=new Set((d==="mesh_auto"?x.filter(na):x).map(M=>M.id));Ce={...Ce,track:d,draftType:b,draftMemberIds:Ce.draftMemberIds.filter(M=>A.has(M))},C()}),t.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Ee(),$t=!1,Ft=null,lt={mode:"create",fromProjectLevel:!0},C()}),t.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.editConn;d&&(Ee(),Ft=null,lt={mode:"edit",connectionId:d},C())})}),t.querySelector("[data-open-freeze-modal]")?.addEventListener("click",()=>{Ee();const r=X?jt(X):[];we=r.find(f=>(I.get(f.id)?.length??0)>0)?.id??le??r[0]?.id??"",Be=!0,C()}),t.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.openFreezeFloor??"";Ee(),we=d||le,Be=!0,C()})}),t.querySelector("[data-freeze-floor-select]")?.addEventListener("change",r=>{we=r.currentTarget.value,C()}),t.querySelector("[data-stage-new-proj-cover]")?.addEventListener("change",async r=>{const d=r.currentTarget.files?.[0];if(d)try{ha=await ka(d,1400,.82),C()}catch(f){He=St(f),C()}}),t.querySelector("[data-stage-new-bld-img]")?.addEventListener("change",async r=>{const d=r.currentTarget,f=d.files?.[0],b=d.form;if(!(!f||!b||la||Ot)){la=!0,d.disabled=!0;try{const A=await ka(f,1200,.84);b.isConnected&&($a=A)}catch(A){b.isConnected&&(He=St(A))}finally{la=!1,b.isConnected&&(ya=gs(b),C())}}}),t.querySelector("[data-create-project]")?.addEventListener("submit",async r=>{r.preventDefault();const d=new FormData(r.currentTarget),f=String(d.get("pName")??"").trim(),b=String(d.get("pCity")??"").trim(),A=String(d.get("pAddr")??"").trim(),M=String(d.get("pLng")??"").trim(),Y=String(d.get("pLat")??"").trim();if(ba={name:f,city:b,address:A,lng:M,lat:Y},!f)return;let Me;if(!!M!=!!Y){He="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",C(),t.querySelector('[data-create-project] input[name="pLat"]')?.focus();return}if(M&&Y){const qe=Number(M),Ue=Number(Y);if(!Number.isFinite(qe)||!Number.isFinite(Ue)||qe<-180||qe>180||Ue<-90||Ue>90){He="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",C(),t.querySelector('[data-create-project] input[name="pLng"]')?.focus();return}Me={lng:qe,lat:Ue,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{const qe=await e.createProject?.({name:f,city:b,address:A,location:Me,imageUrl:ha??void 0});Ee(),$="project_config",h="overview",qe&&(V=qe.id,X="",le="",F=Zt({level:"project",projectId:qe.id})),je=`已创建项目「${f}」。`,T={selector:"[data-open-new-bld]"},await st()}catch(qe){He=St(qe),C()}}),t.querySelector("[data-save-project]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.saveProject??V,b=new FormData(d),A=String(b.get("pName")??"").trim(),M=String(b.get("pCity")??"").trim(),Y=String(b.get("pAddr")??"").trim(),Me=String(b.get("pLng")??"").trim(),qe=String(b.get("pLat")??"").trim();ba={name:A,city:M,address:Y,lng:Me,lat:qe};let Ue;if(!!Me!=!!qe){He="经度和纬度需同时填写或同时留空，不可仅填写单边坐标。",C(),t.querySelector('[data-save-project] input[name="pLat"]')?.focus();return}if(Me&&qe){const gt=Number(Me),pt=Number(qe);if(!Number.isFinite(gt)||!Number.isFinite(pt)||gt<-180||gt>180||pt<-90||pt>90){He="经纬度格式无效：经度需在 -180 至 180 之间，纬度需在 -90 至 90 之间。",C(),t.querySelector('[data-save-project] input[name="pLng"]')?.focus();return}Ue={lng:gt,lat:pt,crs:"GCJ02",confirmed:!0,confirmedAt:new Date().toISOString()}}try{await e.updateProject?.(f,{name:A,city:M,address:Y,location:Ue}),Ee(),je=`已保存项目「${A||"当前项目"}」信息。`,await st()}catch(gt){He=St(gt),C()}}),t.querySelector("[data-upload-proj]")?.addEventListener("change",async r=>{const d=r.currentTarget,f=d.dataset.uploadProj,b=d.files?.[0];if(!(!f||!b))try{const A=await ka(b,1400,.82);await e.updateProject?.(f,{imageUrl:A}),je=`已更新项目封面图（${b.name}）。`,await st()}catch(A){He=St(A),C()}}),t.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.deleteProj,f=l.projects.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`删除项目「${f.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:d}},C())});const _=t.querySelector("[data-create-bld]");_&&Co(_),_?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.createBld;if(Ot||la||!f||f!==V||!s.scope.canEditDeployment||!e.createBuildingWithFloors||!d.reportValidity())return;const b=gs(d),A=yn(b);if(!b.name||!b.floorMode||!A.ok)return;ya=b,Ta??=crypto.randomUUID(),Ot=!0,d.setAttribute("aria-busy","true");const M=d.querySelector('button[type="submit"]');M&&(M.disabled=!0);let Y;try{Y=await e.createBuildingWithFloors({requestId:Ta,projectId:f,name:b.name,managedFloorMode:b.floorMode,aboveFloors:A.aboveFloors,belowFloors:A.belowFloors,hasRoof:A.hasRoof,areaSqm:b.area?Number(b.area):null,imageUrl:$a??void 0,floors:A.floors.map(qe=>({...qe,areaSqm:qe.kind==="above"&&b.stdFloorArea?Number(b.stdFloorArea):null}))})}catch(qe){He=St(qe),C();return}finally{Ot=!1}Ee(),Sa(),X=Y.building.id;const Me=Y.floors.length===1?Y.floors[0]:void 0;le=Me?.id??"",h=Me?"floor":"building",ht="zones",ot="all",Re="",je=Me?`已创建「${Y.building.name}」，请上传 ${Me.name} 底图。`:`已创建「${Y.building.name}」及 ${Y.floors.length} 个楼层。`,T={selector:"[data-project-location-current]"};try{await st()}catch{it="楼宇已保存。页面加载失败，请刷新后继续配置。",C()}}),t.querySelector("[data-save-building]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.saveBuilding,b=l.buildings.find(pt=>pt.id===f);if(!b)return;const A=new FormData(d),M=String(A.get("bName")??"").trim()||b.name,Y=String(A.get("bArea")??"").trim(),Me=b.managedFloorMode==="selected",qe=Me?b.aboveFloors:Number(A.get("bAbove")??b.aboveFloors),Ue=Me?b.belowFloors:Number(A.get("bBelow")??b.belowFloors),gt=Me?b.hasRoof:A.has("bRoof");try{await e.upsertBuilding?.({id:f,projectId:b.projectId,name:M,aboveFloors:qe,belowFloors:Ue,hasRoof:gt,areaSqm:Y?Number(Y):null}),Ee(),je=`已保存楼宇「${M}」参数。`,await st()}catch(pt){We(pt),C()}}),t.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.deleteBuilding,f=l.buildings.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`删除楼宇「${f.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:d}},C())}),t.querySelector("[data-upload-bld]")?.addEventListener("change",async r=>{const d=r.currentTarget,f=d.dataset.uploadBld,b=d.files?.[0],A=l.buildings.find(M=>M.id===f);if(!(!f||!b||!A))try{const M=await ka(b,1200,.84);await e.upsertBuilding?.({id:A.id,projectId:A.projectId,name:A.name,aboveFloors:A.aboveFloors,belowFloors:A.belowFloors,hasRoof:A.hasRoof,areaSqm:A.areaSqm,imageUrl:M}),je=`已更新「${A.name}」外观图（${b.name}）。`,await st()}catch(M){He=St(M),C()}}),t.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async d=>{d.stopPropagation(),te=!1;const f=r.dataset.fillMissingFloors;if(f)try{const b=await Ks(f);ct(b>0?`已自动补齐 ${b} 个楼层。`:"当前楼宇楼层已完整。"),await st()}catch(b){We(b),C()}})}),t.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.createFloor,b=new FormData(d),A=String(b.get("fName")??"").trim().toUpperCase(),M=String(b.get("fArea")??"").trim();if(qa={name:A,area:M},!A)return;const Y=Yt(A)??A;if(jt(f).some(pt=>(Yt(pt.name)??pt.name.toUpperCase())===Y)){He=`楼层「${A}」已存在，请使用其他名称。`,C(),t.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const qe=en(A),Ue=qe>=999?"roof":qe<0?"below":"above",gt=qe>=999?99:qe||1;try{const pt=await e.upsertFloor?.({buildingId:f,kind:Ue,level:gt,name:A,areaSqm:M?Number(M):null});Ee(),pt&&(le=pt.id),je=`已新增楼层「${A}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await st()}catch(pt){He=St(pt),C()}}),t.querySelector("[data-save-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.saveFloor,b=l.floors.find(Bt=>Bt.id===f);if(!b)return;const A=new FormData(d),M=String(A.get("fName")??"").trim()||b.name,Y=String(A.get("fArea")??"").trim(),Me=Yt(M)??M.toUpperCase();if(jt(b.buildingId).some(Bt=>Bt.id!==b.id&&(Yt(Bt.name)??Bt.name.toUpperCase())===Me)){it=`楼层「${M}」已存在，请避免重复命名。`,C();return}const Ue=en(M),gt=Ue>=999?"roof":Ue<0?"below":"above",pt=Ue>=999?99:Ue||b.level;try{await e.upsertFloor?.({id:b.id,buildingId:b.buildingId,kind:gt,level:pt,name:M,areaSqm:Y?Number(Y):null}),je=`已保存楼层「${M}」属性。`,await st()}catch(Bt){We(Bt),C()}}),t.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.deleteFloor,f=l.floors.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`删除楼层「${f.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:d}},C())});async function ne(r,d){const f=l.floors.find(b=>b.id===r);if(f)try{const b=await ka(d,1800,.84);await e.upsertFloor?.({id:f.id,buildingId:f.buildingId,kind:f.kind,level:f.level,name:f.name,areaSqm:f.areaSqm,expectedPlanVersion:f.plan?.planVersion??0,planImageUrl:b}),yt?.floorId===f.id&&(yt=null),ct(`已更新「${f.name}」平面底图（${d.name}）。`),await st()}catch(b){We(b),C()}}t.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const d=r.dataset.uploadFloor,f=r.files?.[0];d&&f&&ne(d,f)})});const ie=t.querySelector("[data-single-floor-drop]");ie&&s.scope.canEditDeployment&&n.spatial&&(ie.addEventListener("dragover",r=>{r.preventDefault(),ie.classList.add("is-drop-active")}),ie.addEventListener("dragleave",()=>{ie.classList.remove("is-drop-active")}),ie.addEventListener("drop",r=>{r.preventDefault(),ie.classList.remove("is-drop-active");const d=ie.dataset.singleFloorDrop,f=Array.from(r.dataTransfer?.files??[]).find(b=>b.type.startsWith("image/"));d&&f&&ne(d,f)})),t.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.clearFloorPlan,f=l.floors.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`清空「${f.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:d}},C())}),t.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const f=r.dataset.lbTitle??"平面底图预览",b=r.dataset.lbSrc??"";b&&(ca={title:f,imageUrl:b},C())})}),t.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{ca=null,C()}),t.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(ca=null,C())});function Ie(r,d){if(!r||d.length===0)return;const f=jt(r),b=new Map;f.forEach(A=>b.set(Yt(A.name)??A.name.toUpperCase(),A)),U=d.map((A,M)=>{const Y=Yt(A.name),Me=Y?b.get(Y):void 0;return{id:`bu-${Date.now().toString(36)}-${M}`,file:A,matchedFloorId:Me?.id??null}}),It=!0,C()}t.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const d=r.currentTarget;Ie(d.dataset.batchUploadFloors??"",Array.from(d.files??[]))});const he=t.querySelector("[data-batch-dropzone]");he&&s.scope.canEditDeployment&&n.spatial&&(he.addEventListener("dragover",r=>{r.preventDefault(),D||(D=!0,he.style.borderColor="var(--pacom-accent-solid)",he.style.background="var(--pacom-accent-soft)")}),he.addEventListener("dragleave",()=>{D=!1,he.style.borderColor="",he.style.background=""}),he.addEventListener("drop",r=>{r.preventDefault(),D=!1;const d=Array.from(r.dataTransfer?.files??[]).filter(f=>f.type.startsWith("image/"));Ie(he.dataset.batchDropzone??"",d)})),t.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const d=U.find(f=>f.id===r.dataset.batchOverrideFloor);d&&(d.matchedFloorId=r.value||null,C())})}),t.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{U=[],C()}),t.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{const r=U.filter(b=>b.matchedFloorId),d=U.length-r.length;if(r.length===0)return;const f=new Set;for(const b of r){if(f.has(b.matchedFloorId)){He="存在多张图片指向同一目标楼层，请调整目标楼层后再导入。",C();return}f.add(b.matchedFloorId)}try{let b=0;for(const A of r){const M=l.floors.find(Me=>Me.id===A.matchedFloorId);if(!M)continue;const Y=await ka(A.file,1800,.84);await e.upsertFloor?.({id:M.id,buildingId:M.buildingId,kind:M.kind,level:M.level,name:M.name,areaSqm:M.areaSqm,expectedPlanVersion:M.plan?.planVersion??0,planImageUrl:Y}),yt?.floorId===M.id&&(yt=null),b+=1}U=[],Ee(),je=`已批量导入 ${b} 个唯一楼层平面底图${d>0?`（跳过 ${d} 张未分配文件）`:""}。`,await st()}catch(b){He=St(b),C()}}),t.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const d=Os.find(b=>b.key===r.dataset.applyZoneTpl),f=l.floors.find(b=>b.id===r.dataset.tplFloor);if(!(!d||!f))try{for(const b of d.items)await e.upsertZone?.({floorId:f.id,name:`${f.name} ${b.suffix}`,category:b.category});je=`已按「${d.label}」模板为 ${f.name} 创建 ${d.items.length} 个功能区。`,await st()}catch(b){We(b),C()}})}),t.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const d=r.currentTarget,f=d.dataset.attachDoc,b=d.files?.[0],A=l.floors.find(Y=>Y.id===f);if(!f||!b||!A||!e.attachFloorDoc)return;const M=b.size>=1024*1024?`${(b.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(b.size/1024))} KB`;try{const Y=b.size<=4194304?await qs(b).catch(()=>{}):void 0;await e.attachFloorDoc({floorId:f,name:b.name,category:So(b.name),boundScope:`${A.name} ｜ 工程资料`,updatedAt:new Date().toISOString().slice(0,10),size:M,fileUrl:Y,mimeType:b.type||void 0}),je=`已为 ${A.name} 关联文档「${b.name}」。`,await Ke(),C()}catch(Y){We(Y),C()}}),t.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const d=r.dataset.docCategory;if(!(!d||!e.updateFloorDocCategory))try{await e.updateFloorDocCategory(d,r.value),je=`已更新资料分类为「${r.value}」。`,await Ke(),C()}catch(f){We(f),C()}})}),t.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delDoc,f=se.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`移除工程资料「${f.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:d}},C())})}),t.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",()=>{const d=se.find(f=>f.id===r.dataset.previewDoc);if(d){if(d.fileUrl&&(d.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(d.name))){ca={title:d.name,imageUrl:d.fileUrl},C();return}if(d.fileUrl){const f=document.createElement("a");f.href=d.fileUrl,f.download=d.name,f.target="_blank",f.rel="noopener noreferrer",f.click(),je=`已打开 / 下载工程附件「${d.name}」。`,C();return}je=`「${d.name}」（${d.category} ｜ ${d.size} ｜ 更新于 ${d.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,C()}})}),t.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget.dataset.addZone,f=new FormData(r.currentTarget),b=String(f.get("zoneName")??"").trim(),A=String(f.get("zoneCat")??"office");if(b)try{await e.upsertZone?.({floorId:d,name:b,category:A}),je=`已添加功能区「${b}」。`,await st()}catch(M){We(M),C()}}),t.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const d=l.floors.find(b=>b.id===le),f=l.zones.find(b=>b.id===r.dataset.zoneListDraw&&b.floorId===le);!d||!f||!Sn(d).canWrite(f.id)||(m.open(d,f),C(),t.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),t.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{Ge=r.dataset.editZone??null,C()})}),t.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Ge=null,C()}),t.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=new FormData(d),b=String(f.get("zName")??"").trim(),A=String(f.get("zCat")??"office");if(b)try{await e.upsertZone?.({id:d.dataset.saveEditZone,floorId:d.dataset.zoneFloor,name:b,category:A,expectedRevision:l.zones.find(M=>M.id===d.dataset.saveEditZone)?.revision??0}),Ge=null,je=`已更新功能区「${b}」。`,await st()}catch(M){We(M),C()}}),t.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delZone,f=l.zones.find(b=>b.id===d);f&&Hn(f)})}),t.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.openCopyZones??null;Ee(),re=d,be=new Set,C()})}),t.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.copyPreset,f=jt(X).filter(b=>b.id!==re);d==="empty"?be=new Set(f.filter(b=>b.kind==="above"&&l.zones.filter(A=>A.floorId===b.id).length===0).map(b=>b.id)):d==="above"?be=new Set(f.filter(b=>b.kind==="above").map(b=>b.id)):be.clear(),C()})}),t.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const d=r.dataset.copyTargetFloor;d&&(r.checked?be.add(d):be.delete(d),C())})}),t.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const d=r.currentTarget.dataset.confirmCopyZones,f=Array.from(be);if(!(!d||f.length===0))try{const b=await e.copyZonesToFloors?.(d,f)??0;Ee(),be.clear(),je=`已将当前层功能区复用至 ${f.length} 个目标楼层（共新增 ${b} 个功能区）。`,await st()}catch(b){We(b),C()}}),t.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.scrubberFloor;d&&(pa(d),await Ke(),C())})});const et=t.querySelector("[data-dep-canvas-search]");et?.addEventListener("focus",()=>{w||(w=!0,C(),t.querySelector("[data-dep-canvas-search]")?.focus())}),et?.addEventListener("input",r=>{xt=r.currentTarget.value,w=!0,C();const d=t.querySelector("[data-dep-canvas-search]");d&&(d.focus(),d.setSelectionRange(xt.length,xt.length))}),t.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{w=!w,C()}),t.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{w=!1,C()}),t.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{Ct=r.dataset.devFilter??"all",C()})}),t.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{Pe=r.dataset.brush??"device",C()})}),t.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.depZoom;d==="in"?Le=Math.min(2.6,Number((Le+.2).toFixed(2))):d==="out"?Le=Math.max(.6,Number((Le-.2).toFixed(2))):(Le=1,_e=0,Ne=0),Ka()})});const Ye=t.querySelector('[data-role="dep-stage"]'),ke=t.querySelector('[data-role="deploy-plan"] .pacom-plan-img');if(Ye&&ke){const r=()=>{const d=ke.naturalWidth,f=ke.naturalHeight;if(!d||!f)return;const b=Ye.clientWidth-140,A=Ye.clientHeight-160;if(b>320&&A>220&&d<640){const M=Math.min(b/d,A/f,2.2);M>1.05&&(ke.style.width=`${Math.round(d*M)}px`,ke.style.height="auto")}};ke.complete?r():ke.addEventListener("load",r,{once:!0})}if(Ye&&!De){let r=!1,d=0,f=0,b=0,A=0;Ye.addEventListener("pointerdown",Y=>{Y.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,d=Y.clientX,f=Y.clientY,b=_e,A=Ne,Ye.classList.add("is-panning"),Ye.setPointerCapture?.(Y.pointerId))}),Ye.addEventListener("pointermove",Y=>{r&&(_e=b+(Y.clientX-d),Ne=A+(Y.clientY-f),Ka())});const M=()=>{r&&(r=!1,Ye.classList.remove("is-panning"))};Ye.addEventListener("pointerup",M),Ye.addEventListener("pointercancel",M),Ye.addEventListener("wheel",Y=>{Y.preventDefault();const Me=Y.deltaY<0?.12:-.12;Le=Math.max(.6,Math.min(2.6,Number((Le+Me).toFixed(2)))),Ka()},{passive:!1}),Ye.addEventListener("dblclick",Y=>{Y.target?.closest("button")||(Le=1,_e=0,Ne=0,Ka())})}t.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",d=>{if(d.button!==0||De||Pe!=="device"||!s.scope.canEditDeployment)return;const f=t.querySelector('[data-role="deploy-plan"]');if(!f)return;const b=r.dataset.dragPin,A=r.style.left,M=r.style.top,Y=d.clientX,Me=d.clientY;let qe=!1,Ue=.5,gt=.5;const pt=Lt=>{const ua=Math.hypot(Lt.clientX-Y,Lt.clientY-Me);if(!qe&&ua<5)return;qe=!0,r.classList.add("is-dragging");const Ea=f.getBoundingClientRect();Ue=Math.max(.02,Math.min(.98,(Lt.clientX-Ea.left)/Ea.width)),gt=Math.max(.02,Math.min(.98,(Lt.clientY-Ea.top)/Ea.height)),r.style.left=`${(Ue*100).toFixed(2)}%`,r.style.top=`${(gt*100).toFixed(2)}%`},Bt=()=>{window.removeEventListener("pointermove",pt),window.removeEventListener("pointerup",Gn),window.removeEventListener("pointercancel",Wn),r.classList.remove("is-dragging")},Wn=()=>{Bt(),r.style.left=A,r.style.top=M},Gn=async()=>{if(Bt(),!qe)return;Z=!0,window.setTimeout(()=>{Z=!1},120);const Lt=x.find(ua=>ua.id===b);if(Lt){if(Lt.planPoint&&Math.abs(Lt.planPoint.x-Ue)<.001&&Math.abs(Lt.planPoint.y-gt)<.001){r.style.left=A,r.style.top=M;return}try{const ua=l.floors.find(Ea=>Ea.id===le)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:Lt.id,floorId:le,planVersion:ua,x:Ue,y:gt,expectedVersion:Lt.version}),ct(`已拖拽微调「${Lt.name}」坐标（硬件绑定与物理复核保持不变）。`),await Ke(),C()}catch(ua){r.style.left=A,r.style.top=M,We(ua),C()}}};window.addEventListener("pointermove",pt),window.addEventListener("pointerup",Gn),window.addEventListener("pointercancel",Wn)})}),t.querySelector("[data-list-search]")?.addEventListener("input",r=>{mt=r.currentTarget.value,C();const d=t.querySelector("[data-list-search]");d&&(d.focus(),d.setSelectionRange(mt.length,mt.length))}),t.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Et=r.currentTarget.value??"all",C()}),t.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{Ma=r.currentTarget.value??"all",C()}),t.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{mt="",Et="all",Ma="all",C()}),t.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",()=>void st())}),t.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.createDeploymentDevice)return;const d=new FormData(r.currentTarget),f=String(d.get("devName")??"").trim(),b=String(d.get("devPreset")??"sensor"),A=String(d.get("devZone")??"")||null,M=On.find(Y=>Y.key===b)??On[0];if(!(!f||!le))try{const Y=await e.createDeploymentDevice({projectId:V,buildingId:X,floorId:le,logicalZoneId:A,name:f,category:M.category,defaultProxy:M.defaultProxy,defaultRelay:M.defaultRelay});Ee(),pe=Y.id,q=!0,ue="binding",ze=!1;const Me=!!l.floors.find(qe=>qe.id===le)?.plan;De=$==="device_marking"&&Me,!Me&&$==="device_marking"&&(w=!0),ct(De?`已新增「${f}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${f}」（待入网 ｜ 未标记，${M.hint}）。`),await Ke(),Tt(x.find(qe=>qe.id===Y.id)),C()}catch(Y){He=St(Y),C()}}),t.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",d=>{if(d.stopPropagation(),Z)return;pe=r.dataset.pickDev??null,q=!0,ue="binding",ze=!1;const f=x.find(b=>b.id===pe);Tt(f),C()})}),t.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",d=>{if(d.target?.closest("button"))return;pe=r.dataset.openDevDrawer??null,q=!0,ue="binding",ze=!1;const f=x.find(b=>b.id===pe);Tt(f),C()})}),t.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation(),pe=r.dataset.openDevParams??null,q=!0,ue="params",ze=!1;const f=x.find(b=>b.id===pe);Tt(f),C()})}),t.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async d=>{d.stopPropagation();const f=x.find(b=>b.id===r.dataset.quickVerifyDev);if(!(!f||!f.hardwareBinding))try{await e.updateDeviceHardwareBinding({deviceId:f.id,gatewayId:f.hardwareBinding.gatewayId,protocol:f.hardwareBinding.protocol,networkAddress:f.hardwareBinding.networkAddress,portOrChannel:f.hardwareBinding.portOrChannel,physicalInstalled:!0,expectedVersion:f.version}),je=`已完成「${f.name}」现场物理安装一键复核。`,await Ke(),pe===f.id&&Tt(x.find(b=>b.id===f.id)),C()}catch(b){We(b),C()}})}),t.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{ze=!ze,C()})}),t.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.updateDeploymentDevice)return;const d=r.currentTarget,f=d.dataset.saveDevMeta,b=new FormData(d),A=String(b.get("editDevName")??"").trim(),M=String(b.get("editDevZone")??"")||null;if(A)try{await e.updateDeploymentDevice(f,{name:A,logicalZoneId:M}),ze=!1,je=`已更新设备基础信息「${A}」。`,await Ke(),C()}catch(Y){We(Y),C()}}),t.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.delDev,f=x.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`删除设备「${f.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:d}},C())}),t.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const d=r.currentTarget.dataset.openPlanSwapReview??le;Ee(),rt=d,C()}),t.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const d=r.currentTarget.dataset.clearPlanAlert;if(!(!d||!e.clearPlanChangeAlert))try{const f=ve[d];if(!f||d!==le)return;await e.clearPlanChangeAlert(d,{expectedPlanVersion:f.currentVersion,devices:x.filter(b=>b.floorId===d&&b.planPoint).map(b=>({deviceId:b.id,version:b.version})),lightMarkers:N.filter(b=>b.floorId===d).map(({id:b,x:A,y:M})=>({id:b,x:A,y:M}))}),await Ke(),delete ve[d],Ee(),ct("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),C()}catch(f){We(f),C()}}),t.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{ue=r.dataset.drawerTab??"binding",C()})}),t.querySelector("[data-close-sel]")?.addEventListener("click",()=>{q=!1,De=!1,ze=!1,C()}),t.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{$!=="device_marking"?($="device_marking",De=!0):De=!De,C()})}),t.querySelectorAll("[data-binding-field]").forEach(r=>{const d=()=>{const f=x.find(A=>A.id===pe);if(!f||((!Oe||Oe.deviceId!==f.id)&&Tt(f),!Oe))return;const b=r.dataset.bindingField;b==="protocol"?Oe.protocol=r.value:b==="gatewayId"?Oe.gatewayId=r.value:b==="networkAddress"?Oe.networkAddress=r.value:b==="portOrChannel"&&(Oe.portOrChannel=r.value)};r.addEventListener("input",d),r.addEventListener("change",d)}),t.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=x.find(d=>d.id===pe);r&&((!Oe||Oe.deviceId!==r.id)&&Tt(r),Oe&&(Oe.physicalInstalled=!Oe.physicalInstalled),C())}),t.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const f=x.find(b=>b.id===r.dataset.pingDev);f&&(ct(`已向「${f.name}」发送 Ping 定位指令，现场设备将闪烁 5 秒以便确认安装位置。`),C())})}),t.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!e.addLightMarker)return;const d=r.currentTarget.dataset.addLightMarker,f=N.filter(b=>b.deviceId===d).length+1;try{await e.addLightMarker({deviceId:d,floorId:le,channel:`回路 ${f}`,label:`照明点位 ${f}`,x:Math.min(.86,.35+f*.1),y:.42}),Pe="light_marker",ct(`已新增「回路 ${f}」可视化灯点。`),await Ke(),C()}catch(b){We(b),C()}}),t.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.deleteLightMarker)return;const d=r.dataset.delLightMarker;if(d)try{await e.deleteLightMarker(d),await Ke(),C()}catch(f){We(f),C()}})}),t.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.updateMeshRole)return;const d=r.dataset.meshDev,f=r.dataset.toggleMeshRole,b=Q[d]??{proxy:!1,relay:!1,meshUuid:Ts(le)};try{await e.updateMeshRole(d,le,{[f]:!b[f]}),yt?.floorId===le&&(yt=null),ct(`已更新节点 ${f.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Ke(),C()}catch(A){We(A),C()}})}),t.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(Z)return;const d=x.find(M=>M.id===pe),f=r.currentTarget.getBoundingClientRect(),b=Math.max(.02,Math.min(.98,(r.clientX-f.left)/f.width)),A=Math.max(.02,Math.min(.98,(r.clientY-f.top)/f.height));if(De&&d){try{const M=l.floors.find(Y=>Y.id===le)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:d.id,floorId:le,planVersion:M,x:b,y:A,expectedVersion:d.version}),De=!1,ct(`已更新「${d.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Ke(),C()}catch(M){We(M),C()}return}if(Pe==="light_marker"&&d?.category==="lighting"&&s.scope.canEditDeployment&&e.addLightMarker){const M=N.filter(Y=>Y.deviceId===d.id).length+1;try{await e.addLightMarker({deviceId:d.id,floorId:le,channel:`回路 ${M}`,label:`灯点 ${M}`,x:Number(b.toFixed(4)),y:Number(A.toFixed(4))}),ct(`已为「${d.name}」布置「回路 ${M}」可视化灯点。`),await Ke(),C()}catch(Y){We(Y),C()}}}),t.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const d=x.find(Y=>Y.id===pe);if(!d)return;const f=new FormData(r.currentTarget),b=String(f.get("gatewayId")??"").trim(),A=String(f.get("networkAddress")??"").trim(),M=String(f.get("portOrChannel")??"").trim();if(d.category!=="gateway"&&!b){it="请先为本层登记并选择所属上游网关，再保存硬件绑定。",C();return}if(!A){it="请填写设备网络地址或通信主题后再保存硬件绑定。",C();return}try{await e.updateDeviceHardwareBinding({deviceId:d.id,gatewayId:d.category==="gateway"?d.id:b,protocol:String(f.get("protocol")),networkAddress:A,portOrChannel:M,physicalInstalled:Oe?.deviceId===d.id?Oe.physicalInstalled:d.physicalInstalled,expectedVersion:d.version}),it="",yt?.floorId===le&&(yt=null),ct(`已保存「${d.name}」硬件绑定与物理复核状态。`),await Ke(),Tt(x.find(Y=>Y.id===d.id)),C()}catch(Y){We(Y),C()}}),t.querySelector("[data-save-dev-params]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.saveDeviceParams)return;const d=r.currentTarget,f=d.dataset.saveDevParams,b=d.dataset.devCat??"sensor",A=new FormData(d),M=oe.get(f)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},Y={...M};b==="hvac"?(Y.coolMinC=Number(A.get("coolMinC")??M.coolMinC??22),Y.heatMaxC=Number(A.get("heatMaxC")??M.heatMaxC??26),Y.unoccupiedDelayMin=Number(A.get("unoccupiedDelayMin")??M.unoccupiedDelayMin??20),Y.minCycleMin=Number(A.get("minCycleMin")??M.minCycleMin??5)):b==="gateway"?(Y.heartbeatSec=Number(A.get("heartbeatSec")??M.heartbeatSec??30),Y.offlineHoldMin=Number(A.get("offlineHoldMin")??M.offlineHoldMin??120),Y.cacheFlushSec=Number(A.get("cacheFlushSec")??M.cacheFlushSec??60)):b==="meter"?(Y.pollSec=Number(A.get("pollSec")??M.pollSec??15),Y.ctRatio=Number(A.get("ctRatio")??M.ctRatio??1),Y.demandWindowMin=Number(A.get("demandWindowMin")??M.demandWindowMin??15)):(Y.offDelayMin=Number(A.get("offDelayMin")??M.offDelayMin),Y.restoreMin=Number(A.get("restoreMin")??M.restoreMin),Y.luxOn=Number(A.get("luxOn")??M.luxOn),Y.luxOff=Number(A.get("luxOff")??M.luxOff));try{await e.saveDeviceParams(f,le,Y),yt?.floorId===le&&(yt=null),ct("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await Ke(),C()}catch(Me){We(Me),C()}}),t.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=x.find(d=>d.id===pe);r&&Nn(r)}),t.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const f=x.find(b=>b.id===r.dataset.fttDev);f&&Nn(f)})}),t.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void Un(le))}),t.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.floorFtt;d&&Un(d)})}),t.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{yt=null,C()}),t.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>Gs())}),t.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Ce)return;const r=x.filter(f=>na(f)&&(f.category==="lighting"||f.category==="sensor")).map(f=>f.id),d=new Set([...Ce.draftMemberIds,...r]);Ce.draftMemberIds=Array.from(d),He="",C()}),t.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertDeviceGroup)return;const d=r.currentTarget,f=d.dataset.saveGroup||void 0,b=new FormData(d),A=String(b.get("gName")??"").trim(),M=b.get("gTrack")??"mesh_auto",Y=String(b.get("gType")??"灯光联动组"),Me=Array.from(new Set(b.getAll("gMemberIds").map(Ue=>String(Ue)).filter(Boolean)));if(!A)return;const qe=Me.map(Ue=>x.find(gt=>gt.id===Ue)).filter(Ue=>!!(Ue&&Ue.category!=="gateway"));if(M==="mesh_auto"&&Y.includes("灯")&&!qe.some(Ue=>Ue.category==="lighting")){He="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",C();return}if(qe.length===0){He="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",C();return}try{await e.upsertDeviceGroup({id:f,track:M,groupType:Y,name:A,floorId:le,includesAdapter:M==="mesh_auto",deviceIds:Me}),Ee(),ct(`${f?"已更新":"已新建"}${M==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${A}」（${Me.length} 台成员）。`),await Ke(),C()}catch(Ue){He=St(Ue),C()}}),t.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delGroup,f=fe.find(b=>b.id===d);!d||!f||(Ee(),wt={title:`删除设备分组「${f.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:d}},C())})}),t.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const d=fe.find(M=>M.id===r.dataset.testGroup);if(!d)return;const f=d.deviceIds.map(M=>x.find(Y=>Y.id===M)).filter(M=>!!M),b=f.filter(M=>M.category!=="gateway"),A=d.track==="mesh_auto"&&d.groupType.includes("灯")&&!f.some(M=>M.category==="lighting");if(b.length===0)it=`分组「${d.name}」暂未包含受控末端设备（仅含基础设施网关或为空），请先编辑添加成员后再执行试控。`,je="";else if(A)it=`灯光联动组「${d.name}」尚未包含任何照明执行端（驱动器 / 开关面板），请先编辑添加照明设备后再试控。`,je="";else{const M=b.filter(Y=>Y.connectivity!=="online");M.length>0?(it=`分组「${d.name}」试控异常：${M.map(Y=>`${Y.name}（${Y.connectivity==="unknown"?"待入网":"离线"}）`).join("、")}。`,je=""):(it="",je=e.mode==="demo"?`演示群组试控通过：「${d.name}」共 ${b.length} 台末端校验在线可达。`:`已向分组「${d.name}」发送群组试控指令，${b.length} 台受控终端回读正常。`)}C()})}),t.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Ws()),t.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{at=[],C()}),t.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!e.syncEdgeGateway||!le){We("当前未选中可同步的楼层或后端同步接口未就绪。"),C();return}const r=J.version,d=J.dirty;try{const f=await e.syncEdgeGateway(le);J=f,ee[le]=f,!d&&f.version===r?ct(`本层已是最新边缘基线 v${f.version}（无新增配置变更），已重新校验网关连通。`):(delete z[le],yt?.floorId===le&&(yt=null),ct(`已将本层配置下发至边缘网关（基线 v${f.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),C()}catch(f){We(f,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),C()}}),t.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{Wa=r.dataset.topoMode??"mesh",C()})}),t.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{pe=r.dataset.topoJump??null,q=!0,ue="binding",ze=!1,vt={nav:"device_network",label:"设备网络"},$="device_marking";const d=x.find(f=>f.id===pe);Tt(d),C()})}),t.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),$t=!$t,Ft=null,C()}),t.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation();const f=r.dataset.toggleConnRowMenu??null;Ft=Ft===f?null:f,$t=!1,C()})}),t.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{Ga=r.dataset.selectTopoConn??null,C()})}),t.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.connJumpDev??null,f=r.dataset.connJumpFloor??"";f&&pa(f),pe=d,q=!0,ue="binding",vt={nav:"connections",label:"系统接入"},$="device_list",await Ke(),Tt(x.find(b=>b.id===d)),C()})}),t.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{$t=!1,Ee(),wt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:V}},C()}),t.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{Te=r.dataset.connView??"list",C()})}),t.querySelector("[data-conn-search]")?.addEventListener("input",r=>{Mt=r.currentTarget.value,C();const d=t.querySelector("[data-conn-search]");d&&(d.focus(),d.setSelectionRange(Mt.length,Mt.length))}),t.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{Wt=r.currentTarget.value??"all",C()}),t.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const d=r.currentTarget.value,f=t.querySelector('[data-save-conn] select[name="cFloor"]');if(!f)return;if(!d){f.disabled=!0,f.innerHTML='<option value="">全项目不限楼层</option>';return}f.disabled=!1;const b=jt(d);f.innerHTML=`<option value="">整栋 / 不限楼层</option>${b.map(A=>`<option value="${o(A.id)}">${o(A.name)}</option>`).join("")}`}),t.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertConnection)return;const d=r.currentTarget,f=d.dataset.saveConn||void 0,b=new FormData(d),A=String(b.get("cName")??"").trim(),M=String(b.get("cProto")??"bacnet_ip"),Y=String(b.get("cEndpoint")??"").trim(),Me=String(b.get("cBuilding")??"").trim(),qe=String(b.get("cFloor")??"").trim();if(Xe={name:A,buildingId:Me,floorId:qe,protocol:M,endpoint:Y},!(!A||!Y))try{const Ue=await e.upsertConnection({id:f,projectId:V,buildingId:Me,floorId:qe,name:A,protocol:M,endpoint:Y});Ee(),it="",je=f?`已更新接入通道「${A}」（${Y}）。`:`已接入「${A}」（${Y}），当前关联 ${Ue.collectedPoints} 原始采集点。`,H=await e.listConnections(V).catch(()=>[]),C()}catch(Ue){He=St(Ue),C(),t.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),t.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.delConn,f=H.find(b=>b.id===d);!d||!f||(Ee(),Ft=null,wt={title:`删除接入通道「${f.name}」`,body:`删除后将停止对端点 ${f.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:d}},C())})}),t.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=r.dataset.expandConn??null;sa=sa===d?null:d,C()})}),t.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const d=H.find(f=>f.id===r.dataset.pingConn);if(d){if(it="",d.status==="connected"){const b=11+Array.from(`${d.id}${d.endpoint}`).reduce((A,M)=>A+M.charCodeAt(0),0)%23;je=e.mode==="demo"?`演示连通探针通过：「${d.name}」（${d.endpoint}）模拟往返 ${b} ms。`:`连通测试通过：「${d.name}」（${d.endpoint}）响应正常，延迟 ${b} ms。`}else it=`连通测试异常：「${d.name}」（${d.endpoint}）超时无应答，建议排查端口冲突与 RS485 链路。`;C()}})}),t.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.endpointVal??"",f=r.dataset.copyEndpoint??null;Ft=null;try{await navigator.clipboard.writeText(d),Gt=f,je=`已复制接入端点：${d}`,C(),window.setTimeout(()=>{Gt=null,C()},1600)}catch{}})}),t.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{Oa=r.dataset.accFilter??"active",C()})}),t.querySelectorAll("[data-toggle-empty-matrix]").forEach(r=>{r.addEventListener("click",()=>{Pt=!Pt,C()})}),t.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.toggleDeferFloor,f=r.dataset.deferNext==="1";if(!(!d||!e.toggleFloorDeferred))try{const b=await e.toggleFloorDeferred(d,f);ge=new Set(b);const A=l.floors.find(M=>M.id===d)?.name??d;je=f?`已将「${A}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${A}」恢复纳入本期交付范围。`,C()}catch(b){We(b),C()}})}),t.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.openSnapshot,f=ae.find(A=>A.id===d);if(!d||!f)return;Ee();const b=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(d).catch(()=>null):null;if(b)Fe={batch:f,meta:b};else{const A=l.floors.find(M=>M.id===f.floorId)?.name??f.floorId;Fe={batch:f,meta:{batchId:f.id,floorId:f.floorId,floorName:A,planVersion:l.floors.find(M=>M.id===f.floorId)?.plan?.planVersion??0,edgeSyncVersion:ee[f.floorId]?.version??1,configSignature:"live",fttPassedAt:z[f.floorId]?.passedAt??null,devices:[]}}}C()})}),t.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.signOffDeliveryBatch)return;const d=r.currentTarget,f=d.dataset.signOffDelivery,b=new FormData(d),A=String(b.get("signRecipient")??"").trim(),M=String(b.get("signNote")??"").trim();if(!A){He="请填写接收方签收人姓名与部门后再确认签收。",C();return}try{const Y=await e.signOffDeliveryBatch(f,A,M);await Dt();const Me=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(f).catch(()=>null):null;Me&&(Fe={batch:Y,meta:Me}),He="",ct(`交付基线 ${Y.versionTag} 已由「${A}」正式签收交付（状态：已交付）。`),C()}catch(Y){He=St(Y),C()}}),t.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Se=!Se,He="",C(),Se&&t.querySelector("[data-reject-reason-input]")?.focus()}),t.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Se=!1,Ze="",He="",C()}),t.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{Ze=r.currentTarget.value}),t.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.rejectDeliveryBatch)return;const d=r.currentTarget,f=d.dataset.confirmRejectDelivery,b=String(new FormData(d).get("rejectReason")??"").trim();if(Ze=b,!b){He="请填写具体退回整改原因后再确认退回。",C(),t.querySelector("[data-reject-reason-input]")?.focus();return}try{const A=await e.rejectDeliveryBatch(f,b);await Dt(),Ee(),ct(`基线 ${A.versionTag} 已退回整改（原因：${b}）。`),C()}catch(A){He=St(A),C()}}),t.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Fe&&Ys(Fe.batch,Fe.meta)}),t.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const d=r.dataset.matrixFloor,f=r.dataset.matrixNav??"device_marking",b=r.dataset.matrixOffline==="1";d&&pa(d),vt={nav:"acceptance",label:"交付验收"},$=f,f==="project_config"&&(h=d?"floor":"overview"),f==="device_list"&&b&&(Et="offline"),await Ke(),C()})}),t.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async r=>{if(!e.saveDeliveryStageSnapshot)return;const d=r.currentTarget.dataset.submitStageSnapshot||we;if(!d)return;const f=t.querySelector("[data-confirm-freeze]"),b=f?String(new FormData(f).get("freezeNote")??"").trim():"";try{const A=await e.saveDeliveryStageSnapshot(d,b||"阶段性施工留档");Ee(),it="",je=`已保存阶段留档 ${A.versionTag}（已核验 ${A.verifiedCount}/${A.deviceCount} 台，状态：阶段留档）。`,await Dt(),await Ke(),C()}catch(A){He=St(A),C()}}),t.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async r=>{r.preventDefault();const d=r.currentTarget,f=d.dataset.confirmFreeze||we||le;if(!f)return;const b=new FormData(d),A=String(b.get("freezeNote")??"").trim();try{const M=await e.freezeDeliveryBatch(f,A||"全层自检通过，正式交付冻结");Ee(),ct(`已生成正式交付冻结基线 ${M.versionTag}（核验 ${M.verifiedCount}/${M.deviceCount}），可在下方记录中执行「去签收」。`),await Dt(),await Ke(),C()}catch(M){He=St(M),C()}})}await st(),W&&(it="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",C())}const Ho=new Set(["lighting","hvac","alarm_rules"]),bs={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},nn=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Zo(t){const e=new Set;for(const a of t.actions)a.command.startsWith("lighting")?e.add("照明"):a.command.startsWith("hvac")?e.add("暖通"):e.add("综合");return Array.from(e)}function Wo(t,e,a){const s=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
    <div style="width:150px; display:flex; flex-direction:column; gap:3px;">
      <div style="position:relative; height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
        ${t<e?`<div style="position:absolute; left:${t/24*100}%; width:${(e-t)/24*100}%; top:0; bottom:0; border-radius:999px; background:${s};"></div>`:`
        <div style="position:absolute; left:${t/24*100}%; width:${(24-t)/24*100}%; top:0; bottom:0; border-radius:999px; background:${s};"></div>
        <div style="position:absolute; left:0; width:${e/24*100}%; top:0; bottom:0; border-radius:999px; background:${s};"></div>`}
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--pacom-text-muted);">
        <span>00</span><span>12</span><span>24</span>
      </div>
    </div>
  `}async function Go(t,e,a){let s=bn(),n=!1,i="",[c,m,p,u]=await Promise.all([e.getSpatialTree(),e.listScenes(P.floorId),e.getRuntimeSettings(P.projectId),e.getFloorDevices(P.floorId).catch(()=>[])]),v="manual",y="balanced",$="all",h=null,F="",S=!1,g=!1,l=!1,x="all",I=null,N="",Q="",J=[{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}];const ee=[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"E7F 全部空调",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}],oe=[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}],fe=[{deviceId:u[0]?.id??"dev-e7f-lt-01",command:"lighting.dimming",targetValue:"60"}],se=[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${p.calendar.workdayStart} – ${p.calendar.workdayEnd}（节假日跳过）`,scope:"E7F 全部空调与公区照明",ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:"E7F 开放办公区照明",ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${p.calendar.nightGuardStart} – 次日 ${p.calendar.nightGuardEnd}`,scope:"E7F 非实验室区域",ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}],H=e.subscribeFloorEvents(P.floorId,async $e=>{$e.type==="control.receipt.updated"&&h?.batchId===$e.batchId&&(h=await e.getControlBatch($e.batchId),ae())});function ae(){const $e=F.trim().toLowerCase(),Ve=$e?m.filter(E=>`${E.name} ${E.description}`.toLowerCase().includes($e)):m,ve=p.rules.filter(E=>Ho.has(E.category)),z=$==="all"?ve:$==="cbm"?[]:ve.filter(E=>E.category===$),ge=$==="all"||$==="cbm",R=x==="issues"?ee.filter(E=>E.status!=="verified"):ee,G=nn.find(E=>E.id===y)??nn[1],Z=a.scope.canControlDevices,B=a.scope.canEditScenes,k=a.scope.canEditSettings,L=a.scope.activeOverrides.find(E=>E.module==="settings"&&E.status==="active");t.innerHTML=`
      <div class="pacom-shell" style="position:relative;">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">智能策略</h1>
              ${fn({tree:c,session:a,scope:s,isOpen:n,searchKeyword:i})}
            </div>

            <div class="pacom-header-meta">
              ${v==="rules"?k?L?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              <button type="button" class="pacom-badge ${J.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${J.length>0?`人工覆盖中：${J.length} 台 ${me("chevron-down",12)}`:`全部自动托管 ${me("check",12)}`}
              </button>
              <button type="button" class="pacom-btn ${l?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${ee.length}）</button>
              ${v==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${B?"":"disabled"}>${S?"收起表单":"+ 新建场景"}</button>`:v==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="智能策略分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="manual"}" data-scene-tab="manual">快捷场景（${m.length}）</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="rules"}" data-scene-tab="rules">条件联动（${ve.length+oe.length}）</button>
          </nav>
        </header>

        ${g?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${J.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${me("x",16)}</button>
              </div>
              ${J.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':J.map(E=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(E.name)}</div>
                            <div class="pacom-row-sub">${o(E.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(E.id)}" ${Z?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${J.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${Z?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

        ${l?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${me("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${x==="all"}" data-log-filter="all">全部（${ee.length}）</button>
                  <button class="pacom-tab" aria-selected="${x==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${R.length} 条</span>
              </div>
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${R.map(E=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${o(E.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${o(E.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${o(E.action)} ｜ ${o(E.at)}</span>
                      </div>
                      <span class="pacom-badge ${E.status==="verified"?"pacom-badge--online":E.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${E.status==="verified"?"回读确认":E.status==="overridden"?"覆盖跳过":"回读超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page" style="padding:6px 4px 28px;">
          ${N?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(N)}</span></div>`:""}
          ${Q?`<div class="pacom-alert-banner">${o(Q)}</div>`:""}

          ${v==="manual"?`
              ${h?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(h.batchId)}</span>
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
                            ${h.receipts.map(E=>`
                                <tr>
                                  <td><code style="font-size:12px;">${o(E.deviceId)}</code></td>
                                  <td>${o(E.command)}</td>
                                  <td>${o(String(E.targetValue))}${E.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(E.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${E.status==="verified_success"?"pacom-badge--online":E.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${o(E.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${S?`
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
                          <span class="pacom-setting-title">联动动作列表（${fe.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1">+ 添加动作行</button>
                        </div>
                        ${fe.map((E,W)=>`
                            <div style="display:grid; grid-template-columns:1.2fr 1fr 110px auto; gap:8px; align-items:center;">
                              <select class="pacom-select" name="draftDevice-${W}" data-draft-dev="${W}" aria-label="目标设备">
                                ${u.map(V=>`<option value="${o(V.id)}" ${V.id===E.deviceId?"selected":""}>${o(V.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${W}" data-draft-cmd="${W}" aria-label="执行指令">
                                <option value="lighting.dimming" ${E.command==="lighting.dimming"?"selected":""}>照明调光 (%)</option>
                                <option value="lighting.power" ${E.command==="lighting.power"?"selected":""}>照明开关 (true/false)</option>
                                <option value="hvac.setpoint" ${E.command==="hvac.setpoint"?"selected":""}>空调设温 (°C)</option>
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${W}" data-draft-val="${W}" value="${o(E.targetValue)}" placeholder="目标值" aria-label="目标值" />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${W}" ${fe.length<=1?"disabled":""}>移除</button>
                            </div>`).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${B?"":"disabled"}>保存场景</button>
                      </div>
                    </form>
                  </section>`:""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(F)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">共 ${Ve.length} 个一键场景</span>
              </div>

              <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:14px;">
                ${Ve.length===0?'<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>暂无匹配场景</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>':Ve.map(E=>{const W=Zo(E),V=E.actions.slice(0,3).map(X=>{const le=u.find(Re=>Re.id===X.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??X.deviceId,ot=X.command==="lighting.dimming"?`亮度 ${X.targetValue}%`:X.command==="hvac.setpoint"?`设温 ${X.targetValue}°C`:X.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(le)} → ${o(ot)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${o(E.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${W.map(X=>`<span class="pacom-badge pacom-badge--accent">${o(X)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${E.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(E.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${V}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(E.lastExecutedAt?E.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(E.id)}" ${Z?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:v==="schedule_oss"?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${J.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${nn.map(E=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${y===E.id}" data-oss-mode="${E.id}" ${Z?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${E.title}</strong>
                          <span class="pacom-badge ${y===E.id?"pacom-badge--online":"pacom-badge--neutral"}">${y===E.id?"当前生效":E.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${E.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${E.estSaving}</span>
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
                          ${se.map(E=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(E.name)}</span>
                                    ${E.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(E.windowLabel)}</div>
                                </td>
                                <td>${Wo(E.startHour,E.endHour,E.enabled)}</td>
                                <td><span class="pacom-row-sub">${o(E.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${E.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${E.enabled}"
                                      aria-label="切换排程 ${o(E.name)}"
                                      data-toggle-schedule="${o(E.id)}"
                                      ${Z?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(E=>{const W=E==="all"?"全部":bs[E]??E,V=E==="all"?ve.length+oe.length:E==="cbm"?oe.length:ve.filter(X=>X.category===E).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${$===E}" data-rule-cat="${E}">
                              <span>${W}</span><span class="pacom-count-num">${V}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${z.map(E=>{const W=I===E.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(bs[E.category]??E.category)}</span>
                                  <span>${o(E.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${E.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(E.summary)} ｜ 范围：${o(E.scopeLabel)} ｜ 回执：${o(E.receiptSummary??"已同步")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(E.id)}">${W?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${E.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${E.enabled?"true":"false"}"
                                  aria-label="切换 ${o(E.name)}"
                                  data-toggle-strategy-rule="${o(E.id)}"
                                  data-rule-ver="${E.version}"
                                  data-rule-next="${!E.enabled}"
                                  ${k?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${W?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  <div><strong>IF 触发条件：</strong>${E.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":E.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>
                                  <div class="pacom-row-sub">作用范围：${o(E.scopeLabel)} ｜ 当前版本：v${E.version} ｜ 最近同步：${o(E.receiptSummary??"已同步")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${ge?oe.map(E=>{const W=Math.min(100,Math.round(E.runtimeHours/E.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(E.name)}</span>
                                      <span class="pacom-badge ${W>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${E.runtimeHours} / ${E.thresholdHours} h（${W}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${W}%; background:${W>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(E.equipment)} ｜ 上次重置：${o(E.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${E.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${E.enabled}" data-toggle-cbm="${o(E.id)}" aria-label="切换 ${o(E.name)}" ${k?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
      </div>
    `,gn(t,{onToggle:()=>{n=!n,ae(),n&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:E=>{i=E,ae();const W=t.querySelector("[data-global-space-search]");W&&(W.focus(),W.setSelectionRange(E.length,E.length))},onPick:E=>{s=E,n=!1,ae()}}),t.querySelectorAll("[data-scene-tab]").forEach(E=>{E.addEventListener("click",()=>{v=E.dataset.sceneTab??"manual",N="",ae()})}),t.querySelectorAll("[data-toggle-overrides]").forEach(E=>{E.addEventListener("click",()=>{g=!g,ae()})}),t.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{Z&&(J=[],N="已释放全部人工覆盖设备，自动节能策略已恢复托管。",ae())}),t.querySelectorAll("[data-release-one]").forEach(E=>{E.addEventListener("click",()=>{if(!Z)return;const W=E.dataset.releaseOne;J=J.filter(V=>V.id!==W),N="已恢复该设备的自动策略托管。",ae()})}),t.querySelectorAll("[data-toggle-cmdlog]").forEach(E=>{E.addEventListener("click",()=>{l=!l,ae()})}),t.querySelectorAll("[data-log-filter]").forEach(E=>{E.addEventListener("click",()=>{x=E.dataset.logFilter??"all",ae()})}),t.querySelector("[data-close-batch]")?.addEventListener("click",()=>{h=null,ae()}),t.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),t.querySelectorAll("[data-oss-mode]").forEach(E=>{E.addEventListener("click",()=>{if(!Z)return;const W=E.dataset.ossMode;if(!W)return;y=W;const V=nn.find(X=>X.id===W);N=`已切换至「${V?.title??W}」模式（明日预测启动 ${V?.predictedStart??""}）。`,ae()})}),t.querySelectorAll("[data-toggle-schedule]").forEach(E=>{E.addEventListener("click",()=>{if(!Z)return;const W=E.dataset.toggleSchedule,V=se.find(X=>X.id===W);V&&(V.enabled=!V.enabled,N=`排程「${V.name}」已${V.enabled?"恢复启用":"临时暂停"}。`,ae())})}),t.querySelectorAll("[data-rule-cat]").forEach(E=>{E.addEventListener("click",()=>{$=E.dataset.ruleCat??"all",ae()})}),t.querySelectorAll("[data-expand-rule]").forEach(E=>{E.addEventListener("click",()=>{const W=E.dataset.expandRule??null;I=I===W?null:W,ae()})}),t.querySelectorAll("[data-toggle-cbm]").forEach(E=>{E.addEventListener("click",()=>{if(!k)return;const W=oe.find(V=>V.id===E.dataset.toggleCbm);W&&(W.enabled=!W.enabled,N=`工时维保规则「${W.name}」已${W.enabled?"启用":"停用"}。`,ae())})}),t.querySelectorAll("[data-toggle-strategy-rule]").forEach(E=>{E.addEventListener("click",async()=>{if(k){Q="";try{await e.toggleRuntimeRule(E.dataset.toggleStrategyRule,E.dataset.ruleNext==="true",Number(E.dataset.ruleVer)),p=await e.getRuntimeSettings(P.projectId),N="条件联动规则状态与版本回执已更新。",ae()}catch(W){Q=W instanceof Error?W.message:String(W),ae()}}})}),t.querySelectorAll("[data-toggle-create]").forEach(E=>{E.addEventListener("click",()=>{!B&&!S||(S=!S,ae())})}),t.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{B&&(fe.push({deviceId:u[0]?.id??"dev-e7f-lt-01",command:"lighting.dimming",targetValue:"50"}),ae())}),t.querySelectorAll("[data-del-draft-action]").forEach(E=>{E.addEventListener("click",()=>{if(!B)return;const W=Number(E.dataset.delDraftAction);fe.length>1&&(fe.splice(W,1),ae())})}),t.querySelectorAll("[data-draft-dev]").forEach(E=>{E.addEventListener("change",()=>{if(!B)return;const W=fe[Number(E.dataset.draftDev)];W&&(W.deviceId=E.value)})}),t.querySelectorAll("[data-draft-cmd]").forEach(E=>{E.addEventListener("change",()=>{if(!B)return;const W=fe[Number(E.dataset.draftCmd)];W&&(W.command=E.value)})}),t.querySelectorAll("[data-draft-val]").forEach(E=>{E.addEventListener("change",()=>{if(!B)return;const W=fe[Number(E.dataset.draftVal)];W&&(W.targetValue=E.value)})}),t.querySelector("[data-scene-search]")?.addEventListener("input",E=>{const W=E.currentTarget,V=W.selectionStart??W.value.length;F=W.value,ae();const X=t.querySelector("[data-scene-search]");X&&(X.focus(),X.setSelectionRange(V,V))}),t.querySelectorAll("[data-exec-scene]").forEach(E=>{E.addEventListener("click",async()=>{if(!Z)return;Q="";const W=m.find(V=>V.id===E.dataset.execScene);try{h=await e.executeScene(E.dataset.execScene),m=await e.listScenes(P.floorId),ee.unshift({id:`cmd-${Date.now()}`,at:"刚刚",source:"快捷场景",device:W?.name??"E7F 场景",action:`${h.receipts.length} 台设备联动下发`,status:"verified"}),ae()}catch(V){Q=V instanceof Error?V.message:String(V),ae()}})}),t.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async E=>{if(E.preventDefault(),!B)return;const W=new FormData(E.currentTarget);try{await e.createScene({projectId:P.projectId,floorId:P.floorId,name:String(W.get("name")??""),description:String(W.get("description")??""),actions:fe.map(V=>({deviceId:V.deviceId,command:V.command,targetValue:V.targetValue==="true"?!0:V.targetValue==="false"?!1:Number(V.targetValue)||50}))}),m=await e.listScenes(P.floorId),S=!1,N=`快捷场景已保存（共绑定 ${fe.length} 条联动动作）。`,ae()}catch(V){Q=V instanceof Error?V.message:String(V),ae()}})}ae(),window.addEventListener("hashchange",()=>H(),{once:!0})}const hs={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function An(t,e){return t.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':t.map(a=>`
      <div class="pacom-setting-row">
        <div class="pacom-setting-meta">
          <span class="pacom-setting-title">
            <span>${o(a.name)}</span>
            <span class="pacom-badge pacom-badge--neutral">v${a.version}</span>
            <span class="pacom-badge pacom-badge--accent">${o(a.scopeLabel)}</span>
          </span>
          <span class="pacom-setting-desc">${o(a.summary)} ｜ 回执：${o(a.receiptSummary??"已同步")}</span>
        </div>
        <div class="pacom-setting-control">
          <span class="pacom-row-sub">${a.enabled?"已启用":"已停用"}</span>
          <button
            type="button"
            class="pacom-switch"
            role="switch"
            aria-checked="${a.enabled?"true":"false"}"
            aria-label="切换 ${o(a.name)}"
            data-toggle-rule="${o(a.id)}"
            data-rule-ver="${a.version}"
            data-rule-next="${!a.enabled}"
            ${e?"":"disabled"}
          >
            <span class="pacom-switch-thumb"></span>
          </button>
        </div>
      </div>`).join("")}async function Ko(t,e,a){let s="calendar",n=bn(),i=!1,c="";const[m,p]=await Promise.all([e.getSpatialTree(),e.getRuntimeSettings(P.projectId)]);let u=p,v=u.calendar.workdayStart,y=u.calendar.workdayEnd,$=u.calendar.nightGuardStart,h=u.calendar.nightGuardEnd,F=!0,S=[];const g=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let l="flat";const x={weatherSource:"guanzhou_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},I={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},N={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},Q={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0},J=[{id:"nr-1",groupName:"暖通运维组",scope:"广实2号园 / E栋",severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:"E栋 7F",severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:"全园区",severity:"全部告警",channels:"站内横幅",enabled:!0}];let ee="",oe="";function fe(){return`
      <aside class="pacom-unified-rail" aria-label="应用设置菜单">
        <div class="pacom-unified-group">
          ${["calendar","energy_weather","guardrails","notifications"].map(ae=>{const $e=hs[ae];return`
                <button type="button" class="pacom-unified-item" aria-current="${s===ae}" data-stab="${ae}">
                  ${me($e.icon,16)}
                  <span>${$e.label}</span>
                </button>`}).join("")}
        </div>
      </aside>
    `}function se(){const H=a.scope.canEditSettings,ae=a.scope.activeOverrides.find(R=>R.module==="settings"&&R.status==="active"),$e=m.projects[0]?.name??"当前项目",Ve=u.rules.filter(R=>R.category==="weather_area"),ve=u.rules.filter(R=>R.category==="metering_carbon"),z=u.rules.filter(R=>R.category==="templates"),ge=hs[s];t.innerHTML=`
      <div class="pacom-shell">
        <header class="pacom-header">
          <div class="pacom-header-top">
            <div class="pacom-title-group">
              <h1 class="pacom-title">应用设置</h1>
              ${fn({tree:m,session:a,scope:n,maxGranularity:"project",isOpen:i,searchKeyword:c})}
            </div>
            <div class="pacom-header-meta">
              ${H?ae?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>'}
            </div>
          </div>
        </header>

        <div class="pacom-unified-sheet">
          ${fe()}
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${ge.label}</h2>
                <p class="pacom-unified-subtitle">${ge.subtitle}</p>
              </div>
              ${ae?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（应用设置 ｜ ${ae.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(ae.approvedBy)} ｜ 到期自动收回：${o(ae.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(ae.reason)}</span>
                      </div>
                    </div>`:""}
              ${ee?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ee)}</span></div>`:""}
              ${oe?`<div class="pacom-alert-banner">${o(oe)}</div>`:""}

              ${s==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">版本 v${u.calendar.version}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「智能策略 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(v)}" aria-label="工作日上班时间" ${H?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(y)}" aria-label="工作日下班时间" ${H?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口</span>
                          <span class="pacom-setting-desc">每日指定时段自动关停非实验区回路并切入值守温区</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o($)}" aria-label="夜间值守开始" ${H?"":"disabled"} />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(h)}" aria-label="夜间值守结束" ${H?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${F?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${F}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${H?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1">预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${H?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${g.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${g.map(R=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(R.date)}</span><span class="pacom-badge pacom-badge--accent">${o(R.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(R.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(R.id)}" ${H?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row" style="display:grid; grid-template-columns:145px 1fr 148px auto; gap:8px; align-items:center;">
                        <input class="pacom-input" name="date" type="date" required ${H?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${H?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${H?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${H?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>

                  ${S.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${S.length} 条</span>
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
                                ${S.map(R=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(R.ruleName)}</div>
                                        ${R.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(R.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(R.beforeWindow)}</td>
                                      <td><strong>${o(R.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${R.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${R.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:s==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${H?"":"disabled"}>
                              <option value="guanzhou_station" ${x.weatherSource==="guanzhou_station"?"selected":""}>广州官洲气象站实况</option>
                              <option value="campus_sensor" ${x.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o($e)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(x.billingArea)}" aria-label="计费面积" ${H?"":"disabled"} />
                          </div>
                        </div>
                        ${An(Ve,H)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${l==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${l==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${l==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(x.tariffYuan)}" aria-label="综合电价" ${H?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(x.tariffPeak)}" aria-label="峰段电价" ${H?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(x.tariffFlat)}" aria-label="平段电价" ${H?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(x.tariffValley)}" aria-label="谷段电价" ${H?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${H?"":"disabled"}>
                              <option value="0.5271" ${x.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${x.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${An(ve,H)}
                        <div class="pacom-setting-row" style="justify-content:flex-end;">
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${H?"":"disabled"}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(I.minTemp)}" aria-label="最低设定温度" ${H?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(I.maxTemp)}" aria-label="最高设定温度" ${H?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${H?"":"disabled"}>
                                <option value="2h" ${I.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${I.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${I.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${I.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(I.readbackTimeoutSec)}" aria-label="回读超时阈值" ${H?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end;">
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${H?"":"disabled"}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${An(z,H)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(Q.dailyDigestTime)}" aria-label="每日简报发送时间" ${H?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${Q.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${H?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${Q.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${H?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(N.delayMin)}" aria-label="自动派单延迟分钟数" ${H?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${N.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${H?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${H?"":"disabled"}>
                                <option value="暖通运维组" ${N.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${N.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${N.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${N.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${H?"":"disabled"}>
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
                                ${J.map(R=>`
                                    <tr>
                                      <td><strong>${o(R.groupName)}</strong></td>
                                      <td>${o(R.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(R.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(R.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${R.enabled}" data-toggle-nr="${o(R.id)}" aria-label="切换 ${o(R.groupName)} 通知规则" ${H?"":"disabled"}>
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
    `,gn(t,{onToggle:()=>{i=!i,se(),i&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:R=>{c=R,se();const G=t.querySelector("[data-global-space-search]");G&&(G.focus(),G.setSelectionRange(R.length,R.length))},onPick:R=>{n=R,i=!1,se()}}),t.querySelectorAll("[data-stab]").forEach(R=>{R.addEventListener("click",()=>{s=R.dataset.stab??"calendar",ee="",oe="",se()})}),t.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{H&&(F=!F,ee=`法定节假日自动跳过已${F?"开启":"关闭"}。`,se())}),t.querySelector("[data-night-start]")?.addEventListener("change",R=>{H&&($=R.currentTarget.value)}),t.querySelector("[data-night-end]")?.addEventListener("change",R=>{H&&(h=R.currentTarget.value)}),t.querySelector("[data-add-sd-form]")?.addEventListener("submit",R=>{if(R.preventDefault(),!H)return;const G=new FormData(R.currentTarget);g.push({id:`sd-${Date.now()}`,date:String(G.get("date")??""),label:String(G.get("label")??""),mode:String(G.get("mode")??"保持工作日工况")}),ee="已添加特殊例外日期，当日自动覆盖默认节假日排程。",se()}),t.querySelectorAll("[data-del-sd]").forEach(R=>{R.addEventListener("click",()=>{if(!H)return;const G=g.findIndex(Z=>Z.id===R.dataset.delSd);G>=0&&g.splice(G,1),se()})}),t.querySelectorAll("[data-tariff-mode]").forEach(R=>{R.addEventListener("click",()=>{l=R.dataset.tariffMode??"flat",se()})}),t.querySelectorAll("[data-energy-field]").forEach(R=>{R.addEventListener("change",()=>{if(!H)return;const G=R.dataset.energyField;G&&(x[G]=R.value)})}),t.querySelector("[data-save-energy]")?.addEventListener("click",()=>{H&&(ee=l==="flat"?`能耗计费与气象口径已保存（面积 ${x.billingArea} m² ｜ 综合电价 ¥${x.tariffYuan}/kWh ｜ 因子 ${x.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${x.tariffPeak} / 平 ¥${x.tariffFlat} / 谷 ¥${x.tariffValley}）。`,se())}),t.querySelectorAll("[data-guard-field]").forEach(R=>{R.addEventListener("change",()=>{if(!H)return;const G=R.dataset.guardField;G&&(I[G]=R.value)})}),t.querySelector("[data-save-guard]")?.addEventListener("click",()=>{H&&(ee=`控制保护参数已保存（温区 ${I.minTemp}–${I.maxTemp}°C ｜ 超时 ${I.readbackTimeoutSec}s）。`,se())}),t.querySelectorAll("[data-auto-wo]").forEach(R=>{R.addEventListener("change",()=>{if(!H)return;const G=R.dataset.autoWo;G&&(N[G]=R.value),ee="超时自动派单配置已更新。",se()})}),t.querySelectorAll("[data-toggle-autowo]").forEach(R=>{R.addEventListener("click",()=>{if(!H)return;const G=R.dataset.toggleAutowo;G&&(N[G]=!N[G],ee="自动派单保护策略已更新。",se())})}),t.querySelector("[data-digest-time]")?.addEventListener("change",R=>{H&&(Q.dailyDigestTime=R.currentTarget.value,ee=`每日晨间简报发送时刻已更新为 ${Q.dailyDigestTime}。`,se())}),t.querySelectorAll("[data-notify-key]").forEach(R=>{R.addEventListener("click",()=>{if(!H)return;const G=R.dataset.notifyKey;G&&(Q[G]=!Q[G],ee="消息通知偏好已更新。",se())})}),t.querySelectorAll("[data-toggle-nr]").forEach(R=>{R.addEventListener("click",()=>{if(!H)return;const G=J.find(Z=>Z.id===R.dataset.toggleNr);G&&(G.enabled=!G.enabled,ee=`工作组「${G.groupName}」的分流推送规则已${G.enabled?"启用":"停用"}。`,se())})}),t.querySelector("[data-cal-start]")?.addEventListener("change",R=>{H&&(v=R.currentTarget.value)}),t.querySelector("[data-cal-end]")?.addEventListener("change",R=>{H&&(y=R.currentTarget.value)}),t.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{oe="";try{S=await e.previewCalendarImpact(P.projectId,v,y),se()}catch(R){oe=R instanceof Error?R.message:String(R),se()}}),t.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(H){oe="";try{const R=await e.saveWorkCalendar(P.projectId,v,y,u.calendar.version);u={...u,calendar:{...R,nightGuardStart:$,nightGuardEnd:h}},ee=`工作时间配置已保存至 v${R.version}（工作日 ${R.workdayStart}–${R.workdayEnd} ｜ 夜间值守 ${$}–${h}）`,S=[],se()}catch(R){oe=R instanceof Error?R.message:String(R),se()}}}),t.querySelectorAll("[data-toggle-rule]").forEach(R=>{R.addEventListener("click",async()=>{if(H){oe="";try{await e.toggleRuntimeRule(R.dataset.toggleRule,R.dataset.ruleNext==="true",Number(R.dataset.ruleVer)),u=await e.getRuntimeSettings(P.projectId),ee="策略状态与版本回执已更新。",se()}catch(G){oe=G instanceof Error?G.message:String(G),se()}}})})}se()}const ys="pacom.web.sidebar.collapsed",Yo=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,$s=[{id:"home",label:"空间总览",icon:"building-2"},{id:"analysis",label:"数据分析",icon:"chart-column"},{id:"alarms",label:"告警中心",icon:"triangle-alert"},{id:"scenes",label:"智能策略",icon:"sparkles"},{id:"settings",label:"应用设置",icon:"settings-2"},{id:"deployment",label:"系统部署",icon:"network"}],Bn={home:"空间总览",analysis:"数据分析",alarms:"告警中心",scenes:"智能策略",settings:"应用设置",deployment:"系统部署",account:"机构与账户"},ws=[{id:"doc-e7f-plan",title:"E7F 平面竣工图（PDF / DWG）",category:"图纸",hash:"#deployment?sec=floors"},{id:"doc-e7f-hvac",title:"E7F 暖通末端 FCU/VAV 原理图",category:"图纸",hash:"#deployment?sec=floors"},{id:"doc-e7f-knx",title:"KNX / DALI-2 照明回路点位表",category:"点位表",hash:"#deployment?sec=floors"},{id:"doc-e7f-gw",title:"边缘网关与控制器维保手册",category:"手册",hash:"#deployment?sec=floors"}];function Dn(){const t=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return t in Bn?t:"home"}function ft(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const za=new WeakMap;function Jo(t){za.get(t)?.()}async function Qo(t,e,a,s){za.get(t)?.(),t.classList.remove("bare-login");let n=a,i=Dn(),c=localStorage.getItem(ys)==="1",m=!1,p=!1,u=!1,v=await e.listOrganizations?.()??[{id:"org-gzlab",name:"广州国家实验室",projectCount:2}],y=e.getActiveOrganizationId?.()??v[0]?.id??"org-gzlab",$="",h=!1,F=0,S={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function g(k){return n.scope.visibleModules.includes(k)}g(i)||(i="home",window.location.hash="#home");function l(){return v.find(k=>k.id===y)??v[0]??{id:"org-gzlab",name:"广州国家实验室",projectCount:0}}function x(k){if(k.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const L=k.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${ft(L)}</span>`}async function I(){e.listOrganizations&&(v=await e.listOrganizations(),y=e.getActiveOrganizationId?.()??v[0]?.id??"org-gzlab")}async function N(){try{await I();const[k,L,K,E,W]=await Promise.all([e.getSpatialTree(),e.getFloorDevices(P.floorId).catch(()=>[]),e.listAlarms(P.floorId).catch(()=>[]),e.listWorkOrders(P.floorId).catch(()=>[]),e.listScenes(P.floorId).catch(()=>[])]);S={devices:L,zones:k.zones,alarms:K,workOrders:E,scenes:W},F=K.filter(V=>V.status==="active").length,ae()}catch{}}function Q(){const k=$s.filter(K=>g(K.id));let L=!1;return k.map(K=>`
        ${(K.id==="settings"||K.id==="deployment")&&!L?(L=!0,'<div class="pacom-nav-group-title">配置</div><div class="pacom-nav-group-sep" role="separator"></div>'):""}
        <button type="button" class="pacom-nav-item" data-route="${K.id}" aria-current="${i===K.id?"page":"false"}" title="${K.label}">
          ${me(K.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${K.label}</span>
          ${K.id==="alarms"&&F>0?`<span class="pacom-nav-count" title="待处理告警 ${F} 条">${F}</span>`:""}
        </button>`).join("")}function J(){const k=$.trim().toLowerCase(),L=$s.filter(de=>g(de.id)),K=k?L.filter(de=>de.label.toLowerCase().includes(k)).slice(0,4):L,E=k?S.devices.filter(de=>`${de.name} ${de.id} ${de.category}`.toLowerCase().includes(k)).slice(0,5):S.devices.slice(0,3),W=k?S.zones.filter(de=>de.name.toLowerCase().includes(k)).slice(0,3):[],V=g("alarms")?k?S.alarms.filter(de=>`${de.title} ${de.message} ${de.id}`.toLowerCase().includes(k)).slice(0,4):S.alarms.filter(de=>de.status==="active").slice(0,2):[],X=g("alarms")?k?S.workOrders.filter(de=>`${de.title} ${de.id}`.toLowerCase().includes(k)).slice(0,3):[]:[],le=g("scenes")?k?S.scenes.filter(de=>`${de.name} ${de.description}`.toLowerCase().includes(k)).slice(0,3):[]:[],ot=g("deployment")?k?ws.filter(de=>`${de.title} ${de.category}`.toLowerCase().includes(k)).slice(0,4):ws.slice(0,2):[],Re=[];return E.length&&Re.push(`<div class="pacom-search-group">${k?"设备（空间总览）":"常用设备直达"}</div>`+E.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?device=${encodeURIComponent(de.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ft(de.name)}</span><span class="pacom-badge ${de.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${de.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),W.length&&Re.push('<div class="pacom-search-group">功能区</div>'+W.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?zone=${encodeURIComponent(de.id)}"><span>${ft(de.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),V.length&&Re.push(`<div class="pacom-search-group">${k?"告警":"待处理告警"}</div>`+V.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(de.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ft(de.title)}</span><span class="pacom-badge pacom-badge--warning">${de.status==="active"?"待处理":"已确认"}</span></button>`).join("")),X.length&&Re.push('<div class="pacom-search-group">运维工单</div>'+X.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(de.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ft(de.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),le.length&&Re.push('<div class="pacom-search-group">智能策略</div>'+le.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${ft(de.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ot.length&&Re.push('<div class="pacom-search-group">图纸与工程文档</div>'+ot.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="${de.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ft(de.title)}</span><span class="pacom-badge pacom-badge--neutral">${ft(de.category)}</span></button>`).join("")),K.length&&Re.push('<div class="pacom-search-group">工作区</div>'+K.map(de=>`<button type="button" class="pacom-search-hit" data-search-hash="#${de.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${me(de.icon,14)}${ft(de.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),Re.length?Re.join(""):`<div class="pacom-nav-empty">未找到与「${ft($)}」匹配的设备、区域、告警、工单或图纸</div>`}function ee(k){k.querySelectorAll("[data-search-hash]").forEach(L=>{L.addEventListener("click",()=>{const K=L.dataset.searchHash||"#home";h=!1,$="",oe(),m=!1,window.location.hash===K?(i=Dn(),ge(!0)):window.location.hash=K})})}function oe(){if(t.querySelector('[data-role="cmd-scrim"]')?.remove(),!h)return;const k=document.createElement("div");k.className="pacom-cmd-scrim",k.dataset.role="cmd-scrim",k.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${me("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${ft($)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${J()}
        </div>
      </div>
    `,t.appendChild(k),k.addEventListener("click",E=>{E.target===k&&(h=!1,oe())});const L=k.querySelector('[data-role="cmd-input"]'),K=k.querySelector('[data-role="cmd-body"]');K&&ee(K),L?.focus(),L?.addEventListener("input",E=>{$=E.currentTarget.value,K&&(K.innerHTML=J(),ee(K))})}function fe(){if(!p)return"";const k=n.displayName.slice(0,1)||"U",L=!!(e.createOrganization&&n.role==="org_admin");return`
      <div class="pacom-org-popover ${c?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${v.map(K=>{const E=K.id===y;return`
              <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${E}" data-pop-org="${ft(K.id)}">
                ${x(K)}
                <span class="pacom-pop-text">
                  <b>${ft(K.name)}</b>
                  <small>${K.projectCount>0?`${K.projectCount} 个项目`:"暂无项目"}</small>
                </span>
                ${E?me("check",16,"pacom-pop-check"):""}
              </button>`}).join("")}
        ${L?u?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm">创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${me("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${me("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${ft(k)}</span>
          <span class="pacom-pop-text">
            <b>${ft(n.displayName)}</b>
            <small>${ft(n.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${me("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}async function se(k){switch(g(i)||(i="home",window.location.hash="#home"),document.title=`${Bn[i]} ｜ PACOM Station`,i){case"home":await ao(k,e,n);return;case"analysis":await to(k,e,n);return;case"alarms":await bo(k,e,n);return;case"scenes":await Go(k,e,n);return;case"settings":await Ko(k,e,n);return;case"deployment":await Vo(k,e,n);return;case"account":await uo(k,e,n,L=>{n=L,ae(),$e()},H);return}}async function H(){p=!1,m=!1,h=!1,B();try{await e.logout()}finally{window.location.hash="#login",s()}}function ae(){const k=t.querySelector('[data-role="nav-list"]');k&&(k.innerHTML=Q(),Ve())}function $e(){t.querySelector('[data-role="org-popover"]')?.remove();const k=t.querySelector('[data-role="org-menu-btn"]');if(k&&k.setAttribute("aria-expanded",String(p)),!p)return;const L=document.createElement("div");L.innerHTML=fe().trim();const K=L.firstElementChild;K&&(t.appendChild(K),z())}function Ve(){t.querySelectorAll("[data-route]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.route;L===i&&!m||(i=L,m=!1,p=!1,window.location.hash=`#${i}`,ge(!0))})})}async function ve(k){if(!e.switchOrganization)return;await e.switchOrganization(k),await I();const L=await e.getSpatialTree(),K=L.projects[0],E=K?L.buildings.find(V=>V.projectId===K.id):void 0,W=E?L.floors.find(V=>V.buildingId===E.id&&V.id===P.floorId)??L.floors.find(V=>V.buildingId===E.id):void 0;K&&E&&W?Zt({level:"floor",projectId:K.id,buildingId:E.id,floorId:W.id}):K&&E?Zt({level:"building",projectId:K.id,buildingId:E.id}):K?Zt({level:"project",projectId:K.id}):Zt({level:"all-projects"}),p=!1,u=!1,m=!1,await ge(!0),N()}function z(){t.querySelectorAll("[data-pop-org]").forEach(k=>{k.addEventListener("click",()=>{const L=k.dataset.popOrg;if(L){if(L===y){p=!1,$e();return}ve(L)}})}),t.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",k=>{k.stopPropagation(),u=!u,$e(),u&&t.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),t.querySelector("[data-create-org-form]")?.addEventListener("submit",async k=>{if(k.preventDefault(),!e.createOrganization)return;const L=new FormData(k.currentTarget),K=String(L.get("orgName")??"").trim();if(!K)return;const E=await e.createOrganization(K);await ve(E.id)}),t.querySelectorAll('[data-pop-act="go-account"]').forEach(k=>{k.addEventListener("click",()=>{p=!1,u=!1,m=!1,i="account",window.location.hash="#account",ge(!0)})}),t.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{H()})}async function ge(k){const L=t.querySelector('[data-role="main-stage"]');if(!k&&L){const E=t.querySelector(".pacom-nav-rail");E&&(E.classList.toggle("is-collapsed",c),E.classList.toggle("is-mobile-open",m));const W=t.querySelector('[data-role="mobile-scrim"]');W&&W.classList.toggle("is-open",m),$e();return}t.innerHTML=`
      <div class="pacom-app-frame">
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-label="打开导航菜单">
            ${me("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Bn[i]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${ft(n.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${m?"is-open":""}" data-role="mobile-scrim"></div>

        <aside class="pacom-nav-rail ${c?"is-collapsed":""} ${m?"is-mobile-open":""}" aria-label="主导航">
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Yo}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${c?"展开侧栏":"收起侧栏"}" aria-label="${c?"展开侧栏":"收起侧栏"}">
              ${me("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="快速搜索（⌘K）" aria-label="打开全局快速搜索">
            ${me("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">⌘K</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Q()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${i==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${p}" title="${ft(l().name)} ｜ ${ft(n.displayName)}">
              ${x(l())}
              <span class="pacom-org-name">${ft(l().name)}</span>
              ${me("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,t.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{c=!c,p=!1,localStorage.setItem(ys,c?"1":"0");const E=t.querySelector(".pacom-nav-rail"),W=t.querySelector('[data-role="toggle-sidebar"]');E&&E.classList.toggle("is-collapsed",c),W&&(W.title=c?"展开侧栏":"收起侧栏",W.setAttribute("aria-label",W.title),W.innerHTML=me("panel-left",16)),$e()}),t.querySelector('[data-role="open-cmd"]')?.addEventListener("click",()=>{p=!1,$e(),h=!0,oe()}),t.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{m=!m,ge(!1)}),t.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{m=!1,p=!1,ge(!1)}),t.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",E=>{E.stopPropagation(),p=!p,$e()}),Ve(),$e(),oe();const K=t.querySelector('[data-role="main-stage"]');K&&await se(K)}const R=k=>{const L=k.target;p&&!L?.closest('[data-role="org-popover"]')&&!L?.closest('[data-role="org-menu-btn"]')&&(p=!1,$e())},G=k=>{if((k.metaKey||k.ctrlKey)&&k.key.toLowerCase()==="k"){k.preventDefault(),p=!1,$e(),h=!h,oe();return}k.key==="Escape"&&(h?(h=!1,oe()):p?(p=!1,$e()):m&&(m=!1,ge(!1)))},Z=()=>{i=Dn(),p=!1,m=!1,h=!1,ge(!0),N()};function B(){document.removeEventListener("click",R),document.removeEventListener("keydown",G),window.removeEventListener("hashchange",Z),za.get(t)===B&&za.delete(t)}za.set(t,B),document.addEventListener("click",R),document.addEventListener("keydown",G),window.addEventListener("hashchange",Z),await ge(!0),N()}const Vt=["password","sms"];function Ln(t){const e=no(t);return e==="cn"||e==="phone"}const Na=new WeakMap;function Ss(t){Na.get(t)?.()}function Xo(t,e,a,s){Na.get(t)?.(),t.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let n=!1,i=!1,c=(s?.prefillAccount??"").trim(),m="",p=Ln(c)?c:"",u="",v=!1,y=(s?.notice??"").trim(),$={},h="",F=!1,S="",g=0,l=null,x=0,I=null,N=1,Q="",J="",ee="",oe="",fe=!1,se=!1,H={},ae="",$e=0,Ve=null,ve=0,z=null,ge=null,R=null,G=null,Z=!1;const B=xs();function k(w){if(w.key==="Escape"){if(B.isOpen()){w.preventDefault(),B.close(!0);return}I&&(w.preventDefault(),Je())}}function L(w){const q=t.querySelector('[data-role="mode-seg"]'),ue=q?.querySelector(".au-mode-indicator"),pe=q?.querySelector('.au-mode-tab[aria-selected="true"]');!ue||!pe||(ue.style.transition=w?"":"none",ue.style.transform=`translateX(${pe.offsetLeft}px)`,ue.style.width=`${pe.offsetWidth}px`,w||(ue.offsetWidth,ue.style.transition=""))}function K(){L(!1)}function E(){g=0,l!==null&&(window.clearInterval(l),l=null)}function W(){$e=0,Ve!==null&&(window.clearInterval(Ve),Ve=null)}function V(){ge?.(),ge=null,R?.(),R=null}function X(){Z=!0,G?.(),G=null,V(),B.destroy(),E(),W(),document.removeEventListener("keydown",k),window.removeEventListener("resize",K),t.classList.remove("bare-login"),Na.get(t)===X&&Na.delete(t)}document.addEventListener("keydown",k),window.addEventListener("resize",K),Na.set(t,X);function le(w=60){E(),g=w,l=window.setInterval(()=>{g-=1,g<=0&&E();const q=t.querySelector('[data-act="send-sms"]');q&&(q.disabled=g>0,q.textContent=g>0?`${g} 秒后重发`:S?"重新获取":"获取验证码")},1e3)}function ot(w=60){W(),$e=w,Ve=window.setInterval(()=>{$e-=1,$e<=0&&W();const q=t.querySelector('[data-act="reset-resend"]');q&&(q.disabled=$e>0||se,q.textContent=$e>0?`${$e} 秒后重发`:"重新获取")},1e3)}function Re(w){y=w.trim();const q=t.querySelector('[data-role="login-notice"]');if(!y){q?.remove();return}if(q){const pe=q.querySelector("span");pe&&(pe.textContent=y);return}const ue=t.querySelector(".au-h1");ue&&ue.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${rn}<span>${o(y)}</span></div>`)}function de(){const w=t.querySelector("#au-login-ferr");if(w)if(h){w.hidden=!1;const q=w.querySelector('[data-role="ferr-text"]');q&&(q.textContent=h)}else w.hidden=!0}function O(w){const q=t.querySelector(`.au-field[data-f="${w}"]`),ue=t.querySelector(`#au-${w}`),pe=t.querySelector(`#au-${w}-err`),Oe=$[w]??"";q?.classList.toggle("bad",!!Oe),ue?.setAttribute("aria-invalid",Oe?"true":"false"),pe&&(pe.textContent=Oe)}function T(w,q){const ue=w.querySelector(`.au-field[data-f="${q}"]`),pe=w.querySelector(`#au-${q}`),Oe=w.querySelector(`#au-${q}-err`),ze=H[q]??"";ue?.classList.toggle("bad",!!ze),pe?.setAttribute("aria-invalid",ze?"true":"false"),Oe&&(Oe.textContent=ze)}function te(w){const q=w.querySelector("#au-rs-ferr");if(q)if(ae){q.hidden=!1;const ue=q.querySelector('[data-role="rs-ferr-text"]');ue&&(ue.textContent=ae)}else q.hidden=!0}function ye(){const w=t.querySelector('form[data-form="login"] fieldset'),q=t.querySelector('form[data-form="login"] button[type="submit"]');w&&(w.disabled=F),q&&(q.disabled=F,q.innerHTML=F?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function xe(w,q){B.close(!1),z=q??(document.activeElement instanceof HTMLElement?document.activeElement:null),I=w,Pe(),w==="reset"?t.querySelector(N===1?"#au-rs_id":"#au-rs_code")?.focus():t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Je(w=!0){if(!I)return;B.close(!1),I=null,ve+=1,se=!1,W(),V(),Pe();const q=z;z=null,w&&q&&document.contains(q)&&q.focus({preventScroll:!0})}function ht(w){const q=w?"au-account-scrim is-no-anim":"au-account-scrim";if(N===1){const pe=Q.trim().length>0&&!se;return`
        <div class="${q}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${pn}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${se?"disabled":""}>
                  <div class="au-field ${H.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Q)}" aria-invalid="${H.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(H.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${ae?"":"hidden"}>
                    ${Qt}
                    <span data-role="rs-ferr-text">${o(ae)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${pe?"":"disabled"}>
                ${se?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${q}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${pn}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${rn}<span>如该账户已注册，验证码已发送至 ${o(J)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${se?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${se?"disabled":""}>
                <div class="au-field ${H.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ee)}" aria-invalid="${H.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${$e>0||se?"disabled":""}>
                      ${$e>0?`${$e} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(H.rs_code??"")}</p>
                </div>

                <div class="au-field ${H.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Ca("au-rs-pwd-info","设置新密码说明",Mn)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${fe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(oe)}" aria-invalid="${H.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${fe?"隐藏密码":"显示密码"}">
                      ${fe?ta:ea}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(H.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${ae?"":"hidden"}>
                  ${Qt}
                  <span data-role="rs-ferr-text">${o(ae)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${se?"disabled":""}>
              ${se?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function Ge(w){return I?I==="reset"?ht(w):I==="contact"?Ls():"":""}function Pe(){const w=t.querySelector('[data-role="modal-host"]');if(!w)return;const q=w.childElementCount>0;if(V(),B.close(!1),w.innerHTML=Ge(q),!I)return;B.bind(w),ge=As(w.querySelector(".au-account-dlg")),R=Ds(w),w.querySelectorAll('[data-act="close-modal"]').forEach(De=>{De.addEventListener("click",()=>Je())}),w.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",De=>{De.target===De.currentTarget&&Je()});const ue=w.querySelector("#au-rs_id"),pe=w.querySelector('[data-role="reset-submit"]');ue?.addEventListener("input",()=>{Q=ue.value,pe&&(pe.disabled=Q.trim().length===0||se),(H.rs_id||ae)&&(delete H.rs_id,ae="",T(w,"rs_id"),te(w))}),w.querySelector("#au-reset-form")?.addEventListener("submit",async De=>{if(De.preventDefault(),se)return;H={},ae="";const Le=ut(ue?.value??Q);Q=Le;const _e=cn(Le);if(_e){H.rs_id=_e,T(w,"rs_id"),ue?.focus({preventScroll:!0});return}const Ne=++ve;se=!0,Pe();try{const mt=await e.sendVerificationCode({target:Le,purpose:"reset"});if(Z||I!=="reset"||Ne!==ve)return;se=!1,J=mt.maskedTarget||Xt(Le),ee="",oe="",H={},ae="",N=2,ot(mt.cooldownSeconds||60),Pe(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(mt){if(Z||I!=="reset"||Ne!==ve)return;se=!1,ae=mt instanceof Error?mt.message:"暂时无法发送验证码，请稍后再试。",Pe(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),w.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{se||(ve+=1,W(),N=1,ee="",oe="",H={},ae="",Pe(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Oe=w.querySelector("#au-rs_code"),ze=w.querySelector("#au-rs_pwd");Oe?.addEventListener("input",()=>{ee=Oe.value.replace(/\D/g,"").slice(0,6),Oe.value=ee,(H.rs_code||ae)&&(delete H.rs_code,ae="",T(w,"rs_code"),te(w))}),ze?.addEventListener("input",()=>{oe=ze.value,(H.rs_pwd||ae)&&(delete H.rs_pwd,ae="",T(w,"rs_pwd"),te(w))}),w.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",De=>{fe=!fe;const Le=De.currentTarget;if(ze){const _e=ze.selectionStart,Ne=ze.selectionEnd;ze.type=fe?"text":"password",ze.focus({preventScroll:!0}),_e!==null&&Ne!==null&&ze.setSelectionRange(_e,Ne)}Le.setAttribute("aria-label",fe?"隐藏密码":"显示密码"),Le.innerHTML=fe?ta:ea}),w.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if($e>0||se)return;const De=ut(Q),Le=++ve,_e=w.querySelector('[data-act="reset-resend"]');_e&&(_e.disabled=!0,_e.textContent="发送中…"),ae="",te(w);try{const Ne=await e.sendVerificationCode({target:De,purpose:"reset"});if(Z||I!=="reset"||N!==2||Le!==ve)return;J=Ne.maskedTarget||Xt(De),ot(Ne.cooldownSeconds||60),_e&&(_e.disabled=!0,_e.textContent=`${$e} 秒后重发`),Oe?.focus({preventScroll:!0})}catch(Ne){if(Z||I!=="reset"||N!==2||Le!==ve)return;_e&&(_e.disabled=!1,_e.textContent="重新获取"),ae=Ne instanceof Error?Ne.message:"暂时无法发送验证码，请稍后再试。",te(w)}}),w.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async De=>{if(De.preventDefault(),se)return;H={},ae="",/^\d{6}$/.test(ee.trim())||(H.rs_code="请输入 6 位验证码");const Le=_n(oe);if(Le&&(H.rs_pwd=Le),T(w,"rs_code"),T(w,"rs_pwd"),te(w),Object.keys(H).length>0){const Ne=Object.keys(H)[0];w.querySelector(`#au-${Ne}`)?.focus({preventScroll:!0});return}const _e=ut(Q);se=!0,Pe();try{if(await e.confirmPasswordReset({account:_e,verificationCode:ee.trim(),newPassword:oe}),Z)return;Je(!1),c=_e,m="",Ln(_e)&&(p=_e),h="",$={},n?tt("password",!1):(xt(),de()),Re("密码已重置，请使用新密码登录"),t.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(Ne){if(Z||I!=="reset")return;se=!1,ae=Ne instanceof Error?Ne.message:"验证码不正确或已过期，请检查后重试。",Pe(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function xt(){B.close(!1);const w=`
      <span data-role="login-novcode-wrap" ${S?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,q=n?`
        <div class="au-field ${$.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(p)}" aria-invalid="${$.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${g>0?"disabled":""}>
              ${g>0?`${g} 秒后重发`:S?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o($.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${S?`验证码已发送至 ${o(S)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${$.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(c)}" aria-invalid="${$.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${o($.id??"")}</p>
        </div>
      `,ue=n?`
        <div class="au-field ${$.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${w}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(u)}" aria-invalid="${$.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o($.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${$.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${i?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(m)}" aria-invalid="${$.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${i?"隐藏密码":"显示密码"}">
              ${i?ta:ea}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o($.pwd??"")}</p>
        </div>
      `,pe=t.querySelector('[data-role="fields-host"]');pe&&(pe.innerHTML=`${q}${ue}`,Ct(pe))}function tt(w,q=!1){const ue=w==="sms";n===ue||F||(ue&&!p.trim()&&Ln(c)?p=c.trim():!ue&&!c.trim()&&p.trim()&&(c=p.trim()),n=ue,$={},h="",t.querySelectorAll('[data-act="switch-mode"]').forEach(pe=>{const Oe=pe.dataset.mode===w;pe.setAttribute("aria-selected",String(Oe)),pe.tabIndex=Oe?0:-1,Oe&&q&&pe.focus({preventScroll:!0})}),L(!0),xt(),de(),q||(n?S?t.querySelector("#au-scode")?.focus({preventScroll:!0}):p.trim()?t.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):t.querySelector("#au-sphone")?.focus({preventScroll:!0}):t.querySelector(c.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function Ct(w){B.bind(w);const q=w.querySelector("#au-id"),ue=w.querySelector("#au-pwd"),pe=w.querySelector("#au-sphone"),Oe=w.querySelector("#au-scode");q?.addEventListener("input",()=>{c=q.value,($.id||h)&&(delete $.id,h="",O("id"),de())}),ue?.addEventListener("input",()=>{m=ue.value,($.pwd||h)&&(delete $.pwd,h="",O("pwd"),de())}),pe?.addEventListener("input",()=>{if(p=pe.value,x+=1,S||g>0){S="",E();const ze=w.querySelector("#au-sphone-hint");ze&&(ze.textContent="");const De=w.querySelector('[data-role="login-novcode-wrap"]');De&&(De.hidden=!0),B.close(!1);const Le=w.querySelector('[data-act="send-sms"]');Le&&(Le.disabled=!1,Le.textContent="获取验证码")}($.sphone||h)&&(delete $.sphone,h="",O("sphone"),de())}),Oe?.addEventListener("input",()=>{u=Oe.value.replace(/\D/g,"").slice(0,6),Oe.value=u,($.scode||h)&&(delete $.scode,h="",O("scode"),de())}),w.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",ze=>{i=!i;const De=ze.currentTarget,Le=w.querySelector("#au-pwd");if(Le){const _e=Le.selectionStart,Ne=Le.selectionEnd;Le.type=i?"text":"password",Le.focus({preventScroll:!0}),_e!==null&&Ne!==null&&Le.setSelectionRange(_e,Ne)}De.setAttribute("aria-label",i?"隐藏密码":"显示密码"),De.innerHTML=i?ta:ea}),w.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const ze=Jt(p);if(ze){$={...$,sphone:ze},O("sphone"),w.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete $.sphone,O("sphone");const De=ut(p),Le=++x,_e=w.querySelector('[data-act="send-sms"]');_e&&(_e.disabled=!0,_e.textContent="发送中…");try{const Ne=await e.sendVerificationCode({target:De,purpose:"login"});if(Z||Le!==x||ut(p)!==De)return;S=Ne.maskedTarget||Xt(De);const mt=w.querySelector("#au-sphone-hint");mt&&(mt.textContent=`验证码已发送至 ${S}`);const Et=w.querySelector('[data-role="login-novcode-wrap"]');Et&&(Et.hidden=!1),le(Ne.cooldownSeconds||60),_e&&(_e.disabled=!0,_e.textContent=`${g} 秒后重发`),w.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ne){if(Z||Le!==x||ut(p)!==De)return;_e&&(_e.disabled=!1,_e.textContent=S?"重新获取":"获取验证码"),h=Ne instanceof Error?Ne.message:"暂时无法发送验证码，请稍后再试。",de()}}),w.querySelector('[data-act="open-reset"]')?.addEventListener("click",ze=>{N=1,Q=(n?p:c).trim(),J="",ee="",oe="",fe=!1,se=!1,H={},ae="",W(),xe("reset",ze.currentTarget)})}t.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Fs}</div>
            <h1 class="au-h1">登录</h1>
            ${y?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${rn}<span>${o(y)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Qt}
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
        ${Cs()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.jpg" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,t.querySelector('input[name="keep"]')?.addEventListener("change",w=>{v=w.currentTarget.checked}),t.querySelector('form[data-form="login"]')?.addEventListener("submit",async w=>{if(w.preventDefault(),!F){if($={},h="",n){const q=Jt(p);q&&($.sphone=q),/^\d{6}$/.test(u.trim())||($.scode="请输入 6 位验证码"),O("sphone"),O("scode")}else c.trim()||($.id="请输入电子邮箱或手机号码"),m||($.pwd="请输入密码"),O("id"),O("pwd");if(de(),Object.keys($).length>0){const q=Object.keys($)[0];t.querySelector(`#au-${q}`)?.focus({preventScroll:!0});return}F=!0,ye();try{const q=await e.login({method:n?"sms":"password",account:ut(n?p:c),...n?{smsCode:u.trim()}:{password:m},rememberMe:v});if(Z)return;X(),a(q)}catch(q){if(Z)return;F=!1,h=q instanceof Error?q.message:n?"验证码不正确或已过期":"账户或密码不正确",ye(),de()}}}),t.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{s?.onOpenRegister?(X(),s.onOpenRegister()):window.location.hash="#register"}),t.querySelectorAll('[data-act="switch-mode"]').forEach(w=>{w.addEventListener("click",()=>{const q=w.dataset.mode;q&&tt(q,!1)}),w.addEventListener("keydown",q=>{const ue=n?"sms":"password",pe=Vt.indexOf(ue);q.key==="ArrowRight"?(q.preventDefault(),tt(Vt[(pe+1)%Vt.length],!0)):q.key==="ArrowLeft"?(q.preventDefault(),tt(Vt[(pe-1+Vt.length)%Vt.length],!0)):q.key==="Home"?(q.preventDefault(),tt(Vt[0],!0)):q.key==="End"&&(q.preventDefault(),tt(Vt[Vt.length-1],!0))})}),t.querySelector('[data-act="open-contact"]')?.addEventListener("click",w=>{xe("contact",w.currentTarget)}),xt(),L(!1),G=js(t),c.trim()&&t.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{Z||L(!1)})}const Ht=["join","apply"],va=1e3,Fa=50,sn=60,Es=110,Ua=new WeakMap;function Is(t){Ua.get(t)?.()}function ei(t,e,a){Ua.get(t)?.(),t.classList.add("bare-login");let s=!1,n=a.initialMode??"join",i=null,c=null,m=null,p=null,u=null,v=a.initialJoinReceipt??null,y=a.initialApplyReceipt??null,$="",h=!1,F=null;const S=(a.inviteToken??"").trim(),g=!!(a.isInviteRoute||S),l=a.currentSession??null;let x=!!(g&&S),I=null,N="",Q="",J="",ee="",oe="",fe=0,se=null,H=0,ae="",$e=!1,Ve=!1,ve=Kn(a.prefillCode??""),z="",ge=!1,R=0,G="",Z="",B="",k="",L="",K=!1,E=!1,W="",V=0,X=null,le=0,ot="",Re="",de="",O="",T="",te="",ye="",xe="",Je="",ht=!1,Ge="",Pe=0,xt=null,tt=0,Ct=null,w={},q="",ue=!1;const pe=xs();function Oe(D){if(D.key==="Escape"){if(pe.isOpen()){D.preventDefault(),pe.close(!0);return}i&&(D.preventDefault(),sa())}}function ze(D){const U=t.querySelector('[data-role="reg-seg"]'),ce=U?.querySelector(".au-mode-indicator"),re=U?.querySelector('.au-mode-tab[aria-selected="true"]');!ce||!re||(ce.style.transition=D?"":"none",ce.style.transform=`translateX(${re.offsetLeft}px)`,ce.style.width=`${re.offsetWidth}px`,D||(ce.offsetWidth,ce.style.transition=""))}function De(){ze(!1)}function Le(){V=0,X!==null&&(window.clearInterval(X),X=null)}function _e(){Pe=0,xt!==null&&(window.clearInterval(xt),xt=null)}function Ne(){fe=0,se!==null&&(window.clearInterval(se),se=null)}function mt(){p?.(),p=null,u?.(),u=null}function Et(){s=!0,F?.(),F=null,mt(),pe.destroy(),Le(),_e(),Ne(),Ct!==null&&(window.clearTimeout(Ct),Ct=null),document.removeEventListener("keydown",Oe),window.removeEventListener("resize",De),t.classList.remove("bare-login"),Ua.get(t)===Et&&Ua.delete(t)}document.addEventListener("keydown",Oe),window.addEventListener("resize",De),Ua.set(t,Et);function Ma(D){Le(),V=D,X=window.setInterval(()=>{V-=1,V<=0&&Le();const U=t.querySelector('[data-act="jn-send-code"]');U&&(U.disabled=V>0,U.textContent=V>0?`${V} 秒后重发`:W?"重新获取":"获取验证码")},1e3)}function Wa(D){_e(),Pe=D,xt=window.setInterval(()=>{Pe-=1,Pe<=0&&_e();const U=t.querySelector('[data-act="ap-send-code"]');U&&(U.disabled=Pe>0,U.textContent=Pe>0?`${Pe} 秒后重发`:Ge?"重新获取":"获取验证码")},1e3)}function at(){const D=t.querySelector("#au-reg-ferr");if(D)if(q){D.hidden=!1;const U=D.querySelector('[data-role="ferr-text"]');U&&(U.textContent=q)}else D.hidden=!0}function Te(D){const U=t.querySelector(`.au-field[data-f="${D}"]`),ce=t.querySelector(`#au-${D}`),re=t.querySelector(`#au-${D}-err`),be=w[D]??"";U?.classList.toggle("bad",!!be),ce?.setAttribute("aria-invalid",be?"true":"false"),re&&(re.textContent=be)}function Mt(D,U){const ce=t.querySelector("form[data-reg-form] fieldset"),re=t.querySelector('form[data-reg-form] button[type="submit"]');ce&&(ce.disabled=ue),re&&(re.disabled=ue,re.innerHTML=ue?`<span class="au-spinner" aria-hidden="true"></span><span>${o(D)}</span>`:`<span>${o(U)}</span>`)}function Wt(D,U){pe.close(!1),c=U??(document.activeElement instanceof HTMLElement?document.activeElement:null),i=D,Gt(),t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function sa(){if(!i)return;i=null,m=null,mt(),Gt();const D=c;c=null,D&&document.contains(D)&&D.focus({preventScroll:!0})}function Ga(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${pn}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              <a class="au-consent-link" href="${Ja}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${Ja}" target="_blank" rel="noopener noreferrer">使用条款</a>。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Ft(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${pn}</button>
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
    `}function Gt(){const D=t.querySelector('[data-role="modal-host"]');if(D){if(mt(),!i){D.innerHTML="";return}D.innerHTML=i==="contact"?Ls():i==="withdraw_confirm"?Ft():Ga(),p=As(D.querySelector(".au-account-dlg")),u=Ds(D),D.querySelectorAll('[data-act="close-modal"]').forEach(U=>{U.addEventListener("click",()=>sa())}),D.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",U=>{U.target===U.currentTarget&&sa()}),D.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const U=m;m=null,i=null,mt(),Gt(),U?.()}),D.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!v||!e.withdrawJoinApplication||h)){i=null,mt(),Gt(),h=!0,q="",It();try{if(await e.withdrawJoinApplication(v.requestId,v.withdrawToken),s)return;h=!1,v=null,k="",W="",le+=1,Le(),$="申请已撤回，修改信息并重新验证后即可再次提交。",It()}catch(U){if(s)return;h=!1,q=U instanceof Error?U.message:"暂时无法撤回申请，请稍后再试。",It()}}})}}function $t(D,U,ce,re){return`
      <div class="au-field au-consent-field ${w[re]?"bad":""}" data-f="${re}">
        <div class="au-check au-consent-row">
          <input id="${D}" type="checkbox" name="${U}" ${ce?"checked":""} aria-invalid="${w[re]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${D}">我已阅读并同意 PACOM </label><a class="au-consent-link" href="${Ja}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${D}">和</label><a class="au-consent-link" href="${Ja}" target="_blank" rel="noopener noreferrer">使用条款</a>
          </span>
        </div>
        <p class="au-err" id="au-${re}-err" aria-live="polite">${o(w[re]??"")}</p>
      </div>
    `}async function Oa(D){const U=D.replace(/\D/g,"");if(U.length!==9){z="",ge=!1,Pt();return}const ce=++R;ge=!0,z="",Pt();try{const re=await e.resolveInviteCode(U);if(s||ce!==R)return;ge=!1,re.valid&&re.organizationName?(z=re.organizationName,delete w.jn_code):(z="",w.jn_code=re.message??"邀请码不正确或已失效，请向机构管理员确认。"),Te("jn_code"),Pt()}catch(re){if(s||ce!==R)return;ge=!1,z="",w.jn_code=re instanceof Error?re.message:"暂时无法核验邀请码，请稍后再试。",Te("jn_code"),Pt()}}function Pt(){const D=t.querySelector('[data-role="jn-code-match"]'),U=t.querySelector('[data-role="jn-nocode-wrap"]');D&&(z?(D.hidden=!1,D.innerHTML=`${Qn}<span>目标机构：${o(z)}</span>`):(D.hidden=!0,D.innerHTML="")),U&&(U.hidden=!!z)}function yt(){const D=`
      <span data-role="jn-nocode-wrap" ${z?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,U=`
      <span data-role="jn-novcode-wrap" ${W?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${$?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${rn}<span>${o($)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${ue?"disabled":""}>
          <div class="au-field ${w.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${D}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ve)}" aria-invalid="${w.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${z?"":"hidden"}>
              ${z?`${Qn}<span>目标机构：${o(z)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(w.jn_code??"")}</p>
          </div>

          <div class="au-field ${w.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(G)}" aria-invalid="${w.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(w.jn_name??"")}</p>
          </div>

          <div class="au-field ${w.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(Z)}" aria-invalid="${w.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(w.jn_dept??"")}</p>
          </div>

          <div class="au-field ${w.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(B)}" aria-invalid="${w.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${V>0?"disabled":""}>
                ${V>0?`${V} 秒后重发`:W?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(w.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${W?`验证码已发送至 ${o(W)}`:""}</p>
          </div>

          <div class="au-field ${w.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${U}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(k)}" aria-invalid="${w.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(w.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${w.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Ca("au-jn-pwd-info","设置密码说明",Mn)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${K?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(L)}" aria-invalid="${w.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${K?"隐藏密码":"显示密码"}">
                ${K?ta:ea}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(w.jn_pwd??"")}</p>
          </div>

          ${$t("au-jn_consent","jn_consent",E,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${q?"":"hidden"}>
            ${Qt}
            <span data-role="ferr-text">${o(q)}</span>
          </div>

          <button type="submit" class="au-primary" ${ue?"disabled":""}>
            ${ue?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function He(){const D=Xn(Re),U=Nt(Je),ce=U>=va*.8?`${U} / ${va}`:"",re=`
      <span data-role="ap-novcode-wrap" ${Ge?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${ue?"disabled":""}>
          <div class="au-field ${w.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Ca("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(ot)}" aria-invalid="${w.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(w.ap_org??"")}</p>
          </div>

          <div class="au-field ${w.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${Re?"":"is-placeholder"}" aria-label="省份" aria-invalid="${w.ap_region?"true":"false"}">
                  <option value="" ${Re?"":"selected"}>省份</option>
                  ${oo.map(([be])=>`<option value="${o(be)}" ${Re===be?"selected":""}>${o(be)}</option>`).join("")}
                </select>
                ${es}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${de?"":"is-placeholder"}" aria-label="城市" ${Re?"":"disabled"} aria-invalid="${w.ap_region?"true":"false"}">
                  <option value="" ${de?"":"selected"}>城市</option>
                  ${D.map(be=>`<option value="${o(be)}" ${de===be?"selected":""}>${o(be)}</option>`).join("")}
                </select>
                ${es}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(w.ap_region??"")}</p>
          </div>

          <div class="au-field ${w.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(O)}" aria-invalid="${w.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(w.ap_name??"")}</p>
          </div>

          <div class="au-field ${w.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(T)}" aria-invalid="${w.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(w.ap_dept??"")}</p>
          </div>

          <div class="au-field ${w.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Ca("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(te)}" aria-invalid="${w.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(w.ap_email??"")}</p>
          </div>

          <div class="au-field ${w.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ye)}" aria-invalid="${w.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Pe>0?"disabled":""}>
                ${Pe>0?`${Pe} 秒后重发`:Ge?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(w.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Ge?`验证码已发送至 ${o(Ge)}`:""}</p>
          </div>

          <div class="au-field ${w.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${re}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(xe)}" aria-invalid="${w.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(w.ap_sms??"")}</p>
          </div>

          <div class="au-field ${w.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${w.ap_overview?"true":"false"}">${o(Je)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(w.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${ce?"":"hidden"}>${o(ce)}</p>
          </div>

          ${$t("au-ap_consent","ap_consent",ht,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${q?"":"hidden"}>
            ${Qt}
            <span data-role="ferr-text">${o(q)}</span>
          </div>

          <button type="submit" class="au-primary" ${ue?"disabled":""}>
            ${ue?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function vt(){const D=cn(B);if(D){w.jn_account=D,Te("jn_account"),t.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete w.jn_account,Te("jn_account");const U=ut(B),ce=++le,re=t.querySelector('[data-act="jn-send-code"]');re&&(re.disabled=!0,re.textContent="发送中…");try{const be=await e.sendVerificationCode({target:U,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(s||ce!==le||ut(B)!==U)return;W=be.maskedTarget||Xt(U);const Qe=t.querySelector("#au-jn_account-hint");Qe&&(Qe.textContent=`验证码已发送至 ${W}`);const Ce=t.querySelector('[data-role="jn-novcode-wrap"]');Ce&&(Ce.hidden=!1),Ma(be.cooldownSeconds||60),re&&(re.disabled=!0,re.textContent=`${V} 秒后重发`),t.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(be){if(s||ce!==le||ut(B)!==U)return;re&&(re.disabled=!1,re.textContent=W?"重新获取":"获取验证码"),q=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",at()}}async function oa(){const D=Jt(ye);if(D){w.ap_phone=D,Te("ap_phone"),t.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete w.ap_phone,Te("ap_phone");const U=ut(ye),ce=++tt,re=t.querySelector('[data-act="ap-send-code"]');re&&(re.disabled=!0,re.textContent="发送中…");try{const be=await e.sendVerificationCode({target:U,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(s||ce!==tt||ut(ye)!==U)return;Ge=be.maskedTarget||Xt(U);const Qe=t.querySelector("#au-ap_phone-hint");Qe&&(Qe.textContent=`验证码已发送至 ${Ge}`);const Ce=t.querySelector('[data-role="ap-novcode-wrap"]');Ce&&(Ce.hidden=!1),Wa(be.cooldownSeconds||60),re&&(re.disabled=!0,re.textContent=`${Pe} 秒后重发`),t.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(be){if(s||ce!==tt||ut(ye)!==U)return;re&&(re.disabled=!1,re.textContent=Ge?"重新获取":"获取验证码"),q=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",at()}}function ba(D){pe.bind(D);const U=D.querySelector("#au-jn_code"),ce=D.querySelector("#au-jn_name"),re=D.querySelector("#au-jn_dept"),be=D.querySelector("#au-jn_account"),Qe=D.querySelector("#au-jn_vcode"),Ce=D.querySelector("#au-jn_pwd"),lt=D.querySelector("#au-jn_consent");U?.addEventListener("input",()=>{ve=Kn(U.value),U.value=ve,(w.jn_code||q)&&(delete w.jn_code,q="",Te("jn_code"),at()),Oa(ve)}),ce?.addEventListener("input",()=>{G=ce.value,(w.jn_name||q)&&(delete w.jn_name,q="",Te("jn_name"),at())}),re?.addEventListener("input",()=>{Z=re.value,w.jn_dept&&(delete w.jn_dept,Te("jn_dept"))}),be?.addEventListener("input",()=>{if(B=be.value,le+=1,W||V>0){W="",Le();const Xe=D.querySelector("#au-jn_account-hint");Xe&&(Xe.textContent="");const Be=D.querySelector('[data-role="jn-novcode-wrap"]');Be&&(Be.hidden=!0),pe.close(!1);const we=D.querySelector('[data-act="jn-send-code"]');we&&(we.disabled=!1,we.textContent="获取验证码")}(w.jn_account||q)&&(delete w.jn_account,q="",Te("jn_account"),at())}),Qe?.addEventListener("input",()=>{k=Qe.value.replace(/\D/g,"").slice(0,6),Qe.value=k,(w.jn_vcode||q)&&(delete w.jn_vcode,q="",Te("jn_vcode"),at())}),Ce?.addEventListener("input",()=>{L=Ce.value,(w.jn_pwd||q)&&(delete w.jn_pwd,q="",Te("jn_pwd"),at())}),lt?.addEventListener("change",()=>{E=lt.checked,E&&w.jn_consent&&(delete w.jn_consent,Te("jn_consent"))}),D.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Xe=>{K=!K;const Be=Xe.currentTarget;if(Ce){const we=Ce.selectionStart,Fe=Ce.selectionEnd;Ce.type=K?"text":"password",Ce.focus({preventScroll:!0}),we!==null&&Fe!==null&&Ce.setSelectionRange(we,Fe)}Be.setAttribute("aria-label",K?"隐藏密码":"显示密码"),Be.innerHTML=K?ta:ea}),D.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Xe=>{const Be=cn(B);if(Be){w.jn_account=Be,Te("jn_account"),be?.focus({preventScroll:!0});return}if(!E){m=()=>{E=!0,lt&&(lt.checked=!0),delete w.jn_consent,Te("jn_consent"),vt()},Wt("consent_ask",Xe.currentTarget);return}vt()}),D.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Xe=>{if(Xe.preventDefault(),ue)return;w={},q="",$&&($="",D.querySelector('[data-role="jn-form-notice"]')?.remove());const Be=ve.replace(/\D/g,"");if(Be.length!==9)w.jn_code="请输入 9 位机构邀请码";else if(!z){const Se=++R;ge=!0;try{const Ze=await e.resolveInviteCode(Be);if(s||Se!==R)return;ge=!1,Ze.valid&&Ze.organizationName?(z=Ze.organizationName,Pt()):w.jn_code=Ze.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(Ze){if(s||Se!==R)return;ge=!1,w.jn_code=Ze instanceof Error?Ze.message:"暂时无法核验邀请码，请稍后再试。"}}G.trim()?Nt(G.trim())>Fa&&(w.jn_name=`姓名不超过 ${Fa} 个字`):w.jn_name="请输入姓名",Nt(Z.trim())>sn&&(w.jn_dept=`部门 / 职务不超过 ${sn} 个字`);const we=cn(B);we&&(w.jn_account=we),/^\d{6}$/.test(k.trim())||(w.jn_vcode="请输入 6 位验证码");const Fe=_n(L);Fe&&(w.jn_pwd=Fe),E||(w.jn_consent="请阅读并同意隐私政策和使用条款");for(const Se of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Te(Se);if(at(),Object.keys(w).length>0){const Se=Object.keys(w)[0];D.querySelector(`#au-${Se}`)?.focus({preventScroll:!0});return}ue=!0,Mt("正在提交…","注册并申请加入");try{if(v=await e.registerAndJoin({inviteCode:Be,displayName:G.trim(),departmentTitle:Z.trim()||void 0,account:ut(B),verificationCode:k.trim(),password:L,consentAcceptedAt:new Date().toISOString()}),s)return;ue=!1,It()}catch(Se){if(s)return;ue=!1,q=Se instanceof Error?Se.message:"暂时无法提交申请，请稍后再试。",Mt("正在提交…","注册并申请加入"),at()}})}function ha(D){pe.bind(D),io(D);const U=D.querySelector("#au-ap_org"),ce=D.querySelector("#au-ap_prov"),re=D.querySelector("#au-ap_city"),be=D.querySelector("#au-ap_name"),Qe=D.querySelector("#au-ap_dept"),Ce=D.querySelector("#au-ap_email"),lt=D.querySelector("#au-ap_phone"),Xe=D.querySelector("#au-ap_sms"),Be=D.querySelector("#au-ap_overview"),we=D.querySelector("#au-ap_overview-count"),Fe=D.querySelector("#au-ap_consent");U?.addEventListener("input",()=>{ot=U.value,(w.ap_org||q)&&(delete w.ap_org,q="",Te("ap_org"),at())}),ce?.addEventListener("change",()=>{Re=ce.value,ce.classList.toggle("is-placeholder",!Re);const Se=Xn(Re);de=Se.length===1?Se[0]:"",re&&(re.disabled=!Re,re.innerHTML=`<option value="" ${de?"":"selected"}>城市</option>`+Se.map(Ze=>`<option value="${o(Ze)}" ${de===Ze?"selected":""}>${o(Ze)}</option>`).join(""),re.classList.toggle("is-placeholder",!de)),Re&&de&&w.ap_region&&(delete w.ap_region,Te("ap_region"))}),re?.addEventListener("change",()=>{de=re.value,re.classList.toggle("is-placeholder",!de),Re&&de&&w.ap_region&&(delete w.ap_region,Te("ap_region"))}),be?.addEventListener("input",()=>{O=be.value,(w.ap_name||q)&&(delete w.ap_name,q="",Te("ap_name"),at())}),Qe?.addEventListener("input",()=>{T=Qe.value,w.ap_dept&&(delete w.ap_dept,Te("ap_dept"))}),Ce?.addEventListener("input",()=>{te=Ce.value,(w.ap_email||q)&&(delete w.ap_email,q="",Te("ap_email"),at())}),lt?.addEventListener("input",()=>{if(ye=lt.value,tt+=1,Ge||Pe>0){Ge="",_e();const Se=D.querySelector("#au-ap_phone-hint");Se&&(Se.textContent="");const Ze=D.querySelector('[data-role="ap-novcode-wrap"]');Ze&&(Ze.hidden=!0),pe.close(!1);const rt=D.querySelector('[data-act="ap-send-code"]');rt&&(rt.disabled=!1,rt.textContent="获取验证码")}(w.ap_phone||q)&&(delete w.ap_phone,q="",Te("ap_phone"),at())}),Xe?.addEventListener("input",()=>{xe=Xe.value.replace(/\D/g,"").slice(0,6),Xe.value=xe,(w.ap_sms||q)&&(delete w.ap_sms,q="",Te("ap_sms"),at())}),Be?.addEventListener("input",()=>{Je=Be.value;const Se=Nt(Je);we&&(Se>=va*.8?(we.textContent=`${Se} / ${va}`,we.hidden=!1):we.hidden=!0),w.ap_overview&&Se<=va&&(delete w.ap_overview,Te("ap_overview"))}),Fe?.addEventListener("change",()=>{ht=Fe.checked,ht&&w.ap_consent&&(delete w.ap_consent,Te("ap_consent"))}),D.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Se=>{const Ze=Jt(ye);if(Ze){w.ap_phone=Ze,Te("ap_phone"),lt?.focus({preventScroll:!0});return}if(!ht){m=()=>{ht=!0,Fe&&(Fe.checked=!0),delete w.ap_consent,Te("ap_consent"),oa()},Wt("consent_ask",Se.currentTarget);return}oa()}),D.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Se=>{if(Se.preventDefault(),ue)return;w={},q="",ot.trim()?Nt(ot.trim())>Es&&(w.ap_org=`机构名称不超过 ${Es} 个字`):w.ap_org="请输入机构名称",(!Re||!de)&&(w.ap_region="请选择所在地区"),O.trim()?Nt(O.trim())>Fa&&(w.ap_name=`姓名不超过 ${Fa} 个字`):w.ap_name="请输入姓名",Nt(T.trim())>sn&&(w.ap_dept=`部门 / 职务不超过 ${sn} 个字`),Ya(te)||(w.ap_email="请输入有效的电子邮箱");const Ze=Jt(ye);Ze&&(w.ap_phone=Ze),/^\d{6}$/.test(xe.trim())||(w.ap_sms="请输入 6 位短信验证码"),Nt(Je)>va&&(w.ap_overview=`项目概况不超过 ${va} 个字`),ht||(w.ap_consent="请阅读并同意隐私政策和使用条款");for(const rt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Te(rt);if(at(),Object.keys(w).length>0){const rt=Object.keys(w)[0],wt=rt==="ap_region"?Re?"au-ap_city":"au-ap_prov":`au-${rt}`;D.querySelector(`#${wt}`)?.focus({preventScroll:!0});return}ue=!0,Mt("正在提交…","提交开通申请");try{if(y=await e.submitOrgApplication({organizationName:ot.trim(),province:Re,city:de,contactName:O.trim(),departmentTitle:T.trim()||void 0,email:ut(te),phone:ut(ye),smsCode:xe.trim(),projectOverview:Je.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),s)return;ue=!1,It()}catch(rt){if(s)return;ue=!1,q=rt instanceof Error?rt.message:"暂时无法提交开通申请，请稍后再试。",Mt("正在提交…","提交开通申请"),at()}})}function ia(){pe.close(!1);const D=t.querySelector('[data-role="reg-body-host"]');D&&(n==="join"?(D.innerHTML=yt(),ba(D)):(D.innerHTML=He(),ha(D)))}function At(D,U=!1){n===D||ue||(n=D,w={},q="",$="",t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(ce=>{const re=ce.dataset.tab===D;ce.setAttribute("aria-selected",String(re)),ce.tabIndex=re?0:-1,re&&U&&ce.focus({preventScroll:!0})}),ze(!0),ia(),t.querySelector(".au-left")?.scrollTo({top:0}))}function ya(){if(y)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(y.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(y.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${In}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(y.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const D=v;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(D.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(D.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(D.requestId)}" aria-label="复制申请单号" title="复制申请单号">${In}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(D.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(D.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${q?"":"hidden"}>
          ${Qt}
          <span data-role="ferr-text">${o(q)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${e.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${h?"disabled":""}>${h?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Ta(D){Ne(),fe=D,se=window.setInterval(()=>{fe-=1,fe<=0&&Ne();const U=t.querySelector('[data-act="iv-send-sec"]');U&&(U.disabled=fe>0,U.textContent=fe>0?`${fe} 秒后重发`:oe?"重新获取":"获取验证码")},1e3)}function Ot(D){return D.requiredSecondaryChannel!==void 0?D.requiredSecondaryChannel:ja(D.kind,D.role,D.targetChannel)}function la(D){return ut(D).toLowerCase().replace(/[\s\-()]/g,"")}function $a(D,U){if(!D)return!1;const ce=la(U.targetValue);if(!ce)return!1;const re=U.targetChannel==="email"?D.email:D.phone;return!!re&&la(re)===ce}async function ra(D){const U=D==="phone"?Jt(J):Ya(J)?"":"请输入有效的电子邮箱";if(U){w.iv_sec=U,Te("iv_sec"),t.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete w.iv_sec,Te("iv_sec");const ce=ut(J),re=++H,be=t.querySelector('[data-act="iv-send-sec"]');be&&(be.disabled=!0,be.textContent="发送中…");try{const Qe=await e.sendVerificationCode({target:ce,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(s||re!==H||ut(J)!==ce)return;oe=Qe.maskedTarget||Xt(ce);const Ce=t.querySelector("#au-iv_sec-hint");Ce&&(Ce.textContent=`验证码已发送至 ${oe}`);const lt=t.querySelector('[data-role="iv-novcode-wrap"]');lt&&(lt.hidden=!1),Ta(Qe.cooldownSeconds||60),be&&(be.disabled=!0,be.textContent=`${fe} 秒后重发`),t.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Qe){if(s||re!==H||ut(J)!==ce)return;be&&(be.disabled=!1,be.textContent=oe?"重新获取":"获取验证码"),q=Qe instanceof Error?Qe.message:"暂时无法发送验证码，请稍后再试。",at()}}function wa(){if(x)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(I&&I.status==="accepted"){const we=I.kind==="owner",Fe=we?"机构已完成开通":"邀请已被接受",Se=l?`该${we?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(I.organizationName)}</b>。`:`该${we?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(I.organizationName)}</b>。`;return{title:`${Fe} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Fe}</h1>
          <p class="au-lead">${Se}</p>
          <button type="button" class="au-secondary" data-act="${l?"iv-back-ws":"back-login"}"><span>${l?"进入工作区":"前往登录"}</span></button>
        `}}if(N||!I||I.status!=="pending"){const we=I?.kind==="owner",Fe=I?.organizationName?o(I.organizationName):"",Se=I?.inviterName?o(I.inviterName):"机构管理员";let Ze="邀请链接已失效",rt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return N?rt=o(N):I?.status==="expired"?(Ze=we?"开通链接已过期":"邀请链接已过期",rt=we?`开通${Fe?`<b>${Fe}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${Fe?`<b>${Fe}</b>的`:""}邀请链接已过期，请联系${Se}重新发送。`):I?.status==="revoked"&&(Ze=we?"开通链接已撤销":"邀请已撤销",rt=we?`开通${Fe?`<b>${Fe}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${Fe?`<b>${Fe}</b>的`:""}邀请已被撤销，如需加入请联系${Se}重新发送。`),{title:`${Ze} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Ze}</h1>
          <p class="au-lead">${rt}</p>
          <button type="button" class="au-secondary" data-act="${l?"iv-back-ws":"back-login"}"><span>${l?"返回工作区":"返回登录"}</span></button>
        `}}const D=I,U=D.kind==="owner",ce=U?"开通机构":"加入机构",re=D.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",be=D.targetChannel==="phone"?Yn(D.targetValue):D.targetValue;if(l){if($a(l,D)){const Ze=U?`<b>${o(D.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(D.expiresAt)}</span>`:`${o(D.inviterName||"机构管理员")}邀请你以${o(D.roleLabel||"成员")}身份加入<b>${o(D.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(D.expiresAt)}</span>`;return{title:`${ce} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${ce}</h1>
            <p class="au-lead">${Ze}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(D.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(D.roleLabel||(U?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(l.displayName)} ｜ ${o(be)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${q?"":"hidden"}>
              ${Qt}
              <span data-role="ferr-text">${o(q)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${ue?"disabled":""}>
              ${ue?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${U?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const we=Xt(D.targetValue),Fe=l.email||(l.phone?Yn(l.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${U?`该开通链接面向 <b>${o(we)}</b> 开通${o(D.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(we)}</b> 加入${o(D.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(l.displayName)}${Fe?` ｜ ${o(Fe)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(we)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(D.accountExists){const we=U?`<b>${o(D.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(D.expiresAt)}</span>`:`${o(D.inviterName||"机构管理员")}邀请你以${o(D.roleLabel||"成员")}身份加入<b>${o(D.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(D.expiresAt)}</span>`;return{title:`${ce} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${ce}</h1>
          <p class="au-lead">${we}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(D.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(D.roleLabel||(U?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(be)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${U?"登录并开通":"登录并加入"}</span></button>
        `}}const Qe=U?`<b>${o(D.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(D.expiresAt)}</span>`:`${o(D.inviterName||"机构管理员")}邀请你以${o(D.roleLabel||"成员")}身份加入<b>${o(D.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(D.expiresAt)}</span>`,Ce=U?"完成开通":"注册并加入",lt=Ot(D),Xe=U?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Jn}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${D.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(be)}</span>
            </div>
            ${D.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${D.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(D.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${re}</span>
            <span class="au-lab-status">${Jn}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(be)}</span>
          </div>
        </div>`,Be=lt?(()=>{const we=lt==="phone",Fe=we?"手机号码":"电子邮箱",Se=we?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",Ze=we?"短信验证码":"邮件验证码",rt=we?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${w.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${Fe}</label>
                  ${Ca("au-iv-sec-info",`${Fe}说明`,[Se])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${we?"tel":"email"}" inputmode="${we?"tel":"email"}" autocomplete="${we?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(J)}" aria-invalid="${w.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${fe>0?"disabled":""}>
                  ${fe>0?`${fe} 秒后重发`:oe?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(w.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${oe?`验证码已发送至 ${o(oe)}`:""}</p>
            </div>

            <div class="au-field ${w.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${Ze}</label>
                <span data-role="iv-novcode-wrap" ${oe?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${rt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ee)}" aria-invalid="${w.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(w.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${ce} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${ce}</h1>
        <p class="au-lead">${Qe}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${ue?"disabled":""}>
            ${Xe}

            <div class="au-field ${w.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(Q)}" aria-invalid="${w.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(w.iv_name??"")}</p>
            </div>

            ${Be}

            <div class="au-field ${w.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Ca("au-iv-pwd-info","设置密码说明",Mn)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${$e?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ae)}" aria-invalid="${w.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${$e?"隐藏密码":"显示密码"}">
                  ${$e?ta:ea}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(w.iv_pwd??"")}</p>
            </div>

            ${$t("au-iv_consent","iv_consent",Ve,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${q?"":"hidden"}>
              ${Qt}
              <span data-role="ferr-text">${o(q)}</span>
            </div>

            <button type="submit" class="au-primary" ${ue?"disabled":""}>
              ${ue?`<span class="au-spinner" aria-hidden="true"></span><span>${U?"正在开通…":"正在提交…"}</span>`:`<span>${Ce}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function qa(){pe.bind(t),t.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{Et(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),t.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!I)return;const Be=`#invite?token=${encodeURIComponent(I.token)}`,we=I.kind==="owner"?`登录后即可开通${I.organizationName}`:`登录后即可加入${I.organizationName}`;Et(),a.onGoLoginForInvite?a.onGoLoginForInvite(I.targetValue,we,Be):a.onBackToLogin()}),t.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!I)return;const Be=`#invite?token=${encodeURIComponent(I.token)}`,Fe=`请使用 ${Xt(I.targetValue)} 登录以${I.kind==="owner"?"开通机构":"接受邀请"}`;Et(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(Be,Fe):a.onBackToLogin()}),t.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(ue||!I)){ue=!0,q="",It();try{const Be=await e.acceptInvitation({token:I.token});if(s)return;Et(),a.onAuthenticated(Be)}catch(Be){if(s)return;ue=!1,q=Be instanceof Error?Be.message:"暂时无法确认加入，请稍后再试。",It()}}});const D=t.querySelector('form[data-reg-form="invite"]');if(!D||!I)return;const U=t.querySelector("#au-iv_name"),ce=t.querySelector("#au-iv_sec"),re=t.querySelector("#au-iv_seccode"),be=t.querySelector("#au-iv_pwd"),Qe=t.querySelector("#au-iv_consent"),Ce=I.kind==="owner",lt=Ce?"完成开通":"注册并加入",Xe=Ot(I);U?.addEventListener("input",()=>{Q=U.value,(w.iv_name||q)&&(delete w.iv_name,q="",Te("iv_name"),at())}),ce?.addEventListener("input",()=>{if(J=ce.value,H+=1,oe||fe>0){oe="",Ne();const Be=t.querySelector("#au-iv_sec-hint");Be&&(Be.textContent="");const we=t.querySelector('[data-role="iv-novcode-wrap"]');we&&(we.hidden=!0),pe.close(!1);const Fe=t.querySelector('[data-act="iv-send-sec"]');Fe&&(Fe.disabled=!1,Fe.textContent="获取验证码")}(w.iv_sec||q)&&(delete w.iv_sec,q="",Te("iv_sec"),at())}),re?.addEventListener("input",()=>{ee=re.value.replace(/\D/g,"").slice(0,6),re.value=ee,(w.iv_seccode||q)&&(delete w.iv_seccode,q="",Te("iv_seccode"),at())}),be?.addEventListener("input",()=>{ae=be.value,(w.iv_pwd||q)&&(delete w.iv_pwd,q="",Te("iv_pwd"),at())}),Qe?.addEventListener("change",()=>{Ve=Qe.checked,Ve&&w.iv_consent&&(delete w.iv_consent,Te("iv_consent"))}),t.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",Be=>{if(!Xe)return;const we=Xe==="phone"?Jt(J):Ya(J)?"":"请输入有效的电子邮箱";if(we){w.iv_sec=we,Te("iv_sec"),ce?.focus({preventScroll:!0});return}if(!Ve){m=()=>{Ve=!0,Qe&&(Qe.checked=!0),delete w.iv_consent,Te("iv_consent"),ra(Xe)},Wt("consent_ask",Be.currentTarget);return}ra(Xe)}),t.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",Be=>{$e=!$e;const we=Be.currentTarget;if(be){const Fe=be.selectionStart,Se=be.selectionEnd;be.type=$e?"text":"password",be.focus({preventScroll:!0}),Fe!==null&&Se!==null&&be.setSelectionRange(Fe,Se)}we.setAttribute("aria-label",$e?"隐藏密码":"显示密码"),we.innerHTML=$e?ta:ea}),D.addEventListener("submit",async Be=>{if(Be.preventDefault(),ue||!I)return;if(w={},q="",Q.trim()?Nt(Q.trim())>Fa&&(w.iv_name=`姓名不超过 ${Fa} 个字`):w.iv_name="请输入姓名",Xe){const Se=Xe==="phone"?Jt(J):Ya(J)?"":"请输入有效的电子邮箱";Se&&(w.iv_sec=Se),/^\d{6}$/.test(ee.trim())||(w.iv_seccode=Xe==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const we=_n(ae);we&&(w.iv_pwd=we),Ve||(w.iv_consent="请阅读并同意隐私政策和使用条款");const Fe=Xe?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Se of Fe)Te(Se);if(at(),Object.keys(w).length>0){const Se=Object.keys(w)[0];t.querySelector(`#au-${Se}`)?.focus({preventScroll:!0});return}ue=!0,Mt(Ce?"正在开通…":"正在提交…",lt);try{const Se=await e.acceptInvitation({token:I.token,displayName:Q.trim(),password:ae,consentAcceptedAt:new Date().toISOString(),...Xe?{secondaryContact:ut(J),secondaryVerificationCode:ee.trim()}:{}});if(s)return;Et(),a.onAuthenticated(Se)}catch(Se){if(s)return;ue=!1,q=Se instanceof Error?Se.message:"暂时无法完成激活，请稍后再试。",Mt(Ce?"正在开通…":"正在提交…",lt),at()}})}function It(){F?.(),F=null,pe.close(!1);let D="";if(v||y){const U=ya();document.title=U.title,D=U.bodyHtml}else if(g){const U=wa();document.title=U.title,D=U.bodyHtml}else document.title="注册 ｜ PACOM Station",D=`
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
              <div class="au-logo">${Fs}</div>
              ${D}
            </main>
          </div>
          ${Cs()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.jpg" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,t.querySelectorAll('[data-act="back-login"]').forEach(U=>{U.addEventListener("click",()=>{Et(),a.onBackToLogin()})}),t.querySelectorAll('[data-act="open-contact"]').forEach(U=>{U.addEventListener("click",ce=>{Wt("contact",ce.currentTarget)})}),t.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",U=>{!v||!e.withdrawJoinApplication||h||Wt("withdraw_confirm",U.currentTarget)}),t.querySelectorAll('[data-act="copy-receipt"]').forEach(U=>{U.addEventListener("click",()=>{const ce=U.dataset.copyVal??"";ce&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(ce).catch(()=>{}),U.classList.add("is-copied"),U.setAttribute("aria-label","已复制申请单号"),U.innerHTML=so,Ct!==null&&window.clearTimeout(Ct),Ct=window.setTimeout(()=>{Ct=null,U.classList.remove("is-copied"),U.setAttribute("aria-label","复制申请单号"),U.innerHTML=In},1800))})}),!v&&!y&&!g?(t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(U=>{U.addEventListener("click",()=>{const ce=U.dataset.tab;ce&&At(ce,!1)}),U.addEventListener("keydown",ce=>{const re=Ht.indexOf(n);ce.key==="ArrowRight"?(ce.preventDefault(),At(Ht[(re+1)%Ht.length],!0)):ce.key==="ArrowLeft"?(ce.preventDefault(),At(Ht[(re-1+Ht.length)%Ht.length],!0)):ce.key==="Home"?(ce.preventDefault(),At(Ht[0],!0)):ce.key==="End"&&(ce.preventDefault(),At(Ht[Ht.length-1],!0))})}),ia(),ze(!1),document.fonts?.ready.then(()=>{s||ze(!1)})):g&&!x&&qa(),F=js(t)}It(),g&&S&&!v&&!y?(async()=>{try{const D=await e.getInvitationPreview(S);if(s)return;if(I=D,Q=D.prefillName??"",x=!1,It(),!l&&D.status==="pending"&&!D.accountExists){const U=Ot(D),ce=Q.trim()?U?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";t.querySelector(ce)?.focus({preventScroll:!0})}}catch(D){if(s)return;x=!1,N=D instanceof Error?D.message:"暂时无法读取邀请信息，请稍后再试。",It()}})():!g&&!v&&!y&&ve.replace(/\D/g,"").length===9&&(Oa(ve),t.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Pa(t){const e=t.replace(/^#\/?/,"").split("?")[0]??"";return e==="login"||e==="register"||e==="join"||e==="apply"||e==="invite"}function on(t){const e=t.replace(/^#\/?/,""),[a="",s=""]=e.split("?"),n=new URLSearchParams(s);if(a==="invite")return{kind:"invite",inviteToken:(n.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const i=n.get("tab");return{kind:"register",initialMode:a==="apply"||i==="apply"?"apply":"join",prefillCode:n.get("code")??void 0}}return{kind:"login"}}const ti=["org_admin","project_admin","operator","space_user"],ln=[{key:"login",label:"登录",group:"auth",hash:"#login",sessionRole:null},{key:"reg-join",label:"加入已有机构",group:"auth",hash:"#register",sessionRole:null},{key:"status-join",label:"加入申请已提交",group:"auth",hash:"#register",sessionRole:null,joinReceipt:{requestId:"JR-20261127-8421",organizationName:"广州国家实验室",maskedAccount:"138 •••• 8000",status:"pending_approval",submittedAt:"2026-11-27T09:30:00Z",withdrawToken:"demo-preset-wt-8421"}},{key:"reg-apply",label:"申请开通机构",group:"auth",hash:"#apply",sessionRole:null},{key:"status-apply",label:"开通申请已提交",group:"auth",hash:"#apply",sessionRole:null,applyReceipt:{applicationId:"APP-20261127-3902",organizationName:"广州天环智能科技有限公司",region:"广东省 广州市",maskedEmail:"c•••@company.com",status:"pending_review",submittedAt:"2026-11-27T09:35:00Z"}},{key:"inv-member",label:"成员邀请 ｜ 新账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:null},{key:"inv-admin-email",label:"机构管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=admin-email",sessionRole:null},{key:"inv-admin-phone",label:"机构管理员邀请 ｜ 补绑邮箱",group:"invite",hash:"#invite?token=admin-phone",sessionRole:null},{key:"inv-proj-email",label:"项目管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=project-admin-email",sessionRole:null},{key:"inv-owner",label:"机构审核通过 ｜ 开通机构",group:"invite",hash:"#invite?token=owner-demo",sessionRole:null},{key:"inv-existing",label:"已有账户受邀 ｜ 引导登录",group:"invite",hash:"#invite?token=existing-demo",sessionRole:null},{key:"inv-signed-match",label:"已登录 ｜ 确认加入",group:"invite",hash:"#invite?token=existing-demo",sessionRole:"operator"},{key:"inv-signed-mismatch",label:"已登录 ｜ 切换受邀账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:"org_admin"},{key:"inv-expired",label:"邀请链接已过期",group:"terminal",hash:"#invite?token=expired",sessionRole:null},{key:"inv-revoked",label:"邀请已撤销",group:"terminal",hash:"#invite?token=revoked",sessionRole:null},{key:"inv-accepted",label:"邀请已被接受",group:"terminal",hash:"#invite?token=accepted",sessionRole:null},{key:"inv-invalid",label:"邀请链接已失效",group:"terminal",hash:"#invite",sessionRole:null}];async function ai(t){const e=new co;let a=await e.getSession(),s="login",n="",i="",c="",m=window.location.hash&&!Pa(window.location.hash)?window.location.hash:"",p=!1;document.querySelector("[data-demo-fab-root]")?.remove();const u=document.createElement("div");u.className="pacom-demo-fab-wrap",u.dataset.demoFabRoot="1",document.body.appendChild(u);function v(F,S){const g=F.trim();if(g==="#login")return"login";if(g==="#apply"||g==="#register?tab=apply")return"reg-apply";if(g.startsWith("#register")||g.startsWith("#join"))return"reg-join";if(g.startsWith("#invite")){const x=on(g).inviteToken??"";return x?x==="expired"?"inv-expired":x==="revoked"?"inv-revoked":x==="accepted"?"inv-accepted":x.startsWith("owner")?"inv-owner":x==="admin-email"?"inv-admin-email":x==="admin-phone"?"inv-admin-phone":x==="project-admin-email"?"inv-proj-email":x==="existing-demo"?S?"inv-signed-match":"inv-existing":S?"inv-signed-mismatch":"inv-member":"inv-invalid"}return""}function y(){const F=ln.filter(x=>x.group==="auth"),S=ln.filter(x=>x.group==="invite"),g=ln.filter(x=>x.group==="terminal"),l=x=>{const I=s!=="app"&&i===x.key;return`
        <button type="button" class="pacom-demo-role-btn" aria-pressed="${I}" data-demo-preset="${x.key}">
          <span>${x.label}</span>
          ${I?me("check",14):"<span>→</span>"}
        </button>`};u.innerHTML=`
      ${p?`
          <div class="pacom-demo-fab-panel" role="dialog" aria-label="演示视角切换">
            <div class="pacom-demo-fab-head">
              <span class="pacom-demo-fab-title">演示视角</span>
              <span class="pacom-badge pacom-badge--neutral">模拟数据</span>
            </div>
            <span class="pacom-demo-fab-sub">测试邀请码 482 916 305 ｜ 验证码任意 6 位数字</span>
            <div class="pacom-demo-fab-roles">
              <span class="pacom-demo-fab-sec-title">工作区角色</span>
              ${ti.map(x=>`
                  <button type="button" class="pacom-demo-role-btn" aria-pressed="${s==="app"&&a?.role===x}" data-demo-pick="${x}">
                    <span>${bt[x]}</span>
                    ${s==="app"&&a?.role===x?me("check",14):""}
                  </button>`).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">登录与注册</span>
              ${F.map(l).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">邀请与开通激活</span>
              ${S.map(l).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">链接异常与终态</span>
              ${g.map(l).join("")}
            </div>
            <div class="pacom-demo-fab-foot">
              <a class="pacom-demo-link" href="./index.html">
                <span>进入生产入口（index.html）</span>
                <span>→</span>
              </a>
            </div>
          </div>`:""}
      <button type="button" class="pacom-demo-fab-pill" aria-expanded="${p}" data-demo-fab-toggle="1" title="切换演示视角">
        <span class="pacom-demo-fab-dot" aria-hidden="true"></span>
        <span>演示</span>
      </button>
    `,u.querySelector("[data-demo-fab-toggle]")?.addEventListener("click",x=>{x.stopPropagation(),p=!p,y()}),u.querySelectorAll("[data-demo-pick]").forEach(x=>{x.addEventListener("click",async()=>{const I=x.dataset.demoPick;I&&(p=!1,a=await e.switchDemoRole(I),await h(a))})}),u.querySelectorAll("[data-demo-preset]").forEach(x=>{x.addEventListener("click",async()=>{const I=x.dataset.demoPreset,N=ln.find(Q=>Q.key===I);N&&(p=!1,c="",N.sessionRole&&(a=await e.switchDemoRole(N.sessionRole)),await $(N.hash,N.sessionRole===null,{presetKey:N.key,initialJoinReceipt:N.joinReceipt??null,initialApplyReceipt:N.applyReceipt??null}))})})}document.addEventListener("click",F=>{p&&(F.target?.closest("[data-demo-fab-root]")||(p=!1,y()))}),document.addEventListener("keydown",F=>{F.key==="Escape"&&p&&(p=!1,y())});async function $(F,S,g){Jo(t),Ss(t),Is(t),S&&a&&(await e.logout(),a=null);const l=on(F);if(s=l.kind,n=F,i=g?.presetKey??v(F,!!a),window.location.hash!==F&&(window.location.hash=F),y(),l.kind==="register"||l.kind==="invite"){ei(t,e,{initialMode:l.initialMode,prefillCode:l.prefillCode,isInviteRoute:l.kind==="invite",inviteToken:l.inviteToken,currentSession:l.kind==="invite"?a:null,initialJoinReceipt:g?.initialJoinReceipt??null,initialApplyReceipt:g?.initialApplyReceipt??null,onBackToLogin:()=>{c="",$("#login",!1)},onGoLoginForInvite:(x,I,N)=>{c=N,$("#login",!1,{prefillAccount:x,notice:I})},onSwitchAccountForInvite:(x,I)=>{c=x,$("#login",!0,{notice:I})},onBackToWorkspace:()=>{a?h(a):$("#login",!1)},onAuthenticated:x=>{c="",h(x)}});return}Xo(t,e,x=>{if(a=x,c){const I=c;c="",$(I,!1);return}h(x)},{prefillAccount:g?.prefillAccount,notice:g?.notice,onOpenRegister:()=>{c="",$("#register",!1)}})}async function h(F){Ss(t),Is(t),a=F,s="app",n="",i="",y(),(!window.location.hash||Pa(window.location.hash))&&(window.location.hash=m||"#home"),m="",await Qo(t,e,F,()=>{c="",m="",$("#login",!0)})}if(window.addEventListener("hashchange",()=>{if(Pa(window.location.hash)){if(window.location.hash===n)return;const F=on(window.location.hash);(s!==F.kind||window.location.hash!==n)&&$(window.location.hash,s==="app"&&F.kind!=="invite")}}),!a||Pa(window.location.hash)){const F=Pa(window.location.hash)?window.location.hash:"#login",S=on(F);await $(F,!!(a&&S.kind!=="invite"));return}await h(a)}async function ni(){const t=document.getElementById("app");if(t)try{await ai(t)}catch(e){t.innerHTML=`<div class="pacom-shell"><div class="pacom-alert-banner">演示环境初始化失败：${String(e)}</div></div>`}}ni();
