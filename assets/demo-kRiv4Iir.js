import{r as ni,a as On,c as oa,b as je,d as za,e as oi,f as Go,g as So,h as i,i as Io,j as Rn,p as si,k as Na,l as ii,m as li,n as Ji,t as as,o as Wa,q as ri,s as Qi,u as Ko,W as na,v as Xi,w as el,x as bs,y as di,P as ci,I as uo,A as wa,z as pi,B as At,C as ui,D as tl,E as Sa,F as mi,G as fi,H as mo,J as $a,K as Ia,L as Yo,M as ya,N as vi,O as ho,Q as an,R as Jo,S as hs,T as al,U as Mo,V as ys,X as ws,Y as Qn,Z as ca,_ as $s,$ as Qa,a0 as Ss,a1 as Is,a2 as nl}from"./spatial-overview-view-DGD0zDXS.js";import{R as Ot,g as nn,n as sa,i as Es,c as Oo,a as yo,b as ol,z as gi,d as Ua,h as Qo,B as kt,e as ks,M as qn}from"./contracts-C5-AyxBQ.js";const sl="/assets/project-location-map-BAFPESt9.webp",il={imageUrl:sl,crs:"WGS84",extentLabel:"广州演示区域",bounds:{west:113.37127772,north:23.07440802,east:113.37409666,south:23.07250166},attribution:"天地图 · GS（2026）4921号",attributionUrl:"https://www.tianditu.gov.cn/"};function Ro(t,e,a){return{label:t,address:"海珠区"+t,province:"广东省",city:"广州市",point:{lng:e,lat:a,crs:"WGS84"}}}const To=[Ro("寰宇一路与星际三路交叉口",113.37350065,23.07279353),Ro("寰宇一路与星际二路交叉口",113.3714992,23.07279353),Ro("星岛环北路与星际二路交叉口",113.3714992,23.07392035)],ll={label:"广州市",province:"广东省",city:"广州市"};function js(t,e){return(!t||t==="广东省")&&(!e||["广州","广州市"].includes(e))}function rl(t,e){return Math.hypot((t.lng-e.lng)*Math.cos(t.lat*Math.PI/180),t.lat-e.lat)}const dl={async search(t,e){if(!js(e.province,e.city))return[];const a=t.trim().replace(/^广东省/,"").replace(/^广州市/,"").replace(/^海珠区/,""),o=a?To.filter(n=>n.label.includes(a)):To;return/^(广东省)?广州(市)?$/.test(t.trim())?[ll,...o]:o},async frame(t){if(!js(t.province,t.city))throw new Error("演示底图覆盖广州市海珠区。其他地区可手填地址。");return il},async reverse(t){const e=To.map(a=>({item:a,d:rl(t,a.point)})).sort((a,o)=>a.d-o.d)[0];return e&&e.d<8e-4?e.item:null}},ce={projectId:"project-3989b2e6-da39-4723-aff1-f1618e396cc5",project1Id:"project-6fb7b56d-2ac3-4301-97c2-9c0a18cc5d58",buildingId:"building-455b8ac0-d092-47f8-a293-ea0b74765773",buildingFId:"building-a5c34dec-5fa3-455a-a49b-3c7c68288277",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-7",lockedFloor8Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-8",lockedFloor6Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-6"};function cl(){const t="2026-11-25T09:00:00Z",e=[];for(let s=1;s<=22;s+=1){const l=s===7?ce.floorId:s===8?ce.lockedFloor8Id:s===6?ce.lockedFloor6Id:`structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-${s}`,d=String(s).padStart(2,"0");e.push({id:l,buildingId:ce.buildingId,kind:"above",level:s,name:`${s}F`,areaSqm:s===7?1383.1:s===1?2680:s<=4?1920:1480,plan:{floorId:l,imageUrl:`./media/floors/e/${d}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const a="structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-roof-1";e.push({id:a,buildingId:ce.buildingId,kind:"roof",level:99,name:"RF",areaSqm:1260,plan:{floorId:a,imageUrl:"./media/floors/e/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}});const o=[];for(let s=1;s<=12;s+=1){const l=`structure-f-above-${s}`,d=String(s).padStart(2,"0");o.push({id:l,buildingId:ce.buildingFId,kind:"above",level:s,name:`${s}F`,areaSqm:s===1?2450:s<=3?2100:1580,plan:{floorId:l,imageUrl:`./media/floors/f/${d}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const n="structure-f-roof-1";return o.push({id:n,buildingId:ce.buildingFId,kind:"roof",level:99,name:"RF",areaSqm:960,plan:{floorId:n,imageUrl:"./media/floors/f/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}}),{projects:[{id:ce.projectId,name:"广实2号园",city:"广州市",address:"官洲街道星际四路",timezone:"Asia/Shanghai",location:{lat:23.0652,lng:113.3824,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"},{id:ce.project1Id,name:"广实1号园",city:"广州市",address:"官洲街道寰宇一路",timezone:"Asia/Shanghai",location:{lat:23.0681,lng:113.3792,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"}],buildings:[{id:ce.buildingId,projectId:ce.projectId,name:"E栋",aboveFloors:22,belowFloors:0,hasRoof:!0,areaSqm:34656.3,imageUrl:"./media/building-e.webp"},{id:ce.buildingFId,projectId:ce.projectId,name:"F栋",aboveFloors:12,belowFloors:0,hasRoof:!0,areaSqm:21400,imageUrl:"./media/building-f.webp"}],floors:[...e,...o],zones:[{id:"zone-e1f-lobby",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 首层大堂与庭院入口",category:"corridor"},{id:"zone-e1f-power",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 配电房与后勤区",category:"utility"},{id:"zone-e7f-lab-east",floorId:ce.floorId,name:"7F 东侧实验区",category:"lab"},{id:"zone-e7f-office-west",floorId:ce.floorId,name:"7F 西侧办公区",category:"office"},{id:"zone-e7f-meeting-702",floorId:ce.floorId,name:"702 会议室",category:"meeting"},{id:"zone-e7f-corridor",floorId:ce.floorId,name:"核心走廊与弱电井",category:"corridor"},{id:"zone-erf-hvac",floorId:a,name:"RF 屋面空调主机与稳压泵区",category:"utility"},{id:"zone-f1f-lobby",floorId:"structure-f-above-1",name:"1F 南入口大堂与弧形展示翼",category:"corridor"},{id:"zone-f8f-office",floorId:"structure-f-above-8",name:"8F 会议与行政办公区",category:"office"},{id:"zone-f11f-sports",floorId:"structure-f-above-11",name:"11F 体育活动与茶歇区",category:"outdoor"},{id:"zone-f12f-lounge",floorId:"structure-f-above-12",name:"12F 休息区、母婴室与桌球室",category:"office"},{id:"zone-frf-plant",floorId:n,name:"RF 屋面设备基础与机房区",category:"utility"}]}}const bi=cl(),xs=bi.floors.map(t=>t.id),Wt={org_admin:{userId:"demo-org-admin",displayName:"林致远",email:"lin.zhiyuan@pacom.cn",phone:"13800138001",role:"org_admin",roleLabel:Ot.org_admin,authMode:"demo",scope:{canReceiveDelivery:!0,allowedProjectIds:[ce.projectId,ce.project1Id],allowedBuildingIds:[ce.buildingId,ce.buildingFId],allowedFloorIds:[...xs],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},project_admin:{userId:"demo-project-admin",displayName:"陈明轩",email:"chen.mingxuan@pacom.cn",phone:"13800138002",role:"project_admin",roleLabel:Ot.project_admin,authMode:"demo",scope:{allowedProjectIds:[ce.projectId],allowedBuildingIds:[ce.buildingId,ce.buildingFId],allowedFloorIds:[...xs],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},operator:{userId:"demo-operator-e7f",displayName:"周宁",email:"zhou.ning@pacom.cn",phone:"13800138003",role:"operator",roleLabel:Ot.operator,authMode:"demo",scope:{allowedProjectIds:[ce.projectId],allowedBuildingIds:[ce.buildingId],allowedFloorIds:[ce.floorId],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}},space_user:{userId:"demo-space-user-e7f",displayName:"沈嘉",email:"shen.jia@pacom.cn",phone:"13800138004",role:"space_user",roleLabel:Ot.space_user,authMode:"demo",scope:{allowedProjectIds:[ce.projectId],allowedBuildingIds:[ce.buildingId],allowedFloorIds:[ce.floorId],allowedZoneIds:["zone-e7f-lab-east","zone-e7f-meeting-702"],visibleModules:["home","account"],canControlDevices:!0,canManageAlarms:!1,canEditScenes:!1,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}}},Xa="pacom.web.demo.role",Cs="pacom.web.demo.spatial.v5",pa="pacom.web.demo.orgs.v1",Fs="pacom.web.demo.activeOrg.v1",Xn="pacom.web.demo.deployExt.v1",yt="org-gzlab";function Ds(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function As(){return{extraDevices:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{[ce.floorId]:1},layoutRevisionByFloor:{[ce.floorId]:1},deliverySnapshotMeta:{},deferredFloorIds:[],lightMarkers:[{id:"lm-1",deviceId:"dev-e7f-lt-01",floorId:ce.floorId,channel:"回路 1",label:"东侧实验台主灯",x:.68,y:.28},{id:"lm-2",deviceId:"dev-e7f-lt-01",floorId:ce.floorId,channel:"回路 2",label:"东侧靠窗辅灯",x:.78,y:.36},{id:"lm-3",deviceId:"dev-e7f-lt-02",floorId:ce.floorId,channel:"回路 1",label:"702 会议室主灯",x:.24,y:.34}],meshRoles:{"dev-e7f-gw-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-02":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-env-01":{proxy:!0,relay:!0,meshUuid:"mesh-e7f-01"}},edgeSyncByFloor:{[ce.floorId]:{version:3,dirty:!1,lastSyncedAt:"2026-11-25T09:00:00Z"}},deviceParams:{},groups:[{id:"grp-mesh-auto-1",track:"mesh_auto",groupType:"灯光联动组（传感-面板）",name:"7F 东侧实验区人感自治联动",floorId:ce.floorId,includesAdapter:!0,deviceIds:["dev-e7f-env-01","dev-e7f-lt-01","dev-e7f-gw-01"]},{id:"grp-mesh-dim-1",track:"mesh_auto",groupType:"调光器群控组",name:"7F 照明统一节能群控",floorId:ce.floorId,includesAdapter:!0,deviceIds:["dev-e7f-lt-01","dev-e7f-lt-02","dev-e7f-gw-01"]},{id:"grp-cloud-hvac-1",track:"cloud_biz",groupType:"空调业务组",name:"7F 暖通末端统调组",floorId:ce.floorId,includesAdapter:!1,deviceIds:["dev-e7f-hvac-01","dev-e7f-hvac-02"]},{id:"grp-cloud-dept-1",track:"cloud_biz",groupType:"行政 / 标牌管控组",name:"702 会议室标牌管控集",floorId:ce.floorId,includesAdapter:!1,deviceIds:["dev-e7f-lt-02","dev-e7f-hvac-01"]}],docs:[{id:"doc-hvac-7f",floorId:ce.floorId,name:"E7F_暖通空调与末端竣工图_v2.3.pdf",category:"竣工图纸",boundScope:"E栋 7F ｜ 空调末端",updatedAt:"2026-09-12",size:"4.8 MB"},{id:"doc-light-7f",floorId:ce.floorId,name:"E7F_强电照明与调光回路拓扑.pdf",category:"回路图纸",boundScope:"E栋 7F ｜ 东侧实验区 / 702 会议室",updatedAt:"2026-09-10",size:"2.6 MB"},{id:"doc-point-map",floorId:ce.floorId,name:"E7F_协议点位与蓝牙Mesh映射表.xlsx",category:"点位清单",boundScope:"E栋 7F ｜ 主控网关",updatedAt:"2026-10-04",size:"640 KB"},{id:"doc-fcu-manual",floorId:ce.floorId,name:"风机盘管维保与排障手册.pdf",category:"设备手册",boundScope:"东侧实验区 ｜ FCU-01",updatedAt:"2026-08-21",size:"3.1 MB"}]}}class pl{projectMap=dl;mode="demo";batches=new Map;listeners=new Set;traces=[];activeSession=null;inviteMissTimestamps=[];inviteLockedUntil=0;sentCodeTargets=new Set;joinReceipts=new Map;joinWithdrawTokens=new Map;joinAccountByRequestId=new Map;pendingApprovalAccounts=new Set;orgs;activeOrgId;spatial;devices;alarms;workOrders;connections;deliveryBatches;scenes;calendarsByProject;rules;members;auditLogs;overrides;deployExt;constructor(){this.orgs=this.loadOrgs();const e=typeof localStorage<"u"?localStorage.getItem(Fs):null,a=this.orgs.find(s=>s.id===e)??this.orgs[0];this.activeOrgId=a.id,this.spatial=a.spatial,this.overrides=[],this.syncAdminScopesFromSpatial();const o=typeof sessionStorage<"u"?sessionStorage.getItem(Xa):null;o&&Wt[o]&&(this.activeSession=this.sessionForDemoRole(o),this.applyOverridesToSession());const n=new Date().toISOString();this.devices=[{id:"dev-e7f-gw-01",name:"E7F 主控网关-01",category:"gateway",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-corridor",planPoint:{floorId:ce.floorId,planVersion:1,x:.48,y:.52},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.10",portOrChannel:"UDP/47808",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:3,telemetry:{cpuLoad:{key:"cpuLoad",label:"网关负载",value:24,unit:"%",writable:!1,collectedAt:n,stale:!1},subDevicesOnline:{key:"subDevicesOnline",label:"在线子设备",value:"5 / 6",writable:!1,collectedAt:n,stale:!1}}},{id:"dev-e7f-lt-01",name:"东侧实验区主照明回路",category:"lighting",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:ce.floorId,planVersion:1,x:.72,y:.34},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G01",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:5,telemetry:{power:{key:"power",label:"开关状态",value:!0,writable:!0,collectedAt:n,stale:!1},dimming:{key:"dimming",label:"亮度",value:80,unit:"%",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-lt-02",name:"702 会议室调光回路",category:"lighting",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-meeting-702",planPoint:{floorId:ce.floorId,planVersion:1,x:.28,y:.38},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G04",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{power:{key:"power",label:"开关状态",value:!1,writable:!0,collectedAt:n,stale:!1},dimming:{key:"dimming",label:"亮度",value:0,unit:"%",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",category:"hvac",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:ce.floorId,planVersion:1,x:.66,y:.62},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.21",portOrChannel:"AI-1 / AO-1",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:4,telemetry:{power:{key:"power",label:"运行状态",value:!0,writable:!0,collectedAt:n,stale:!1},mode:{key:"mode",label:"模式",value:"cooling",writable:!0,collectedAt:n,stale:!1},temp:{key:"temp",label:"室内温度",value:23.4,unit:"°C",writable:!1,collectedAt:n,stale:!1},setpoint:{key:"setpoint",label:"设定温度",value:24,unit:"°C",writable:!0,collectedAt:n,stale:!1}}},{id:"dev-e7f-hvac-02",name:"西侧办公区 VAV-02",category:"hvac",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-office-west",planPoint:{floorId:ce.floorId,planVersion:1,x:.24,y:.68},physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"modbus_tcp",networkAddress:"10.7.1.32",portOrChannel:"Slave 12",boundAt:n,boundBy:"commissioning-lead"},connectivity:"offline",version:1,telemetry:{power:{key:"power",label:"运行状态",value:!1,writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0},setpoint:{key:"setpoint",label:"设定温度",value:25,unit:"°C",writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0}}},{id:"dev-e7f-env-01",name:"东侧环境传感（温湿/CO₂）",category:"sensor",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:ce.floorId,planVersion:1,x:.78,y:.54},physicalInstalled:!0,physicalVerifiedAt:n,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"mqtt",networkAddress:"pacom/e7f/env-01",portOrChannel:"QoS1",boundAt:n,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{temp:{key:"temp",label:"温度",value:23.2,unit:"°C",writable:!1,collectedAt:n,stale:!1},humidity:{key:"humidity",label:"湿度",value:52,unit:"%RH",writable:!1,collectedAt:n,stale:!1},co2:{key:"co2",label:"CO₂",value:640,unit:"ppm",writable:!1,collectedAt:n,stale:!1}}}],this.alarms=[{id:"alm-e7f-001",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,deviceId:"dev-e7f-hvac-02",severity:"major",status:"active",title:"西侧办公区 VAV-02 通讯离线",message:"Modbus TCP (10.7.1.32 / Slave 12) 超过 3 个采集周期无心跳响应。",triggeredAt:"2026-11-22T13:15:00Z",workOrderId:"wo-e7f-101"},{id:"alm-e7f-002",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,deviceId:"dev-e7f-env-01",severity:"minor",status:"active",title:"东侧实验区 CO₂ 接近提示阈值",message:"当前 CO₂ 为 640 ppm，建议检查新风联动策略。",triggeredAt:"2026-11-22T13:42:00Z",workOrderId:null}],this.workOrders=[{id:"wo-e7f-101",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,deviceId:"dev-e7f-hvac-02",alarmId:"alm-e7f-001",title:"排查 E7F 西侧 VAV-02 网关链路与物理安装状态",description:"现场确认设备已接线但未完成物理安装复核，需排查终端电阻与地址冲突。",status:"assigned",assigneeId:"eng-field-02",createdAt:"2026-11-22T13:20:00Z",updatedAt:"2026-11-22T13:25:00Z"}],this.connections=[{id:"conn-e7f-bacnet",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,name:"E7F BACnet/IP 暖通采集通道",protocol:"bacnet_ip",endpoint:"10.7.1.10:47808",status:"connected",collectedPoints:48,calculatedPoints:12,lastHeartbeatAt:n},{id:"conn-e7f-dali",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,name:"E7F DALI-2 照明总线",protocol:"dali",endpoint:"DALI-BUS-1 (GW-01)",status:"connected",collectedPoints:24,calculatedPoints:4,lastHeartbeatAt:n},{id:"conn-e7f-modbus",projectId:ce.projectId,buildingId:ce.buildingId,floorId:ce.floorId,name:"E7F 西侧 VAV Modbus TCP",protocol:"modbus_tcp",endpoint:"10.7.1.32:502",status:"degraded",collectedPoints:16,calculatedPoints:2,lastHeartbeatAt:"2026-11-22T12:10:00Z"}],this.deployExt=this.loadDeployExtensions(),this.deployExt.seedDevicesOverride&&this.activeOrgId===yt&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),this.deployExt.connectionsOverride&&(this.connections=structuredClone(this.deployExt.connectionsOverride)),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):[{id:"dlv-e7f-20261120",projectId:ce.projectId,floorId:ce.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}],this.scenes=[{id:"scn-e7f-morning",projectId:ce.projectId,floorId:ce.floorId,name:"E7F 晨间科研开启",description:"开启东侧实验区主照明至 80%，并将 FCU-01 设定为 24.0°C 制冷",enabled:!0,scheduleSummary:"工作日 08:30 自动触发",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.dimming",targetValue:80},{deviceId:"dev-e7f-hvac-01",command:"hvac.setpoint",targetValue:24}],lastExecutedAt:"2026-11-22T00:30:00Z"},{id:"scn-e7f-meeting",projectId:ce.projectId,floorId:ce.floorId,name:"702 会议投影模式",description:"将 702 会议室调光降至 30% 柔光",enabled:!0,scheduleSummary:"手动触发",actions:[{deviceId:"dev-e7f-lt-02",command:"lighting.dimming",targetValue:30}],lastExecutedAt:null},{id:"scn-e7f-night",projectId:ce.projectId,floorId:ce.floorId,name:"E7F 夜间节能全关",description:"关闭实验区与会议室照明并关闭空调机组",enabled:!0,scheduleSummary:"每日 21:30 夜间巡检",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-lt-02",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-hvac-01",command:"hvac.power",targetValue:!1},{deviceId:"dev-e7f-hvac-02",command:"hvac.power",targetValue:!1}],lastExecutedAt:null}],this.calendarsByProject=new Map([[ce.projectId,{projectId:ce.projectId,version:3,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:"2026-11-20T08:00:00Z"}]]),this.rules=[{id:"rule-lt-01",projectId:ce.projectId,category:"lighting",name:"工作日照明定时开启",scopeLabel:"广实2号园 / E栋 7F",summary:"随运行日历上班前 15 分钟开启主照明",enabled:!0,version:2,lastAppliedAt:n,receiptSummary:"2/2 设备回读确认"},{id:"rule-hvac-01",projectId:ce.projectId,category:"hvac",name:"实验区暖通预冷与下班关闭",scopeLabel:"广实2号园 / E栋 7F",summary:"上班前 30 分钟预冷至 24°C，下班后 30 分钟关闭",enabled:!0,version:4,lastAppliedAt:n,receiptSummary:"1/2 确认，1 离线待重试"},{id:"rule-wx-01",projectId:ce.projectId,category:"weather_area",name:"广州官洲气象源与计费面积口径",scopeLabel:"广实2号园",summary:"采用官洲气象站实况；E栋 34,656.3 m²",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"已同步报表引擎"},{id:"rule-mtr-01",projectId:ce.projectId,category:"metering_carbon",name:"电网碳排放因子（南方电网）",scopeLabel:"广实2号园",summary:"0.5271 kgCO₂/kWh ｜ 计量支路自动去重",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"生效中"},{id:"rule-alm-01",projectId:ce.projectId,category:"alarm_rules",name:"关键暖通离线 5 分钟升级工单",scopeLabel:"广实2号园 / E栋 7F",summary:"连续 3 周期无心跳触发重要告警，响应 SLA 30 分钟",enabled:!0,version:2,lastAppliedAt:n,receiptSummary:"已生效"},{id:"rule-tpl-01",projectId:ce.projectId,category:"templates",name:"实验室标准 FCU 参数模板",scopeLabel:"项目模板库",summary:"制冷 23–25°C，防冻保护 6°C，回读超时 10s",enabled:!0,version:1,lastAppliedAt:n,receiptSummary:"已绑定 2 台设备"}],this.members=Object.values(Wt).map((s,l)=>({userId:s.userId,displayName:s.displayName,email:`${s.role.replaceAll("_",".")}@gzlab.ac.cn`,role:s.role,roleLabel:s.roleLabel,scopeSummary:s.scope.allowedZoneIds?.length?`E栋 7F（${s.scope.allowedZoneIds.length} 个授权功能区）`:`${s.scope.allowedProjectIds.length} 项目 / ${s.scope.allowedFloorIds.length} 授权楼层`,status:"active",lastActiveAt:l===0?n:"2026-11-22T12:40:00Z"})),this.auditLogs=[{id:"aud-001",at:"2026-11-22T13:20:00Z",actor:"周宁",role:"operator",action:"work_order.create",target:"wo-e7f-101",result:"success",detail:"由告警 alm-e7f-001 转单"},{id:"aud-002",at:"2026-11-22T13:05:00Z",actor:"陈明轩",role:"project_admin",action:"device.hardware_binding",target:"dev-e7f-lt-01",result:"success",detail:"绑定 DALI-BUS-1 / G01"},{id:"aud-003",at:"2026-11-22T12:50:00Z",actor:"沈嘉",role:"space_user",action:"floor.read",target:"E栋 8F",result:"denied",detail:"403 FORBIDDEN 超出授权楼层"}]}reconcileOverrides(){const e=Date.now();for(const a of this.overrides)a.status==="active"&&new Date(a.expiresAt).getTime()<=e&&(a.status="expired")}applyOverridesToSession(){if(this.reconcileOverrides(),!this.activeSession)return;const e=Wt[this.activeSession.role].scope,a=this.overrides.filter(o=>o.targetUserId===this.activeSession.userId&&o.status==="active");this.activeSession.scope.activeOverrides=structuredClone(a),this.activeSession.scope.canEditDeployment=e.canEditDeployment||a.some(o=>o.module==="deployment"),this.activeSession.scope.canEditSettings=e.canEditSettings||a.some(o=>o.module==="settings")}record(e,a,o,n,s){this.traces.unshift({at:new Date().toISOString(),channel:e,operation:a,endpoint:o,request:s,response:n}),this.traces.length>40&&this.traces.pop()}pushAudit(e,a,o,n){const s=this.activeSession;this.auditLogs.unshift({id:`aud-${Date.now().toString(36)}`,at:new Date().toISOString(),actor:s?.displayName??"anonymous",role:s?.role??"space_user",action:e,target:a,result:o,detail:n})}requireSession(){if(!this.activeSession)throw new Error("401 UNAUTHORIZED: 当前未登录");return this.applyOverridesToSession(),this.activeSession}async getSession(){return this.applyOverridesToSession(),this.record("REST","getSession","GET /api/v1/auth/me",this.activeSession??{authenticated:!1}),this.activeSession?structuredClone(this.activeSession):null}async login(e){const a=e.method??"password",o=e.account.trim(),n=this.normalizeContactKey(o);if(!o)throw new Error("400 BAD_REQUEST: 请输入电子邮箱或手机号码");if(a==="sms"){const p=(e.smsCode??e.password??"").trim();if(!/^\d{6}$/.test(p))throw new Error("验证码不正确或已过期");const u=`login:${n}`;if(!this.sentCodeTargets.has(u))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(u)}else if(!(e.password??"").trim())throw new Error("400 BAD_REQUEST: 请输入账户和密码");if(this.pendingApprovalAccounts.has(n))throw new Error("你的加入申请正在等待机构管理员审批，批准后即可登录。");const s=Object.values(Wt).find(p=>{const u=!!p.email&&this.normalizeContactKey(p.email)===n,f=!!p.phone&&this.normalizeContactKey(p.phone)===n;return u||f}),l=o.toLowerCase(),d=s?s.role:l.includes("org")||l.includes("admin")?"org_admin":l.includes("proj")?"project_admin":l.includes("space")||l.includes("member")?"space_user":"operator";return this.activeSession=this.sessionForDemoRole(d),this.applyOverridesToSession(),sessionStorage.setItem(Xa,d),this.record("REST","login","POST /api/v1/auth/login",this.activeSession,{method:a,account:o,rememberMe:!!e.rememberMe}),this.pushAudit("auth.login",this.activeSession.userId,"success",a==="sms"?"短信验证码登录":"密码登录"),structuredClone(this.activeSession)}async logout(){this.pushAudit("auth.logout",this.activeSession?.userId??"-","success"),this.activeSession=null,sessionStorage.removeItem(Xa),this.record("REST","logout","POST /api/v1/auth/logout",{ok:!0})}maskTarget(e){const a=e.trim();if(a.includes("@")){const[n,s]=a.split("@");return n&&s?`${n[0]}•••@${s}`:"••••"}const o=a.replace(/\D/g,"");return o.length===11?`${o.slice(0,3)} •••• ${o.slice(7)}`:o.length>=6?`${o.slice(0,3)} •••• ${o.slice(-4)}`:"••••"}async sendVerificationCode(e){const a=e.target.trim(),o=a.includes("@")?"email":"sms";this.sentCodeTargets.add(`${e.purpose}:${this.normalizeContactKey(a)}`);const n={maskedTarget:this.maskTarget(a),channel:o,cooldownSeconds:60};return this.record("REST","sendVerificationCode","POST /api/v1/auth/verification-codes",n,{purpose:e.purpose,channel:o}),n}async confirmPasswordReset(e){const a=e.account.trim(),o=this.normalizeContactKey(a);if(!a)throw new Error("请输入电子邮箱或手机号码");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const n=`reset:${o}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");if(!e.newPassword||e.newPassword.length<8)throw new Error("密码至少需要 8 个字符");this.sentCodeTargets.delete(n),this.record("REST","confirmPasswordReset","POST /api/v1/auth/password-reset/confirm",{ok:!0},{account:this.maskTarget(a)}),this.pushAudit("auth.password_reset",this.maskTarget(a),"success")}async resolveInviteCode(e){const a=Date.now();if(this.inviteLockedUntil>a)return{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const o=e.replace(/\D/g,""),s={482916305:this.orgs[0]?.name??"广州国家实验室",618204917:"天环智慧园区"}[o];if(!s){if(this.inviteMissTimestamps=this.inviteMissTimestamps.filter(p=>a-p<36e5),this.inviteMissTimestamps.push(a),this.inviteMissTimestamps.length>=10)return this.inviteLockedUntil=a+36e5,this.inviteMissTimestamps=[],{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const d={valid:!1,message:"邀请码不正确或已失效，请向机构管理员确认。"};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",d,{code:o}),d}const l={valid:!0,organizationName:s};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",l,{code:o}),l}async registerAndJoin(e){const a=await this.resolveInviteCode(e.inviteCode);if(!a.valid||!a.organizationName)throw new Error(a.message??"邀请码不正确或已失效，请向机构管理员确认。");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const o=this.normalizeContactKey(e.account),n=`register_join:${o}`;if(!this.sentCodeTargets.has(n))throw new Error("请先获取验证码");const s=e.account.includes("@")?"email":"phone";if(this.isContactOccupied(s,e.account))throw new Error("该账户已注册，请直接登录或联系机构管理员发送定向邀请。");if(this.pendingApprovalAccounts.has(o))throw new Error("该账户已提交加入申请，正在等待机构管理员审批。");this.sentCodeTargets.delete(n);const l=`JR-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,d=`wt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,p={requestId:l,organizationName:a.organizationName,maskedAccount:this.maskTarget(e.account),status:"pending_approval",submittedAt:new Date().toISOString(),withdrawToken:d};return this.joinReceipts.set(l,p),this.joinWithdrawTokens.set(l,d),this.joinAccountByRequestId.set(l,o),this.pendingApprovalAccounts.add(o),this.record("REST","registerAndJoin","POST /api/v1/auth/register-join",p,{organizationName:a.organizationName,displayName:e.displayName}),p}async withdrawJoinApplication(e,a){const o=this.joinWithdrawTokens.get(e);if(o&&a!==o)throw new Error("撤回凭证无效或已失效，请刷新后重试。");this.joinReceipts.delete(e),this.joinWithdrawTokens.delete(e);const n=this.joinAccountByRequestId.get(e);n&&(this.pendingApprovalAccounts.delete(n),this.joinAccountByRequestId.delete(e)),this.record("REST","withdrawJoinApplication",`DELETE /api/v1/org/join-requests/${e}`,{ok:!0})}async submitOrgApplication(e){if(!/^\d{6}$/.test(e.smsCode.trim()))throw new Error("验证码不正确或已过期");const a=`org_apply:${this.normalizeContactKey(e.phone)}`;if(!this.sentCodeTargets.has(a))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(a);const o=e.province===e.city?e.province:`${e.province} ${e.city}`,n={applicationId:`APP-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,organizationName:e.organizationName.trim(),region:o,maskedEmail:this.maskTarget(e.email),status:"pending_review",submittedAt:new Date().toISOString()};return this.record("REST","submitOrgApplication","POST /api/v1/org/applications",n,{organizationName:n.organizationName,region:o}),n}async getInvitationPreview(e){const a=e.trim(),o=this.orgs[0]?.name??"广州国家实验室",n=new Date(Date.now()+7*864e5).toISOString().slice(0,10);return a==="expired"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Ot.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:"2026-11-20",status:"expired"}:a==="revoked"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Ot.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"revoked"}:a==="accepted"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Ot.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"accepted"}:a.startsWith("owner")?{token:a,kind:"owner",organizationName:"广州天环智能科技有限公司",role:"org_admin",roleLabel:Ot.org_admin,targetChannel:"email",targetValue:"chen@company.com",prefillName:"陈志远",accountExists:!1,requiredSecondaryChannel:null,verifiedSecondaryMasked:"139 •••• 9000",expiresAt:n,status:"pending"}:a==="admin-email"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"org_admin",roleLabel:Ot.org_admin,targetChannel:"email",targetValue:"zhao.admin@pacom.cn",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:nn("member","org_admin","email"),expiresAt:n,status:"pending"}:a==="admin-phone"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"org_admin",roleLabel:Ot.org_admin,targetChannel:"phone",targetValue:"13900139088",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:nn("member","org_admin","phone"),expiresAt:n,status:"pending"}:a==="project-admin-email"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"project_admin",roleLabel:Ot.project_admin,targetChannel:"email",targetValue:"wu.proj@pacom.cn",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:nn("member","project_admin","email"),expiresAt:n,status:"pending"}:a==="project-admin-phone"?{token:a,kind:"member",organizationName:o,inviterName:"林致远",role:"project_admin",roleLabel:Ot.project_admin,targetChannel:"phone",targetValue:"13700137066",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:nn("member","project_admin","phone"),expiresAt:n,status:"pending"}:a==="existing-demo"?{token:a,kind:"member",organizationName:"天环智慧园区",inviterName:"林致远",role:"operator",roleLabel:Ot.operator,targetChannel:"email",targetValue:"zhou.ning@pacom.cn",prefillName:"周宁",accountExists:!0,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}:{token:a||"member-demo",kind:"member",organizationName:o,inviterName:"林致远",role:"operator",roleLabel:Ot.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",prefillName:"林明远",accountExists:!1,requiredSecondaryChannel:null,expiresAt:n,status:"pending"}}normalizeContactKey(e){return e.trim().toLowerCase().replace(/[\s\-()]/g,"")}isContactOccupied(e,a){const o=this.normalizeContactKey(a);return Object.values(Wt).some(n=>{const s=e==="email"?n.email:n.phone;return!!s&&this.normalizeContactKey(s)===o})}async acceptInvitation(e){const a=await this.getInvitationPreview(e.token);if(a.status!=="pending")throw new Error("邀请已过期或已失效，请联系邀请人重新发送。");const o=a.kind==="owner"?"org_admin":a.role??"operator",n=this.activeSession;if(!!n&&(a.targetChannel==="email"&&!!n?.email&&this.normalizeContactKey(n.email)===this.normalizeContactKey(a.targetValue)||a.targetChannel==="phone"&&!!n?.phone&&this.normalizeContactKey(n.phone)===this.normalizeContactKey(a.targetValue))&&n){const u=structuredClone(n);return this.activeSession=u,this.applyOverridesToSession(),sessionStorage.setItem(Xa,u.role),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,u),this.pushAudit("auth.invite.accept",u.userId,"success","已有账户确认加入"),structuredClone(u)}if(a.accountExists)throw new Error("该账户已注册，请使用原账户登录后再接受邀请。");const l=a.requiredSecondaryChannel!==void 0?a.requiredSecondaryChannel:nn(a.kind,a.role,a.targetChannel);let d="";if(l){const u=(e.secondaryContact??"").trim(),f=(e.secondaryVerificationCode??"").trim();if(!u)throw new Error(l==="phone"?"请补充并验证手机号码":"请补充并验证电子邮箱");if(!/^\d{6}$/.test(f))throw new Error("验证码不正确或已过期");const g=`bind:${this.normalizeContactKey(u)}`;if(!this.sentCodeTargets.has(g))throw new Error("请先获取验证码");if(this.isContactOccupied(l,u))throw new Error(l==="phone"?"该手机号码已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。":"该电子邮箱已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。");this.sentCodeTargets.delete(g),d=u}const p=this.sessionForDemoRole(o);return e.displayName?.trim()&&(p.displayName=e.displayName.trim()),a.targetChannel==="email"?(p.email=a.targetValue,p.phone=d||(a.kind==="owner"?"13900139000":void 0)):(p.phone=a.targetValue,p.email=d||void 0),this.activeSession=p,this.applyOverridesToSession(),sessionStorage.setItem(Xa,o),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,p),this.pushAudit("auth.invite.accept",p.userId,"success"),structuredClone(p)}async switchDemoRole(e){return this.activeSession=this.sessionForDemoRole(e),this.applyOverridesToSession(),sessionStorage.setItem(Xa,e),this.record("REST","switchDemoRole",`POST /api/v1/auth/demo-role/${e}`,this.activeSession),structuredClone(this.activeSession)}loadLegacySpatial(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(Cs);if(e){const a=JSON.parse(e);if(Array.isArray(a?.projects)&&Array.isArray(a?.buildings)&&Array.isArray(a?.floors)&&Array.isArray(a?.zones))return a}}}catch{}return structuredClone(bi)}loadOrgs(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(pa);if(e){const a=JSON.parse(e);if(Array.isArray(a)&&a.length>0&&a.every(o=>o?.id&&o?.name&&Array.isArray(o?.spatial?.projects)))return a}}}catch{}return[{id:yt,name:"广州国家实验室",spatial:this.loadLegacySpatial()}]}persistSpatial(){const e=this.orgs.find(a=>a.id===this.activeOrgId);e&&(e.spatial=this.spatial),this.syncAdminScopesFromSpatial();try{typeof localStorage<"u"&&(localStorage.setItem(pa,JSON.stringify(this.orgs)),localStorage.setItem(Fs,this.activeOrgId),this.activeOrgId===yt&&localStorage.setItem(Cs,JSON.stringify(this.spatial)))}catch{}}async listOrganizations(){return this.orgs.map(e=>({id:e.id,name:e.name,projectCount:e.spatial.projects.length}))}getActiveOrganizationId(){return this.activeOrgId}loadDeployExtensions(){try{if(typeof localStorage<"u"){const e=localStorage.getItem(`${Xn}.${this.activeOrgId}`);if(e){const a=JSON.parse(e),o=this.activeOrgId===yt?As():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]};return{extraDevices:Array.isArray(a.extraDevices)?a.extraDevices:o.extraDevices,seedDevicesOverride:Array.isArray(a.seedDevicesOverride)?a.seedDevicesOverride:void 0,lightMarkers:Array.isArray(a.lightMarkers)?a.lightMarkers:o.lightMarkers,meshRoles:a.meshRoles&&typeof a.meshRoles=="object"?a.meshRoles:o.meshRoles,edgeSyncByFloor:a.edgeSyncByFloor&&typeof a.edgeSyncByFloor=="object"?a.edgeSyncByFloor:o.edgeSyncByFloor,deviceParams:a.deviceParams&&typeof a.deviceParams=="object"?a.deviceParams:o.deviceParams,groups:Array.isArray(a.groups)?a.groups:o.groups,docs:Array.isArray(a.docs)?a.docs:o.docs,connectionsOverride:Array.isArray(a.connectionsOverride)?a.connectionsOverride:void 0,deliveryBatchesOverride:Array.isArray(a.deliveryBatchesOverride)?a.deliveryBatchesOverride:void 0,planChangeAlerts:a.planChangeAlerts&&typeof a.planChangeAlerts=="object"?a.planChangeAlerts:o.planChangeAlerts,floorFttRecords:a.floorFttRecords&&typeof a.floorFttRecords=="object"?a.floorFttRecords:o.floorFttRecords,configRevisionByFloor:a.configRevisionByFloor&&typeof a.configRevisionByFloor=="object"?a.configRevisionByFloor:o.configRevisionByFloor,layoutRevisionByFloor:a.layoutRevisionByFloor&&typeof a.layoutRevisionByFloor=="object"?a.layoutRevisionByFloor:o.layoutRevisionByFloor,deliverySnapshotMeta:a.deliverySnapshotMeta&&typeof a.deliverySnapshotMeta=="object"?a.deliverySnapshotMeta:o.deliverySnapshotMeta,deferredFloorIds:Array.isArray(a.deferredFloorIds)?a.deferredFloorIds:o.deferredFloorIds}}}}catch{}return this.activeOrgId===yt?As():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]}}persistDeployExtensions(){try{typeof localStorage<"u"&&localStorage.setItem(`${Xn}.${this.activeOrgId}`,JSON.stringify(this.deployExt))}catch{}}findAllDevices(){return[...this.activeOrgId===yt?this.devices:[],...this.deployExt.extraDevices]}markEdgeSyncDirty(e,a=this.deployExt){const o=a.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};a.edgeSyncByFloor[e]={...o,dirty:!0}}getFloorElectricalSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,o=this.spatial.floors.find(n=>n.id===e)?.plan?.planVersion??0;return`cfg-${a}-plan-${o}`}getFloorConfigSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,o=this.deployExt.layoutRevisionByFloor[e]??1,n=this.spatial.floors.find(d=>d.id===e),s=n?.plan?.planVersion??0,l=n?.managementBoundary?.revision;return`cfg-${a}-lay-${o}-plan-${s}${l?`-boundary-${l}`:""}${n?.zoneLayoutRevision?`-zones-${n.zoneLayoutRevision}`:""}`}invalidateFloorVerification(e,a=!0,o=this.deployExt){o.configRevisionByFloor[e]=(o.configRevisionByFloor[e]??1)+1,delete o.floorFttRecords[e],a&&this.markEdgeSyncDirty(e,o)}summarizeDeviceParams(e){const a=this.deployExt.deviceParams[e.id];return a?e.category==="hvac"?`制冷≥${a.coolMinC??22}°C / 制热≤${a.heatMaxC??26}°C / 节能${a.unoccupiedDelayMin??20}分`:e.category==="gateway"?`心跳${a.heartbeatSec??30}s / 断网自治${a.offlineHoldMin??120}分`:e.category==="meter"?`轮询${a.pollSec??15}s / CT×${a.ctRatio??1}`:`关灯${a.offDelayMin}分 / 恢复${a.restoreMin}分 / ${a.luxOn}–${a.luxOff}lx`:"默认出厂参数"}buildSnapshotMetaForFloor(e,a){const o=this.spatial.floors.find(u=>u.id===a),n=this.findAllDevices().filter(u=>u.floorId===a),s=new Map(n.map(u=>[u.id,u.name])),l=new Map(this.spatial.zones.map(u=>[u.id,u.name])),d=this.deployExt.edgeSyncByFloor[a]??{version:1},p=this.deployExt.floorFttRecords[a]??null;return{batchId:e,floorId:a,floorName:o?.name??a,planVersion:o?.plan?.planVersion??0,edgeSyncVersion:d.version,configSignature:this.getFloorConfigSignature(a),fttPassedAt:p?.passedAt??null,snapshotSource:"recorded",devices:n.map(u=>({id:u.id,name:u.name,category:u.category,zoneId:u.logicalZoneId,zoneLabel:u.logicalZoneId?l.get(u.logicalZoneId)??"未分配功能区":"未分配功能区",placed:!!u.planPoint,planX:u.planPoint?.x,planY:u.planPoint?.y,bound:!!u.hardwareBinding,gatewayName:u.hardwareBinding?.gatewayId?s.get(u.hardwareBinding.gatewayId)??u.hardwareBinding.gatewayId:void 0,protocol:u.hardwareBinding?.protocol,address:u.hardwareBinding?.networkAddress,portOrChannel:u.hardwareBinding?.portOrChannel,paramsSummary:this.summarizeDeviceParams(u),diagnostic:(()=>{const f=p?.diagnosticReceipt,g=f?.results.find(k=>k.targetId===u.id);return g&&f?{requestId:f.requestId,mode:f.mode,recordedAt:g.recordedAt,status:g.status}:void 0})(),physicalInstalled:u.physicalInstalled,connectivity:u.connectivity}))}}async switchOrganization(e){const a=this.orgs.find(o=>o.id===e);if(!a)throw new Error(`404 NOT_FOUND: 机构 ${e} 不存在`);this.activeOrgId=a.id,this.spatial=a.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):this.activeOrgId===yt?[{id:"dlv-e7f-20261120",projectId:ce.projectId,floorId:ce.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}]:[],this.persistSpatial()}async createOrganization(e){if(this.requireSession().role!=="org_admin")throw new Error("403 FORBIDDEN: 仅机构管理员可新建机构");const o=e.trim()||"新建机构",n={id:`org-${Date.now().toString(36)}`,name:o,spatial:{projects:[],buildings:[],floors:[],zones:[]}};return this.orgs.push(n),this.activeOrgId=n.id,this.spatial=n.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=[],this.persistSpatial(),this.pushAudit("org.create",n.id,"success",o),{id:n.id,name:n.name,projectCount:0}}sessionForDemoRole(e){const a=structuredClone(Wt[e]);return this.applyOrganizationResourceScope(a),a}applyOrganizationResourceScope(e){if(this.activeOrgId===yt)return;const a=this.orgs.find(s=>s.id===this.activeOrgId)?.projectGrants?.[e.userId]??[],o=this.spatial.projects.filter(s=>e.role==="org_admin"||a.includes(s.id));e.scope.allowedProjectIds=o.map(s=>s.id);const n=this.spatial.buildings.filter(s=>e.scope.allowedProjectIds.includes(s.projectId));e.scope.allowedBuildingIds=n.map(s=>s.id),e.scope.allowedFloorIds=this.spatial.floors.filter(s=>e.scope.allowedBuildingIds.includes(s.buildingId)).map(s=>s.id),e.scope.allowedZoneIds=void 0}syncAdminScopesFromSpatial(){if(this.activeOrgId!==yt){this.activeSession&&this.applyOrganizationResourceScope(this.activeSession);return}const e=this.spatial.projects.map(n=>n.id),a=this.spatial.buildings.map(n=>n.id),o=this.spatial.floors.map(n=>n.id);for(const n of[Wt.org_admin,Wt.project_admin])n.scope.allowedProjectIds=[...e],n.scope.allowedBuildingIds=[...a],n.scope.allowedFloorIds=[...o];if(this.activeSession){const{scope:n}=Wt[this.activeSession.role];this.activeSession.scope.allowedProjectIds=[...n.allowedProjectIds],this.activeSession.scope.allowedBuildingIds=[...n.allowedBuildingIds],this.activeSession.scope.allowedFloorIds=[...n.allowedFloorIds],this.activeSession.scope.allowedZoneIds=n.allowedZoneIds?.slice()}}async getSpatialTree(){const e=this.requireSession();if(typeof localStorage<"u"&&localStorage.getItem(pa)){const u=this.loadOrgs(),f=u.find(g=>g.id===this.activeOrgId);f&&(this.orgs=u,this.spatial=f.spatial)}this.applyOrganizationResourceScope(e);const a=this.spatial.projects.filter(u=>e.scope.allowedProjectIds.includes(u.id)),o=this.spatial.buildings.filter(u=>e.scope.allowedBuildingIds.includes(u.id)),n=new Set(o.map(u=>u.id)),s=this.spatial.floors.filter(u=>n.has(u.buildingId)),l=new Set(s.map(u=>u.id)),d=this.spatial.zones.filter(u=>l.has(u.floorId)&&e.scope.allowedFloorIds.includes(u.floorId)&&(!e.scope.allowedZoneIds?.length||e.scope.allowedZoneIds.includes(u.id))),p=structuredClone({projects:a,buildings:o,floors:s,zones:d});return this.record("REST","getSpatialTree","GET /api/v1/spatial/tree",{projects:p.projects.length,buildings:p.buildings.length,floors:p.floors.length}),p}async createProject(e){const{requestId:a,...o}=e,n=this.requireSession().userId,s=this.activeOrgId,l=a?Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(o)))),d=>d.toString(16).padStart(2,"0")).join(""):"";if(s!==this.activeOrgId||n!==this.requireSession().userId)throw Error("409 CONFLICT: 当前机构或账号已切换。");return this.withSpatialOrg((d,p)=>{const u=this.requireSession();if(!u.scope.canEditDeployment)throw new Error("403 FORBIDDEN: 当前角色无权创建项目");const f=e.name.trim();if(!f)throw new Error("400 BAD_REQUEST: 请填写项目名称");const g=JSON.stringify([u.userId,a]),k=a?d.projectCreationRequests?.[g]:void 0;if(k){const c=d.spatial.projects.find(S=>S.id===k.projectId&&u.scope.allowedProjectIds.includes(S.id));if(k.signature!==l||!c)throw Error("409 CONFLICT: 此次创建的记录已变化或不可访问，请核对项目清单。");return structuredClone(c)}const b={id:`project-${crypto.randomUUID()}`,name:f,timezone:e.timezone||"Asia/Shanghai",province:e.province?.trim()||void 0,projectType:e.projectType?.trim()||void 0,description:e.description?.trim()||void 0,city:e.city?.trim()||void 0,address:e.address?.trim()||void 0,location:e.location,imageUrl:e.imageUrl},F=d.projectGrants??{},v=this.activeOrgId!==yt&&u.role!=="org_admin",w=p.map(c=>c.id!==d.id?c:{...c,projectGrants:v?{...F,[u.userId]:[...F[u.userId]??[],b.id]}:c.projectGrants,projectCreationRequests:a?{...c.projectCreationRequests,[g]:{projectId:b.id,signature:l}}:c.projectCreationRequests});if(this.saveSpatialChange(w,{...d.spatial,projects:[...d.spatial.projects,b]}),u.scope.allowedProjectIds.push(b.id),this.activeOrgId===yt){const c=new Set([Wt.org_admin,Wt[u.role]]);for(const S of c)S.scope.allowedProjectIds.push(b.id)}return this.record("REST","createProject","POST /api/v1/projects",b,e),this.pushAudit("project.create",b.id,"success",f),structuredClone(b)})}async updateProject(e,a){return this.withSpatialOrg((o,n)=>{const s=this.requireSession();if(!s.scope.canEditDeployment||!s.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 当前角色无权修改项目");const l=o.spatial.projects.find(u=>u.id===e);if(!l)throw new Error("404 NOT_FOUND: 目标项目不存在");const d={...l,...a,location:a.location===void 0?l.location:a.location??void 0};if(!d.name.trim())throw new Error("400 BAD_REQUEST: 请填写项目名称");const p={...o.spatial,projects:o.spatial.projects.map(u=>u.id===e?d:u)};return this.saveSpatialChange(n,p),this.record("REST","updateProject",`PATCH /api/v1/projects/${e}`,d,a),this.pushAudit("project.update",e,"success",d.name),structuredClone(d)})}async deleteProject(e){return this.deleteSpatialObject("project",e)}async createBuildingWithFloors(e){const a=()=>{const o=this.requireSession();if(!o.scope.canEditDeployment||!o.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 当前角色无权在该项目创建楼宇。");let n=this.orgs;if(typeof localStorage<"u"){const S=localStorage.getItem(pa);if(S){const j=JSON.parse(S);if(!Array.isArray(j)||!j.every(B=>B?.id&&Array.isArray(B.spatial?.projects)))throw new Error("409 CONFLICT: 机构资料已变化，请重新加载后创建。");n=j}}const s=n.find(S=>S.id===this.activeOrgId);if(!s?.spatial.projects.some(S=>S.id===e.projectId))throw new Error("404 NOT_FOUND: 当前机构不存在目标项目。");const l=e.requestId?.trim(),d=e.name?.trim(),p=S=>S==null||Number.isFinite(S)&&S>=0;if(!l||!d||!Number.isInteger(e.aboveFloors)||e.aboveFloors<0||e.aboveFloors>kt.above||!Number.isInteger(e.belowFloors)||e.belowFloors<0||e.belowFloors>kt.below||typeof e.hasRoof!="boolean"||!["whole","selected"].includes(e.managedFloorMode)||!p(e.areaSqm)||!Array.isArray(e.floors)||e.floors.length>kt.total)throw new Error("400 BAD_REQUEST: 请核对楼宇名称、请求编号、地上及地下层数和面积。");const u=new Set,f=new Set,g=e.floors.map(S=>{const j=S.name?.trim(),B=Number.isInteger(S.level)&&(S.kind==="above"?S.level>=1&&S.level<=e.aboveFloors:S.kind==="below"?S.level<=-1&&S.level>=-e.belowFloors:S.kind==="roof"&&e.hasRoof&&S.level===kt.roofLevel),Q=`${S.kind}:${S.level}`,X=j?.normalize("NFKC").toLocaleLowerCase();if(!B||!j||!p(S.areaSqm)||u.has(Q)||f.has(X))throw new Error("400 BAD_REQUEST: 楼层名称或层号重复、超出楼宇结构范围，或面积无效。");return u.add(Q),f.add(X),{kind:S.kind,level:S.level,name:j,areaSqm:S.areaSqm??null}}),k=e.aboveFloors+e.belowFloors+Number(e.hasRoof);if(!g.length||e.managedFloorMode==="whole"&&g.length!==k)throw new Error("400 BAD_REQUEST: 整栋管理须包含全部声明楼层，指定楼层至少选择一层。");const b={projectId:e.projectId,name:d,aboveFloors:e.aboveFloors,belowFloors:e.belowFloors,hasRoof:e.hasRoof,managedFloorMode:e.managedFloorMode,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl,floors:g},F=JSON.stringify({...b,floors:[...g].sort((S,j)=>S.kind.localeCompare(j.kind)||S.level-j.level)}),v=Object.hasOwn(s.buildingCreationRequests??{},l)?s.buildingCreationRequests[l]:void 0;let w;if(v){if(v.userId!==o.userId||!o.scope.allowedBuildingIds.includes(v.result.building.id)||!v.result.floors.every(S=>o.scope.allowedFloorIds.includes(S.id)))throw new Error("403 FORBIDDEN: 当前会话无权读取该楼宇创建记录。");if(v.signature!==F)throw new Error("409 CONFLICT: 请求编号已用于其他楼宇创建内容。");if(w=structuredClone(v.result),!s.spatial.buildings.some(S=>S.id===w.building.id)||w.floors.some(S=>!s.spatial.floors.some(j=>j.id===S.id&&j.buildingId===w.building.id)))throw new Error("409 CONFLICT: 该请求创建的楼宇或楼层已移除，请重新核对。")}else{const S=d.normalize("NFKC").toLocaleLowerCase();if(s.spatial.buildings.some(ie=>ie.projectId===e.projectId&&ie.name.trim().normalize("NFKC").toLocaleLowerCase()===S))throw new Error("409 CONFLICT: 当前项目已存在同名楼宇。");const j=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,B={id:`building-${j}`,projectId:b.projectId,name:b.name,aboveFloors:b.aboveFloors,belowFloors:b.belowFloors,hasRoof:b.hasRoof,managedFloorMode:b.managedFloorMode,areaSqm:b.areaSqm,imageUrl:b.imageUrl};w={building:B,floors:g.map(ie=>({...ie,id:`floor-${j}-${ie.kind}-${Math.abs(ie.level)}`,buildingId:B.id,plan:null}))};const Q={...s.spatial,buildings:[...s.spatial.buildings,w.building],floors:[...s.spatial.floors,...w.floors]},X={...s,spatial:Q,buildingCreationRequests:{...s.buildingCreationRequests,[l]:{userId:o.userId,signature:F,result:structuredClone(w)}}},Y=n.map(ie=>ie.id===s.id?X:ie);typeof localStorage<"u"&&localStorage.setItem(pa,JSON.stringify(Y)),n=Y}this.orgs=n,this.spatial=this.orgs.find(S=>S.id===this.activeOrgId).spatial;const c=new Set([o]);if(this.activeOrgId===yt)for(const S of[Wt.org_admin,Wt.project_admin])S.scope.allowedProjectIds.includes(e.projectId)&&c.add(S);for(const{scope:S}of c)S.allowedBuildingIds=[...new Set([...S.allowedBuildingIds,w.building.id])],S.allowedFloorIds=[...new Set([...S.allowedFloorIds,...w.floors.map(j=>j.id)])];return this.record("REST","createBuildingWithFloors","POST /api/v1/buildings/with-floors",w,e),v||this.pushAudit("building.create_with_floors",w.building.id,"success",`${w.building.name} · ${w.floors.length} 层`),structuredClone(w)};return typeof window<"u"&&typeof navigator<"u"&&navigator.locks?navigator.locks.request(pa,a):a()}async upsertBuilding(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护楼宇`);let o=e.id?this.spatial.buildings.find(n=>n.id===e.id):void 0;return o?(o.name=e.name.trim()||o.name,o.aboveFloors=Math.max(0,e.aboveFloors),o.belowFloors=Math.max(0,e.belowFloors),o.hasRoof=e.hasRoof,e.areaSqm!==void 0&&(o.areaSqm=e.areaSqm),e.imageUrl!==void 0&&(o.imageUrl=e.imageUrl)):(o={id:`building-${Date.now().toString(36)}`,projectId:e.projectId,name:e.name.trim()||"新建楼宇",aboveFloors:Math.max(1,e.aboveFloors),belowFloors:Math.max(0,e.belowFloors),hasRoof:e.hasRoof,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl??"./media/building-e.webp"},this.spatial.buildings.push(o)),this.persistSpatial(),this.record("REST","upsertBuilding","PUT /api/v1/buildings",o,e),this.pushAudit("building.upsert",o.id,"success",o.name),structuredClone(o)}async updateBuilding(e,a){return this.withSpatialOrg((o,n)=>{this.requireFloorWriteScope(e,void 0,o.spatial);const s=o.spatial.buildings.find(p=>p.id===e);if(s.managedFloorMode==="selected"&&(a.aboveFloors!==void 0||a.belowFloors!==void 0||a.hasRoof!==void 0))throw new Error("400 BAD_REQUEST: 指定楼层由楼层清单维护");const l={...s,...a};if(!l.name.trim())throw new Error("400 BAD_REQUEST: 请填写楼宇名称");const d={...o.spatial,buildings:o.spatial.buildings.map(p=>p.id===e?l:p)};return this.saveSpatialChange(n,d),this.record("REST","updateBuilding",`PATCH /api/v1/buildings/${e}`,l,a),this.pushAudit("building.update",e,"success",l.name),structuredClone(l)})}async deleteBuilding(e){return this.deleteSpatialObject("building",e)}async deleteSpatialObject(e,a){return this.withSpatialOrg((o,n)=>{const{spatial:s}=o,{scope:l}=this.requireSession(),d=e==="project",p=d?a:s.buildings.find(v=>v.id===a)?.projectId;if(!p||!s.projects.some(v=>v.id===p))throw new Error("404 NOT_FOUND: 目标对象不存在。");const u=new Set(s.buildings.filter(v=>d?v.projectId===a:v.id===a).map(v=>v.id)),f=new Set(s.floors.filter(v=>u.has(v.buildingId)).map(v=>v.id));if(!l.canEditDeployment||l.allowedZoneIds?.length||!l.allowedProjectIds.includes(p)||[...u].some(v=>!l.allowedBuildingIds.includes(v))||[...f].some(v=>!l.allowedFloorIds.includes(v)))throw new Error("403 FORBIDDEN: 删除需要整个对象的管理权限。");const g=this.orgDevices(this.latestDeployExtensions()).filter(v=>f.has(v.floorId)),k=ni(g);if(k)throw new Error(`409 CONFLICT: ${k}`);this.saveSpatialChange(n,{...s,projects:d?s.projects.filter(v=>v.id!==a):s.projects,buildings:s.buildings.filter(v=>!u.has(v.id)),floors:s.floors.filter(v=>!f.has(v.id)),zones:s.zones.filter(v=>!f.has(v.floorId))});const b=new Set([l]);if(this.activeOrgId===yt)for(const v of Object.values(Wt))b.add(v.scope);for(const v of b)d&&(v.allowedProjectIds=v.allowedProjectIds.filter(w=>w!==a)),v.allowedBuildingIds=v.allowedBuildingIds.filter(w=>!u.has(w)),v.allowedFloorIds=v.allowedFloorIds.filter(w=>!f.has(w));const F=d?"projects":"buildings";this.record("REST",d?"deleteProject":"deleteBuilding",`DELETE /api/v1/${F}/${a}`,{ok:!0}),this.pushAudit(`${e}.delete`,a,"success")})}requireFloorWriteScope(e,a,o=this.spatial){const n=this.requireSession(),s=o.buildings.find(l=>l.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼宇不存在。");if(a&&!o.floors.some(l=>l.id===a&&l.buildingId===e))throw new Error("404 NOT_FOUND: 目标楼层不存在或不属于当前楼宇。");if(!n.scope.canEditDeployment||!n.scope.allowedProjectIds.includes(s.projectId)||!n.scope.allowedBuildingIds.includes(e)||a&&!n.scope.allowedFloorIds.includes(a))throw new Error("403 FORBIDDEN: 当前角色无权维护该楼宇或楼层。")}requireManagedFloorPoint(e,a){const o=e.managementBoundary;if(o?.mode==="partial"){if(sa(e))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");if(!Es(a)||!Oo(o.vertices,a))throw new Error("400 BAD_REQUEST: 点位须在当前楼层的管理边界内。")}}async upsertFloor(e){return this.withSpatialOrg((a,o)=>{const{spatial:n}=a;this.requireFloorWriteScope(e.buildingId,e.id,n);const s=n.floors.find(u=>u.id===e.id),l=s?{...s}:{id:`floor-${crypto.randomUUID()}`,buildingId:e.buildingId,plan:null,name:"",kind:e.kind,level:e.level};l.name=e.name.trim()||s?.name||`${e.level}F`,l.kind=e.kind,l.level=e.level,e.areaSqm!==void 0&&(l.areaSqm=e.areaSqm);const d=s?.plan?.planVersion??0;let p;if(e.planImageUrl!==void 0){if(e.expectedPlanVersion!==void 0&&e.expectedPlanVersion!==d)throw new Error("409 CONFLICT: 图纸版本已变化，请重新载入该楼层。");if(e.planImageUrl===null&&(l.managementBoundary?.mode==="partial"||n.zones.some(u=>u.floorId===l.id&&u.outline)))throw new Error("409 CONFLICT: 当前楼层带有已绘制的区域，不能清空基础图纸。请更换图纸后复核。");if(e.planImageUrl!==(s?.plan?.imageUrl??null)){const u=new Date().toISOString(),f=d+1;if(l.plan=e.planImageUrl?{floorId:l.id,imageUrl:e.planImageUrl,planVersion:f,updatedAt:u}:null,s?.plan){const g=this.latestDeployExtensions();(this.orgDevices(g).some(b=>b.floorId===l.id)||!l.plan)&&(p=structuredClone(g),l.plan?p.planChangeAlerts[l.id]={floorId:l.id,planChangedAt:u,previousVersion:d,currentVersion:f}:delete p.planChangeAlerts[l.id],delete p.floorFttRecords[l.id],p.configRevisionByFloor[l.id]=(p.configRevisionByFloor[l.id]??1)+1)}}}return this.saveSpatialChange(o,{...n,floors:s?n.floors.map(u=>u.id===l.id?l:u):[...n.floors,l]},p),s||(this.syncAdminScopesFromSpatial(),this.activeSession&&!this.activeSession.scope.allowedFloorIds.includes(l.id)&&this.activeSession.scope.allowedFloorIds.push(l.id)),this.record("REST","upsertFloor","PUT /api/v1/floors",{id:l.id,name:l.name,hasPlan:!!l.plan}),this.pushAudit("floor.upsert",l.id,"success",l.name),structuredClone(l)})}latestDeployExtensions(){const e=`${Xn}.${this.activeOrgId}`;return typeof localStorage<"u"&&localStorage.getItem(e)?this.loadDeployExtensions():this.deployExt}orgDevices(e){return[...this.activeOrgId===yt?e.seedDevicesOverride??this.devices:[],...e.extraDevices]}async saveFloorManagementBoundary(e){return this.withSpatialOrg((a,o)=>this.commitFloorManagementBoundary(e,a,o))}async withSpatialOrg(e){const a=this.activeOrgId,o=this.requireSession().userId,n=()=>{if(a!==this.activeOrgId||o!==this.requireSession().userId)throw new Error("409 CONFLICT: 当前机构或账号已切换。");const l=typeof localStorage>"u"?null:localStorage.getItem(pa),d=l?JSON.parse(l):this.orgs,p=d.find(u=>u.id===a);if(!p)throw new Error("404 NOT_FOUND: 目标机构不存在。");return e(p,d)},s=typeof window>"u"?void 0:window.navigator?.locks;return s?s.request(pa,n):n()}saveSpatialChange(e,a,o){const n=e.map(s=>s.id===this.activeOrgId?{...s,spatial:a}:s);if(typeof localStorage<"u"){const s=`${Xn}.${this.activeOrgId}`,l=o?localStorage.getItem(s):null;let d=!1;try{o&&(localStorage.setItem(s,JSON.stringify(o)),d=!0),localStorage.setItem(pa,JSON.stringify(n))}catch{throw d&&(l===null?localStorage.removeItem(s):localStorage.setItem(s,l)),new Error("507 INSUFFICIENT_STORAGE: 本地存储不可用，更改未保存。")}}this.orgs=n,this.spatial=a,o&&(this.deployExt=o,o.seedDevicesOverride&&this.activeOrgId===yt&&(this.devices=structuredClone(o.seedDevicesOverride)))}commitFloorManagementBoundary(e,a,o){const n=a.spatial.floors.find(j=>j.id===e.floorId);if(!n)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(n.buildingId,n.id,a.spatial),this.requireSession().scope.allowedZoneIds?.length)throw new Error("403 FORBIDDEN: 当前仅有部分功能区权限。");const s=n.plan?.planVersion??0,l=n.managementBoundary,d=l?.revision??0;if(e.expectedPlanVersion!==s||e.expectedBoundaryRevision!==d)throw new Error("409 CONFLICT: 楼层图纸或管理边界已变更，请刷新后重新核对。");const p=e.boundary;if(p.mode==="whole"&&l?.mode!=="partial")return structuredClone(n);if(p.mode==="partial"&&(!n.plan||!yo(p.vertices)))throw new Error("400 BAD_REQUEST: 先上传楼层图，再沿管理区域绘制至少 3 个不交叉的边界顶点。");const u=p.mode==="partial"?p.areaName.trim():"";if(p.mode==="partial"&&(!u||u.length>80))throw new Error("400 BAD_REQUEST: 管理区域名称应为 1 到 80 个字符。");const f=p.mode==="partial"&&l?.mode==="partial"&&l.vertices.length===p.vertices.length&&l.vertices.every((j,B)=>j.x===p.vertices[B]?.x&&j.y===p.vertices[B]?.y);if(f&&l?.mode==="partial"&&l.areaName===u&&l.planVersion===s)return structuredClone(n);const g=this.latestDeployExtensions(),k=this.orgDevices(g).filter(j=>j.floorId===n.id),b=g.lightMarkers.filter(j=>j.floorId===n.id),F=a.spatial.zones.filter(j=>j.floorId===n.id),v=(l?.mode??"whole")!==p.mode;if(!f&&(v&&(F.length||k.length||b.length)||F.some(j=>!j.outline)))throw new Error("409 CONFLICT: 本层已有功能区或设备。请先核对现有配置并迁移，再调整管理范围。");if(!f&&p.mode==="partial"&&F.some(j=>j.outline&&!ol(p.vertices,j.outline.vertices)))throw new Error("409 CONFLICT: 新管理边界会截断已有功能区。请先核对其轮廓。");if(p.mode==="partial"&&(k.some(j=>j.planPoint&&!Oo(p.vertices,j.planPoint))||b.some(j=>!Oo(p.vertices,j))))throw new Error("409 CONFLICT: 新边界会排除已有设备或回路灯点。请先核对点位。");const w=p.mode==="whole"?{mode:"whole",revision:d+1}:{mode:"partial",revision:d+1,areaName:u,planVersion:s,vertices:structuredClone(p.vertices)},c={...n,managementBoundary:w},S={...a.spatial,floors:a.spatial.floors.map(j=>j.id===n.id?c:j)};return this.saveSpatialChange(o,S),this.record("REST","saveFloorManagementBoundary",`PUT /api/v1/floors/${n.id}/management-boundary`,c),this.pushAudit("floor.management_boundary",n.id,"success",p.mode==="whole"?"整层":u),structuredClone(c)}async deleteFloor(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除楼层`);const o=this.findAllDevices().filter(n=>n.floorId===e).length;if(o>0)throw new Error(`400 BAD_REQUEST: 当前楼层已关联 ${o} 台设备，请先清理或解绑后再删除`);this.spatial.floors=this.spatial.floors.filter(n=>n.id!==e),this.spatial.zones=this.spatial.zones.filter(n=>n.floorId!==e),delete this.deployExt.planChangeAlerts[e],delete this.deployExt.floorFttRecords[e],this.persistSpatial(),this.persistDeployExtensions(),this.record("REST","deleteFloor",`DELETE /api/v1/floors/${e}`,{ok:!0}),this.pushAudit("floor.delete",e,"success")}requireZoneScope(e,a,o){this.requireFloorWriteScope(e.buildingId,e.id,a);const n=this.requireSession().scope.allowedZoneIds;if(n?.length&&(!o||!n.includes(o)))throw new Error("403 FORBIDDEN: 功能区不在授权范围内。")}async upsertZone(e){return this.withSpatialOrg((a,o)=>{const{spatial:n}=a,s=n.floors.find(b=>b.id===e.floorId);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");this.requireZoneScope(s,n,e.id);const l=e.id?n.zones.find(b=>b.id===e.id&&b.floorId===s.id):void 0;if(e.id&&!l)throw new Error("404 NOT_FOUND: 该功能区不属于当前楼层或已删除。");const d=l?.revision??0,{drawing:p}=e;if((p||e.expectedRevision!==void 0)&&e.expectedRevision!==d)throw new Error("409 CONFLICT: 功能区已变更，请重新载入楼层。");const u=e.name.trim();if(!u||u.length>80||!["lab","office","corridor","meeting","utility","outdoor"].includes(e.category))throw new Error("400 BAD_REQUEST: 请填写 1 至 80 个字符的功能区名称并选择有效类型。");let f=l?.outline;if(p){if(p.expectedPlanVersion!==s.plan?.planVersion||p.expectedBoundaryRevision!==(s.managementBoundary?.revision??0))throw new Error("409 CONFLICT: 楼层图或管理边界已变更，请重新核对。");const b=gi(s,n.zones,p.vertices,l?.id);if(b)throw new Error(`400 BAD_REQUEST: ${b}`);f={planVersion:p.expectedPlanVersion,vertices:structuredClone(p.vertices)}}if(l&&l.name===u&&l.category===e.category&&(!p||l.outline?.planVersion===f?.planVersion&&l.outline?.vertices.length===p.vertices.length&&l.outline.vertices.every((b,F)=>b.x===p.vertices[F]?.x&&b.y===p.vertices[F]?.y)))return structuredClone(l);const g={id:l?.id??`zone-${crypto.randomUUID()}`,floorId:s.id,name:u,category:e.category,revision:d+1,...f?{outline:f}:{}},k=l?n.zones.map(b=>b.id===l.id?g:b):[...n.zones,g];return this.saveSpatialChange(o,{...n,zones:k,floors:n.floors.map(b=>b.id===s.id?{...b,zoneLayoutRevision:(b.zoneLayoutRevision??0)+1}:b)}),this.record("REST","upsertZone","PUT /api/v1/zones",g),this.pushAudit("zone.upsert",g.id,"success",u),structuredClone(g)})}async deleteZone(e,a){await this.withSpatialOrg((o,n)=>{const{spatial:s}=o,l=s.zones.find(b=>b.id===e),d=s.floors.find(b=>b.id===l?.floorId);if(!l||!d)throw new Error("404 NOT_FOUND: 功能区已删除。");if(this.requireZoneScope(d,s,l.id),a!==void 0&&a!==(l.revision??0))throw new Error("409 CONFLICT: 功能区已变更，请重新确认删除。");const p=this.latestDeployExtensions(),u=o.id===yt?p.seedDevicesOverride??this.devices:[],f=b=>b.floorId===d.id&&b.logicalZoneId===e,g=b=>f(b)?{...b,logicalZoneId:null,version:b.version+1}:b,k=u.some(f)||p.extraDevices.some(f)?{...p,extraDevices:p.extraDevices.map(g),...u.some(f)?{seedDevicesOverride:u.map(g)}:{}}:void 0;this.saveSpatialChange(n,{...s,zones:s.zones.filter(b=>b.id!==e),floors:s.floors.map(b=>b.id===d.id?{...b,zoneLayoutRevision:(b.zoneLayoutRevision??0)+1}:b)},k),this.record("REST","deleteZone",`DELETE /api/v1/zones/${e}`,{ok:!0}),this.pushAudit("zone.delete",e,"success",l.name)})}async copyZonesToFloors(e,a){return this.withSpatialOrg((o,n)=>{const{spatial:s}=o,l=s.floors.find(f=>f.id===e);if(!l)throw new Error("404 NOT_FOUND: 找不到来源楼层。");this.requireZoneScope(l,s);const d=s.zones.filter(f=>f.floorId===l.id),p=[],u=new Set;for(const f of new Set(a)){if(f===l.id)continue;const g=s.floors.find(b=>b.id===f&&b.buildingId===l.buildingId);if(!g)throw new Error("404 NOT_FOUND: 目标楼层不属于当前楼宇。");this.requireZoneScope(g,s);const k=new Set(s.zones.filter(b=>b.floorId===f).map(b=>b.name));for(const b of d){const F=b.name.startsWith(l.name+" ")?b.name.slice(l.name.length).trimStart():b.name,v=`${g.name} ${F}`;k.has(v)||(p.push({id:`zone-${crypto.randomUUID()}`,floorId:f,name:v,category:b.category,revision:1}),k.add(v),u.add(f))}}return p.length&&this.saveSpatialChange(n,{...s,zones:[...s.zones,...p],floors:s.floors.map(f=>u.has(f.id)?{...f,zoneLayoutRevision:(f.zoneLayoutRevision??0)+1}:f)}),this.record("REST","copyZonesToFloors","POST /api/v1/zones/copy",{sourceFloorId:e,added:p.length}),p.length})}async getFloorDevices(e){const a=this.requireSession();if(!e)return[];if(!a.scope.allowedFloorIds.includes(e)){const n={code:"FORBIDDEN",status:403,message:`当前角色「${a.roleLabel}」无权访问目标楼层`};throw this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,n),this.pushAudit("floor.read",e,"denied",n.message),new Error(`403 FORBIDDEN: ${n.message}`)}let o=structuredClone(this.findAllDevices().filter(n=>n.floorId===e));return a.scope.allowedZoneIds?.length&&(o=o.filter(n=>n.logicalZoneId&&a.scope.allowedZoneIds.includes(n.logicalZoneId))),this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,{count:o.length}),o}async dispatchControlBatch(e){const a=this.requireSession();if(!a.scope.canControlDevices||!a.scope.allowedFloorIds.includes(e.floorId))throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权下发控制指令`);const o=`batch-e7f-${Date.now().toString(36)}`,n={batchId:o,floorId:e.floorId,createdBy:a.userId,createdAt:new Date().toISOString(),receipts:e.targets.map(s=>({deviceId:s.deviceId,command:s.command,targetValue:s.targetValue,status:"queued"}))};return this.batches.set(o,n),this.record("REST","dispatchControlBatch","POST /api/v1/control/batches",n,e),this.pushAudit("control.dispatch",o,"success",`下发 ${e.targets.length} 台设备`),n.receipts.forEach((s,l)=>{const d=this.devices.find(p=>p.id===s.deviceId);setTimeout(()=>{s.status="dispatched",s.dispatchedAt=new Date().toISOString(),this.emit({type:"control.receipt.updated",batchId:o,deviceId:s.deviceId,status:"dispatched",at:s.dispatchedAt})},280+l*120),setTimeout(()=>{const p=new Date().toISOString();!d||d.connectivity==="offline"?(s.status="timeout",s.errorCode="GATEWAY_READBACK_TIMEOUT",s.errorMessage="设备离线，网关未收到回读确认",s.verifiedAt=p):(s.status="verified_success",s.observedValue=s.targetValue,s.verifiedAt=p,this.applyObservedTelemetry(d,s.command,s.targetValue,p)),this.emit({type:"control.receipt.updated",batchId:o,deviceId:s.deviceId,status:s.status,observedValue:s.observedValue,at:p})},900+l*220)}),structuredClone(n)}applyObservedTelemetry(e,a,o,n){a==="lighting.dimming"&&e.telemetry.dimming?(e.telemetry.dimming={...e.telemetry.dimming,value:o,collectedAt:n,stale:!1},e.telemetry.power&&(e.telemetry.power={...e.telemetry.power,value:Number(o)>0,collectedAt:n,stale:!1})):(a==="lighting.power"||a==="hvac.power")&&e.telemetry.power?e.telemetry.power={...e.telemetry.power,value:o,collectedAt:n,stale:!1}:a==="hvac.setpoint"&&e.telemetry.setpoint&&(e.telemetry.setpoint={...e.telemetry.setpoint,value:o,collectedAt:n,stale:!1}),this.emit({type:"telemetry.updated",floorId:e.floorId,deviceId:e.id,collectedAt:n,values:{[a]:o}})}async getControlBatch(e){this.requireSession();const a=this.batches.get(e);if(!a)throw new Error(`404 NOT_FOUND: 批次 ${e} 不存在`);return structuredClone(a)}async listAlarms(e){const a=this.requireSession();return this.activeOrgId!==yt?[]:!a.scope.allowedFloorIds.includes(e)||e!==ce.floorId?[]:structuredClone(this.alarms)}async acknowledgeAlarm(e,a){const o=this.requireSession();if(!o.scope.canManageAlarms){const s=`角色「${o.roleLabel}」仅可查看告警，无权确认`;throw this.pushAudit("alarm.acknowledge",e,"denied",s),new Error(`403 FORBIDDEN: ${s}`)}const n=this.alarms.find(s=>s.id===e);if(!n)throw new Error(`404 NOT_FOUND: 告警 ${e} 不存在`);return n.status="acknowledged",n.acknowledgedAt=new Date().toISOString(),n.acknowledgedBy=o.displayName,this.record("REST","acknowledgeAlarm",`POST /api/v1/alarms/${e}/acknowledge`,n,{note:a}),this.pushAudit("alarm.acknowledge",e,"success",a),this.emit({type:"alarm.changed",floorId:n.floorId,alarmId:e,status:"acknowledged",at:n.acknowledgedAt}),structuredClone(n)}async listWorkOrders(e){const a=this.requireSession();return this.activeOrgId!==yt?[]:!a.scope.allowedFloorIds.includes(e)||e!==ce.floorId?[]:structuredClone(this.workOrders)}async createWorkOrder(e){const a=this.requireSession();if(!a.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建工单`);const o=new Date().toISOString(),n={id:`wo-e7f-${Date.now().toString(36)}`,projectId:ce.projectId,buildingId:ce.buildingId,floorId:e.floorId,deviceId:e.deviceId??null,alarmId:e.alarmId??null,title:e.title,description:e.description,status:"open",assigneeId:null,createdAt:o,updatedAt:o};if(this.workOrders.unshift(n),e.alarmId){const s=this.alarms.find(l=>l.id===e.alarmId);s&&(s.workOrderId=n.id)}return this.record("REST","createWorkOrder","POST /api/v1/work-orders",n,e),this.pushAudit("work_order.create",n.id,"success",n.title),structuredClone(n)}async updateWorkOrderStatus(e,a){const o=this.requireSession();if(!o.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权流转工单`);const n=this.workOrders.find(s=>s.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工单 ${e} 不存在`);return n.status=a,n.updatedAt=new Date().toISOString(),this.record("REST","updateWorkOrderStatus",`PATCH /api/v1/work-orders/${e}`,n,{status:a}),this.pushAudit("work_order.update",e,"success",`状态更新为 ${a}`),structuredClone(n)}editFloorDevice(e,a,o){return this.withSpatialOrg((n,s)=>{const l=this.latestDeployExtensions(),d=n.id===yt?l.seedDevicesOverride??this.devices:[],p=d.find(F=>F.id===e)??l.extraDevices.find(F=>F.id===e),u=n.spatial.floors.find(F=>F.id===p?.floorId&&F.buildingId===p.buildingId);if(!p||!u)throw new Error("404 NOT_FOUND: 找不到设备或其所属楼层。");if(this.requireZoneScope(u,n.spatial,p.logicalZoneId??void 0),a!==void 0&&p.version!==a)throw new Error(`409 CONFLICT: 设备版本已变更为 v${p.version}，请刷新后重试。`);const f=structuredClone(l),g=o(p,u,f,n.spatial);if(g===p)return structuredClone(p);const k={...g,version:p.version+1},b=F=>F.id===e?k:F;return d.includes(p)?f.seedDevicesOverride=d.map(b):f.extraDevices=f.extraDevices.map(b),this.saveSpatialChange(s,n.spatial,f),structuredClone(k)})}async updateDevicePlanPoint(e){const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(o,n,s)=>{if(o.floorId!==e.floorId)throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");if(!n.plan||n.plan.planVersion!==e.planVersion)throw new Error("409 CONFLICT: 楼层图纸版本已变更，请刷新后重试。");if(!Es(e))throw new Error("400 BAD_REQUEST: 坐标须在楼层图内。");const l=Number(e.x.toFixed(4)),d=Number(e.y.toFixed(4));this.requireManagedFloorPoint(n,{x:l,y:d});const p=o.planPoint;return p?.floorId===n.id&&p.planVersion===e.planVersion&&Math.abs(p.x-l)<1e-4&&Math.abs(p.y-d)<1e-4?o:(s.layoutRevisionByFloor[n.id]=(s.layoutRevisionByFloor[n.id]??1)+1,{...o,planPoint:{floorId:n.id,planVersion:e.planVersion,x:l,y:d}})});return a.version!==e.expectedVersion&&(this.record("REST","updateDevicePlanPoint",`PATCH /api/v1/devices/${e.deviceId}/plan-point`,a,e),this.pushAudit("device.plan_point",e.deviceId,"success",`坐标更新 (${a.planPoint.x}, ${a.planPoint.y})`)),a}async updateDeviceHardwareBinding(e){if(e.modbusUnitId!==void 0&&(!e.protocol.startsWith("modbus_")||!Number.isInteger(e.modbusUnitId)||e.modbusUnitId<(e.protocol==="modbus_rtu"?1:0)||e.modbusUnitId>(e.protocol==="modbus_rtu"?247:255)))throw new Error("400 BAD_REQUEST: Modbus 单元地址超出协议范围");const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(o,n,s)=>{const l=new Date().toISOString();return this.invalidateFloorVerification(n.id,!0,s),{...o,physicalInstalled:e.physicalInstalled,physicalVerifiedAt:e.physicalInstalled?l:null,hardwareBinding:{gatewayId:e.gatewayId,protocol:e.protocol,networkAddress:e.networkAddress,portOrChannel:e.portOrChannel,...e.modbusUnitId!==void 0?{modbusUnitId:e.modbusUnitId}:{},boundAt:l,boundBy:this.requireSession().displayName},connectivity:o.connectivity==="unknown"?"online":o.connectivity}});return this.record("REST","updateDeviceHardwareBinding",`PUT /api/v1/devices/${e.deviceId}/hardware-binding`,a,e),this.pushAudit("device.hardware_binding",e.deviceId,"success",`${e.protocol} ${e.networkAddress}`),a}deploymentDiagnostics=new Map;async diagnosticTargets(e){const a=this.requireSession();if(!a.scope.canEditDeployment||!a.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 无权诊断此项目");if(e.kind==="connection_probe"){const p=(await this.listConnections(e.projectId)).find(u=>u.id===e.objectId&&(u.floorId||void 0)===e.floorId);if(!p)throw new Error("通道不在当前范围");return[{id:p.id,online:p.status==="connected"}]}const o=this.spatial.floors.find(p=>p.id===e.floorId),n=this.spatial.buildings.find(p=>p.id===o?.buildingId&&p.projectId===e.projectId);if(!o||!n||!a.scope.allowedFloorIds.includes(o.id)||!a.scope.allowedBuildingIds.includes(n.id))throw new Error("403 FORBIDDEN: 楼层超出当前授权范围");const s=await this.getFloorDevices(o.id),l=[...new Set(e.deviceIds)].sort(),d=e.kind==="group_test"?(await this.listDeviceGroups(o.id)).find(p=>p.id===e.objectId)?.deviceIds.filter(p=>s.some(u=>u.id===p&&u.category!=="gateway")):e.kind==="floor_test"?e.objectId===o.id?s.map(p=>p.id):void 0:[e.objectId];if(!l.length||!d||JSON.stringify(l)!==JSON.stringify([...new Set(d)].sort()))throw new Error("诊断范围已变化，请重新选择");return l.map(p=>{const u=s.find(f=>f.id===p);if(!u)throw new Error("诊断对象不在当前范围");return{id:p,online:u.connectivity==="online"&&!!u.hardwareBinding}})}async runDeploymentDiagnostic(e){const a=this.requireSession(),o=[this.activeOrgId,a.userId,e.requestId].join("/"),n=await this.diagnosticTargets(e),s=this.deploymentDiagnostics.get(o);if(s){if(s.request.objectId!==e.objectId||s.request.kind!==e.kind||s.request.projectId!==e.projectId||s.request.floorId!==e.floorId||JSON.stringify([...s.request.deviceIds].sort())!==JSON.stringify([...e.deviceIds].sort()))throw new Error("请求编号已由其他诊断使用");return structuredClone(s.receipt)}const l={requestId:e.requestId,kind:e.kind,objectId:e.objectId,mode:"demo",results:n.map(d=>({targetId:d.id,status:d.online?"confirmed":"failed",recordedAt:new Date().toISOString(),message:d.online?"演示模拟回读":"演示对象未连通或未绑定"}))};return this.deploymentDiagnostics.set(o,{request:structuredClone(e),signature:e.floorId?this.getFloorConfigSignature(e.floorId):void 0,receipt:l}),structuredClone(l)}async getDeploymentDiagnostic(e){const a=this.deploymentDiagnostics.get([this.activeOrgId,this.requireSession().userId,e].join("/"));if(!a)throw new Error("没有此诊断记录");return await this.diagnosticTargets(a.request),structuredClone(a.receipt)}async listConnections(e){const{scope:a}=this.requireSession(),o=this.deployExt.connectionsOverride??(this.activeOrgId===yt?this.connections:[]);return structuredClone(o.filter(n=>(!e||n.projectId===e)&&a.allowedProjectIds.includes(n.projectId)&&(!n.buildingId||a.allowedBuildingIds.includes(n.buildingId))&&(!n.floorId||a.allowedFloorIds.includes(n.floorId))))}async listDeliveryBatches(e){const a=this.requireSession(),o=new Set(a.scope.allowedFloorIds);if(e&&!o.has(e))return[];const n=this.deliveryBatches.filter(s=>(!e||s.floorId===e)&&o.has(s.floorId)&&a.scope.allowedProjectIds.includes(s.projectId));return structuredClone(n)}withDeliveryState(e){return this.withSpatialOrg(a=>(this.spatial=structuredClone(a.spatial),this.deployExt=this.latestDeployExtensions(),this.deployExt.deliveryBatchesOverride&&(this.deliveryBatches=structuredClone(this.deployExt.deliveryBatchesOverride)),this.deployExt.seedDevicesOverride&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),e()))}async freezeDeliveryBatch(e,a,o){return this.withDeliveryState(()=>this.freezeCurrentFloor(e,a,o))}freezeCurrentFloor(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权冻结交付批次`);const s=this.spatial.floors.find(Y=>Y.id===e),l=s?this.spatial.buildings.find(Y=>Y.id===s.buildingId):void 0,d=this.findAllDevices().filter(Y=>Y.floorId===e);if(d.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，无法生成正式交付冻结快照。");const p=d.filter(Y=>Y.physicalInstalled&&Y.hardwareBinding).length,u=d.filter(Y=>!!Y.planPoint).length,f=d.filter(Y=>Y.connectivity==="online").length,g=this.deployExt.planChangeAlerts[e],k=this.deployExt.edgeSyncByFloor[e]??{dirty:!1,lastSyncedAt:null},b=this.getFloorConfigSignature(e);if(o&&o!==b)throw new Error("409 CONFLICT: 待冻结的配置版本已变化");if(!l)throw new Error("楼层不属于当前项目");if(this.requireFloorWriteScope(l.id,e),this.deployExt.deferredFloorIds.includes(e))throw new Error("本期暂缓楼层无法冻结");const F=this.getFloorElectricalSignature(e),v=this.deployExt.floorFttRecords[e],w=v&&!k.dirty&&v.diagnosticReceipt?.kind==="floor_test"&&v.diagnosticReceipt.objectId===e&&v.electricalSignature===F&&k.lastSyncedAt&&d.every(Y=>v.diagnosticReceipt?.results.some(ie=>ie.targetId===Y.id&&ie.status==="confirmed"))?v:null,c=[];if(s?.plan||c.push("缺少平面底图"),sa(s)&&c.push("管理边界待复核"),s&&this.spatial.zones.some(Y=>Y.floorId===s.id&&Ua(Y,s))&&c.push("功能区轮廓待复核"),u<d.length&&c.push(`尚有 ${d.length-u} 台设备未标记`),p<d.length&&c.push(`尚有 ${d.length-p} 台设备未完成硬件绑定与物理复核`),f<d.length&&c.push(`尚有 ${d.length-f} 台设备未在线入网`),k.dirty&&c.push("存在待同步边缘配置"),g&&c.push("更换底图后尚未复核点位"),w||c.push("配置变更或同步后尚未重新通过全层自检（FTT）"),c.length>0)throw new Error(`400 BAD_REQUEST: 尚未满足正式冻结门槛（${c.join("；")}），可先保存为「阶段留档」。`);if(!o)throw new Error("409 CONFLICT: 缺少待冻结楼层的期望版本");const S=this.deliveryBatches.find(Y=>{if(Y.floorId!==e||Y.status==="draft")return!1;const ie=this.deployExt.deliverySnapshotMeta[Y.id];return ie&&ie.snapshotSource!=="legacy_missing"&&ie.configSignature===b&&(Y.status==="delivered"||Qo(ie.devices,Y.deviceCount,"demo"))});if(S)throw S.status==="delivered"?new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已完成签收交付（${S.versionTag}），无新增变更无需重复冻结，可在下方记录中「查看交付」。`):new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已正式冻结为「${S.versionTag}」，无新增变更无需重复冻结；如需移交请对既有基线执行「去签收」。`);const j=`${l?.name??"FL"}-${s?.name??e.slice(-4)}`.replace(/\s+/g,""),B=this.deliveryBatches.filter(Y=>Y.floorId===e).map(Y=>{const ie=Y.versionTag.match(/-v1\.(\d+)$/);return ie?Number(ie[1]):-1}).filter(Y=>Y>=0),Q=B.length>0?Math.max(...B)+1:0,X={id:`dlv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:l?.projectId??this.spatial.projects[0]?.id??ce.projectId,floorId:e,versionTag:`${j}-v1.${Q}`,deviceCount:d.length,verifiedCount:p,status:"frozen",frozenAt:new Date().toISOString(),frozenBy:n.displayName,note:a||"全层自检通过，正式交付冻结"};return this.deliveryBatches.unshift(X),this.deployExt.deliverySnapshotMeta[X.id]=this.buildSnapshotMetaForFloor(X.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.record("REST","freezeDeliveryBatch",`POST /api/v1/floors/${e}/deliveries/freeze`,X,{note:a}),this.pushAudit("delivery.freeze",X.id,"success",`${p}/${d.length} 正式冻结`),structuredClone(X)}async saveDeliveryStageSnapshot(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权生成阶段留档`);const n=this.spatial.floors.find(g=>g.id===e),s=n?this.spatial.buildings.find(g=>g.id===n.buildingId):void 0,l=this.findAllDevices().filter(g=>g.floorId===e);if(!s)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(s.id,e),l.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，请先添加并配置设备后再留档。");const d=l.filter(g=>g.physicalInstalled&&g.hardwareBinding).length,p=`${s?.name??"FL"}-${n?.name??e.slice(-4)}`.replace(/\s+/g,""),u=this.deliveryBatches.filter(g=>g.floorId===e&&g.status==="draft").length+1,f={id:`stg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:s?.projectId??this.spatial.projects[0]?.id??ce.projectId,floorId:e,versionTag:`${p}-stage-${u}`,deviceCount:l.length,verifiedCount:d,status:"draft",frozenAt:new Date().toISOString(),frozenBy:o.displayName,note:a||"阶段性施工留档（待补齐剩余门控项后正式冻结）"};return this.deliveryBatches.unshift(f),this.deployExt.deliverySnapshotMeta[f.id]=this.buildSnapshotMetaForFloor(f.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.stage_snapshot",f.id,"success",`${d}/${l.length} 阶段留档`),structuredClone(f)}async signOffDeliveryBatch(e,a,o,n){return this.withDeliveryState(()=>this.signCurrentBatch(e,a,o,n))}signCurrentBatch(e,a,o,n){const s=this.requireSession();if(!s.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」未获接收方签收授权`);const l=this.deliveryBatches.find(F=>F.id===e);if(!l)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!s.scope.allowedProjectIds.includes(l.projectId)||!s.scope.allowedFloorIds.includes(l.floorId))throw new Error("403 FORBIDDEN: 无权签收此范围");if(this.deployExt.deferredFloorIds.includes(l.floorId))throw new Error("本期暂缓楼层无法签收");if(l.status!=="frozen")throw new Error(l.status==="delivered"?"400 BAD_REQUEST: 该基线已完成签收交付。":"400 BAD_REQUEST: 阶段留档（草稿）不可直接签收，请先满足门控并生成正式冻结基线。");const d=a.trim();if(!d)throw new Error("400 BAD_REQUEST: 请填写接收方签收人姓名与部门后再确认签收。");const p=this.deployExt.deliverySnapshotMeta[l.id];if(!p||p.snapshotSource==="legacy_missing"||p.devices.length===0)throw new Error("400 BAD_REQUEST: 该历史基线缺失冻结时刻的原始逐设备证据，禁止直接签收；请完成现场复核与全层自检后重新冻结新版再签收。");if(!p.fttPassedAt||!Qo(p.devices,l.deviceCount,"demo")||l.verifiedCount!==l.deviceCount)throw new Error(`400 BAD_REQUEST: 该基线核验不完整（${l.verifiedCount}/${l.deviceCount}），禁止正式签收交付；请补齐剩余设备核验后重新冻结。`);const u=this.getFloorConfigSignature(l.floorId);if(this.deliveryBatches.some(F=>F.floorId===l.floorId&&F.id!==l.id&&F.status!=="draft"&&F.frozenAt>l.frozenAt)||!!this.deployExt.planChangeAlerts[l.floorId]||!!this.deployExt.edgeSyncByFloor[l.floorId]?.dirty||p.configSignature!==u||!!(n&&n!==u))throw new Error("400 BAD_REQUEST: 该冻结基线已过期（现场配置、图纸或点位已发生变更），禁止签收旧版本，请完成新版核验与冻结后再签收。");if(!n)throw new Error("409 CONFLICT: 缺少待签收记录的期望版本");const k=new Date().toISOString();l.status="delivered";const b=p;return b.signedOffBy=d,b.signedOffAccountId=s.userId,b.signedOffAccountName=s.displayName,b.signedOffAt=k,b.signOffNote=o?.trim()||"现场验收通过，正式签收移交运维",this.deployExt.deliverySnapshotMeta[l.id]=b,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.sign_off",l.id,"success",`签收人：${d}`),structuredClone(l)}async rejectDeliveryBatch(e,a,o){const n=this.requireSession();if(!n.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权退回整改`);const s=this.deliveryBatches.find(u=>u.id===e);if(!s)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!n.scope.allowedFloorIds.includes(s.floorId)||!n.scope.allowedProjectIds.includes(s.projectId))throw new Error("403 FORBIDDEN: 记录超出当前授权范围");if(s.status!=="frozen")throw new Error("400 BAD_REQUEST: 仅处于「已冻结（待签收）」状态的基线支持退回整改。");const l=this.deployExt.deliverySnapshotMeta[s.id];if(!l||l.snapshotSource==="legacy_missing")throw new Error("400 BAD_REQUEST: 历史缺证基线仅支持只读查阅，请重新核验后冻结新版。");if(o&&l.configSignature!==o)throw new Error("409 CONFLICT: 冻结版本已变化");const d=a.trim();if(!d)throw new Error("400 BAD_REQUEST: 请填写具体退回整改原因后再提交。");const p=new Date().toISOString();return s.status="draft",s.note=`退回整改：${d}`,l.rejectedBy=n.displayName,l.rejectedAt=p,l.rejectReason=d,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.reject",s.id,"success",d),structuredClone(s)}async getDeliverySnapshotMeta(e){const a=this.requireSession(),o=this.deliveryBatches.find(d=>d.id===e);if(!o||!a.scope.allowedFloorIds.includes(o.floorId)||!a.scope.allowedProjectIds.includes(o.projectId))return null;const n=d=>{const p=a.scope.allowedZoneIds;if(!p||p.length===0)return d;const u=new Set(this.spatial.zones.filter(f=>p.includes(f.id)).map(f=>f.name));return{...d,devices:d.devices.filter(f=>f.zoneId?p.includes(f.zoneId):u.has(f.zoneLabel))}},s=this.deployExt.deliverySnapshotMeta[e];if(s)return n(structuredClone(s));const l=this.spatial.floors.find(d=>d.id===o.floorId);return{batchId:o.id,floorId:o.floorId,floorName:l?.name??o.floorId,planVersion:l?.plan?.planVersion??0,edgeSyncVersion:this.deployExt.edgeSyncByFloor[o.floorId]?.version??1,configSignature:"legacy-seed",fttPassedAt:null,snapshotSource:"legacy_missing",devices:[]}}async listDeliverySnapshotMeta(e){const a=this.requireSession(),o=new Set(a.scope.allowedFloorIds),n=this.activeOrgId===yt,s=new Set(this.spatial.floors.filter(d=>d.buildingId===e&&(!n||o.has(d.id))).map(d=>d.id)),l={};for(const d of this.deliveryBatches){if(!s.has(d.floorId))continue;const p=await this.getDeliverySnapshotMeta(d.id);p&&(l[d.id]=p)}return l}async getFloorCurrentSignature(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看楼层版本");return this.getFloorConfigSignature(e)}async listDeferredFloorIds(e){this.requireSession();const a=new Set(this.spatial.floors.filter(o=>o.buildingId===e).map(o=>o.id));return this.deployExt.deferredFloorIds.filter(o=>a.has(o))}async toggleFloorDeferred(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权调整本期验收范围`);const n=this.spatial.floors.find(d=>d.id===e);if(!n)throw new Error("目标楼层不存在");this.requireFloorWriteScope(n.buildingId,e);const s=new Set(this.deployExt.deferredFloorIds);s.has(e)!==a&&(this.deployExt.layoutRevisionByFloor[e]=(this.deployExt.layoutRevisionByFloor[e]??1)+1),a?s.add(e):s.delete(e),this.deployExt.deferredFloorIds=Array.from(s),this.persistDeployExtensions();const l=this.spatial.floors.find(d=>d.id===e);return l?this.listDeferredFloorIds(l.buildingId):this.deployExt.deferredFloorIds}async createDeploymentDevice(e){return this.withSpatialOrg((a,o)=>{const n=a.spatial.floors.find(p=>p.id===e.floorId&&p.buildingId===e.buildingId);if(!n||!a.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId))throw new Error("404 NOT_FOUND: 目标楼层不属于该项目或楼宇。");this.requireDeviceZone(n,a.spatial,e.logicalZoneId);const s=structuredClone(this.latestDeployExtensions()),l=`dev-custom-${crypto.randomUUID()}`,d={id:l,name:e.name.trim(),category:e.category,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId,logicalZoneId:e.logicalZoneId,planPoint:null,physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:null,connectivity:"unknown",version:1,telemetry:{}};return s.extraDevices.push(d),e.category!=="hvac"&&e.category!=="meter"&&(s.meshRoles[l]={proxy:!!e.defaultProxy,relay:!!e.defaultRelay,meshUuid:Ds(e.floorId)}),this.invalidateFloorVerification(e.floorId,!0,s),this.saveSpatialChange(o,a.spatial,s),this.pushAudit("device.create",l,"success",d.name),structuredClone(d)})}requireDeviceZone(e,a,o){if(this.requireZoneScope(e,a,o??void 0),o&&!a.zones.some(n=>n.floorId===e.id&&n.id===o))throw new Error("404 NOT_FOUND: 所选功能区不属于该设备所在楼层。")}async updateDeploymentDevice(e,a){const o=await this.editFloorDevice(e,void 0,(n,s,l,d)=>(a.logicalZoneId!==void 0&&this.requireDeviceZone(s,d,a.logicalZoneId),this.invalidateFloorVerification(s.id,!0,l),{...n,name:a.name?.trim()||n.name,logicalZoneId:a.logicalZoneId===void 0?n.logicalZoneId:a.logicalZoneId}));return this.pushAudit("device.update",e,"success",o.name),o}async deleteDeploymentDevice(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备`);const o=this.findAllDevices().find(n=>n.id===e);if(!o)throw new Error(`404 NOT_FOUND: 设备 ${e} 不存在`);this.devices=this.devices.filter(n=>n.id!==e),this.deployExt.extraDevices=this.deployExt.extraDevices.filter(n=>n.id!==e),this.activeOrgId===yt&&(this.deployExt.seedDevicesOverride=structuredClone(this.devices)),this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.deviceId!==e),this.deployExt.groups=this.deployExt.groups.map(n=>({...n,deviceIds:n.deviceIds.filter(s=>s!==e)})),delete this.deployExt.meshRoles[e],delete this.deployExt.deviceParams[e],this.invalidateFloorVerification(o.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device.delete",e,"success",o.name)}async listLightMarkers(e){return this.requireSession(),structuredClone(this.deployExt.lightMarkers.filter(a=>a.floorId===e))}async addLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权编辑回路灯点`);const o=this.spatial.floors.find(s=>s.id===e.floorId);if(!o)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(o.buildingId,o.id),!this.findAllDevices().some(s=>s.id===e.deviceId&&s.floorId===o.id))throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");this.requireManagedFloorPoint(o,e);const n={...e,id:`lm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`};return this.deployExt.lightMarkers.push(n),this.deployExt.layoutRevisionByFloor[e.floorId]=(this.deployExt.layoutRevisionByFloor[e.floorId]??1)+1,this.persistDeployExtensions(),structuredClone(n)}async deleteLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除回路灯点`);const o=this.deployExt.lightMarkers.find(n=>n.id===e);this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(n=>n.id!==e),o&&(this.deployExt.layoutRevisionByFloor[o.floorId]=(this.deployExt.layoutRevisionByFloor[o.floorId]??1)+1),this.persistDeployExtensions()}async listMeshRoles(e){this.requireSession();const a=new Set(this.findAllDevices().filter(n=>n.floorId===e).map(n=>n.id)),o={};for(const[n,s]of Object.entries(this.deployExt.meshRoles))a.has(n)&&(o[n]={...s});return o}async updateMeshRole(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权修改蓝牙 Mesh 节点角色`);const l={...this.deployExt.meshRoles[e]??{proxy:!1,relay:!1,meshUuid:Ds(a)},...o};return this.deployExt.meshRoles[e]=l,this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...l}}async getEdgeSyncState(e){return this.requireSession(),{...this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null}}}async syncEdgeGateway(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权执行边缘同步`);if(!this.findAllDevices().filter(d=>d.floorId===e).some(d=>d.category==="gateway"&&d.connectivity==="online"&&!!d.hardwareBinding))throw new Error("400 BAD_REQUEST: 本层尚无已绑定且在线的边缘网关 / 蓝牙适配器，请先完成网关硬件绑定后再执行同步。");const s=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1};if(!s.dirty){const d={version:s.version,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=d,this.persistDeployExtensions(),this.pushAudit("edge.sync_verify",e,"success",`边缘基线 v${d.version} 无变更校验通过`),{...d}}const l={version:s.version+1,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=l,delete this.deployExt.floorFttRecords[e],this.persistDeployExtensions(),this.pushAudit("edge.sync",e,"success",`边缘基线同步至 v${l.version}`),{...l}}async getDeviceParams(e){return this.requireSession(),{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15,...this.deployExt.deviceParams[e]??{}}}async saveDeviceParams(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权下发设备参数`);const s=(await this.getFloorDevices(a)).find(l=>l.id===e);if(!s)throw new Error("403 FORBIDDEN: 设备不在当前授权楼层");return this.requireFloorWriteScope(s.buildingId,a),this.deployExt.deviceParams[e]={...o},this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...o}}async listDeviceGroups(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))return[];const o=new Set((await this.getFloorDevices(e)).map(n=>n.id));return structuredClone(this.deployExt.groups.filter(n=>n.floorId===e).map(n=>({...n,deviceIds:n.deviceIds.filter(s=>o.has(s))})))}async upsertDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护设备分组`);const o=e.id?this.deployExt.groups.find(d=>d.id===e.id):void 0,n=this.spatial.floors.find(d=>d.id===e.floorId);if(!n||e.id&&(!o||o.floorId!==n.id))throw new Error("无权修改本层以外的分组");this.requireFloorWriteScope(n.buildingId,n.id);const s=new Set((await this.getFloorDevices(n.id)).map(d=>d.id));if(e.deviceIds.some(d=>!s.has(d)))throw new Error("分组成员不属于当前楼层或授权范围");let l;return o?(o.name=e.name.trim()||o.name,o.track=e.track,o.groupType=e.groupType,o.includesAdapter=e.includesAdapter,o.deviceIds=[...e.deviceIds],l=o):(l={...e,id:`grp-${Date.now().toString(36)}`,name:e.name.trim(),deviceIds:[...e.deviceIds]},this.deployExt.groups.unshift(l)),l.track==="mesh_auto"&&this.invalidateFloorVerification(l.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.upsert",l.id,"success",l.name),structuredClone(l)}async deleteDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备分组`);const o=this.deployExt.groups.find(s=>s.id===e),n=this.spatial.floors.find(s=>s.id===o?.floorId);if(!n)throw new Error("分组不存在");this.requireFloorWriteScope(n.buildingId,n.id),this.deployExt.groups=this.deployExt.groups.filter(s=>s.id!==e),o?.track==="mesh_auto"&&this.invalidateFloorVerification(o.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.delete",e,"success")}async listFloorDocs(e){if(!this.requireSession().scope.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看此楼层资料");return structuredClone(this.deployExt.docs.filter(a=>a.floorId===e))}async attachFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权关联工程资料`);const o=this.spatial.floors.find(s=>s.id===e.floorId);if(!o)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(o.buildingId,o.id),e.planVersion!==void 0&&e.planVersion!==o.plan?.planVersion)throw new Error("底图版本已变化，请刷新后重新关联");const n={...e,planVersion:o.plan?.planVersion,id:`doc-${Date.now().toString(36)}`};return this.deployExt.docs.unshift(n),this.persistDeployExtensions(),structuredClone(n)}async updateFloorDocCategory(e,a){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权修改工程资料分类`);const n=this.deployExt.docs.find(l=>l.id===e);if(!n)throw new Error(`404 NOT_FOUND: 工程资料 ${e} 不存在`);const s=this.spatial.floors.find(l=>l.id===n.floorId);if(!s)throw new Error("目标楼层不存在");return this.requireFloorWriteScope(s.buildingId,s.id),n.category=a.trim()||n.category,this.persistDeployExtensions(),structuredClone(n)}async deleteFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除工程资料`);const o=this.deployExt.docs.find(s=>s.id===e),n=this.spatial.floors.find(s=>s.id===o?.floorId);if(!n)throw new Error("目标楼层资料不存在");this.requireFloorWriteScope(n.buildingId,n.id),this.deployExt.docs=this.deployExt.docs.filter(s=>s.id!==e),this.persistDeployExtensions()}async upsertConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护系统接入通道`);const o=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===yt?structuredClone(this.connections):[],n=e.endpoint.trim(),s=o.find(p=>p.endpoint===n&&p.id!==e.id&&p.projectId===e.projectId);if(s)throw new Error(`端口冲突警告：局域网端点「${n}」已被通道「${s.name}」占用，请更换端口后重试。`);if(!a.scope.allowedProjectIds.includes(e.projectId)||e.buildingId&&!this.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId&&a.scope.allowedBuildingIds.includes(p.id))||e.floorId&&!this.spatial.floors.some(p=>p.id===e.floorId&&p.buildingId===e.buildingId&&a.scope.allowedFloorIds.includes(p.id)))throw new Error("403 FORBIDDEN: 接入通道超出授权范围");let l;const d=e.id?o.find(p=>p.id===e.id):void 0;if(e.id&&(!d||d.projectId!==e.projectId||!(await this.listConnections(e.projectId)).some(p=>p.id===e.id)))throw new Error("403 FORBIDDEN: 无权修改此通道");if(d){const p=d.endpoint!==n||d.protocol!==e.protocol||d.floorId!==(e.floorId??"")||d.buildingId!==e.buildingId;d.name=e.name.trim()||d.name,d.protocol=e.protocol,d.endpoint=n,d.buildingId=e.buildingId,d.floorId=e.floorId??"",p&&(d.status="pending",d.lastHeartbeatAt=null,d.gatewayId=null,d.pointMappings=[],d.collectedPoints=0,d.calculatedPoints=0),l=d}else l={id:`conn-${Date.now().toString(36)}`,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId??"",name:e.name.trim(),protocol:e.protocol,endpoint:n,status:"pending",collectedPoints:0,calculatedPoints:0,lastHeartbeatAt:null},o.unshift(l);return this.deployExt.connectionsOverride=o,this.connections=structuredClone(o),this.persistDeployExtensions(),this.pushAudit("connection.upsert",l.id,"success",`${l.name} (${l.endpoint})`),structuredClone(l)}async deleteConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除系统接入通道`);const o=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===yt?structuredClone(this.connections):[];if(!(await this.listConnections("")).some(s=>s.id===e))throw new Error("403 FORBIDDEN: 无权删除此通道");const n=o.filter(s=>s.id!==e);this.deployExt.connectionsOverride=n,this.connections=structuredClone(n),this.persistDeployExtensions(),this.pushAudit("connection.delete",e,"success")}async restartEdgeService(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权重启边缘服务`);if(!a.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 无权重启此项目");this.pushAudit("edge.restart",e,"success","已下发重启边缘服务指令")}async listPlanChangeAlerts(e){const{scope:a}=this.requireSession();if(!a.allowedBuildingIds.includes(e))return{};const o=new Set(a.allowedFloorIds),n=this.spatial.floors.filter(d=>d.buildingId===e&&o.has(d.id)),{planChangeAlerts:s}=this.latestDeployExtensions(),l={};for(const{id:d}of n)s[d]&&(l[d]={...s[d]});return l}async clearPlanChangeAlert(e,a){await this.withSpatialOrg((o,n)=>{const s=o.spatial.floors.find(b=>b.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireZoneScope(s,o.spatial),!s.plan||s.plan.planVersion!==a.expectedPlanVersion||sa(s))throw new Error("409 CONFLICT: 请先核对当前图纸及管理边界。");const l=this.latestDeployExtensions();if(!l.planChangeAlerts[e])return;const d=this.orgDevices(l).filter(b=>b.floorId===e&&b.planPoint),p=l.lightMarkers.filter(b=>b.floorId===e),u=new Map(a.devices.map(b=>[b.deviceId,b.version])),f=new Map(a.lightMarkers.map(b=>[b.id,b]));if(u.size!==d.length||d.some(b=>u.get(b.id)!==b.version)||f.size!==p.length||p.some(b=>f.get(b.id)?.x!==b.x||f.get(b.id)?.y!==b.y))throw new Error("409 CONFLICT: 待核对的设备或灯点已变更，请重新打开核对清单。");for(const b of d)this.requireManagedFloorPoint(s,b.planPoint);for(const b of p)this.requireManagedFloorPoint(s,b);const g=structuredClone(l),k=b=>b.floorId===e&&b.planPoint&&b.planPoint.planVersion!==a.expectedPlanVersion?{...b,planPoint:{...b.planPoint,planVersion:a.expectedPlanVersion},version:b.version+1}:b;g.extraDevices=g.extraDevices.map(k),o.id===yt&&(g.seedDevicesOverride=(g.seedDevicesOverride??this.devices).map(k)),delete g.planChangeAlerts[e],this.saveSpatialChange(n,o.spatial,g),this.pushAudit("floor.plan_point_review",e,"success",`v${a.expectedPlanVersion} · ${d.length} 台设备`)})}async getFloorFttRecord(e){this.requireSession();const a=this.deployExt.floorFttRecords[e];if(!a)return null;const o=this.deployExt.edgeSyncByFloor[e]??{dirty:!1},n=this.getFloorElectricalSignature(e);return o.dirty||this.deployExt.planChangeAlerts[e]||!a.diagnosticReceipt||a.electricalSignature!==n?null:{...a}}async recordFloorFttPass(e,a,o){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权登记全层自检凭证`);const s=this.spatial.floors.find(f=>f.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(s.buildingId,s.id),sa(s))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");const l=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};if(!o)throw new Error("缺少已确认的逐设备回执");const d=this.deploymentDiagnostics.get([this.activeOrgId,n.userId,o.requestId].join("/")),p=this.findAllDevices().filter(f=>f.floorId===e);if(o.configSignature!==this.getFloorConfigSignature(e)||!d||d.signature!==o.configSignature||d.request.kind!=="floor_test"||d.request.floorId!==e||d.receipt.results.length!==p.length||a!==p.length||!a||l.dirty||!l.lastSyncedAt||this.deployExt.deferredFloorIds.includes(e)||this.deployExt.planChangeAlerts[e]||this.spatial.zones.some(f=>f.floorId===e&&Ua(f,s))||p.some(f=>!f.planPoint||!f.physicalInstalled||!f.hardwareBinding||f.connectivity!=="online"||!d.receipt.results.some(g=>g.targetId===f.id&&g.status==="confirmed")))throw new Error("409 CONFLICT: 全层回执、配置或本期范围已变化");const u={floorId:e,passedAt:new Date().toISOString(),deviceCount:a,edgeSyncVersion:l.version,configSignature:this.getFloorConfigSignature(e),electricalSignature:this.getFloorElectricalSignature(e),mode:"demo_sim",diagnosticReceipt:structuredClone(d.receipt)};return this.deployExt.floorFttRecords[e]=u,this.persistDeployExtensions(),{...u}}getOrCreateProjectCalendar(e){const a=e||ce.projectId,o=this.calendarsByProject.get(a);if(o)return o;const n={projectId:a,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:new Date().toISOString()};return this.calendarsByProject.set(a,n),n}async getAnalysisReport(e,a,o){this.requireSession();const n=a==="today"?1:a==="7d"?7:30,s=a==="today"?["08:00","10:00","12:00","14:00","16:00","18:00","20:00","22:00"]:["D1","D2","D3","D4","D5","D6","D7","D8"],l=this.spatial.floors.find(c=>c.id===o),d=l?this.spatial.buildings.find(c=>c.id===l.buildingId):this.spatial.buildings.find(c=>c.id===o),p=d?this.spatial.projects.find(c=>c.id===d.projectId):this.spatial.projects.find(c=>c.id===o),u=l?[p?.name,d?.name,l.name].filter(Boolean).join(" / "):d?[p?.name,d.name].filter(Boolean).join(" / "):p?.name??o,f=new Set(l?[l.id]:d?this.spatial.floors.filter(c=>c.buildingId===d.id).map(c=>c.id):p?this.spatial.floors.filter(c=>this.spatial.buildings.some(S=>S.id===c.buildingId&&S.projectId===p.id)).map(c=>c.id):[]),g=this.findAllDevices().filter(c=>f.has(c.floorId)),k=this.spatial.zones.filter(c=>f.has(c.floorId)),b={energy:"kWh",environment:"ppm",occupancy:"%",health:"%",carbon:"kgCO₂"};if(g.length===0){const c=b[e],S={category:e,range:a,scopeId:o,scopeLabel:u,updatedAt:new Date().toISOString(),unit:c,kpis:[{key:"total",label:"当前范围数据",value:"0",unit:c,delta:"暂无设备接入",trend:"flat"}],series:s.map(j=>({label:j,value:0})),zoneBreakdown:k.map(j=>({zoneId:j.id,zoneName:j.name,value:0,unit:c,status:"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${o}`,{kpis:S.kpis.length}),S}const v={energy:{unit:"kWh",kpis:[{key:"total",label:"累计用电量",value:String(Math.round(318*n)),unit:"kWh",delta:"-6.4%",trend:"down"},{key:"hvac",label:"暖通占比",value:"54.2",unit:"%",delta:"-2.1%",trend:"down"},{key:"lighting",label:"照明占比",value:"28.6",unit:"%",delta:"-4.8%",trend:"down"},{key:"eui",label:"单位面积能耗",value:(.23*n).toFixed(2),unit:"kWh/m²",delta:"优于基准",trend:"flat"}],base:[28,34,48,52,49,44,38,25]},environment:{unit:"ppm",kpis:[{key:"temp",label:"平均室内温度",value:"23.3",unit:"°C",delta:"达标 98%",trend:"flat"},{key:"hum",label:"平均相对湿度",value:"52.0",unit:"%RH",delta:"舒适区间",trend:"flat"},{key:"co2",label:"峰值 CO₂",value:"640",unit:"ppm",delta:"< 800 ppm",trend:"up"},{key:"pm25",label:"室内 PM2.5",value:"14",unit:"μg/m³",delta:"优",trend:"down"}],base:[420,480,560,640,610,590,520,450]},occupancy:{unit:"%",kpis:[{key:"peak",label:"峰值工位占用率",value:"76",unit:"%",delta:"+4.2%",trend:"up"},{key:"avg",label:"工作日均值",value:"58",unit:"%",delta:"+1.5%",trend:"up"},{key:"meeting",label:"会议室利用率",value:"64",unit:"%",delta:"4 场/日",trend:"flat"},{key:"idle",label:"空置能耗浪费",value:"3.1",unit:"%",delta:"-1.8%",trend:"down"}],base:[12,45,72,76,68,74,52,18]},health:{unit:"%",kpis:[{key:"online",label:"设备在线率",value:(g.filter(c=>c.connectivity==="online").length/g.length*100).toFixed(1),unit:"%",delta:`${g.filter(c=>c.connectivity==="online").length} / ${g.length} 在线`,trend:"down"},{key:"ack",label:"指令回读成功率",value:"96.2",unit:"%",delta:"排除离线 100%",trend:"flat"},{key:"mttr",label:"平均修复时长",value:"28",unit:"min",delta:"-12%",trend:"down"},{key:"alarms",label:"活跃告警数",value:String(this.alarms.filter(c=>f.has(c.floorId)&&c.status==="active").length),unit:"条",delta:"当前范围",trend:"up"}],base:[100,100,100,83,83,83,83,83]},carbon:{unit:"kgCO₂",kpis:[{key:"total",label:"累计碳排放",value:(167.6*n).toFixed(1),unit:"kgCO₂",delta:"-6.4%",trend:"down"},{key:"factor",label:"电网排放因子",value:"0.5271",unit:"kg/kWh",delta:"南方电网",trend:"flat"},{key:"saved",label:"策略减排估算",value:(19.4*n).toFixed(1),unit:"kgCO₂",delta:"照明+暖通",trend:"up"},{key:"intensity",label:"碳排强度",value:(.12*n).toFixed(2),unit:"kg/m²",delta:"达标",trend:"down"}],base:[15,18,25,27,26,23,20,13]}}[e],w={category:e,range:a,scopeId:o,scopeLabel:u,updatedAt:new Date().toISOString(),kpis:v.kpis,unit:v.unit,series:v.base.map((c,S)=>({label:s[S],value:Math.round(c*(e==="energy"||e==="carbon"?n/2+.5:1)),baseline:Math.round(c*1.08)})),zoneBreakdown:k.slice(0,4).map((c,S)=>({zoneId:c.id,zoneName:c.name,value:v.base[(S+1)%v.base.length],unit:v.unit,status:e==="health"&&S===1?"warning":"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${o}`,{kpis:w.kpis.length}),w}async listScenes(e){return this.requireSession(),this.activeOrgId!==yt?[]:structuredClone(this.scenes.filter(a=>!e||a.floorId===e))}async createScene(e){const a=this.requireSession();if(!a.scope.canEditScenes)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建场景`);const o={id:`scn-${Date.now().toString(36)}`,projectId:e.projectId,floorId:e.floorId,name:e.name,description:e.description,enabled:!0,scheduleSummary:"手动触发",actions:e.actions,lastExecutedAt:null};return this.scenes.unshift(o),this.record("REST","createScene","POST /api/v1/scenes",o,e),this.pushAudit("scene.create",o.id,"success",o.name),structuredClone(o)}async executeScene(e){const a=this.scenes.find(n=>n.id===e);if(!a)throw new Error(`404 NOT_FOUND: 场景 ${e} 不存在`);const o=await this.dispatchControlBatch({floorId:a.floorId,idempotencyKey:`scene-${e}-${Date.now()}`,targets:a.actions,reason:`触发场景：${a.name}`});return a.lastExecutedAt=new Date().toISOString(),a.lastBatchId=o.batchId,o}async getRuntimeSettings(e){this.requireSession();const a=e||ce.projectId,o=this.getOrCreateProjectCalendar(a),n=this.rules.filter(s=>s.projectId===a);return structuredClone({projectId:a,calendar:o,rules:n})}async previewCalendarImpact(e,a,o){this.requireSession();const n=this.getOrCreateProjectCalendar(e),s=o>=n.nightGuardStart?`下班时间 ${o} 与夜间巡检起点 ${n.nightGuardStart} 存在交叠冲突`:void 0,l=[{ruleId:"rule-lt-01",ruleName:"工作日照明定时开启",category:"lighting",beforeWindow:`${n.workdayStart} - ${n.workdayEnd}`,afterWindow:`${a} - ${o}`},{ruleId:"rule-hvac-01",ruleName:"实验区暖通预冷与下班关闭",category:"hvac",beforeWindow:`${n.workdayStart} (-30m) ~ ${n.workdayEnd} (+30m)`,afterWindow:`${a} (-30m) ~ ${o} (+30m)`,conflictWarning:s},{ruleId:"scn-e7f-night",ruleName:"夜间节能巡检窗口",category:"night_guard",beforeWindow:`${n.nightGuardStart} - ${n.nightGuardEnd}`,afterWindow:`${n.nightGuardStart} - ${n.nightGuardEnd}`,conflictWarning:s}];return this.record("REST","previewCalendarImpact","POST /api/v1/settings/calendar/impact-preview",l,{projectId:e,workdayStart:a,workdayEnd:o}),l}async saveWorkCalendar(e,a,o,n){const s=this.requireSession(),l=e||ce.projectId;if(!s.scope.canEditSettings)throw this.pushAudit("settings.calendar",l,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权修改应用设置`);const d=this.getOrCreateProjectCalendar(l);if(d.version!==n)throw new Error(`409 CONFLICT: 运行日历已被更新至 v${d.version}`);if(a>=o)throw new Error("400 BAD_REQUEST: 上班时间必须早于下班时间");const p={...d,projectId:l,workdayStart:a,workdayEnd:o,version:d.version+1,updatedAt:new Date().toISOString()};return this.calendarsByProject.set(l,p),this.record("REST","saveWorkCalendar","PUT /api/v1/settings/calendar",p,{projectId:l,workdayStart:a,workdayEnd:o,expectedVersion:n}),this.pushAudit("settings.calendar",l,"success",`${a}-${o}`),structuredClone(p)}async toggleRuntimeRule(e,a,o){const n=this.requireSession();if(!n.scope.canEditSettings)throw this.pushAudit("settings.rule_toggle",e,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权启停应用设置规则`);const s=this.rules.find(l=>l.id===e);if(!s)throw new Error(`404 NOT_FOUND: 规则 ${e} 不存在`);if(s.version!==o)throw new Error(`409 CONFLICT: 规则版本冲突（当前 v${s.version}）`);return s.enabled=a,s.version+=1,s.lastAppliedAt=new Date().toISOString(),this.record("REST","toggleRuntimeRule",`PATCH /api/v1/settings/rules/${e}`,s,{enabled:a,expectedVersion:o}),this.pushAudit("settings.rule_toggle",e,"success",a?"启用":"停用"),structuredClone(s)}async listOrgMembers(){return this.requireSession(),structuredClone(this.members)}async inviteOrgMember(e,a){if(!this.requireSession().scope.canManageMembers)throw this.pushAudit("org.invite",e,"denied","仅管理员可邀请成员"),new Error("403 FORBIDDEN: 仅管理员可邀请成员");const n=Wt[a],s={userId:`inv-${Date.now().toString(36)}`,displayName:e.split("@")[0]||e,email:e,role:a,roleLabel:n.roleLabel,scopeSummary:"广实2号园 / E栋 7F（待激活）",status:"invited",lastActiveAt:null};return this.members.unshift(s),this.record("REST","inviteOrgMember","POST /api/v1/org/invites",s,{email:e,role:a}),this.pushAudit("org.invite",e,"success",n.roleLabel),structuredClone(s)}async listAuditLogs(){if(!this.requireSession().scope.canViewAuditLogs)throw this.pushAudit("audit.read","org.audit_logs","denied","仅授权管理员可只读查阅审计日志"),new Error("403 FORBIDDEN: 仅授权管理员可查阅审计日志");return structuredClone(this.auditLogs)}async listOverrides(){const e=this.requireSession();return this.reconcileOverrides(),e.scope.canGrantOverride?structuredClone(this.overrides):structuredClone(this.overrides.filter(a=>a.targetUserId===e.userId))}async grantOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.grant",e.targetUserId,"denied","仅机构/项目管理员可审批临时提权"),new Error("403 FORBIDDEN: 仅管理员可授予限时提权");const o=e.reason.trim();if(!o)throw new Error("400 BAD_REQUEST: 必须填写提权事由");if(![2,8,24].includes(e.durationHours))throw new Error("400 BAD_REQUEST: 提权有效期必须为 2h / 8h / 24h");const n=this.members.find(d=>d.userId===e.targetUserId);if(!n)throw new Error(`404 NOT_FOUND: 目标成员 ${e.targetUserId} 不存在`);if(n.role!=="operator")throw new Error("400 BAD_REQUEST: 仅支持为运营人员授予临时提权");const s=Date.now(),l={id:`ovr-${s.toString(36)}`,targetUserId:n.userId,targetUserName:n.displayName,module:e.module,durationHours:e.durationHours,grantedAt:new Date(s).toISOString(),expiresAt:new Date(s+e.durationHours*36e5).toISOString(),approvedBy:a.displayName,reason:o,status:"active",revokedAt:null,revokedBy:null};return this.overrides.unshift(l),this.applyOverridesToSession(),this.record("REST","grantOverride","POST /api/v1/org/overrides",l,e),this.pushAudit("override.grant",`${n.displayName} ｜ ${e.module==="deployment"?"系统部署":"应用设置"}`,"success",`${e.durationHours}h ｜ ${o}`),structuredClone(l)}async revokeOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.revoke",e,"denied","仅管理员可收回临时提权"),new Error("403 FORBIDDEN: 仅管理员可收回限时提权");const o=this.overrides.find(n=>n.id===e);if(!o)throw new Error(`404 NOT_FOUND: 提权记录 ${e} 不存在`);return o.status="revoked",o.revokedAt=new Date().toISOString(),o.revokedBy=a.displayName,this.applyOverridesToSession(),this.record("REST","revokeOverride",`POST /api/v1/org/overrides/${e}/revoke`,o),this.pushAudit("override.revoke",`${o.targetUserName} ｜ ${o.module==="deployment"?"系统部署":"应用设置"}`,"success","管理员提前收回"),structuredClone(o)}subscribeFloorEvents(e,a){return e!==ce.floorId?()=>{}:(this.listeners.add(a),()=>{this.listeners.delete(a)})}emit(e){this.record("WS",e.type,`WS /ws/v1/stream?floorId=${ce.floorId}`,e),this.listeners.forEach(a=>a(e))}}function ul(t){const e=new Map,a=2e3,o=()=>e.clear(),n=(l,d)=>{const p=e.get(l);if(p&&p.expiresAt>Date.now())return p.promise;const u={promise:d(),expiresAt:1/0};return e.set(l,u),u.promise.then(()=>{u.expiresAt=Date.now()+a},()=>{e.get(l)===u&&e.delete(l)}),u.promise};return{adapter:new Proxy(t,{get(l,d,p){if(d==="subscribeFloorEvents")return(f,g)=>l.subscribeFloorEvents(f,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&e.delete(`getFloorDevices:${f}`),k.type==="alarm.changed"&&(e.delete(`listAlarms:${f}`),e.delete(`listWorkOrders:${f}`)),g(k)));if(d==="getSpatialTree")return()=>n("getSpatialTree",()=>l.getSpatialTree());if(d==="getFloorDevices")return f=>n(`getFloorDevices:${f}`,()=>l.getFloorDevices(f));if(d==="listAlarms")return f=>n(`listAlarms:${f}`,()=>l.listAlarms(f));if(d==="listWorkOrders")return f=>n(`listWorkOrders:${f}`,()=>l.listWorkOrders(f));const u=Reflect.get(l,d,p);if(typeof u=="function"){const f=String(d),g=f.startsWith("get")||f.startsWith("list")||f.startsWith("subscribe")||f.startsWith("preview");return(...k)=>(g||o(),u.apply(l,k))}return u}}),clear:o}}const Bo=["org_admin","project_admin","operator","space_user"],ml=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function He(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Po(t){return t?t.slice(0,16).replace("T"," "):"—"}function eo(t){return t==="deployment"?"系统部署":"运行设置"}async function fl(t,e,a,o,n){const s=a.scope.canManageMembers,l=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,p=l||a.role==="operator",u=a.role!=="space_user";let f="profile";const g=e.mode==="live";let k=[],b=[],F=[],v={state:"loaded"},w={state:"loaded"},c={state:"loaded"};function S(Z,T){const{status:V,detail:ue}=oa(Z);return V==="forbidden"?{state:"forbidden",message:`无权查看${T}（403）`}:{state:"error",message:`${T}加载失败：${ue}`}}let j="",B="all",Q="all",X="all",Y=!1,ie=!1,U="",ve=a.displayName,D=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",te=g?"":"138-0013-8072",me="",Ae="";const Be={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function qe(Z){const[T,V,ue,ge]=await Promise.allSettled([Z?e.getSession():Promise.resolve(null),u?e.listOrgMembers():Promise.resolve([]),p?e.listOverrides():Promise.resolve([]),d?e.listAuditLogs():Promise.resolve([])]);V.status==="fulfilled"?(k=V.value,v={state:"loaded"}):(k=[],v=S(V.reason,"成员列表")),ue.status==="fulfilled"?(b=ue.value,w={state:"loaded"}):(b=[],w=S(ue.reason,"限时提权记录")),ge.status==="fulfilled"?(F=ge.value,c={state:"loaded"}):(F=[],c=S(ge.reason,"审计日志")),Z&&T.status==="fulfilled"&&T.value&&(a=T.value,o(T.value))}async function ae(){await qe(!0),H()}await qe(!1);function re(){const Z=["profile"];return u&&Z.push("members","roles"),p&&Z.push("overrides"),d&&Z.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Z.map(T=>{const V=Be[T],ue=T==="overrides"?b.filter(ge=>ge.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${f===T}" data-anav="${T}">
                  ${je(V.icon,16)}
                  <span>${V.label}</span>
                  ${ue>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ue}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function x(){return f==="members"&&s?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':f==="overrides"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':f==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function _(){const Z=a.scope.activeOverrides.filter(V=>V.status==="active"),T=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${He(a.roleLabel)}</span>
        </div>
        ${g?`<div class="pacom-settings-card" data-role="profile-readonly">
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
          <span class="pacom-row-sub">${He(T)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${He(ks[a.role])}</span>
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
          ${Z.length>0?Z.map(V=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${He(eo(V.module))}（${V.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${He(V.approvedBy)} ｜ 到期时间：${He(Po(V.expiresAt))} ｜ 事由：${He(V.reason)}</span>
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
    `}function J(){if(v.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${He(v.message??"成员列表加载失败")}</div>`;const Z=j.trim().toLowerCase(),T=k.filter(V=>B!=="all"&&V.role!==B?!1:Z?`${V.displayName} ${V.email} ${V.roleLabel} ${V.scopeSummary}`.toLowerCase().includes(Z):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${He(j)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${B==="all"?"selected":""}>全部角色（${k.length}）</option>
            ${Bo.map(V=>`<option value="${V}" ${B===V?"selected":""}>${He(Ot[V])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${T.length} / ${k.length} 人</span>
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
              ${T.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':T.map(V=>`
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
          ${Bo.map(Z=>{const T=k.filter(V=>V.role===Z).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${He(Ot[Z])}</span>
                  <span class="pacom-setting-desc">${He(ks[Z])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${T} 人</span>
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
                ${ml.map(Z=>`
                  <tr>
                    <td><strong style="font-weight:450;">${He(Z.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Z.org_admin.tone}">${He(Z.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Z.project_admin.tone}">${He(Z.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Z.operator.tone}">${He(Z.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Z.space_user.tone}">${He(Z.space_user.text)}</span></td>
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
          <div class="pacom-kpi-value">${b.filter(T=>T.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${b.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${b.length===0?`<tr><td colspan="${l?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${l?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:b.map(T=>`
                          <tr>
                            <td><strong style="font-weight:450;">${He(T.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${He(eo(T.module))}</span></td>
                            <td>
                              <div>${T.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${He(Po(T.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${He(T.approvedBy)}</div>
                              <div class="pacom-row-sub">${He(T.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${T.status==="active"?"pacom-badge--online":T.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${T.status==="active"?"生效中":T.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${l?`<td style="text-align:right;">
                                    ${T.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${He(T.id)}">提前收回</button>`:`<span class="pacom-row-sub">${T.revokedBy?`${He(T.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Te(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${He(c.message??"审计日志加载失败")}</div>`;const Z=F.filter(T=>{if(Q==="success"&&T.result!=="success"||Q==="denied"&&T.result==="success")return!1;if(X!=="all"){const V=`${T.action} ${T.target}`.toLowerCase();if(X==="control"&&!V.includes("control")&&!V.includes("scene")||X==="alarm"&&!V.includes("alarm")&&!V.includes("work")||X==="deploy"&&!V.includes("deploy")&&!V.includes("plan")&&!V.includes("hardware")&&!V.includes("project")&&!V.includes("building")&&!V.includes("floor")&&!V.includes("zone")||X==="settings"&&!V.includes("settings")||X==="override"&&!V.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${X==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${X==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${X==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${X==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${X==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${X==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Q==="all"}" data-audit-filter="all">全部（${F.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Q==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${Q==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${Z.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Z.map(T=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${He(T.action)}</div>
                            ${T.detail?`<div class="pacom-row-sub">${He(T.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${He(T.target)}</code></td>
                          <td>
                            <div>${He(T.actor)}</div>
                            <div class="pacom-row-sub">${He(Ot[T.role]??T.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${He(Po(T.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${T.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${T.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Pe(){const Z=[];if(Y&&s){const T=a.role==="org_admin"?Bo:["project_admin","operator","space_user"];Z.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
                  ${T.map(V=>`<option value="${V}" ${V==="space_user"?"selected":""}>${He(Ot[V])}</option>`).join("")}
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
        </div>`)}if(ie&&l){const T=k.filter(V=>V.role==="operator");Z.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${U?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${He(U)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${T.length===0?'<option value="">暂无运营人员</option>':T.map(V=>`<option value="${He(V.userId)}">${He(V.displayName)}（${He(V.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${T.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Z.join("")}function H(){const Z=Be[f],T=x();On(t,"account",{scrollContext:[f],menu:re(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${He(a.roleLabel)}</span>`,dialogs:Pe(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${T?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Z.label}</h2>
                  <p class="pacom-unified-subtitle">${Z.subtitle}</p>
                </div>
                ${T?`<div class="pacom-unified-head-actions">${T}</div>`:""}
              </div>
              ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${He(me)}</span></div>`:""}
              ${Ae?`<div class="pacom-alert-banner">${He(Ae)}</div>`:""}
              ${f==="profile"?_():f==="members"?J():f==="roles"?fe():f==="overrides"?Fe():Te()}
            </div>
          </div>`}),se()}function se(){t.querySelectorAll("[data-anav]").forEach(T=>{T.addEventListener("click",()=>{f=T.dataset.anav??"profile",me="",Ae="",H()})}),t.querySelector('[data-role="profile-form"]')?.addEventListener("submit",T=>{T.preventDefault();const V=new FormData(T.currentTarget);ve=String(V.get("displayName")??"").trim()||a.displayName,D=String(V.get("jobTitle")??"").trim()||D,te=String(V.get("phone")??"").trim()||te,me=`已保存个人资料：${ve}（${D}）｜ ${te}`,H()}),t.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{n()}),t.querySelector("[data-open-invite]")?.addEventListener("click",()=>{Y=!0,ie=!1,U="",H()}),t.querySelector("[data-open-grant]")?.addEventListener("click",()=>{ie=!0,Y=!1,U="",H()}),t.querySelectorAll("[data-close-modals]").forEach(T=>{T.addEventListener("click",()=>{Y=!1,ie=!1,U="",H()})}),t.querySelectorAll("[data-modal-scrim]").forEach(T=>{T.addEventListener("click",V=>{V.target===T&&(Y=!1,ie=!1,U="",H())})}),t.querySelector("[data-member-search]")?.addEventListener("input",T=>{const V=T.currentTarget,ue=V.selectionStart??V.value.length;j=V.value,H();const ge=t.querySelector("[data-member-search]");ge&&(ge.focus(),ge.setSelectionRange(ue,ue))}),t.querySelector("[data-role-filter]")?.addEventListener("change",T=>{B=T.currentTarget.value,H()}),t.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async T=>{T.preventDefault(),U="",Ae="";const V=T.currentTarget;if(V.inert)return;const ue=new FormData(V);V.inert=!0;try{const ge=await e.inviteOrgMember(String(ue.get("email")??""),String(ue.get("role")));Y=!1,U="",me=`已向 ${ge.email} 发送「${ge.roleLabel}」邀请。`,await ae()}catch(ge){if(U=ge instanceof Error?ge.message:String(ge),V.isConnected){const Ge=V.querySelector('[data-role="account-modal-error"]'),W=Ge??document.createElement("div");W.className="pacom-alert-banner",W.setAttribute("role","alert"),W.setAttribute("data-role","account-modal-error"),W.textContent=U,Ge||V.querySelector(".dep-modal-body")?.prepend(W)}}finally{V.inert=!1,U&&V.isConnected&&V.querySelector('[type="submit"]')?.focus()}}),t.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async T=>{T.preventDefault(),U="",Ae="";const V=T.currentTarget;if(V.inert)return;const ue=new FormData(V);V.inert=!0;try{const ge=await e.grantOverride({targetUserId:String(ue.get("targetUserId")??""),module:String(ue.get("module")??"deployment"),durationHours:Number(ue.get("durationHours")??8),reason:String(ue.get("reason")??"")});ie=!1,U="",me=`已为「${ge.targetUserName}」开启「${eo(ge.module)}」${ge.durationHours} 小时限时修改权，到期自动收回。`,await ae()}catch(ge){if(U=ge instanceof Error?ge.message:String(ge),V.isConnected){const Ge=V.querySelector('[data-role="account-modal-error"]'),W=Ge??document.createElement("div");W.className="pacom-alert-banner",W.setAttribute("role","alert"),W.setAttribute("data-role","account-modal-error"),W.textContent=U,Ge||V.querySelector(".dep-modal-body")?.prepend(W)}}finally{V.inert=!1,U&&V.isConnected&&V.querySelector('[type="submit"]')?.focus()}}),t.querySelectorAll("[data-revoke-override]").forEach(T=>{T.addEventListener("click",async()=>{const V=T.dataset.revokeOverride;if(V){Ae="";try{const ue=await e.revokeOverride(V);me=`已提前收回「${ue.targetUserName}」的「${eo(ue.module)}」限时修改权。`,await ae()}catch(ue){Ae=ue instanceof Error?ue.message:String(ue),H()}}})}),t.querySelectorAll("[data-audit-filter]").forEach(T=>{T.addEventListener("click",()=>{Q=T.dataset.auditFilter??"all",H()})}),t.querySelector("[data-audit-cat]")?.addEventListener("change",T=>{X=T.currentTarget.value??"all",H()})}H()}const Oa={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},vl={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},gl={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function bl(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("modbus")||e.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":e.includes("co₂")||e.includes("co2")||e.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function hl(t){return t.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:t.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function zo(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("vav")||t.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:e.includes("co₂")||e.includes("co2")||t.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function yl(t,e,a){const o=new URLSearchParams(window.location.hash.split("?")[1]??""),n=o.get("alarm"),s=o.get("wo"),l=a.scope.canManageAlarms;let d=za(await e.getSpatialTree(),a.scope);function p(Z){return Z.level==="floor"?d.floors.some(T=>T.id===Z.floorId)?Z:{level:"all-projects"}:Z.level==="building"?d.buildings.some(T=>T.id===Z.buildingId)?Z:{level:"all-projects"}:Z.level==="project"?d.projects.some(T=>T.id===Z.projectId)?Z:{level:"all-projects"}:{level:"all-projects"}}let u=p(Rn()),f=!1,g="",k=[],b=[],F=[],v=s?"workorders":"alarms",w="all",c="all",S="all",j="impact",B=!1,Q="",X=n,Y=s,ie=null,U=null,ve="resolved";const D=new Set,te=new Map,me=new Map,Ae=new Map,Be=new Map;let qe=0,ae="loaded",re="loaded",x=[],_="",J="";function fe(Z){if(Z.level==="floor")return d.floors.some(T=>T.id===Z.floorId)?[Z.floorId]:[];if(Z.level==="building")return d.buildings.some(T=>T.id===Z.buildingId)?d.floors.filter(T=>T.buildingId===Z.buildingId).map(T=>T.id):[];if(Z.level==="project"){if(!d.projects.some(V=>V.id===Z.projectId))return[];const T=new Set(d.buildings.filter(V=>V.projectId===Z.projectId).map(V=>V.id));return d.floors.filter(V=>T.has(V.buildingId)).map(V=>V.id)}return d.floors.map(T=>T.id)}function Fe(Z){const T=Be.get(Z.id);if(T)return T;const V=Z.id.match(/(\d+)$/),ue=`WO-2026-${V?V[1]:Z.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,ge={estCost:"¥ 450",actualCost:Z.status==="closed"?"¥ 380":"--",cmmsNo:ue,assigneeGroup:"暖通运维组",tasks:[{id:`${Z.id}-t1`,label:"核查设备供电与现场指示灯状态",done:Z.status!=="open"},{id:`${Z.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:Z.status==="resolved"||Z.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:Z.createdAt?Z.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ue}）`}]};return Be.set(Z.id,ge),ge}async function Te(){const Z=++qe,T=fe(u);if(ae="loaded",re="loaded",x=[],T.length===0){k=[],b=[],F=[],D.clear(),se();return}const V=[],ue=[],ge=[],Ge=[];let W=0,Le=0,he=0,ze=0,Ze=0,q=0;for(let ee=0;ee<T.length;ee+=4){const Ee=await Promise.all(T.slice(ee,ee+4).map(async oe=>{const[xe,y,P]=await Promise.allSettled([e.listAlarms(oe),e.listWorkOrders(oe),e.getFloorDevices(oe)]);return{fid:oe,aRes:xe,wRes:y,dRes:P}}));if(Z!==qe)return;for(const{fid:oe,aRes:xe,wRes:y,dRes:P}of Ee){const le=d.floors.find(R=>R.id===oe),$=[(le?d.buildings.find(R=>R.id===le.buildingId):void 0)?.name,le?.name].filter(Boolean).join(" ")||oe,L=oi(oe,a.scope,P.status==="fulfilled"?P.value:[],xe.status==="fulfilled"?xe.value:[],y.status==="fulfilled"?y.value:[]);if(a.scope.allowedZoneIds?.length&&P.status==="rejected"){const R=oa(P.reason);R.status==="forbidden"?(Le++,Ze++):(he++,q++),Ge.push(`${$} 无法核实功能区的设备范围：${R.detail}`);continue}if(xe.status==="fulfilled")W+=1,V.push(...L.alarms);else{const R=oa(xe.reason);R.status==="forbidden"?Le+=1:he+=1,Ge.push(`${$} 告警：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}if(y.status==="fulfilled")ze+=1,ue.push(...L.orders);else{const R=oa(y.reason);R.status==="forbidden"?Ze+=1:q+=1,Ge.push(`${$} 工单：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}if(P.status==="fulfilled")ge.push(...Go(P.value,oe,a.scope));else{const R=oa(P.reason);Ge.push(`${$} 设备资料：${R.status==="forbidden"?"无权查看（403）":R.detail}`)}}}if(Z!==qe)return;k=V,b=ue,F=ge,x=Ge,ae=Le+he===0?"loaded":W>0?"partial":he===0?"forbidden":"error",re=Ze+q===0?"loaded":ze>0?"partial":q===0?"forbidden":"error";const z=new Set(k.filter(ee=>ee.status==="active"&&!te.has(ee.id)).map(ee=>ee.id));for(const ee of Array.from(D))z.has(ee)||D.delete(ee);b.forEach(ee=>Fe(ee)),se()}function Pe(Z){if(!Z)return{name:"楼层通用",zone:"当前范围",dev:null};const T=F.find(ge=>ge.id===Z)??null;if(!T)return{name:Z,zone:"当前范围",dev:null};const V=T.logicalZoneId?d.zones.find(ge=>ge.id===T.logicalZoneId)?.name??gl[T.logicalZoneId]:void 0,ue=d.floors.find(ge=>ge.id===T.floorId)?.name??"当前楼层";return{name:T.name,zone:V??ue,dev:T}}async function H(Z){const T=Pe(Z.deviceId).dev;if(!T){Ae.set(Z.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${Z.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),X=Z.id,se();return}if(T.connectivity==="offline"){Ae.set(Z.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${T.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),X=Z.id,se();return}if(!e.runDeploymentDiagnostic||!a.scope.canEditDeployment){Ae.set(Z.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),X=Z.id,se();return}try{const V=await e.runDeploymentDiagnostic({requestId:`ftt-alm-${Z.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:T.projectId,floorId:T.floorId,objectId:T.id,deviceIds:[T.id]}),ue=V.results.find(Ge=>Ge.targetId===T.id),ge=ue?.status==="confirmed";Ae.set(Z.id,{verdict:ge?"pass":"fail",summary:ge?`自检通过（PASS）：「${T.name}」已收到网关诊断确认回执（${V.requestId}）。`:`自检未通过（FAIL）：「${T.name}」诊断状态 ${ue?.status??"failed"}（${ue?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${V.requestId}（模式：${V.mode}）`,`2. 设备回执状态：${ue?.status??"failed"}${ue?.message?` ｜ ${ue.message}`:""}`]})}catch(V){Ae.set(Z.id,{verdict:"fail",summary:`单机自检请求失败：${V instanceof Error?V.message:String(V)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}X=Z.id,se()}function se(){const Z=k.filter(q=>q.status==="active"&&!te.has(q.id)),T=b.filter(q=>!Fe(q).cancelled&&(q.status==="open"||q.status==="assigned"||q.status==="in_progress")),V=k.filter(q=>q.status!=="active").length+me.size,ue=0,ge=te.size,Ge=Q.trim().toLowerCase(),W=k.filter(q=>{const z=te.has(q.id);if(w==="snoozed"){if(!z)return!1}else if(w==="active"){if(q.status!=="active"||z)return!1}else if(w==="acknowledged"){if(q.status!=="acknowledged")return!1}else if(z)return!1;if(S!=="all"&&q.severity!==S)return!1;if(!Ge)return!0;const ee=Pe(q.deviceId);return`${q.title} ${q.message} ${ee.name} ${ee.zone} ${q.deviceId}`.toLowerCase().includes(Ge)}),Le=new Map;for(const q of W){const z=Pe(q.deviceId),ee=z.dev?.hardwareBinding?.gatewayId,Ee=ee?F.find(P=>P.id===ee&&P.floorId===q.floorId):void 0,oe=B?ee?`gw:${q.projectId}:${q.floorId}:${ee}`:`dev:${q.projectId}:${q.floorId}:${q.deviceId}`:q.id,xe=ee?`根因网关：${Ee?.name??ee}`:`根因设备：${z.name}`,y=Le.get(oe)??{rootLabel:xe,items:[]};y.items.push(q),Le.set(oe,y)}const he=Array.from(Le.values());j==="impact"&&he.sort((q,z)=>zo(z.items[0]).costYuan-zo(q.items[0]).costYuan);const ze=b.filter(q=>{const z=Fe(q);if(c==="cancelled"){if(!z.cancelled)return!1}else if(z.cancelled||c==="open"&&(q.status==="resolved"||q.status==="closed")||c==="resolved"&&q.status!=="resolved"||c==="closed"&&q.status!=="closed")return!1;if(!Ge)return!0;const ee=Pe(q.deviceId);return`${q.title} ${q.description} ${q.id} ${z.cmmsNo} ${ee.name}`.toLowerCase().includes(Ge)});On(t,"alarms",{scrollContext:[v,u],body:`
          <div class="pacom-workspace-tools">
            ${So({placement:"content",tree:d,session:a,scope:u,alarmFloorIds:Z.map(q=>q.floorId),isOpen:f,searchKeyword:g})}
            <div class="pacom-workspace-actions">
              ${v==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${B}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${je("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="alarms"}" data-main-tab="alarms">实时告警${ae==="loaded"?`（${k.length-ge}）`:ae==="partial"?`（${k.length-ge}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="workorders"}" data-main-tab="workorders">运维工单${re==="loaded"?`（${b.length}）`:re==="partial"?`（${b.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${v==="alarms"&&w==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${ae==="forbidden"?"无权查看":ae==="error"?"加载失败":`${Z.length}<span class="pacom-kpi-unit">条${ae==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${v==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${re==="forbidden"?"无权查看":re==="error"?"加载失败":`${T.length}<span class="pacom-kpi-unit">单${re==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${v==="alarms"&&w==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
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
          ${x.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${ae==="partial"||re==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${i(x.slice(0,3).join("；"))}${x.length>3?` 等 ${x.length} 项`:""}</div>`:""}
          ${J?`<div class="pacom-alert-banner">${i(J)}</div>`:""}

          ${v==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${i(Q)}" aria-label="搜索告警" />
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
                          ${he.map(q=>{const z=q.items[0],ee=vl[z.severity]??{label:z.severity,cls:"pacom-badge--neutral"},Ee=Pe(z.deviceId),oe=hl(z),xe=zo(z),y=X===z.id,P=te.get(z.id),le=!!P,O=D.has(z.id),$=Ae.get(z.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${i(z.id)}" data-check-alarm="${i(z.id)}" ${O?"checked":""} ${!l||z.status!=="active"||le?"disabled":""} aria-label="选择 ${i(z.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ee.cls}">${i(ee.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${i(z.title)}</span>
                                      ${B?`<span class="pacom-badge pacom-badge--accent">${i(q.rootLabel)}${q.items.length>1?` ｜ 影响 ${q.items.length} 项`:""}</span>`:""}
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
                                    <span class="pacom-badge ${le?"pacom-badge--neutral":z.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${le?`忽略 ${i(P?.duration)}`:z.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${le?`<button class="pacom-btn" data-unsnooze="${i(z.id)}" ${l?"":"disabled"}>恢复监控</button>`:`
                                            ${z.status==="active"?`<button class="pacom-btn" data-mark-actioned="${i(z.id)}" ${l?"":"disabled"}>标记已处置</button>`:""}
                                            ${z.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${i(z.id)}" ${l?"":"disabled"}>转工单</button>`}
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
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${i(bl(z))}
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
                                              ${!le&&z.status==="active"?`<button class="pacom-btn" data-open-snooze="${i(z.id)}" ${l?"":"disabled"}>限时忽略</button>`:""}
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
              ${(()=>{const q=Y?b.find(z=>z.id===Y)??null:null;if(q){const z=Pe(q.deviceId),ee=Fe(q),Ee=!!(!l||ee.cancelled||q.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${i(q.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${i(q.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${i(ee.cmmsNo)}</span>
                        ${ee.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${i(q.id)}" data-wo-status="${i(q.id)}" aria-label="更新工单状态" ${Ee?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(oe=>`<option value="${oe}" ${q.status===oe?"selected":""}>${Oa[oe]}</option>`).join("")}
                          ${e.mode==="demo"?`<option value="cancelled" ${ee.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${U===q.id?`
                        <form data-close-wo-form="${i(q.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${Oa[ve]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${i(ee.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${i(ee.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${i(ee.actualCost==="--"?"":ee.actualCost)}" />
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
                          <div class="pacom-row-sub">${i(q.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${ee.tasks.map(oe=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${i(oe.id)}" data-wo-task="${i(q.id)}" data-task-id="${i(oe.id)}" ${oe.done?"checked":""} ${Ee?"disabled":""} />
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
                          <span class="pacom-kv-label">内部编号</span><span><code>${i(q.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${i(ee.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${i(z.name)}（${i(z.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${i(ee.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${i(ee.estCost)} / 实际 ${i(ee.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${i(ee.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${i(ee.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${i(q.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${i(q.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${i(Q)}" aria-label="搜索工单" />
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
                            ${ze.map(z=>{const ee=Pe(z.deviceId),Ee=Fe(z),oe=!!(!l||Ee.cancelled||z.status==="closed");return`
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
                                          ${["open","assigned","in_progress","resolved","closed"].map(xe=>`<option value="${xe}" ${z.status===xe?"selected":""}>${Oa[xe]}</option>`).join("")}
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
                                            <strong style="font-size:13px; font-weight:500;">流转至「${Oa[ve]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${i(Ee.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${i(Ee.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${i(Ee.actualCost==="--"?"":Ee.actualCost)}" />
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
    `}),Io(t,{onToggle:()=>{f=!f,se(),f&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:q=>{g=q,se();const z=t.querySelector("[data-global-space-search]");z&&(z.focus(),z.setSelectionRange(q.length,q.length))},onPick:q=>{u=q,f=!1,D.clear(),X=null,Y=null,ie=null,U=null,_="",J="",Te()}}),t.querySelectorAll("[data-main-tab]").forEach(q=>{q.addEventListener("click",()=>{v=q.dataset.mainTab??"alarms",_="",se()})}),t.querySelectorAll("[data-kpi-filter]").forEach(q=>{q.addEventListener("click",()=>{const z=q.dataset.kpiFilter;_="",z==="workorders"?(v="workorders",c=c==="open"?"all":"open"):(z==="active"||z==="acknowledged")&&(v="alarms",w=w===z?"all":z),se()})}),t.querySelectorAll("[data-status-pill]").forEach(q=>{q.addEventListener("click",()=>{w=q.dataset.statusPill??"all",se()})}),t.querySelectorAll("[data-wo-pill]").forEach(q=>{q.addEventListener("click",()=>{c=q.dataset.woPill??"all",se()})}),t.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{_="",Te()}),t.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{B=!B,se()}),t.querySelector("[data-severity-filter]")?.addEventListener("change",q=>{S=q.currentTarget.value,se()}),t.querySelector("[data-alarm-sort]")?.addEventListener("change",q=>{j=q.currentTarget.value??"impact",se()}),t.querySelector("[data-alarm-search]")?.addEventListener("input",q=>{const z=q.currentTarget,ee=z.selectionStart??z.value.length;Q=z.value,se();const Ee=t.querySelector("[data-alarm-search]");Ee&&(Ee.focus(),Ee.setSelectionRange(ee,ee))}),t.querySelectorAll("[data-check-alarm]").forEach(q=>{q.addEventListener("change",()=>{if(!l)return;const z=q.dataset.checkAlarm;z&&(q.checked?D.add(z):D.delete(z),se())})}),t.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!l)return;J="";const q=new Set(k.filter(ee=>ee.status==="active"&&!te.has(ee.id)).map(ee=>ee.id)),z=Array.from(D).filter(ee=>q.has(ee));if(z.length===0){D.clear(),se();return}try{for(const ee of z)await e.acknowledgeAlarm(ee,"告警中心批量确认"),me.set(ee,"批量确认处置");D.clear(),_=`已批量确认 ${z.length} 条告警，未来 24 小时持续校验无复发。`,await Te()}catch(ee){J=ee instanceof Error?ee.message:String(ee),se()}}),t.querySelectorAll("[data-expand-alarm]").forEach(q=>{q.addEventListener("click",()=>{const z=q.dataset.expandAlarm??null;X=X===z?null:z,ie=null,se(),z&&t.querySelector(`[data-expand-alarm="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-expand-wo]").forEach(q=>{q.addEventListener("click",()=>{const z=q.dataset.expandWo??null;Y=Y===z?null:z,se(),z&&t.querySelector(`[data-expand-wo="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-run-ftt]").forEach(q=>{q.addEventListener("click",()=>{const z=k.find(ee=>ee.id===q.dataset.runFtt);z&&H(z)})}),t.querySelectorAll("[data-open-snooze]").forEach(q=>{q.addEventListener("click",()=>{l&&(ie=q.dataset.openSnooze??null,se())})}),t.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ie=null,se()}),t.querySelectorAll("[data-snooze-form]").forEach(q=>{q.addEventListener("submit",z=>{if(z.preventDefault(),!l)return;const ee=q.dataset.snoozeForm;if(!ee)return;const Ee=new FormData(q),oe=String(Ee.get("duration")??"24h"),xe=String(Ee.get("reason")??"").trim()||"现场核查中";te.set(ee,{duration:oe,reason:xe}),D.delete(ee),ie=null,_=`已限时忽略该告警（${oe} ｜ ${xe}），可在「已忽略」页签中随时恢复。`,se()})}),t.querySelectorAll("[data-unsnooze]").forEach(q=>{q.addEventListener("click",()=>{if(!l)return;const z=q.dataset.unsnooze;z&&(te.delete(z),_="已恢复该告警的实时监控。",se())})}),t.querySelectorAll("[data-go-ts]").forEach(q=>{q.addEventListener("click",()=>{const z=q.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(z)}`})}),t.querySelectorAll("[data-locate-home]").forEach(q=>{q.addEventListener("click",()=>{const z=q.dataset.locateHome??"";window.location.hash=z?`#home?device=${encodeURIComponent(z)}`:"#home"})}),t.querySelectorAll("[data-mark-actioned]").forEach(q=>{q.addEventListener("click",async()=>{if(!l)return;J="";const z=q.dataset.markActioned;try{await e.acknowledgeAlarm(z,"现场自处理完成（Mark Actioned）"),me.set(z,"现场自处理完成"),D.delete(z),_="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Te()}catch(ee){J=ee instanceof Error?ee.message:String(ee),se()}})}),t.querySelectorAll("[data-to-wo]").forEach(q=>{q.addEventListener("click",async()=>{if(!l)return;J="";const z=k.find(ee=>ee.id===q.dataset.toWo);if(z)try{await e.createWorkOrder({floorId:z.floorId,deviceId:z.deviceId,alarmId:z.id,title:`处置告警：${z.title}`,description:z.message}),_=`已将「${z.title}」转为运维工单并同步 CMMS。`,await Te()}catch(ee){J=ee instanceof Error?ee.message:String(ee),se()}})}),t.querySelectorAll("[data-wo-status]").forEach(q=>{q.addEventListener("change",async()=>{if(!l)return;const z=q.dataset.woStatus,ee=q.value;if(J="",ee==="cancelled"){if(e.mode!=="demo")return;const Ee=b.find(oe=>oe.id===z);if(Ee){const oe=Fe(Ee);oe.cancelled=!0,oe.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),_="工单已移入「已取消」分类并锁定编辑。",se()}return}if(ee==="resolved"||ee==="closed"){U=z,ve=ee,se();return}try{await e.updateWorkOrderStatus(z,ee);const Ee=b.find(oe=>oe.id===z);Ee&&Fe(Ee).history.unshift({at:"刚刚",text:`状态变更为「${Oa[ee]}」`}),_="工单状态已更新并写入审计日志。",await Te()}catch(Ee){J=Ee instanceof Error?Ee.message:String(Ee),await Te()}})}),t.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{U=null,se()}),t.querySelectorAll("[data-close-wo-form]").forEach(q=>{q.addEventListener("submit",async z=>{if(z.preventDefault(),!l)return;const ee=q.dataset.closeWoForm,Ee=new FormData(q),oe=String(Ee.get("cause")??"").trim(),xe=String(Ee.get("solution")??"").trim(),y=String(Ee.get("actualCost")??"").trim();try{await e.updateWorkOrderStatus(ee,ve);const P=b.find(le=>le.id===ee);if(P){const le=Fe(P);le.cause=oe,le.solution=xe,y&&(le.actualCost=y),le.history.unshift({at:"刚刚",text:`流转至「${Oa[ve]}」｜ 根因：${oe}`})}U=null,Y=ee,_=`工单已更新为「${Oa[ve]}」，根因与方案已沉淀归档。`,await Te()}catch(P){J=P instanceof Error?P.message:String(P),se()}})}),t.querySelectorAll("[data-wo-task]").forEach(q=>{q.addEventListener("change",()=>{if(!l)return;const z=b.find(oe=>oe.id===q.dataset.woTask);if(!z)return;const Ee=Fe(z).tasks.find(oe=>oe.id===q.dataset.taskId);Ee&&(Ee.done=q.checked),se()})})}await Te()}function wl(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${je("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${je("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${je("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${je("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const Ba=t=>Math.log(Math.tan(Math.PI/4+t*Math.PI/360)),$l=t=>(2*Math.atan(Math.exp(t))-Math.PI/2)*180/Math.PI;function kn(t,e){const a=t.bounds;return{lng:a.west+e.x*(a.east-a.west),lat:$l(Ba(a.north)+e.y*(Ba(a.south)-Ba(a.north))),crs:t.crs}}function No(t,e){const a=t.bounds;return{x:(e.lng-a.west)/(a.east-a.west),y:(Ba(e.lat)-Ba(a.north))/(Ba(a.south)-Ba(a.north))}}function jn(t,e){if(!t||!fo(e)||e.crs!==t.crs)return!1;const{west:a,east:o,south:n,north:s}=t.bounds;return e.lng>=a&&e.lng<=o&&e.lat>=n&&e.lat<=s}function fo(t){return!!t&&Number.isFinite(t.lng)&&Math.abs(t.lng)<=180&&Number.isFinite(t.lat)&&Math.abs(t.lat)<85.1&&["GCJ02","WGS84","CGCS2000"].includes(t.crs)}function Sl(t,e,a,o,n,s,l){const d=W=>t.querySelector(W),p=d("[name=pAddr]"),u=d("#reg-places"),f=d("#reg-map"),g=d("[data-map-canvas]"),k=d("[data-map-image]"),b=d(".reg-map-pin"),F=d("[data-map-attribution]"),v=d("[data-map-toggle]"),w=d("[data-map-status]"),c=d("[data-search-status]");let S,j=!1,B=e.needsReview,Q,X=!1,Y=[],ie=-1,U,ve,D,te,me={x:.5,y:.5},Ae=1,Be=0,qe=0,ae=1,re=1;const x=(W,Le,he)=>Math.max(Le,Math.min(he,W)),_=W=>{c.textContent=W,c.hidden=!W};function J(){clearTimeout(U),ve?.abort(),Y=[],ie=-1,u.hidden=!0,p.setAttribute("aria-expanded","false"),p.removeAttribute("aria-activedescendant"),_("")}function fe(){if(!X||!Q||!e.open||!g.clientWidth||!k.naturalWidth)return;const W=g.clientWidth,Le=g.clientHeight,he=Math.max(W/k.naturalWidth,Le/k.naturalHeight)*Ae;ae=k.naturalWidth*he,re=k.naturalHeight*he,Be=x(W/2-me.x*ae,W-ae,0),qe=x(Le/2-me.y*re,Le-re,0),me={x:(W/2-Be)/ae,y:(Le/2-qe)/re},Object.assign(k.style,{width:ae+"px",height:re+"px",left:Be+"px",top:qe+"px"});const ze=e.pending??e.location;if(b.hidden=!jn(Q,ze),ze&&!b.hidden){const Ze=No(Q,ze);b.style.left=Be+Ze.x*ae+"px",b.style.top=qe+Ze.y*re+"px"}}function Fe(){f.hidden=!e.open,v.setAttribute("aria-expanded",String(e.open)),d("[data-map-confirm]").disabled=!X||!jn(Q,e.pending),d("[data-map-use-address]").hidden=!e.nearby||!jn(Q,e.pending),e.open&&X&&e.pending&&!jn(Q,e.pending)&&(w.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),d(".reg-position").hidden=!e.needsReview&&!e.location&&!e.pending,d("[data-position-text]").textContent=e.needsReview?"地址已更改，请重新核对落点":e.pending?"落点待确认":e.location?"已确认项目落点":"",s()}async function Te(W){D?.abort(),te?.abort();const Le=D=new AbortController;Q=void 0,X=!1,k.hidden=!0,b.hidden=!0,F.hidden=!0,w.textContent="正在读取底图…",Fe();try{if(!a)throw Error();const he=await a.frame({...o(),center:W,zoom:e.zoom},Le.signal);if(Le.signal.aborted||l.aborted)return;const ze=he.bounds;if(!fo({lng:ze.west,lat:ze.north,crs:he.crs})||!fo({lng:ze.east,lat:ze.south,crs:he.crs})||ze.west>=ze.east||ze.south>=ze.north)throw Error();const Ze=new URL(he.imageUrl,document.baseURI);if(Ze.origin!==location.origin||!/^https?:$/.test(Ze.protocol))throw Error();if(Q=he,Ae=1,me=W?.crs===he.crs?No(he,W):{x:.5,y:.5},k.src=Ze.href,await k.decode(),Le.signal.aborted||l.aborted)return;X=!0,k.hidden=!1,F.replaceChildren();const q=document.createElement("a");q.textContent=he.attribution,/^https:\/\//.test(he.attributionUrl)&&(q.href=he.attributionUrl,q.target="_blank",q.rel="noopener noreferrer"),he.extentLabel&&F.append(he.extentLabel+" · "),F.append(q),F.hidden=!1,w.textContent=e.nearby||(e.pending?"请核对落点":"点击地图选择位置"),fe(),Fe()}catch{if(Le.signal.aborted||l.aborted)return;w.textContent="此范围的底图暂不可用，可保留手填地址。",Fe()}}function Pe(W){e.open||(B=e.needsReview),J(),e.open=!0,Fe(),Te(W??e.pending??e.location)}function H(W){D?.abort(),te?.abort(),e.open=!1,W&&(S?.(),e.addressBeforeMap!==void 0&&(p.value=e.addressBeforeMap),e.needsReview=B),S=void 0,e.pending=void 0,e.nearby=void 0,e.addressBeforeMap=void 0,Fe(),v.focus({preventScroll:!0})}async function se(W,Le){e.pending=W,e.source=Le,e.nearby=void 0,w.textContent="落点待确认",fe(),Fe(),te?.abort();const he=te=new AbortController;try{const ze=await a?.reverse(W,he.signal);if(he.signal.aborted||l.aborted)return;e.nearby=ze?.address??ze?.label,w.textContent=e.nearby?"附近："+e.nearby:"落点待确认",Fe()}catch{!he.signal.aborted&&!l.aborted&&(w.textContent="附近地址暂不可用，仍可确认落点")}}function Z(W){const Le=Y[W];if(!Le)return;J();const he=p.value,ze=e.needsReview;S=n(Le),e.needsReview=!!e.location,e.nearby=void 0,e.pending=void 0,e.addressBeforeMap=Le.point?he:void 0,fo(Le.point)?(Pe(Le.point),B=ze,se(Le.point,"search"),g.focus({preventScroll:!0})):(S=void 0,e.open&&H(!1),Fe(),p.focus())}function T(){S=void 0,e.addressBeforeMap=void 0,J(),e.needsReview=!!e.location,e.pending=void 0,e.nearby=void 0,te?.abort(),e.open&&(D?.abort(),e.open=!1),Fe()}p.addEventListener("compositionstart",()=>{j=!0,J()}),p.addEventListener("compositionend",()=>{j=!1,V()}),p.addEventListener("input",V);function V(){T();const W=p.value.trim();if(j||W.length<2||!a)return;const Le=ve=new AbortController;U=setTimeout(async()=>{try{const he=await a.search(W,o(),Le.signal);if(Le.signal.aborted||l.aborted)return;Y=he.slice(0,8),u.replaceChildren(),ie=-1,Y.forEach((ze,Ze)=>{const q=document.createElement("div");q.id="reg-place-"+Ze,q.dataset.place=String(Ze),q.setAttribute("role","option"),q.setAttribute("aria-selected","false"),q.textContent=ze.label,u.append(q)}),u.hidden=!Y.length,p.setAttribute("aria-expanded",String(!!Y.length)),_(Y.length?"":"未找到候选，可保留手填地址。")}catch{!Le.signal.aborted&&!l.aborted&&_("地址检索暂不可用，可保留手填地址。")}},250)}u.addEventListener("pointerdown",W=>W.preventDefault()),u.addEventListener("click",W=>{const Le=W.target.closest("[data-place]");Le&&Z(Number(Le.dataset.place))}),p.addEventListener("blur",()=>J()),p.addEventListener("keydown",W=>{if(j||W.isComposing||W.keyCode===229||!Y.length)return;if(W.key==="Enter"&&ie>=0){W.preventDefault(),Z(ie);return}if(!["ArrowDown","ArrowUp"].includes(W.key))return;W.preventDefault(),ie=x(ie+(W.key==="ArrowDown"?1:-1),0,Y.length-1),Array.from(u.children).forEach((he,ze)=>he.setAttribute("aria-selected",String(ze===ie)));const Le=u.children[ie];p.setAttribute("aria-activedescendant",Le.id),Le.scrollIntoView({block:"nearest"})}),v.onclick=()=>{e.open?H(!0):(Pe(),g.focus({preventScroll:!0}))},d("[data-map-confirm]").onclick=()=>{if(!X||!e.pending||!jn(Q,e.pending))return;const W=e.pending,Le=e.location;(!Le||Le.crs!==W.crs||Le.lng!==W.lng||Le.lat!==W.lat)&&(e.location={...W,confirmed:!0,source:e.source,confirmedAt:new Date().toISOString()}),e.addressBeforeMap=void 0,e.needsReview=!1,H(!1)},d("[data-map-cancel]").onclick=()=>H(!0),d("[data-map-address-only]").onclick=()=>{e.location=void 0,e.addressBeforeMap=void 0,e.needsReview=!1,H(!1),p.focus()},d("[data-map-use-address]").onclick=()=>{e.nearby&&(e.addressBeforeMap??=p.value,p.value=e.nearby,s())};function ue(W){!Q||!X||(Q.extentLabel?(Ae=x(Ae*2**W,1,8),fe()):(e.zoom=x(e.zoom+W,3,18),Te(kn(Q,me))))}t.querySelectorAll("[data-map-zoom]").forEach(W=>W.onclick=()=>ue(Number(W.dataset.mapZoom)));let ge;g.addEventListener("pointerdown",W=>{!X||W.button!==0||W.target.closest("button,a")||(g.setPointerCapture(W.pointerId),ge={id:W.pointerId,x:W.clientX,y:W.clientY,start:{...me},moved:!1})}),g.addEventListener("pointermove",W=>{if(!ge||W.pointerId!==ge.id)return;const Le=W.clientX-ge.x,he=W.clientY-ge.y;Math.abs(Le)+Math.abs(he)>4&&(ge.moved=!0),ge.moved&&(me={x:ge.start.x-Le/ae,y:ge.start.y-he/re},fe())}),g.addEventListener("pointercancel",()=>{ge=void 0}),g.addEventListener("pointerup",W=>{if(!ge||W.pointerId!==ge.id||!Q||!X)return;const Le=ge;if(ge=void 0,Le.moved){if(!Q.extentLabel){const ze={x:Le.start.x-(W.clientX-Le.x)/ae,y:Le.start.y-(W.clientY-Le.y)/re};Te(kn(Q,ze))}return}const he=g.getBoundingClientRect();se(kn(Q,{x:x((W.clientX-he.left-Be)/ae,0,1),y:x((W.clientY-he.top-qe)/re,0,1)}),"map")}),g.addEventListener("keydown",W=>{if(W.target!==g||!Q||!X)return;if(W.key==="Enter"||W.key===" "){W.preventDefault(),e.pending?d("[data-map-confirm]").focus():se(kn(Q,me),"map");return}const Le=+(W.key==="ArrowRight")-+(W.key==="ArrowLeft"),he=+(W.key==="ArrowDown")-+(W.key==="ArrowUp");if(Le||he){W.preventDefault();const ze=e.pending??e.location,Ze=ze?.crs===Q.crs?No(Q,ze):me,q={x:x(Ze.x+Le*12/ae,0,1),y:x(Ze.y+he*12/re,0,1)};me=q,se(kn(Q,q),"map")}else(W.key==="+"||W.key==="-")&&(W.preventDefault(),ue(W.key==="+"?1:-1))}),t.addEventListener("keydown",W=>{j||W.isComposing||W.keyCode===229||W.key!=="Escape"||u.hidden&&!e.open||(W.preventDefault(),W.stopPropagation(),u.hidden?H(!0):J())});const Ge=new ResizeObserver(fe);return Ge.observe(g),l.addEventListener("abort",()=>{J(),D?.abort(),te?.abort(),Ge.disconnect()},{once:!0}),e.open?Pe():Fe(),{regionChanged:T}}function Il(t){return{spatial:!!(t.createProject&&t.upsertBuilding&&t.upsertFloor&&t.upsertZone),createBuilding:!!t.createBuildingWithFloors,createDevice:!!t.createDeploymentDevice,manageDevice:!!(t.updateDeploymentDevice&&t.deleteDeploymentDevice),lightMarkers:!!(t.addLightMarker&&t.deleteLightMarker),meshRoles:!!t.updateMeshRole,edgeSync:!!t.syncEdgeGateway,deviceParams:!!t.saveDeviceParams,deviceGroups:!!(t.upsertDeviceGroup&&t.deleteDeviceGroup),floorDocs:!!t.attachFloorDoc,manageDocs:!!(t.deleteFloorDoc&&t.updateFloorDocCategory),manageConnections:!!(t.upsertConnection&&t.deleteConnection),restartEdge:!!t.restartEdgeService,stageSnapshot:!!t.saveDeliveryStageSnapshot,signOffDelivery:!!t.signOffDeliveryBatch,rejectDelivery:!!t.rejectDeliveryBatch,deferredFloors:!!t.toggleFloorDeferred}}function Zt(t){return(t instanceof Error?t.message:String(t)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const xn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},vo={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Mn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},on={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},Xo=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],hi=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],es=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],El=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function ka(t){return!(t.category==="hvac"||t.category==="meter"||t.category!=="gateway"&&t.hardwareBinding&&El.has(t.hardwareBinding.protocol))}function yi(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Tn(t,e){return t==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:t==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:t==="unknown"||!e?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function to(t){const e=t.trim().toUpperCase();if(e==="RF"||e==="R"||e==="ROOF"||e.includes("屋面")||e.includes("屋顶")||e.includes("天面"))return 999;const a=e.match(/(-?\d+)/);if(!a)return 0;const o=Number(a[1]);return e.startsWith("B")||e.includes("地下")||e.includes("负")?-Math.abs(o):o}const Ls={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ts={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},kl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function jl(t){const e=t.toLowerCase();return e.endsWith(".xlsx")||e.endsWith(".xls")||e.endsWith(".csv")?"点位清单":e.endsWith(".doc")||e.endsWith(".docx")?"设备手册":e.endsWith(".dwg")||e.endsWith(".dxf")||e.endsWith(".png")||e.endsWith(".jpg")||e.endsWith(".jpeg")||e.endsWith(".webp")?"竣工图纸":e.endsWith(".pdf")?e.includes("手册")||e.includes("维保")?"设备手册":e.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Ta(t){const a=t.trim().replace(/\.[a-z0-9]{1,6}$/i,""),o=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(o)||/屋面|屋顶|天面/.test(a))return"RF";const n=o.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(n)return`B${Number(n[1])}`;const s=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(s){const u=/^\d+$/.test(s[1])?Number(s[1]):Ls[s[1]];if(u)return`B${u}`}if(/首层|一层/.test(a))return"1F";const l=o.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(l)return`${Number(l[1])}F`;const d=o.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const p=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(p){const u=/^\d+$/.test(p[1])?Number(p[1]):Ls[p[1]];if(u)return`${u}F`}return null}function wi(t){return new Promise((e,a)=>{const o=new FileReader;o.onload=()=>typeof o.result=="string"?e(o.result):a(new Error("无法读取图片内容")),o.onerror=()=>a(new Error(`读取文件「${t.name}」失败`)),o.readAsDataURL(t)})}async function go(t,e=1600,a=.82){if(!t.size||t.type&&!t.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const o=await wi(t);return typeof document>"u"?o:new Promise((n,s)=>{const l=new Image;l.onload=()=>{if(!l.naturalWidth||!l.naturalHeight){s(new Error("图片无法解码，请重新选择文件"));return}if(t.size<140*1024){n(o);return}try{const d=Math.min(1,e/Math.max(l.naturalWidth||1,l.naturalHeight||1)),p=Math.max(1,Math.round(l.naturalWidth*d)),u=Math.max(1,Math.round(l.naturalHeight*d)),f=document.createElement("canvas");f.width=p,f.height=u;const g=f.getContext("2d");if(!g){n(o);return}g.drawImage(l,0,0,p,u);const k=f.toDataURL("image/webp",a);n(k.length>0&&k.length<o.length?k:o)}catch{n(o)}},l.onerror=()=>s(new Error("图片无法解码，请移除后重新选择文件")),l.src=o})}function _s(t){const e=t.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(e?.[1])return e[1].toUpperCase();const a=t.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||t.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function $i(t,e,a){return t.status!=="frozen"?!1:!t.deviceCount||t.verifiedCount!==t.deviceCount||!e?!0:e.snapshotSource==="legacy_missing"||!e.configSignature||!e.fttPassedAt||!Qo(e.devices,t.deviceCount,a)}function xl(t,e){if(e.status!=="frozen")return!1;if(t.buildingDeliveries.some(s=>s.floorId===e.floorId&&s.id!==e.id&&s.status!=="draft"&&s.frozenAt>e.frozenAt)||t.planChangeAlerts[e.floorId]||t.edgeSyncByFloor[e.floorId]?.dirty)return!0;const o=t.deliverySnapshotMetaMap[e.id],n=t.floorCurrentSignatures[e.floorId];return!!(o&&o.snapshotSource!=="legacy_missing"&&n&&o.configSignature!==n)}function ns(t,e){const a=t.floorCurrentSignatures[e];if(!a||t.planChangeAlerts[e]||t.edgeSyncByFloor[e]?.dirty)return null;for(const o of t.buildingDeliveries){if(o.floorId!==e||o.status==="draft")continue;const n=t.deliverySnapshotMetaMap[o.id];if(n&&n.snapshotSource!=="legacy_missing"&&n.devices.length>0&&n.configSignature===a&&(o.status==="delivered"||!$i(o,n,t.isDemoMode?"demo":"live")))return{batch:o,status:o.status==="delivered"?"delivered":"frozen"}}return null}function cn(t,e,a){const o=a??t.deliverySnapshotMetaMap[e.id]??null,n=xl(t,e),s=!n&&$i(e,o,t.isDemoMode?"demo":"live"),l=e.status==="draft"&&!!(o?.rejectedAt||o?.rejectReason),d=ns(t,e.floorId),p=d?.batch.versionTag??"—";return e.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:d?.batch.id===e.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:e.status==="draft"?{actionLabel:l?"已退回整改":"阶段留档",badgeLabel:l?"已退回":"阶段留档",badgeCls:l?"pacom-badge--critical":"pacom-badge--warning",validityLabel:l?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:l,canSignOff:!1,latestEffectiveVersion:p}:n?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:s?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(o?.configSignature&&t.floorCurrentSignatures[e.floorId]===o.configSignature&&t.session.scope.canReceiveDelivery&&t.session.scope.allowedFloorIds.includes(e.floorId)&&!t.deferredFloorIds.has(e.floorId)),latestEffectiveVersion:p}}function Si(t,e,a){const o=a??pn(t,e);if(o.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(o.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const n=t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]),s=o.deferred?null:ns(t,e),l=o.deferred?"本期不纳入":s?.status==="delivered"?"已交付":s?.status==="frozen"?"待签收":o.readyForFormalFreeze?"可正式冻结":o.planAlert?"换图待核对":n.length>0?!o.fttRecord&&!o.syncDirty&&o.placedCount===n.length&&o.boundVerifiedCount===n.length&&o.onlineCount===n.length?"待执行自检":"实施中":"待配置",d=o.deferred?"pacom-badge--neutral":s?.status==="delivered"||o.readyForFormalFreeze?"pacom-badge--online":s?.status==="frozen"?"pacom-badge--accent":n.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:l,cls:d,currentVersionTag:s?.batch.versionTag??"",curDelivery:s}}function pn(t,e){const a=t.tree.floors.find(S=>S.id===e),o=t.floorDeviceLoadState?.[e],n=o?.state??"loaded",s=o?.message,l=n==="loaded"?t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]):[],d=t.deferredFloorIds.has(e),p=!!a?.plan,u=l.filter(S=>!!S.planPoint).length,f=l.filter(S=>S.physicalInstalled&&!!S.hardwareBinding).length,g=l.filter(S=>S.connectivity==="online").length,k=t.edgeSyncByFloor[e]??(e===t.activeFloorId?t.edgeSync:void 0),b=!k||k.dirty||!k.lastSyncedAt,F=t.planChangeAlerts[e]??null,v=sa(a),w=!b&&!F&&!v?t.floorFttRecords[e]??null:null,c=[];return d||(n==="forbidden"?c.push(s||"无权查看本层设备（403）"):n==="error"?c.push(s||"设备列表加载失败"):(p||c.push("待上传平面底图"),l.length===0&&c.push("本层尚无登记设备"),l.length>0&&u<l.length&&c.push(`未标记 ${l.length-u} 台`),l.length>0&&f<l.length&&c.push(`待绑定或复核 ${l.length-f} 台`),l.length>0&&g<l.length&&c.push(`待入网或离线 ${l.length-g} 台`),b&&c.push("待同步边缘配置"),F&&c.push("换图后待核对点位"),v&&c.push("管理边界待复核"),a&&t.tree.zones.some(S=>S.floorId===e&&Ua(S,a))&&c.push("功能区轮廓待复核"),l.length>0&&!w&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:p,deviceLoadState:n,deviceLoadError:s,deviceCount:l.length,placedCount:u,boundVerifiedCount:f,onlineCount:g,syncDirty:b,planAlert:F,fttRecord:w,deferred:d,blockers:c,readyForFormalFreeze:!d&&n==="loaded"&&l.length>0&&c.length===0}}function Cl(t,e){return(t.pointMappings??[]).map(a=>{const o=e.find(l=>l.id===a.deviceId&&l.projectId===t.projectId&&(!t.floorId||l.floorId===t.floorId)),n=o?.telemetry[a.pointKey],s=!!n&&n.value!=null&&Number.isFinite(Date.parse(n.collectedAt));return{deviceId:o?.id??"",deviceName:o?.name??"设备资料不可用",pointName:n?.label??a.pointKey,value:s?`${n.value}${n.unit?" "+n.unit:""}`:"暂无采样",interval:"",lastSeen:s?n.collectedAt:"",quality:s?n.stale?"delayed":"online":"unknown"}})}function Eo(t,e){if(t.managedFloorMode==="selected")return[];const a=new Set(e.map(n=>Ta(n.name)??n.name.toUpperCase())),o=[];for(let n=1;n<=t.aboveFloors;n+=1){const s=`${n}F`;a.has(s)||o.push({kind:"above",level:n,name:s})}for(let n=1;n<=t.belowFloors;n+=1){const s=`B${n}`;a.has(s)||o.push({kind:"below",level:-n,name:s})}return t.hasRoof&&!a.has("RF")&&o.push({kind:"roof",level:99,name:"RF"}),o}function Va(t,e){return`<button type="button" class="dep-info-btn" data-dep-info="${i(e)}" aria-label="${i(t)}" aria-expanded="false">${je("info",14)}</button>`}function qs(){return{requestId:crypto.randomUUID(),name:"",projectType:"",province:"",city:"",address:"",timezone:"Asia/Shanghai",description:"",manualTimezone:!1,position:{needsReview:!1,open:!1,zoom:15},imageRead:0}}function Fl(t){const e=t.name.trim();return!e||t.position.needsReview||t.position.pending?null:{name:e,requestId:t.requestId,projectType:t.projectType||void 0,province:t.province||void 0,city:t.city||void 0,address:t.address.trim()||void 0,timezone:t.timezone,description:t.description.trim()||void 0,imageUrl:t.imageUrl||void 0,location:t.position.location}}function ta(t,e,a,o=n=>n){const n=e&&!t.includes(e)?[e,...t]:t;return(a===void 0?"":`<option value="">${i(a)}</option>`)+n.map(s=>`<option value="${i(s)}"${s===e?" selected":""}>${i(o(s))}</option>`).join("")}function Dl(t,e){return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="创建项目">
    <form class="dep-modal-card dep-object-form reg-form" data-create-project novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">创建项目</h3>
        ${e?`<p class="reg-org">所属机构　${i(e)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error></div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${i(t.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${ta(si,t.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${ta(Object.keys(Na),t.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${t.province?"":"disabled"}>${ta(Na[t.province]??[],t.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${wl()}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${ta(ii,t.timezone,void 0,as)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${i(t.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        <div><span class="reg-label" id="reg-image-label">项目图片</span><div class="reg-drop" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="项目封面预览" ${t.imageUrl?`src="${i(t.imageUrl)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${i(t.filename||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${je("upload",16)}<span data-upload-caption>${t.imageUrl?"更换图片":"上传图片"}</span>
          <input type="file" name="newProjCover" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="project" aria-label="${t.imageUrl?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${t.imageUrl?"":"hidden"}>移除图片</button></div></div>
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" aria-describedby="reg-submit-reason">创建项目</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Al(t,e,a,o,n){const s=ae=>t.querySelector(ae),l=s("[name=pName]"),d=s("[name=pType]"),p=s("[name=pProvince]"),u=s("[name=pCity]"),f=s("[name=pAddr]"),g=s("[name=pTimezone]"),k=s("[name=pDescription]"),b=s("[type=submit]"),F=s(".dep-modal-body"),v=s("[data-object-error]"),w=s("[data-reg-drop]"),c=s("[data-object-image]"),S=s("[data-object-preview] img");let j=!1,B=!1,Q=!1;f.value=e.address;function X(){Object.assign(e,{name:l.value,projectType:d.value,province:p.value,city:u.value,address:f.value,timezone:g.value,description:k.value});const ae=B?"正在创建项目":j?"正在读取图片":e.name.trim()?e.position.pending||e.position.needsReview?"请确认落点，或仅保留地址":"":"请先填写项目名称";b.setAttribute("aria-disabled",String(!!ae)),s("#reg-submit-reason").textContent=ae,b.textContent=B?"正在创建…":"创建项目";const re=Q&&!e.name.trim();s("#reg-name-error").hidden=!re,l.setAttribute("aria-invalid",String(re))}function Y(ae,re){p.value=ae;const x=Na[ae]??[];u.innerHTML=ta(x,x.includes(re)?re:x.length===1?x[0]:"","城市"),u.disabled=!ae,e.manualTimezone||(g.value=Ji(ae))}function ie(ae){const re={province:p.value,city:u.value,address:f.value,timezone:g.value},x=e.manualTimezone;return ae.province&&Object.hasOwn(Na,ae.province)&&Y(ae.province,ae.city??""),ae.point?f.value=ae.address??ae.label:f.value="",X(),()=>{Y(re.province,re.city),f.value=re.address,!x&&!e.manualTimezone&&(g.value=re.timezone)}}const U=Sl(t,e.position,a,()=>({province:p.value,city:u.value}),ie,X,n);p.onchange=()=>{Y(p.value,""),U.regionChanged(),X()},u.onchange=()=>{U.regionChanged(),X()},g.onchange=()=>{e.manualTimezone=!0,X()},t.addEventListener("input",X),t.addEventListener("change",X),li(t);function ve(){t.classList.toggle("reg-hidden-above",F.scrollTop>1),t.classList.toggle("reg-hidden-below",F.scrollHeight-F.clientHeight-F.scrollTop>1)}const D=new ResizeObserver(ve);D.observe(F),D.observe(s(".reg-fields")),F.addEventListener("scroll",ve,{passive:!0}),n.addEventListener("abort",()=>D.disconnect(),{once:!0});function te(){e.imageUrl?S.src=e.imageUrl:S.removeAttribute("src"),S.hidden=!e.imageUrl,s("[data-remove-photo]").hidden=!e.imageUrl,w.classList.toggle("reg-has-image",!!e.imageUrl);const ae=e.imageUrl?"更换图片":"上传图片";s("[data-upload-caption]").textContent=ae,c.setAttribute("aria-label",ae),s("[data-image-caption]").textContent=e.filename||"支持 JPG、PNG、WebP"}const me=s("[data-image-status]");async function Ae(ae){if(!ae||B)return;const re=++e.imageRead;j=!0,X();try{if(!["image/jpeg","image/png","image/webp"].includes(ae.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");me.textContent="正在读取图片…";const x=await go(ae,1400,.82);if(re!==e.imageRead||n.aborted)return;e.imageUrl=x,e.filename=ae.name,te(),me.textContent=""}catch(x){re===e.imageRead&&!n.aborted&&(me.textContent=x instanceof Error?x.message:"无法读取图片，请重新选择。")}finally{re===e.imageRead&&!n.aborted&&(j=!1,X())}}c.oncancel=()=>c.focus({preventScroll:!0}),c.onchange=()=>{const ae=c.files?.[0];c.value="",c.focus({preventScroll:!0}),Ae(ae)},s("[data-remove-photo]").onclick=()=>{++e.imageRead,j=!1,e.imageUrl=e.filename=void 0,te(),me.textContent="",X(),c.focus({preventScroll:!0})},w.onclick=ae=>{!B&&!ae.target.closest("label,button,input")&&c.click()};let Be=0;const qe=()=>{Be=0,w.classList.remove("reg-drag-over"),me.textContent=""};w.ondragenter=ae=>{!ae.dataTransfer?.types.includes("Files")||B||(ae.preventDefault(),++Be,w.classList.add("reg-drag-over"),me.textContent="松开即可添加图片")},w.ondragover=ae=>{ae.dataTransfer?.types.includes("Files")&&(ae.preventDefault(),ae.dataTransfer.dropEffect=B?"none":"copy")},w.ondragleave=()=>{--Be<=0&&qe()},w.ondrop=ae=>{ae.preventDefault(),qe(),B||Ae(ae.dataTransfer?.files[0])},t.onsubmit=async ae=>{if(ae.preventDefault(),B||j)return;Q=!0,X();const re=Fl(e);if(!re){e.name.trim()?s("[data-map-toggle]").focus():l.focus();return}B=!0,v.textContent="",X(),t.setAttribute("aria-busy","true");const x=[...t.querySelectorAll("input,select,textarea,button")].filter(_=>!_.disabled);x.forEach(_=>_.disabled=!0);try{await o(re)}catch(_){n.aborted||(v.textContent=_ instanceof Error?_.message:"创建失败，请重试。",v.scrollIntoView({block:"nearest"}))}finally{n.aborted||(B=!1,t.removeAttribute("aria-busy"),x.forEach(_=>_.disabled=!1),X())}},te(),X()}function Ii(t){return t.connectivity==="unknown"||!t.hardwareBinding&&t.connectivity!=="offline"}function Ei(t){const e=t.listSearch.trim().toLowerCase();return t.floorDevices.filter(a=>{const o=t.listStatusFilter;if((o==="online"||o==="offline")&&a.connectivity!==o||o==="waiting"&&!Ii(a)||o==="unverified"&&a.physicalInstalled||t.listCategoryFilter!=="all"&&a.category!==t.listCategoryFilter)return!1;const n=a.hardwareBinding;return[a.name,t.getZoneLabel(a.logicalZoneId),n?.protocol,n?.networkAddress,n?.portOrChannel].some(s=>s?.toLowerCase().includes(e))})}function Ll(t,e,a){if(e.mode!==a||e.requestId!==t.requestId||e.kind!==t.kind||e.objectId!==t.objectId||!Array.isArray(e.results))throw new Error("回执与请求不匹配");const o=t.kind==="connection_probe"?[t.objectId]:t.deviceIds;if(new Map(e.results.map(d=>[d.targetId,d])).size!==e.results.length||e.results.some(d=>!o.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const s=e.results.filter(d=>d.status==="confirmed").length,l=e.results.filter(d=>d.status==="failed").length;return{confirmed:s,failed:l,waiting:o.length-s-l,total:o.length}}function ki(t,e){const a=new Set(e.map(l=>l.id)),o=new Map;let n=0;for(const{matchedFloorId:l}of t)!l||!a.has(l)?n++:o.set(l,(o.get(l)??0)+1);const s=new Set([...o].filter(([,l])=>l>1).map(([l])=>l));return{ready:t.length>0&&!n&&!s.size&&t.every(l=>!l.file.type||l.file.type.startsWith("image/")),counts:o,duplicates:s,missing:n}}function sn(t,e,a){return t.filter(o=>!a.allowedProjectIds.includes(o.projectId)||o.buildingId&&!a.allowedBuildingIds.includes(o.buildingId)||o.floorId&&!a.allowedFloorIds.includes(o.floorId)?!1:e.level==="all-projects"?!0:o.projectId!==e.projectId?!1:e.level==="project"?!0:o.buildingId===e.buildingId&&(e.level==="building"||o.floorId===e.floorId))}function wo(t){return t.status==="degraded"||t.status==="disconnected"}function _l(t,e){if(!e)return t.name;const a=t.name.split(/\s+/),o=e.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===o||a[0]?.toUpperCase().endsWith(o)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):t.name}function ba(t,e,a=""){if(e?.level==="all-projects"&&t.projects.length>1)return e;const o=e&&e.level!=="all-projects"?e.projectId:a,n=t.projects.find(s=>s.id===o)??t.projects.find(s=>s.id===a)??t.projects[0];if(!n)return{level:"all-projects"};if(e?.level==="building"||e?.level==="floor"){const s=t.buildings.find(l=>l.id===e.buildingId&&l.projectId===e.projectId&&l.projectId===n.id);if(s)return e.level==="floor"&&t.floors.some(l=>l.id===e.floorId&&l.buildingId===s.id)?e:{level:"building",projectId:n.id,buildingId:s.id}}return{level:"project",projectId:n.id}}function ko(t,e){return t.buildings.filter(a=>e.level==="all-projects"||a.projectId===e.projectId&&(e.level==="project"||a.id===e.buildingId))}function Ea(t,e,a=!1){const o=t.floors.find(l=>l.id===e);if(!o)return"";const n=t.buildings.find(l=>l.id===o.buildingId),s=a&&t.projects.find(l=>l.id===n?.projectId);return[s&&s.name,n?.name,o.name].filter(Boolean).join(" / ")}function ji(t,e){const a=t.viewScope.level==="all-projects"&&t.tree.projects.find(o=>o.id===e.projectId);return[a&&a.name,e.name].filter(Boolean).join(" / ")}function ql(t,e){const a=e==="device"?"新增设备":"新建分组",o=ko(t.tree,t.viewScope).map(n=>{const s=t.sortedBuildingFloors(n.id).reverse();return s.length?`<optgroup label="${i(ji(t,n))}">
      ${s.map(l=>`<option value="${i(l.id)}">${i(n.name+" / "+l.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button>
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
  </dialog>`}function Ml(t,e){const a=ko(t.tree,t.viewScope),o=t.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":t.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function n(s){const l=t.buildingDevicesByFloor.get(s.id)??[];if(t.activeNav==="device_groups"){const d=e.get(s.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(t.activeNav==="device_network"){const d=l.filter(p=>p.category==="gateway").length;return l.length?`${d} 网关 · ${l.length-d} 末端`:"暂无设备"}return s.plan?l.length?`${l.filter(d=>d.planPoint).length} / ${l.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${o}</p>
    ${a.map(s=>{const l=t.sortedBuildingFloors(s.id).reverse();return`<section class="dep-directory-building"><header><h4>${i(ji(t,s))}</h4><span>${l.length} 个楼层</span></header>
        ${l.length?`<div class="dep-directory-floors">${l.map(d=>{const p=n(d);return`<button type="button" data-deploy-floor="${i(d.id)}" aria-label="${i(Ea(t.tree,d.id,!0))}，${i(p)}">
            <strong>${i(d.name)}</strong><small>${i(p)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const Ol={};function xi(t,e,a){const o=(n,s)=>`<button type="button" data-rail-scroll="${n}" aria-label="${s}">${je("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${o("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${t.map(n=>`<button type="button" data-${a}="${i(n.id)}" data-rail-pick aria-label="${i(n.name)}" aria-pressed="${n.id===e}" tabindex="${n.id===e?0:-1}">${i(n.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${o("down","向下滚动楼层")}</nav>`}function Rl(t){const e=t.location;if(!e||!Number.isFinite(e.lng)||!Number.isFinite(e.lat)||Math.abs(e.lng)>180||Math.abs(e.lat)>90)return null;const a=e.crs;return`${e.lng.toFixed(6)}, ${e.lat.toFixed(6)} (${a})`}function Tl(t,e){const a=t.location;if(!a||!Number.isFinite(a.lng)||!Number.isFinite(a.lat)||Math.abs(a.lng)>180||Math.abs(a.lat)>90)return null;const o=(Ol?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!o)return null;const n=a.crs;if(o.includes("{lng}")||o.includes("{lat}"))return o.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(t.name)).replaceAll("{crs}",encodeURIComponent(n));const s=o.includes("?")?"&":"?",l=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:t.name,crs:n});return`${o}${s}${l}`}function Ms(t,e,a=1){if(!t.naturalWidth||!t.naturalHeight||!e.clientHeight||!e.clientWidth)return;const o=.85*a*Math.min(e.clientWidth/t.naturalWidth,e.clientHeight/t.naturalHeight);t.style.width=`${t.naturalWidth*o}px`,t.style.height="auto",t.dataset.fitReady="true"}function Bl(t,e){const a=t.querySelector("[data-spatial-tree]"),o=a?.querySelector(".dep-tree-scene"),n=o?.querySelector("svg.dep-tree-edges"),s=t.querySelector(".dep-floor-workbench"),l=t.querySelector('[data-role="dep-stage"]'),d=t.querySelector(".dep-floor-rail"),p=d?.querySelector(".dep-rail-scroll"),u=Array.from(d?.querySelectorAll("[data-rail-pick]")??[]),f=u.find(j=>j.getAttribute("aria-pressed")==="true"),g=d?.querySelector(".dep-rail-slider");if(!o&&!s&&!l&&!d)return()=>{};g&&e.sliderY!==void 0&&(g.style.transition="none",g.style.transform=`translateY(${e.sliderY}px)`,g.getBoundingClientRect(),g.style.transition="");function k(){if(!o||!n)return;o.style.zoom=String(e.projectZoom);const j=o.querySelector(".dep-tree-root");if(!j)return;const B=o.getBoundingClientRect(),Q=j.getBoundingClientRect(),X=e.projectZoom,Y=t.querySelector("[data-tree-zoom-label]");Y&&(Y.textContent=`${Math.round(100*X)}%`);const ie=Array.from(o.querySelectorAll(".dep-project-building-card")).map(U=>{const ve=U.getBoundingClientRect(),D=Q.right<ve.left,te=((D?Q.right:Q.left+Q.width/2)-B.left)/X,me=((D?Q.top+Q.height/2:Q.bottom)-B.top)/X,Ae=((D?ve.left:ve.left+ve.width/2)-B.left)/X,Be=((D?ve.top+ve.height/2:ve.top)-B.top)/X;return`<path d="${D?`M${te} ${me} H${(te+Ae)/2} V${Be} H${Ae}`:`M${te} ${me} V${(me+Be)/2} H${Ae} V${Be}`}" class="${U.querySelector("[data-drill-building]")?.dataset.drillBuilding===e.activeBuilding?"is-active":""}"/>`}).join("");n.innerHTML!==ie&&(n.innerHTML=ie)}function b(){if(k(),f&&g&&(e.sliderY=f.offsetTop+(f.offsetHeight-32)/2,g.style.transform=`translateY(${e.sliderY}px)`),s){s.classList.toggle("is-detail-closed",!e.detail);const B=s.querySelector(".dep-fit-area");B&&s.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(Q=>Ms(Q,B,e.floorZoom))}const j=l?.querySelector(".pacom-plan-img");j&&l&&Ms(j,l)}function F(j){if(!p)return;const B=p.getBoundingClientRect(),Q=j.getBoundingClientRect();Q.top<B.top?p.scrollTop+=Q.top-B.top:Q.bottom>B.bottom&&(p.scrollTop+=Q.bottom-B.bottom)}d?.addEventListener("keydown",j=>{if(!(j.target instanceof HTMLButtonElement))return;const B=u.indexOf(j.target);if(B<0)return;const Q={ArrowUp:B-1,ArrowDown:B+1,Home:0,End:u.length-1}[j.key];if(Q===void 0)return;j.preventDefault();const X=u[Math.max(0,Math.min(Q,u.length-1))];u.forEach(Y=>{Y.tabIndex=Y===X?0:-1}),X.focus({preventScroll:!0}),F(X)}),d?.querySelectorAll("[data-rail-scroll]").forEach(j=>j.onclick=()=>p?.scrollBy({top:(j.dataset.railScroll==="up"?-1:1)*Math.max(44,(p?.clientHeight??88)-44),behavior:"smooth"})),t.querySelectorAll("[data-spatial-zoom]").forEach(j=>j.onclick=()=>{const B=o?"projectZoom":"floorZoom";e[B]=j.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((e[B]+Number(j.dataset.spatialZoom))*10)/10)),j.dataset.spatialZoom==="reset"&&a&&a.scrollTo(0,0),b()});const v=s?.querySelector("[data-floor-inspector]"),w=()=>{v&&(v.textContent=e.detail?"收起详情":"展开详情",v.setAttribute("aria-expanded",String(e.detail)))};v&&(v.onclick=()=>{e.detail=!e.detail,w(),b()},w());const c=new ResizeObserver(b);[o,s,s?.querySelector(".dep-fit-area"),l,p].forEach(j=>{j&&c.observe(j)});const S=new MutationObserver(()=>b());return s&&S.observe(s,{childList:!0,subtree:!0}),t.addEventListener("load",b,!0),a?.addEventListener("focusin",j=>{const B=j.target.closest(".dep-project-building-card");B&&(e.activeBuilding=B.querySelector("[data-drill-building]")?.dataset.drillBuilding),k()}),b(),f&&F(f),a?.scrollTo(e.scrollLeft??0,e.scrollTop??0),()=>{a&&(e.scrollLeft=a.scrollLeft,e.scrollTop=a.scrollTop),c.disconnect(),S.disconnect(),t.removeEventListener("load",b,!0)}}function Ci(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${je("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${je("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${je("minus",16)}</button></div>`}function Fi(t,e=t.floorDevices){if(!e.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(t.floorDevices.map(s=>[s.id,s])),o=new Set(e.map(s=>s.category==="gateway"?s.id:s.hardwareBinding?.gatewayId??"")),n=s=>{const l=Tn(s.connectivity,!!s.hardwareBinding),d=s.hardwareBinding,p=[t.tree.projects.find(u=>u.id===s.projectId)?.name,t.tree.buildings.find(u=>u.id===s.buildingId)?.name,t.tree.floors.find(u=>u.id===s.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${i(s.id)}"><strong>${i(s.name)}</strong>${s.category==="gateway"?`<small>${i(p)}</small>`:""}<span>${i(t.getZoneLabel(s.logicalZoneId))} · ${i(l.label)}</span><small>${i(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...o].map(s=>{const l=a.get(s),d=e.filter(p=>p.category!=="gateway"&&(p.hardwareBinding?.gatewayId??"")===s);return`<div class="dep-graph-branch"><div class="dep-graph-root">${l?n(l):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(p=>`<li data-binding-to="${i(p.id)}" class="${p.connectivity==="offline"?"is-offline":""}">${n(p)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function jo(t,e,a,o){return`<div class="dep-review-switch" role="group" aria-label="${i(t)}">${a.map(([n,s])=>`<button type="button" data-${e}="${i(n)}" aria-pressed="${n===o}">${i(s)}</button>`).join("")}</div>`}function Os(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Pl(t){const{tree:e,canEdit:a,caps:o,viewScope:n}=t;if(!e.projects.length)return Wa(a,o.spatial,"plug");const s=sn(t.connections,n,t.session.scope),l=n.level==="all-projects"?e.projects.length:1,d=l-t.unreadConnectionProjects,p=t.unreadConnectionProjects>0,u=p?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${l} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",f=U=>[e.projects.find(ve=>ve.id===U.projectId)?.name,e.buildings.find(ve=>ve.id===U.buildingId)?.name,e.floors.find(ve=>ve.id===U.floorId)?.name].filter(Boolean).join(" / "),g=U=>i(_l(U,n.level==="floor"?e.floors.find(ve=>ve.id===U.floorId)?.name:void 0)),k=t.connSearch.trim().toLowerCase(),b=s.filter(U=>(t.connStatusFilter==="all"||(t.connStatusFilter==="attention"?wo(U):t.connStatusFilter===U.status))&&[U.name,U.protocol,U.endpoint,f(U)].some(ve=>ve.toLowerCase().includes(k))),F=s.filter(wo),v=b.find(U=>U.id===t.expandedConnId),w=[...t.buildingDevicesByFloor.values()].flat(),c=Os(a,o.manageConnections,"接入服务尚未提供编辑能力"),S=Os(a,t.canDiagnose,"诊断服务尚未接通"),j=U=>{const ve=Cl(U,w);return ve.length?ve.map(D=>`<div class="pacom-setting-row"><div><strong>${i(D.pointName)}</strong><div>${i(D.deviceName)} · ${i(D.value)} · ${i(D.lastSeen||"暂无采样时间")}${D.quality==="delayed"?" · 过期":""}</div></div>${D.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${i(D.deviceId)}" data-conn-jump-floor="${i(w.find(te=>te.id===D.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},B=U=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${i(U.id)}" ${S}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${i(U.id)}" aria-label="更多通道操作" aria-expanded="${t.connMenuOpenId===U.id}">更多</button>${t.connMenuOpenId===U.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${i(U.id)}" data-endpoint-val="${i(U.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${i(U.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${i(U.id)}" ${c}>删除</button></div>`:""}</div>`,Q=U=>`<span class="pacom-badge ${vo[U.status]?.cls}">${vo[U.status]?.label??"未知"}</span>`,X=U=>s.reduce((ve,D)=>ve+D[U],0),Y=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${b.map(U=>`<tr><td><strong>${g(U)}</strong>${n.level!=="floor"?`<small>${i(f(U))}</small>`:""}</td><td>${i(U.protocol.toUpperCase())}</td><td>${i(U.endpoint)}</td><td>${U.collectedPoints} 采集 / ${U.calculatedPoints} 计算</td><td>${Q(U)}</td><td><button class="pacom-btn" data-expand-conn="${i(U.id)}" aria-expanded="${v?.id===U.id}">点位</button>${B(U)}</td></tr>${v?.id===U.id?`<tr class="pacom-table-detail-row"><td colspan="6">${j(U)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ie=`<div class="dep-review-split"><div class="dep-connection-graph">${b.map(U=>{const ve=w.find(D=>D.id===U.gatewayId);return`<div class="dep-channel-path" data-channel="${i(U.id)}" data-state="${i(U.status)}"><span class="dep-graph-node ${ve?"":"is-unknown"}">${i(ve?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${i(U.id)}" aria-pressed="${v?.id===U.id}"><strong>${g(U)}</strong><small>${i(U.protocol.toUpperCase())} · ${i(U.endpoint)}</small>${Q(U)}</button><i></i><span class="dep-graph-node ${U.pointMappings?.length?"":"is-unknown"}">${U.pointMappings?.length?`已映射 ${U.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${v?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${i(v.id)}" aria-label="关闭通道详情">×</button><h3>${g(v)}</h3><p>${i(f(v))}</p><p>端点　${i(v.endpoint)}</p><p>最近心跳　${i(v.lastHeartbeatAt||"暂无记录")}</p>${j(v)}${B(v)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${u}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${s.filter(U=>U.status==="connected").length} / ${s.length}`:"未知"}</b></span><span>登记采集点 <b>${d?X("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?X("calculatedPoints"):"未知"}</b></span></div>
    ${F.length?`<div class="dep-issue-line">${F.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${i(F[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${jo("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],t.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${i(t.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(U=>`<option value="${U}" ${t.connStatusFilter===U?"selected":""}>${U==="attention"?"异常（降级或断开）":vo[U]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${b.length?t.connViewMode==="list"?Y:ie:`<div class="pacom-empty-state">${d?p?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function ln(t){const e=t.viewScope;return ko(t.tree,e).flatMap(o=>t.sortedBuildingFloors(o.id).slice().reverse()).filter(o=>t.session.scope.allowedFloorIds.includes(o.id)&&(e.level!=="floor"||o.id===e.floorId))}function Rs(t){const e=t.viewScope;return e.level==="all-projects"?"全部授权项目":[t.tree.projects.find(a=>a.id===e.projectId)?.name,e.level!=="project"&&t.tree.buildings.find(a=>a.id===e.buildingId)?.name,e.level==="floor"&&t.tree.floors.find(a=>a.id===e.floorId)?.name].filter(Boolean).join(" / ")}function zl(t){const{tree:e,canEdit:a,caps:o}=t;if(e.projects.length===0)return Wa(a,o.spatial,"clipboard-check");const n=ln(t),s=x=>Ea(e,x,t.viewScope.level==="all-projects"),l=t.buildingDeliveries.filter(x=>n.some(_=>_.id===x.floorId)),d=new Map(n.map(x=>[x.id,pn(t,x.id)])),p=n.filter(x=>!d.get(x.id)?.deferred),u=n.length-p.length,f=p.filter(x=>!!x.plan).length,g=p.filter(x=>d.get(x.id)?.deviceLoadState==="loaded"),k=p.length-g.length,b=g.flatMap(x=>t.buildingDevicesByFloor.get(x.id)??[]),F=b.filter(x=>!!x.planPoint).length,v=b.filter(x=>x.connectivity==="online").length,w=b.filter(x=>x.physicalInstalled&&!!x.hardwareBinding).length,c=g.filter(x=>d.get(x.id)?.deviceCount),S=c.filter(x=>t.edgeSyncByFloor[x.id]?.lastSyncedAt&&!t.edgeSyncByFloor[x.id]?.dirty).length,j=c.filter(x=>!!d.get(x.id)?.fttRecord).length,B=g.filter(x=>!d.get(x.id)?.deviceCount),Q=`${c.length} 层已有登记设备 · ${B.length} 层待登记`,X=k?[g.length?`已读 ${g.length} 层中，${Q}`:"设备登记状态待核实",`${k} 层读取失败/无权`].join(" · "):Q,Y=new Map(n.map(x=>[x.id,Si(t,x.id,d.get(x.id))])),ie=p.filter(x=>Y.get(x.id)?.curDelivery?.status==="delivered").length,U=p.filter(x=>Y.get(x.id)?.curDelivery?.status==="frozen").length,ve=p.filter(x=>d.get(x.id)?.readyForFormalFreeze&&!Y.get(x.id)?.curDelivery).length,D=[];ve>0&&D.push(`待冻结 ${ve} 层`),U>0&&D.push(`待签收 ${U} 层`),ie>0&&D.push(`已交付 ${ie} 层`);const te=t.acceptanceFilter,me=te==="active"?c:te==="pending"?B:n,Ae=[["底图",f,p.length,"层"],["设备标记",F,b.length,"台"],["现场核验",w,b.length,"台"],["设备在线",v,b.length,"台"],["边缘同步",S,c.length,"层"],["全层自检",j,c.length,"层"],["签收交付",ie,p.length,"层"]],Be=c.flatMap(x=>(t.buildingDevicesByFloor.get(x.id)??[]).flatMap(_=>{const J=_.planPoint?!_.hardwareBinding||!_.physicalInstalled?"待绑定或复核":_.connectivity!=="online"?"待恢复连接":"":"待标记";return J?[{floor:x,device:_,problem:J}]:[]})),qe=c.find(x=>!Y.get(x.id)?.curDelivery)??c.find(x=>Y.get(x.id)?.curDelivery?.status==="frozen")??p[0],ae=()=>{if(!qe)return"";const x=i(qe.id),_=(Te,Pe)=>`<div class="dep-issue-line"><span>下一步 · ${i(s(qe.id))}</span><button class="pacom-btn pacom-btn--primary" ${Pe}>${i(Te)}</button></div>`,J=d.get(qe.id),fe=Y.get(qe.id)?.curDelivery;if(J.deviceLoadState!=="loaded")return J.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':_("重新读取设备",'data-refresh-dep="1"');if(fe?.status==="delivered")return"";if(fe)return _("查看交付快照",`data-open-snapshot="${i(fe.batch.id)}"`);if(!a)return"";if(!J.hasPlan||J.blockers.some(Te=>Te.includes("边界")||Te.includes("轮廓")))return _("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${x}"`);if(J.planAlert)return _("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${x}"`);const Fe=Be.find(Te=>Te.floor.id===qe.id);return Fe?_(`处理 ${Fe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${x}" data-matrix-device="${i(Fe.device.id)}"`):J.deviceCount?J.syncDirty?_("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${x}"`):!J.fttRecord&&t.canDiagnose?_("执行全层自检",`data-floor-ftt="${x}"`):J.readyForFormalFreeze?_("冻结本层基线",`data-open-freeze-floor="${x}"`):"":_("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${x}"`)},re=t.batchFttResult&&n.some(x=>x.id===t.batchFttResult?.floorId)&&!t.planChangeAlerts[t.batchFttResult.floorId]&&!t.edgeSyncByFloor[t.batchFttResult.floorId]?.dirty&&(t.batchFttResult.failed>0||t.floorFttRecords[t.batchFttResult.floorId])?t.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(n.map(x=>x.buildingId)).size} 栋楼宇 · ${n.length} 个楼层</span>${jo("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],t.progressView)}</div>
    ${t.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${p.length} 层 · 暂缓 ${u} 层 · ${X}</p>
    <div class="dep-progress-steps">${Ae.map(([x,_,J,fe])=>{const Fe=k>0&&x!=="底图",Te=Fe?g.length&&J&&x!=="签收交付"?`已读 ${_} / ${J} ${fe} · 部分楼层未读取`:"数据未读全":J?`${_} / ${J} ${fe}`:"不适用";return`<div><span>${x}</span><strong>${Te}</strong>${J&&!Fe?`<progress aria-label="${x}" value="${_}" max="${J}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${t.viewScope.level==="floor"?ae():""}
    ${Be.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Be.length} 台</span></h3>${Be.map(({floor:x,device:_,problem:J})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${i(x.id)}" data-matrix-device="${i(_.id)}"><strong>${i(_.name)}</strong><span>${i(s(x.id))} · ${J}</span>${je("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${re?`<div class="pacom-banner ${re.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${t.isDemoMode?"演示模拟回读":"FTT"} ｜ ${i(re.floorName)} ｜ ${re.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${re.passed}/${re.total} 台${re.failedNames.length?` ｜ 异常：${i(re.failedNames.join("、"))}`:t.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${je("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${D.length>0?`当前验收进展：${D.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",n.length],["active","已登记设备",c.length],["pending","待登记设备",B.length]].map(([x,_,J])=>{const fe=x==="all"||!k?J:g.length?`已读 ${J}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${te===x}" id="dep-accept-tab-${x}" aria-controls="dep-accept-floor-panel" data-acc-filter="${x}">${_} ${fe}</button>`}).join("")}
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
                  ${me.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${k&&te!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:me.map(x=>{const _=t.buildingDevicesByFloor.get(x.id)??[],J=e.zones.filter(ue=>ue.floorId===x.id),fe=d.get(x.id),Fe=_.some(ue=>ue.connectivity!=="online"&&!ka(ue)),Te=Fe?"device_list":"device_network",Pe=Y.get(x.id),H=Pe.curDelivery,se=t.buildingDeliveries.find(ue=>ue.floorId===x.id&&ue.status!=="draft"),Z=Pe.label,T=Pe.cls,V=o.deferredFloors&&!H;return`
                              <tr style="${fe.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${i(s(x.id))}</strong>
                                    <span class="pacom-row-sub">${x.areaSqm?`${x.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Pe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${i(Pe.currentVersionTag)}</div>`:se?`<div class="pacom-row-sub dep-nowrap">历史 ${i(se.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${i(x.id)}">
                                    <span class="pacom-dot ${fe.planAlert?"pacom-dot--warning":fe.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${fe.planAlert?"换图待核对":fe.hasPlan?`已传图 ｜ ${J.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${fe.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${fe.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${i(x.id)}">
                                        <span class="pacom-dot ${_.length>0&&fe.placedCount===_.length&&!fe.planAlert?"pacom-dot--online":_.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${_.length>0?`${fe.placedCount}/${_.length}`:a?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${fe.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${_.length?"":"disabled"} data-matrix-nav="${Te}" data-matrix-floor="${i(x.id)}" ${Fe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${_.length>0&&fe.onlineCount===_.length?"pacom-dot--online":_.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${_.length>0?`${fe.onlineCount}/${_.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${fe.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${_.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${i(x.id)}">
                                        <span class="pacom-dot ${_.length>0&&fe.boundVerifiedCount===_.length?"pacom-dot--online":_.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${_.length>0?`${fe.boundVerifiedCount}/${_.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${T}" title="${i(fe.blockers.join("；"))}">${Z}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${V?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${i(x.id)}" data-defer-next="${fe.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${fe.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!fe.deferred&&_.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${i(x.id)}" ${!a||!t.canDiagnose||fe.blockers.some(ue=>!ue.includes("FTT"))?`disabled title="${i(fe.blockers.filter(ue=>!ue.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${H?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${i(H.batch.id)}">查看交付</button>`:H?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${i(H.batch.id)}">${cn(t,H.batch).canSignOff&&o.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${i(x.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${fe.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Va("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${l.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':l.map(x=>{const _=s(x.floorId),J=cn(t,x),fe=t.deliverySnapshotMetaMap[x.id];return`
                          <tr style="${J.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${i(x.versionTag)}</div>

                            </td>
                            <td>${i(_)}</td>
                            <td><strong>${x.verifiedCount}</strong> / ${x.deviceCount} 台</td>
                            <td>
                              <div>${i(x.frozenBy)}${J.isRejected&&fe?.rejectedBy?` → ${i(fe.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${i(x.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${J.badgeCls}">${J.badgeLabel}</span><div class="pacom-row-sub">${J.actionLabel} · ${i(J.validityLabel)}</div>${x.status==="frozen"&&(J.missingEvidence||J.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${J.canSignOff&&o.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${i(x.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${i(x.id)}">${x.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ts(t,e){if(!(e instanceof HTMLElement)||!t.contains(e))return;const a=[...e.attributes].find(n=>n.name==="name"||n.name.startsWith("data-"))??[...e.attributes].find(n=>["id","aria-label","type"].includes(n.name));if(!a)return;const o=`${e.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:o,index:[...t.querySelectorAll(o)].indexOf(e)}}function Uo(t,e){const a=e&&t.querySelectorAll(e.selector)[e.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Nl(t){const e=new Map,a=()=>[...t.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],o=n=>n?.getAttribute("aria-label")??"";return function(){const s=a().filter(b=>b.open),l=s.at(-1),d=document.activeElement,p=Ts(l??t,d),u=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),f=d?.closest("[popover]")?.id,g=f?t.querySelector(`[popovertarget="${CSS.escape(f)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),k=Ts(t,g??null);return function(){if(!t.isConnected)return;const F=a(),v=F.at(-1),w=l&&!F.some(S=>o(S)===o(l)),c=w?e.get(o(l)):void 0;for(const S of s)F.some(j=>o(j)===o(S))||e.delete(o(S));v&&!s.some(S=>o(S)===o(v))&&e.set(o(v),k??p);for(const S of F)s.some(j=>o(j)===o(S))&&S.setAttribute("data-redrawn",""),S.showModal();if(v){if(w&&Uo(v,c)||o(v)===o(l)&&Uo(v,p))return;(v.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??v.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else w?Uo(t,c)||(t.querySelector("[data-open-new-proj]:not(:disabled)")??t.querySelector("[data-project-config-heading]")??t.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):u&&t.querySelector(`[role="tablist"][aria-label="${CSS.escape(u)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Ul(t,e){const a=[...e.querySelectorAll("dialog:modal")].at(-1);if(!a||t.key!=="Tab")return;const o=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(l=>l.tabIndex>=0&&!l.matches(":disabled")&&l.getClientRects().length&&getComputedStyle(l).visibility==="visible"),n=o[0],s=o.at(-1);(!a.contains(document.activeElement)||document.activeElement===(t.shiftKey?n:s))&&(t.preventDefault(),(t.shiftKey?s:n)?.focus())}function rn(t,e){return t==="roof"?{kind:t,level:kt.roofLevel,name:"RF"}:t==="below"?{kind:t,level:-e,name:`B${e}`}:{kind:t,level:e,name:`${e}F`}}function Bs(t){if(t==="RF")return rn("roof",kt.roofLevel);const e=/^(\d+)F$/.exec(t),a=/^B(\d+)$/.exec(t),o=e??a;if(!o)return null;const n=Number(o[1]),s=e?"above":"below";return!Number.isSafeInteger(n)||n<1||n>kt[s]?null:rn(s,n)}function $o(t){if(t.floorMode!=="whole"&&t.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const e=[];if(t.floorMode==="whole"){const a=t.above.trim(),o=t.below.trim();if(!/^\d+$/.test(a)||Number(a)>kt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${kt.above} 的整数；仅管理地下楼层时填 0。`};if(o&&(!/^\d+$/.test(o)||Number(o)>kt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${kt.below} 的整数，未填写表示无地下楼层。`};for(let n=1;n<=Number(a);n+=1)e.push(rn("above",n));for(let n=1;n<=Number(o);n+=1)e.push(rn("below",n));if(t.hasRoof&&e.push(rn("roof",kt.roofLevel)),!e.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=t.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const n=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(n.length>kt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${kt.total} 个楼层。`};const s=new Set;for(const l of n){const d=l.split("-"),p=Bs(d[0]??""),u=d.length===2?Bs(d[1]??""):null;if(!p||d.length>2||d.length===2&&(!u||p.kind!==u.kind||p.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${l}”不是有效楼层。支持 1F–${kt.above}F、B1–B${kt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const f=[];if(u){const g=Math.min(Math.abs(p.level),Math.abs(u.level)),k=Math.max(Math.abs(p.level),Math.abs(u.level));for(let b=g;b<=k;b+=1)f.push(rn(p.kind,b))}else f.push(p);for(const g of f){if(s.has(g.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${g.name} 重复，请删除重复项或重叠范围。`};s.add(g.name),e.push(g)}if(e.length>kt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${kt.total} 个楼层。`}}if(!e.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return e.sort((a,o)=>a.level-o.level),{ok:!0,floors:e,aboveFloors:Math.max(0,...e.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...e.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:e.some(a=>a.kind==="roof")}}function ha(t){return t?`<div class="dep-modal-error" role="alert">${i(t)}</div>`:""}function Vo(t,e,a,o){const n=t==="project",s=n?"项目封面图":"楼宇外观 / 白模图",l=n?"项目封面预览":"楼宇外观预览",d=n?e?"projCoverUpload":"newProjCover":e?"bldImgUpload":"newBldImg",p=e?n?"更换封面":"替换图片":a?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${t}" data-object-preview>
      ${a?`<img src="${i(a)}" alt="${l}" />`:je(n?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${s}${e?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${p}</span>
      <input name="${d}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${t}" aria-label="${p}，${s}" ${o?"":"disabled"} />
    </label>
  </div>`}function Vl(t=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${t?"checked":""} /><span></span></label>`}function Ps(t,e){const a=t==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${t}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${t}="${i(e)}" aria-describedby="dep-delete-reason-${t}" disabled>删除${a}</button></div>
  </section>`}function Di(t){if(!t.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const e=$o(t);return e.ok?`<span class="dep-field-label">将创建 ${e.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${i(e.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${i(e.error)}</span>`}const zs=new WeakSet;function Wl(t){if(!t.matches("[data-create-bld]")||zs.has(t))return;zs.add(t);const e=n=>t.querySelector(`[name="${n}"]`)?.value??"",a=()=>{const n=t.querySelector('[name="bFloorMode"]:checked')?.value,s=n==="whole"||n==="selected"?n:"",l=t.dataset.floorPlanReadonly==="true",d={floorMode:s,above:e("bAbove"),below:e("bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:e("bSelectedFloors")};t.querySelectorAll("[data-project-floor-panel]").forEach(g=>{const k=g.dataset.projectFloorPanel===s;g.hidden=!k,g.querySelectorAll("input").forEach(b=>{b.disabled=l||!k,b.required=k&&(b.name==="bAbove"||b.name==="bSelectedFloors"),b.removeAttribute("aria-invalid")})});const p=$o(d);if(!p.ok&&s){const g={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[p.field];t.querySelector(`[name="${g}"]`)?.setAttribute("aria-invalid","true")}const u=t.querySelector("[data-project-floor-preview]"),f=Di(d);u&&u.innerHTML!==f&&(u.innerHTML=f)},o=n=>{n.target instanceof HTMLInputElement&&n.target.matches("[data-project-floor-input]")&&a()};t.addEventListener("input",o),t.addEventListener("change",o),a()}function Hl(t){const{tree:e,canEdit:a,caps:o}=t,n=[];let s="";const l=e.projects.find(u=>u.id===t.activeProjectId)??e.projects[0]??null,d=e.buildings.find(u=>u.id===t.activeBuildingId)??(l?e.buildings.find(u=>u.projectId===l.id):null)??null;if(t.showNewProjectModal&&t.registration&&n.push(Dl(t.registration,t.organizationName??t.session.orgName??"")),t.showEditProjectModal&&l){const u=t.projFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${i(l.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${i(l.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Vo("project",!0,u?.imageUrl??l.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${i(u?.name??l.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">项目类型</span><select class="pacom-select" name="pType">${ta(si,u?.projectType??l.projectType??"","选择主要用途")}</select></label>
              <label class="dep-field"><span class="dep-field-label">省级地区</span><select class="pacom-select" name="pProvince">${ta(Object.keys(Na),u?.province??l.province??"","省级地区")}</select></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><select class="pacom-select" name="pCity" ${!a||!(u?.province??l.province)?"disabled":""}>${ta(Na[u?.province??l.province??""]??[],u?.city??l.city??"","城市")}</select></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${i(u?.address??l.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${i(u?u.lng:l.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${i(u?u.lat:l.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
            ${l.location?"":`<label class="dep-field" data-manual-crs hidden><span class="dep-field-label">手工坐标来源</span><select class="pacom-select" name="pCrs">${ta(["CGCS2000","WGS84","GCJ02"],u?.crs??"","选择原始坐标系")}</select></label>`}
            ${Vl(u?.confirmed)}
            <label class="dep-field"><span class="dep-field-label">项目时区</span><select name="pTimezone" class="pacom-select">${ta(ii,u?.timezone??l.timezone,void 0,as)}</select></label>
            <label class="dep-field"><span class="dep-field-label">项目说明</span><textarea class="pacom-input dep-edit-description" name="pDescription" rows="3">${i(u?.description??l.description??"")}</textarea></label>
            ${Ps("proj",l.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewBuildingModal&&l){const u=t.bldFormDraft,f={floorMode:u?.floorMode??"",above:u?.above??"",below:u?.below??"",hasRoof:u?.hasRoof??!1,selectedFloors:u?.selectedFloors??""},g=a&&o.createBuilding,k=g?"":"disabled",b=g&&f.floorMode==="whole"?"":"disabled",F=g&&f.floorMode==="selected"?"":"disabled";n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${i(l.id)}" data-floor-plan-readonly="${!g}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${i(l.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Vo("building",!1,u?.imageUrl,g)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" placeholder="如：G栋" value="${i(u?.name??"")}" required ${k} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积（m²，选填）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${i(u?.area??"")}" ${k} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${f.floorMode==="whole"?"checked":""} required ${k} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${f.floorMode==="selected"?"checked":""} required ${k} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${f.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${kt.above}" step="1" placeholder="填写实际层数" value="${i(f.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${f.floorMode==="whole"?"required":""} ${b} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${kt.below}" step="1" placeholder="留空表示无地下楼层" value="${i(f.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${b} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${f.hasRoof?"checked":""} ${b} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${f.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${i(f.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${f.floorMode==="selected"?"required":""} ${F} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Di(f)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${i(u?.stdFloorArea??"")}" ${k} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const p=t.editingBuildingId?e.buildings.find(u=>u.id===t.editingBuildingId)??null:null;if(p){const u=t.bldFormDraft,f=t.sortedBuildingFloors(p.id),g=p.managedFloorMode==="selected",k=Eo(p,f);n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${i(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${i(p.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Vo("building",!0,u?.imageUrl??p.imageUrl,a&&o.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${i(u?.name??p.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${i(u?.area??p.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${g?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${kt.above}" value="${i(u?.above??p.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${kt.below}" value="${i(u?.below??p.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${g?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${u?.hasRoof??p.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${k.length>0?`<span class="pacom-row-sub">已建 ${f.length} 个楼层，待补齐 ${k.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${f.length} 个楼层</span>`}
            </div>
            ${Ps("building",p.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewFloorModal&&d){const u=t.floorFormDraft;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${i(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${i(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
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
      </dialog>`)}if(t.showBatchModal&&d){const u=t.sortedBuildingFloors(d.id),{counts:f,duplicates:g,missing:k,ready:b}=ki(t.pendingBatchUploads,u),F=f.size,v=g.size>0,w=Array.from(f.keys()).filter(c=>!!u.find(S=>S.id===c)?.plan).length;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${i(t.tree.projects.find(c=>c.id===d.projectId)?.name??"")} / ${i(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${i(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${t.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!o.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!o.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${i(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${t.batchBusy||!a||!o.spatial?"disabled":""} />
              </label>
            </div>
            ${v?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${g.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:w>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${w} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${t.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${F} 层 · 待选 ${k} 张 · 重复 ${g.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${t.pendingBatchUploads.map(c=>{const S=!!(c.matchedFloorId&&g.has(c.matchedFloorId)),j=c.matchedFloorId?!!u.find(B=>B.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${S?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${i(c.file.name)}">${i(c.file.name)}</div>
                              ${S?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':j?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${i(c.id)}" style="width:104px; flex:none;" ${t.batchBusy?"disabled":""} data-batch-override-floor="${i(c.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${u.map(B=>`<option value="${i(B.id)}" ${c.matchedFloorId===B.id?"selected":""}>${i(B.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!b||t.batchBusy||!a||!o.spatial?"disabled":""}>确认导入（${F} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(t.copyZoneSourceFloorId&&d){const u=e.floors.find(g=>g.id===t.copyZoneSourceFloorId),f=t.sortedBuildingFloors(d.id).filter(g=>g.id!==t.copyZoneSourceFloorId);u&&f.length>0&&n.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${i(u.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ha(t.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${t.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${f.map(g=>{const k=t.copyTargetFloorIds.has(g.id),b=e.zones.filter(F=>F.floorId===g.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${k?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${i(g.id)}" data-copy-target-floor="${i(g.id)}" ${k?"checked":""} style="margin:0;" />
                        <span>${i(g.name)}${b>0?` (${b}区)`:""}</span>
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
        </dialog>`)}if(t.showNewDevModal){const u=e.zones.filter(f=>f.floorId===t.activeFloorId);n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Xo.map(f=>`<option value="${f.key}">${f.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${u.map(f=>`<option value="${i(f.id)}">${i(f.name)}</option>`).join("")}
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
      </dialog>`)}if(t.groupModal){const u=t.groupModal.mode==="edit"&&t.groupModal.groupId?t.groups.find(S=>S.id===t.groupModal.groupId)??null:null,f=t.groupModal.track,g=ts[f],k=g.includes(t.groupModal.draftType)?t.groupModal.draftType:g[0],b=new Set(t.groupModal.draftMemberIds),F=f==="mesh_auto"?t.floorDevices.filter(S=>S.category==="gateway"):[],v=new Set(F.map(S=>S.id));f==="mesh_auto"&&v.forEach(S=>b.add(S));const w=f==="mesh_auto"?t.floorDevices.filter(S=>ka(S)&&S.category!=="gateway"):t.floorDevices,c=f==="mesh_auto"&&k.includes("灯")&&!w.some(S=>S.category==="lighting"&&b.has(S.id));n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${i(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${i(t.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${f==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${f==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${g.map(S=>`<option value="${S}" ${k===S?"selected":""}>${S}</option>`).join("")}
                </select>
              </label>
            </div>
            ${f==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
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
                  ${Va("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${f==="mesh_auto"&&w.some(S=>S.category==="lighting"||S.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${w.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':w.map(S=>{const j=b.has(S.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${i(S.id)}" ${j?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${i(S.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Mn[S.category]}</span>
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
      </dialog>`)}if(t.connModal){const u=t.connModal.mode==="edit"&&t.connModal.connectionId?t.connections.find(c=>c.id===t.connModal.connectionId)??null:null,f=t.connFormDraft,g=u?.projectId??f?.projectId??"",k=e.buildings.filter(c=>c.projectId===g),b=f?.buildingId??u?.buildingId??"",F=b?t.sortedBuildingFloors(b):[],v=f?.floorId??u?.floorId??"",w=f?.protocol??u?.protocol??"bacnet_ip";n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${i(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${u||t.viewScope.level!=="all-projects"?`<strong>${i(e.projects.find(c=>c.id===g)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${e.projects.map(c=>`<option value="${i(c.id)}" ${c.id===g?"selected":""}>${i(c.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${i(f?.name??u?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${k.map(c=>`<option value="${i(c.id)}" ${b===c.id?"selected":""}>${i(c.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${b?"":"disabled"}>
                  <option value="">${b?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${F.map(c=>`<option value="${i(c.id)}" ${v===c.id?"selected":""}>${i(c.name)}</option>`).join("")}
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
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${i(f?.endpoint??u?.endpoint??"")}" required />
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
      </dialog>`)}if(t.showFreezeModal){const f=e.floors.find(S=>S.id===t.freezeTargetFloorId&&t.session.scope.allowedFloorIds.includes(S.id))?.id??"",g=e.floors.find(S=>S.id===f),k=f?pn(t,f):null,b=f&&!k?.deferred?ns(t,f):null,F=!k||k.deviceCount===0,v=!!k?.deferred,w=!!b,c=!!k?.readyForFormalFreeze&&!w;n.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${i(f)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Va("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${i(Ea(e,f,!0))}</strong></div>
            ${v?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${i(g?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:F?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:w&&b?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${b.status==="delivered"?`当前基线已完成签收交付（${i(b.batch.versionTag)}）`:`当前基线已正式冻结待签收（${i(b.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${b.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:c?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${i(g?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${k.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${i(k.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${F||v||w?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${w&&b?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${i(b.batch.id)}">${b.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!F&&!v&&!c&&o.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${i(f)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!a||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(t.snapshotDetailModal){const{batch:u,meta:f}=t.snapshotDetailModal,g=cn(t,u,f),k=f.snapshotSource==="legacy_missing";s=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${i(u.versionTag)}</span>
              <span class="pacom-badge ${g.badgeCls}">${g.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${ha(t.modalError)}
            <p class="pacom-row-sub">${i(g.actionLabel)} · ${i(g.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${i(f.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${i(f.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${f.planVersion>0?`v${f.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${f.edgeSyncVersion?`v${f.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${u.verifiedCount} / ${u.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${i(u.frozenBy)} ｜ 时间：${i(u.frozenAt.replace("T"," ").slice(0,19))}${f.fttPassedAt?` ｜ 自检凭证：${i(f.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${f.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':f.devices.map(b=>{const F=Tn(b.connectivity,b.bound),v=b.placed&&b.planX!==void 0&&b.planY!==void 0?`${Math.round(b.planX*100)}% / ${Math.round(b.planY*100)}%`:b.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${i(b.name)}</strong>
                                          <div class="pacom-row-sub">${i(b.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${v}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${b.bound?`${i((b.protocol??"").toUpperCase())} ${i(b.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${i(b.gatewayName??"—")}${b.portOrChannel?` ｜ ${i(b.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${i(b.paramsSummary??"未记录参数")}</span><div>${b.diagnostic?`${b.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${i(b.diagnostic.recordedAt)} · ${i(b.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${b.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${b.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${F.cls}" style="margin-left:4px;">${F.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${u.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${i(f.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${f.signedOffAt?`签收时间：${i(f.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${i(f.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:g.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:g.missingEvidence?k?`<div class="pacom-row-sub">当前记录核验进度 ${u.verifiedCount}/${u.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${u.verifiedCount}/${u.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:g.canSignOff&&o.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:g.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${f.rejectedBy?`（退回人：${i(f.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${f.rejectedAt?`时间：${i(f.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${i(f.rejectReason??u.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:'<span class="pacom-row-sub">阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。</span>'}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${i(u.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(t.planSwapReviewFloorId){const u=e.floors.find(F=>F.id===t.planSwapReviewFloorId),f=t.planChangeAlerts[t.planSwapReviewFloorId],k=(t.planSwapReviewFloorId===t.activeFloorId?t.floorDevices:t.buildingDevicesByFloor.get(t.planSwapReviewFloorId)??[]).filter(F=>!!F.planPoint),b=t.lightMarkers.filter(F=>F.floorId===t.planSwapReviewFloorId);if(u&&f){const F=sa(u),v=a&&t.session.scope.allowedFloorIds.includes(u.id)&&!t.session.scope.allowedZoneIds?.length,w=F?"先回到该层配置，复核管理边界后再确认点位。":v?"":"确认全层点位需要该楼层的完整部署权限。",c=[...k.map(S=>({name:S.name,point:S.planPoint})),...b.map(S=>({name:S.label,point:S}))];n.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${i(u.name)} ｜ v${f.previousVersion} → v${f.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${k.length} 台 ｜ 关联回路灯点 ${b.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${c.length?c.map(({name:S,point:j})=>`<div class="dep-check-item">
                  <span>${i(S)}</span>
                  <span class="pacom-row-sub">${Math.round(j.x*100)}%, ${Math.round(j.y*100)}%</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${je("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${i(t.lightboxPlan.imageUrl)}" alt="${i(t.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:n.join(""),evidenceDock:s}}function Ns(t,e,a,o,n,s,l){const d=a.buildings.filter(c=>t==="project"?c.projectId===e:c.id===e),p=new Set(d.map(c=>c.id)),u=t==="project"?e:d[0]?.projectId,f=a.floors.filter(c=>p.has(c.buildingId)),g=n&&o.canEditDeployment&&u!==void 0&&a.projects.some(c=>c.id===u)&&o.allowedProjectIds.includes(u)&&d.every(c=>o.allowedBuildingIds.includes(c.id))&&f.every(c=>o.allowedFloorIds.includes(c.id))&&!o.allowedZoneIds?.length,k=new Map;for(const c of f){const S=s.get(c.id);g&&S&&l[c.id]?.state==="loaded"&&S.every(j=>j.floorId===c.id)&&k.set(c.id,S)}const b=new Map;let F=!1;function v(){if(!g)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!F&&b.size)return{state:"retry",reason:[...b.values()].some(j=>j==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(k.size!==f.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const c=ni([...k.values()].flat());return{state:c?"blocked":"ready",reason:c}}async function w(c,S){if(F||!g)return;const j=f.filter(B=>!k.has(B.id));F=!0;try{for(let B=0;B<j.length&&S();B+=4)await Promise.all(j.slice(B,B+4).map(async Q=>{try{const X=await c(Q.id);if(X.some(Y=>Y.floorId!==Q.id))throw new Error("设备清单与楼层不符");k.set(Q.id,X),b.delete(Q.id)}catch(X){b.set(Q.id,oa(X).status)}}))}finally{F=!1}}return{kind:t,id:e,status:v,readMissing:w}}function Zl(){let t=null,e=null;function a(){t&&(t.hasAttribute("data-dep-info")&&t.setAttribute("aria-expanded","false"),t.removeAttribute("aria-describedby"),t=null),e&&(e.remove(),e=null)}function o(p,u){const f=p.getBoundingClientRect(),g=u.getBoundingClientRect(),k=16,b=8;let F=f.left+f.width/2-g.width/2;F=Math.max(k,Math.min(window.innerWidth-g.width-k,F));let v=f.bottom+b;v+g.height+k>window.innerHeight&&(v=f.top-g.height-b),v=Math.max(k,Math.min(window.innerHeight-g.height-k,v)),p.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&f.right+b+g.width<=window.innerWidth-k&&(F=f.right+b,v=Math.max(k,Math.min(window.innerHeight-g.height-k,f.top+(f.height-g.height)/2))),u.style.left=`${Math.round(F)}px`,u.style.top=`${Math.round(v)}px`}function n(p){const u=p.hasAttribute("data-dep-hint"),f=(p.dataset.depHint??p.dataset.depInfo)?.trim();if(!f)return;if(t===p){u||a();return}a(),t=p,u||p.setAttribute("aria-expanded","true");const g=document.createElement("div");g.className="pacom-info-popover",u&&(g.dataset.passive=""),g.setAttribute("role","tooltip"),g.textContent=f,g.id="dep-active-info",p.setAttribute("aria-describedby",g.id),(p.closest("dialog:modal")??document.body).appendChild(g),e=g,o(p,g)}const s=p=>{const u=p.target;e&&(e.contains(u)||t?.contains(u))||a()},l=p=>{p.key==="Escape"&&e&&(p.preventDefault(),p.stopImmediatePropagation(),t?.hasAttribute("data-dep-info")&&t.focus({preventScroll:!0}),a())},d=()=>{t&&e&&(document.body.contains(t)?o(t,e):a())};return document.addEventListener("click",s),document.addEventListener("keydown",l),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),{bind(p){t&&!document.body.contains(t)&&a(),p.querySelectorAll("[data-dep-hint]").forEach(u=>{u.addEventListener("pointerenter",f=>{f.pointerType!=="touch"&&n(u)}),u.addEventListener("focus",()=>{u.matches(":focus-visible")&&n(u)}),u.addEventListener("pointerleave",()=>{t===u&&!u.matches(":focus-visible")&&a()}),u.addEventListener("blur",()=>{t===u&&a()})}),p.querySelectorAll("[data-dep-info]").forEach(u=>{u.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),n(u)})})},close:a,destroy(){a(),document.removeEventListener("click",s),document.removeEventListener("keydown",l),window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0)}}}function dn(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Ai(t,e,a){const o=i(t);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${o}" data-object-actions="${o}" aria-label="${i(e)}的更多操作">${je("more-horizontal",16)}</button>
    <div popover="auto" id="${o}" class="dep-action-popover" role="group" aria-label="${i(e)}的操作">${a}</div>`}function Li(t,e=!1){if(!t.drawerOpen||t.activeNav!=="device_marking"&&t.activeNav!=="device_list")return"";const a=t.floorDevices.find(w=>w.id===t.selectedId)??null;if(!a)return"";const{canEdit:o,caps:n}=t,s=t.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:yi(t.activeFloorId)},l=t.lightMarkers.filter(w=>w.deviceId===a.id),d=t.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},p=Tn(a.connectivity,!!a.hardwareBinding),u=dn(o,n.lightMarkers,"待后端回路灯点接口对接"),f=dn(o,n.meshRoles,"待后端蓝牙 Mesh 接口对接"),g=dn(o,n.deviceParams,"待后端自治参数下发接口对接"),k=dn(o,n.manageDevice,"待后端设备管理接口对接"),b=t.tree.zones.filter(w=>w.floorId===t.activeFloorId),F=t.floorDevices.filter(w=>w.category==="gateway"),v=t.bindingDraft&&t.bindingDraft.deviceId===a.id?t.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:F[0]?.id??""),protocol:a.hardwareBinding?.protocol??es[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${e?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${i(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${i(t.getZoneLabel(a.logicalZoneId))} ｜ ${i(Mn[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${k}>${t.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${je("x",16)}</button>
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
                ${b.map(w=>`<option value="${i(w.id)}" ${a.logicalZoneId===w.id?"selected":""}>${i(w.name)}</option>`).join("")}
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
                  <span class="dep-drawer-section-title">回路可视化灯点（${l.length}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${i(a.id)}" ${u}>+ 添加灯点</button>
                </div>
                ${l.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':l.map(w=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${i(w.channel)}</strong> ｜ ${i(w.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${i(w.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${ka(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Va("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${i(s.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${s.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${i(a.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${s.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${i(a.id)}" ${f}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${o?"":"disabled"}>
                    ${F.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${F.map(w=>`<option value="${i(w.id)}" ${v.gatewayId===w.id?"selected":""}>${i(w.name)}${w.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${i(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${o?"":"disabled"}>
                  ${es.map(w=>`<option value="${w}" ${v.protocol===w?"selected":""}>${w.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${i(v.networkAddress)}" ${o?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${i(v.portOrChannel)}" ${o?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${v.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${i(v.modbusUnitId)}" ${o?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${v.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${o?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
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
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${d.coolMinC??22}" ${g} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${d.heatMaxC??26}" ${g} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${d.unoccupiedDelayMin??20}" ${g} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${d.minCycleMin??5}" ${g} /></label>
                </div>`:a.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${d.heartbeatSec??30}" ${g} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${d.offlineHoldMin??120}" ${g} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${d.cacheFlushSec??60}" ${g} /></label>
                  </div>`:a.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${d.pollSec??15}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${d.ctRatio??1}" ${g} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${d.demandWindowMin??15}" ${g} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${d.offDelayMin}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${d.restoreMin}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${d.luxOn}" ${g} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${d.luxOff}" ${g} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${g}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function Gl(t){const{tree:e,canEdit:a,caps:o}=t;if(e.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Wa(a,o.spatial,"map-pin")}</div>
        </main>
      </div>`;const n=t.activeBuildingId?t.sortedBuildingFloors(t.activeBuildingId):[],s=n.find(c=>c.id===t.activeFloorId)??n[0],l=t.floorDevices,d=e.zones.filter(c=>c.floorId===t.activeFloorId),p=t.drawerOpen?l.find(c=>c.id===t.selectedId)??null:null,u=t.canvasSearch.trim().toLowerCase(),f=l.filter(c=>!(t.deviceFilter==="unverified"&&c.physicalInstalled||t.deviceFilter==="unplaced"&&c.planPoint||u&&!`${c.name} ${t.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(u))),g=l.filter(c=>!c.planPoint).length,k=t.planChangeAlerts[t.activeFloorId]??null,b=l.find(c=>c.category==="lighting")??null,F=t.canvasBrush==="light_marker"&&p?.category==="lighting"&&a&&o.lightMarkers,v=!!s?.plan,w=dn(a,o.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${v?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${t.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${je("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${je("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${i(t.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${t.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${l.length}${g>0?` ｜ 未标记 ${g}`:""}</button>
              </div>

              ${t.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${i(s?.name??"当前楼层")} 设备池（${f.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${je("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="all"}" data-dev-filter="all">全部 ${l.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${l.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${l.filter(c=>!c.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${f.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':f.map(c=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${je("x",12)}</button>
               </div>`:""}

        ${t.placingMode&&p?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${i(p.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:F?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${i(p.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:t.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${b?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${i(b.id)}">选中 ${i(_s(b))}</button>`:""}
                   </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${k.currentVersion}，请核对本层 ${l.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${i(t.activeFloorId)}">核对受影响点位</button>
                     </div>`:t.canvasBrush==="zone"&&s?.plan&&!d.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${i(s.id)}">前往楼层配置</button></div>`:s?.plan&&l.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${t.placingMode||F?"crosshair":"grab"};">
          ${s?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${t.panX}px, ${t.panY}px) scale(${t.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${i(s.plan.imageUrl)}" alt="${i(s.name)} 平面底图" />
                  ${ri(s,d,{labels:t.canvasBrush==="zone"})}
                  ${l.filter(c=>c.planPoint).map(c=>{const S=a&&t.canvasBrush==="device"&&!t.placingMode,j=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===t.selectedId&&t.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${S?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${i(c.id)}" ${S?`data-drag-pin="${i(c.id)}"`:""}
                          title="${i(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${S?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${j}"></span>
                          <span>${i(_s(c))}</span>
                        </button>`}).join("")}
                  ${t.canvasBrush==="light_marker"?t.lightMarkers.filter(c=>l.some(S=>S.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${i(c.label)}（${i(c.channel)}）">
                              ${je("sparkles",12)}<span>${i(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${i(t.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${je("upload",20)}</div>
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

        ${xi(n,t.activeFloorId,"scrubber-floor")}

        ${v?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${je("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(t.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${je("plus",16)}</button>
            </div>`:""}
      </main>
      ${Li(t,!1)}
    </div>
  `}function Kl(t){if(t.tree.projects.length===0)return Wa(t.canEdit,t.caps.spatial,"list");const e=t.viewScope.level!=="floor",a=t.floorDevices,o=Ei(t),n=a.filter(v=>v.connectivity==="online").length,s=a.filter(v=>v.connectivity==="offline").length,l=a.filter(Ii).length,d=!!(t.listSearch.trim()||t.listStatusFilter!=="all"||t.listCategoryFilter!=="all"),p=t.floorDeviceLoadState??{},u=e?Object.entries(p).filter(([,v])=>v.state!=="loaded"):t.activeFloorId&&p[t.activeFloorId]&&p[t.activeFloorId].state!=="loaded"?[[t.activeFloorId,p[t.activeFloorId]]]:[],f=u.length>0,g=v=>f?"":`（${v}）`,k=e?Object.values(p).filter(v=>v.state==="loaded").length:f?0:1,b=f&&u.every(([,v])=>v.state==="forbidden"),F=f?k===0?b?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${o.length} 台 · 已读取 ${a.length} 台（已读 ${k} 层，另有 ${u.length} 个楼层读取失败或无权查看）`:`筛选结果 ${o.length} 台 · 当前范围 ${a.length} 台（${n} 在线、${s} 离线${l?`、${l} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${t.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${jo("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],t.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${i(t.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${t.listStatusFilter==="all"?"selected":""}>全部状态${g(a.length)}</option>
              <option value="online" ${t.listStatusFilter==="online"?"selected":""}>仅看在线${g(n)}</option>
              <option value="offline" ${t.listStatusFilter==="offline"?"selected":""}>仅看离线${g(s)}</option>
              ${l>0||t.listStatusFilter==="waiting"?`<option value="waiting" ${t.listStatusFilter==="waiting"?"selected":""}>待入网${g(l)}</option>`:""}
              <option value="unverified" ${t.listStatusFilter==="unverified"?"selected":""}>待物理复核${g(a.filter(v=>!v.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${t.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Mn).map(v=>`<option value="${v}" ${t.listCategoryFilter===v?"selected":""}>${Mn[v]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${je("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${i(F)}</span>
        </div>

        ${t.inventoryView==="topology"?Fi(t,o):`<div class="pacom-table-card">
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
                ${o.length===0?a.length===0?f?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${b?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${i(u.map(([,v])=>v.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${e?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!e&&t.canEdit&&t.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:o.map(v=>`
                          <tr style="${e?"":"cursor:pointer;"} ${v.id===t.selectedId&&t.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${e?"":`data-open-dev-drawer="${i(v.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${i(v.name)}</div>
                              <div class="pacom-row-sub">${e?i(Ea(t.tree,v.floorId,t.viewScope.level==="all-projects"))+" · ":""}${i(t.getZoneLabel(v.logicalZoneId))} ｜ ${i(Mn[v.category])} ｜ v${v.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${v.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${v.hardwareBinding?v.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${v.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${v.physicalInstalled?"已复核":"待复核"}</span>
                                ${v.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${v.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${v.planPoint?`${Math.round(v.planPoint.x*100)}%, ${Math.round(v.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${v.hardwareBinding?`<strong>${i(v.hardwareBinding.protocol.toUpperCase())} · ${i(v.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${i(v.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${v.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${v.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const w=Tn(v.connectivity,!!v.hardwareBinding);return`<span class="pacom-badge ${w.cls}">${w.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${e?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${i(v.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${i(v.id)}">查看绑定</button>
                                ${Ai("dep-device-"+v.id,v.name,`
                                ${v.hardwareBinding&&!v.physicalInstalled&&t.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${i(v.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${i(v.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${i(v.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${i(v.id)}" ${t.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Li(t,!0)}
    </div>
  `}function Yl(t){if(t.tree.projects.length===0)return Wa(t.canEdit,t.caps.spatial,"folder-kanban");const e=dn(t.canEdit,t.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(t.floorDevices.map(f=>[f.id,f])),o=t.groupSearch.trim().toLowerCase(),n=t.groups.filter(f=>[f.name,...f.deviceIds.map(g=>a.get(g)?.name??"")].some(g=>g.toLowerCase().includes(o))),s=n.filter(f=>f.track==="mesh_auto"),l=n.filter(f=>f.track==="cloud_biz"),d=n.find(f=>f.id===t.selectedGroupId)??n[0],p=f=>{const g=f.map(k=>a.get(k)?.name??k).slice(0,3);return g.length===0?"暂未编排成员设备":`${g.join("、")}${f.length>3?` 等 ${f.length} 台`:""}`},u=f=>{const g=f.deviceIds.map(b=>a.get(b)),k=f.track==="mesh_auto"&&f.groupType.includes("灯")&&!g.some(b=>b?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${f.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${i(f.id)}" aria-expanded="${f.id===d?.id}">${i(f.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${i(f.groupType)}</span>
          ${k?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${f.deviceIds.length} 台成员 · ${g.filter(b=>!b||b.connectivity!=="online").length} 台待检查 ｜ ${i(p(f.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${i(f.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Ai("dep-group-"+f.id,f.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${i(f.id)}" ${e}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${i(f.id)}" ${e}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${i(t.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${s.length}）</span>
            ${Va("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${s.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:s.map(u).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${l.length}）</span>
            ${Va("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${o?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:l.map(u).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${i(d.name)} · 成员</h3>${d.deviceIds.map(f=>{const g=a.get(f);return g?`<div class="pacom-setting-row"><span>${i(g.name)} <small>${i(Tn(g.connectivity,!!g.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${i(f)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Jl(t){if(t.tree.projects.length===0)return Wa(t.canEdit,t.caps.spatial,"waypoints");const e=t.floorDevices,a=e.filter(n=>n.category==="gateway"),o=e.filter(n=>n.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding).length}</b></span><span>无线末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding&&ka(n)).length}</b> · 有线末端 <b>${e.filter(n=>n.category!=="gateway"&&n.hardwareBinding&&!ka(n)).length}</b></span><span>在线 <b>${o.length} / ${e.length}</b></span><span>基线 ${t.edgeSync.version>0?`v${t.edgeSync.version}`:"待建立"} · ${t.edgeSync.dirty||!t.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${i(t.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${jo("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],t.topoMode)}
    ${t.meshFindings.length?`<div class="dep-section-card">${t.meshFindings.map(n=>`<p>${i(n.title)} ${n.deviceId?`<button class="pacom-btn" data-topo-jump="${i(n.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${t.topoMode==="mesh"?Fi(t):`<div class="dep-binding-graph">${t.groups.map(n=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${i(n.name)}<small>${i(n.groupType)}</small></strong><ul class="dep-graph-targets">${n.deviceIds.map(s=>{const l=e.find(d=>d.id===s);return l?`<li><button class="dep-graph-node" data-topo-jump="${i(s)}">${i(l.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Pa(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Ql(t,e,a){const{tree:o,canEdit:n,caps:s}=t;if(o.projects.length===0)return Wa(n,s.spatial,"layers");const l=o.projects.find(p=>p.id===t.activeProjectId)??o.projects[0],d=o.buildings.filter(p=>p.projectId===l.id);if(t.projectDrill==="building"||t.projectDrill==="floor"){const p=d.find(u=>u.id===t.activeBuildingId)??d[0]??null;if(!p)return Us(t,l,d);if(t.projectDrill==="floor"){const u=t.sortedBuildingFloors(p.id),f=u.find(g=>g.id===t.activeFloorId)??u[0]??null;if(f)return er(t,l,p,u,f,e,a)}return Xl(t,l,d,p)}return Us(t,l,d)}function _i(t,e){return t.managedFloorMode==="selected"?e.length?`指定楼层 · ${e.length>6?`${e.length} 个已建楼层`:e.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":t.managedFloorMode?`整栋 · 地上 ${t.aboveFloors} 层${t.belowFloors>0?` · 地下 ${t.belowFloors} 层`:""}${t.hasRoof?" · 含 RF":""}`:`已建 ${e.length} 个楼层 · 管理范围待确认`}function qi(t,e,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${i(t)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${i(e)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${i(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${i(e)}</span>`}
  </nav>`}function Us(t,e,a){const{canEdit:o,caps:n}=t,s=Pa(o,n.spatial,"待后端空间建档接口对接");Pa(o,n.createBuilding,"暂不支持创建楼宇与楼层");const l=a.flatMap(F=>t.sortedBuildingFloors(F.id)),d=Tl(e),p=Rl(e),u=l.filter(F=>!!F.plan).length,g=[[...new Set([e.province,e.city].filter(Boolean))].join(""),e.address].filter(Boolean).join(" · "),k=!o||!n.createBuilding,b=e.description?.trim();return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${i(e.imageUrl)}" alt="" />`:je("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${i(e.name)}</strong>
            ${g||e.projectType?`<span class="pacom-row-sub">${i([e.projectType,g].filter(Boolean).join(" · "))}</span>`:""}
            <span class="pacom-row-sub">${a.length} 栋${o?"":"可见"}楼宇${l.length?` · ${l.length} 个已建楼层`:""}${e.location?.confirmed?" · 已确认项目落点":""}${l.length?` · 底图 ${u}/${l.length}`:""}</span>
            <details class="dep-project-record"><summary>项目资料</summary>
              ${b?`<p class="dep-project-description">${i(b)}</p>`:""}
              <p>项目时区　${i(as(e.timezone||"Asia/Shanghai"))}</p>
              ${!a.length&&p?`<p>项目落点　${i(p)}</p>`:""}</details>
          </div>
        </div>
        ${o?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${s}>编辑项目</button>`:""}
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${je("building-2",20)}</span>
            <h3>${k?"暂无可访问的楼宇":"尚无楼宇"}</h3>
            <p>${k?"请联系机构管理员核对楼宇访问范围。":"添加项目中的第一栋楼宇。"}</p>
            ${k?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${je("plus",16)} 添加楼宇</button>`}
          </section>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${Ci()}</div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${i(e.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${je("building-2",16)} ${i(e.name)}</div><ul class="dep-spatial-children">
              ${a.map(F=>{const v=t.sortedBuildingFloors(F.id),w=v.filter(S=>!!S.plan).length,c=F.managedFloorMode==="whole"?Eo(F,v):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${i(F.id)}" aria-label="进入 ${i(F.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${F.imageUrl?`<img src="${i(F.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${je("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${i(F.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${i(_i(F,v))}</span>
                        <span class="pacom-row-sub">${v.length?`底图 ${w}/${v.length}${w===v.length?" · 已齐全":` · 待上传 ${v.length-w} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${je("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${c.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${i(F.id)}" ${s}>补齐 ${c.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${i(F.id)}" ${s}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div><footer>${d?`<a class="pacom-btn" href="${i(d)}" target="_blank" rel="noopener noreferrer">查看项目地图 ${je("map-pin",14)}</a>`:p?`<span class="pacom-row-sub" data-project-coords="${i(p)}">${je("map-pin",14)} 坐标：${i(p)}</span>`:'<span class="pacom-row-sub">待补充项目位置</span>'}</footer></section>`}
    </section>
  `}function Xl(t,e,a,o){const{canEdit:n,caps:s}=t,l=Pa(n,s.spatial,"待后端空间建档接口对接"),d=t.sortedBuildingFloors(o.id),p=d.filter(c=>!c.plan),u=p.length,f=u===1?p[0]:null,g=d.filter(c=>t.tree.zones.filter(S=>S.floorId===c.id).length===0).length,k=o.managedFloorMode==="whole"?Eo(o,d):[],b=d.filter(c=>!c.areaSqm),F=b.filter(c=>c.kind==="above"?!0:c.kind==="below"?t.batchAreaIncludeBelow:c.kind==="roof"?t.batchAreaIncludeRoof:!1),v=t.floorListSearch.trim().toLowerCase(),w=d.filter(c=>{if(t.floorListFilter==="missing_plan"&&c.plan||t.floorListFilter==="missing_zone"&&t.tree.zones.filter(S=>S.floorId===c.id).length>0)return!1;if(v){const S=t.tree.zones.filter(j=>j.floorId===c.id).map(j=>j.name).join(" ");if(!`${c.name} ${S}`.toLowerCase().includes(v))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${qi(e.name,o.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(c=>`<option value="${i(c.id)}" ${c.id===o.id?"selected":""}>${i(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${i(_i(o,d))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${t.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${je("more-horizontal",16)}
          </button>
          ${t.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${i(o.id)}" ${l}>楼宇参数</button>
                   ${b.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${i(o.id)}" ${l}>批量填面积</button>`:""}
                   ${d.length>0&&k.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${i(o.id)}" ${l}>补齐缺失 ${k.length} 层</button>`:""}
                   ${d.length>0&&u===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${d.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${i(f.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${i(f.id)}" accept="image/*" data-upload-floor="${i(f.id)}" ${l} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${d.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${je("layers",20)}</div>
          <strong class="dep-empty-title">${i(o.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${d.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${u}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${g}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${i(t.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${t.batchAreaOpen?`<form data-apply-batch-area="${i(o.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                ${w.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':w.map(c=>{const S=t.tree.zones.filter(j=>j.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${i(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${i(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${i(c.managementBoundary.areaName)}</span>${sa(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${i(o.name)} ${i(c.name)} 平面底图" data-lb-src="${i(c.plan.imageUrl)}" title="查看大图"><img src="${i(c.plan.imageUrl)}" alt="${i(c.name)}" /></button>
                                         <span class="pacom-badge ${t.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${t.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${i(c.id)}" accept="image/*" data-upload-floor="${i(c.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${S.length>0?`<span>${S.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${i(S.slice(0,2).map(j=>j.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${S.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${w.length} / ${d.length} 层 ｜ 已传底图 ${d.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function er(t,e,a,o,n,s,l){const{canEdit:d,caps:p}=t,u=Pa(d,p.spatial,"待后端空间建档接口对接"),f=Pa(d,p.floorDocs,"待后端工程资料接口对接"),g=t.tree.zones.filter(w=>w.floorId===n.id),k=t.floorDocs.filter(w=>w.floorId===n.id),b=t.floorDevices.filter(w=>w.floorId===n.id),F=o.filter(w=>w.id!==n.id),v=d&&p.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${qi(e.name,a.name,n.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${n.plan?`底图 v${n.plan.planVersion}`:"待上传底图"} · ${g.length} 个功能区</span>
        </div>
      </div>
      ${n.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${i(n.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${xi(o,n.id,"drill-floor-btn")}${n.plan?Ci():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${n.plan?s(n):""}
    <div class="dep-plan-preview-box" ${v?`data-single-floor-drop="${i(n.id)}"`:""}>
      ${n.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${i(a.name)} ${i(n.name)} 平面底图" data-lb-src="${i(n.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${v?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${i(n.id)}" accept="image/*" data-upload-floor="${i(n.id)}" ${u} />
        </label>
        ${n.managementBoundary?.mode==="partial"||g.some(w=>w.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${i(n.id)}" ${u}>移除底图</button>`}
      </div>`:""}
      ${n.plan?l(n):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${je("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${i(n.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${v?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${v?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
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
        <span class="pacom-row-sub">已关联 ${b.length} 台设备 ｜ ${g.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${i(n.id)}" ${!d||!p.spatial||b.length>0?`disabled title="${b.length>0?`已关联 ${b.length} 台设备，请先解绑后再删除`:d?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${g.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${k.length}）</button>
            </div>
            ${Va("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${t.floorDetailTab==="zones"?g.length>0&&F.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${i(n.id)}" ${u}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!p.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!p.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${i(n.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${i(n.id)}" style="display:none;" ${f} />
                 </label>`}
        </div>

        ${t.floorDetailTab==="zones"?`
              ${g.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${hi.map(w=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${i(w.key)}" data-tpl-floor="${i(n.id)}" ${u}>+ ${i(w.label)}</button>`).join("")}
                    </div>
                  </div>`:g.map(w=>t.editingZoneId===w.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${i(w.id)}" data-zone-floor="${i(n.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${i(w.name)}" required ${u} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${u}>
                                  ${Object.keys(on).map(c=>`<option value="${c}" ${w.category===c?"selected":""}>${on[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${u}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${i(w.name)} <span class="pacom-badge pacom-badge--neutral">${i(on[w.category]??w.category)}</span></span><span class="pacom-row-sub">${w.outline?Ua(w,n)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${n.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${i(w.id)}" ${sa(n)?'disabled title="请先复核管理边界"':u}>${w.outline?Ua(w,n)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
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
                    ${Object.keys(on).map(w=>`<option value="${w}">${on[w]}</option>`).join("")}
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
                        <select class="pacom-select" name="docCat_${i(w.id)}" data-doc-category="${i(w.id)}" aria-label="资料分类" style="width:108px;" ${Pa(d,p.manageDocs,"待后端资料分类接口对接")}>
                          ${kl.map(c=>`<option value="${c}" ${w.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${i(w.id)}">${w.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${i(w.id)}" ${Pa(d,p.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function ao(t,e,a){const o=t.projects.find(l=>l.id===e?.projectId);if(!o)return{level:"overview",projectId:(t.projects.find(d=>d.id===a)??t.projects[0])?.id??""};const n=t.buildings.find(l=>l.id===e?.buildingId&&l.projectId===o.id);if(!n||e?.level==="overview")return{level:"overview",projectId:o.id};const s=t.floors.find(l=>l.id===e?.floorId&&l.buildingId===n.id);return!s||e?.level!=="floor"?{level:"building",projectId:o.id,buildingId:n.id}:{level:"floor",projectId:o.id,buildingId:n.id,floorId:s.id}}function zt(t,e){return t.querySelector(`[name="${e}"]`)?.value??""}function tr(t,e){return{projectType:zt(t,"pType"),province:zt(t,"pProvince"),description:zt(t,"pDescription"),timezone:zt(t,"pTimezone"),crs:zt(t,"pCrs")||void 0,name:zt(t,"pName"),city:zt(t,"pCity"),address:zt(t,"pAddr"),lng:zt(t,"pLng"),lat:zt(t,"pLat"),imageUrl:e,confirmed:t.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function ar(t,e){const a=t.querySelector('[name="bFloorMode"]:checked')?.value;return{name:zt(t,"bName"),area:zt(t,"bArea"),stdFloorArea:zt(t,"bStdFloorArea"),above:zt(t,"bAbove"),below:zt(t,"bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:zt(t,"bSelectedFloors"),imageUrl:e}}function Mi(t,e){const a=t.lng.trim(),o=t.lat.trim();if(!a&&!o)return{valid:!0,changed:!!e,point:null};const n={lng:Number(a),lat:Number(o)};return{valid:!!a&&!!o&&Number.isFinite(n.lng)&&Number.isFinite(n.lat)&&Math.abs(n.lng)<=180&&Math.abs(n.lat)<=90,changed:!e||n.lng!==e.lng||n.lat!==e.lat,point:n}}function Vs(t,e,a){const o=t.name.trim(),n=Mi(t,e?.location);if(!o||!n.valid||n.changed&&!t.confirmed)return null;const s={};o!==e?.name.trim()&&(s.name=o);for(const l of["city","address"]){const d=t[l].trim();d!==(e?.[l]??"").trim()&&(s[l]=d)}for(const l of["projectType","province","description","timezone"]){if(t[l]===void 0)continue;const d=t[l].trim();d!==(e?.[l]??"").trim()&&(s[l]=d)}return n.changed&&n.point&&!t.crs&&!e?.location?.crs?null:(t.imageUrl&&t.imageUrl!==e?.imageUrl&&(s.imageUrl=t.imageUrl),n.changed&&(s.location=n.point?{...n.point,crs:t.crs??e.location.crs,confirmed:!0,confirmedAt:a}:null),s)}function Ws(t,e){const a=t.name.trim(),o=t.area.trim()?Number(t.area):null;if(!a||o!==null&&(!Number.isFinite(o)||o<0))return null;const n={};if(a!==e.name.trim()&&(n.name=a),o!==(e.areaSqm??null)&&(n.areaSqm=o),t.imageUrl&&t.imageUrl!==e.imageUrl&&(n.imageUrl=t.imageUrl),e.managedFloorMode!=="selected"&&(t.above!==String(e.aboveFloors)||t.below!==String(e.belowFloors)||t.hasRoof!==e.hasRoof)){const s=Number(t.above),l=Number(t.below);if(!t.above.trim()||!t.below.trim()||!Number.isInteger(s)||s<0||s>kt.above||!Number.isInteger(l)||l<0||l>kt.below||!(s||l||t.hasRoof))return null;s!==e.aboveFloors&&(n.aboveFloors=s),l!==e.belowFloors&&(n.belowFloors=l),t.hasRoof!==e.hasRoof&&(n.hasRoof=t.hasRoof)}return n}function Cn(t,e){t.selected=e,t.insertAfter=void 0;const a=t.vertices[e];a&&(t.cursor={...a})}function nr(t,{floor:e,zones:a}){const o=a.find(n=>n.id===t.id);return(!t.id||!!o)&&t.revision===(o?.revision??0)&&t.planVersion===e.plan?.planVersion&&t.boundaryRevision===(e.managementBoundary?.revision??0)}const en=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4,or={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},no=t=>`left:${t.x*100}%;top:${t.y*100}%`;function sr(){const t=new Map,e=new Map;function a(s,l){if(!s.plan)return;const d=structuredClone(l?.outline?.vertices??[]);t.set(s.id,{id:l?.id,name:l?.name??"",category:l?.category??"office",revision:l?.revision??0,planVersion:s.plan.planVersion,boundaryRevision:s.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),l&&e.set(s.id,l.id)}function o(s){const{floor:l,zones:d,devices:p,canWrite:u}=s;if(!l.plan)return"";const f=t.get(l.id),g=f&&u(f.id)?f:void 0,k=d.find(S=>S.id===e.get(l.id)),b=sa(l),F=!!(g&&(g.conflict||!nr(g,s))),v=!!g&&!F,w=d.filter(S=>S.outline).length,c=g?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${i(l.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${g?`<strong>${g.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(S=>`<option value="${i(S.id)}"${S.id===k?.id?" selected":""}>${i(S.name)}${S.outline?Ua(S,l)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${k&&u(k.id)?`<button type="button" class="pacom-btn" data-zone-edit${b?" disabled":""}>${k.outline?Ua(k,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${u()?`<button type="button" class="pacom-btn" data-zone-new${b?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${v?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${i(g.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(on).map(([S,j])=>`<option value="${S}"${g.category===S?" selected":""}>${j}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${i(l.plan.imageUrl)}" alt="${i(l.name)} 平面底图" draggable="false">
        ${ri(l,d,{selectedId:k?.id,omitId:v?g.id:void 0,action:g?void 0:"pick-zone",labels:!g})}
        ${p.filter(S=>S.floorId===l.id&&S.planPoint).map(S=>`<span class="dep-zone-device" data-zone-device="${i(S.id)}" style="${no(S.planPoint)}" title="${i(S.name)}"></span>`).join("")}
        ${v?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${F?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${v?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${g.saving?"保存中…":"保存功能区"}</button></div>`:!F&&(b||w<d.length)?`<p class="pacom-row-sub">${b?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-w} 个功能区待绘制。`}</p>`:""}
    </section>`}function n(s,l,d){const{floor:p,zones:u}=l,f=s.querySelector("[data-zone-workspace]");if(!f||f.dataset.zoneWorkspace!==p.id)return;const g=_=>f.querySelector(_),k=_=>{f.isConnected&&(f.outerHTML=o(l),n(s,l,d),s.querySelector(_)?.focus())},b=_=>{e.set(p.id,_),k("[data-zone-choice]")};g("[data-zone-search]")?.addEventListener("input",_=>{const J=_.currentTarget.value.trim().toLowerCase();f.querySelectorAll("[data-zone-choice] option").forEach(fe=>{fe.hidden=!!fe.value&&!fe.text.toLowerCase().includes(J)})}),g("[data-zone-choice]")?.addEventListener("change",_=>b(_.currentTarget.value)),f.querySelectorAll("[data-pick-zone]").forEach(_=>_.addEventListener("click",()=>b(_.dataset.pickZone)));const F=u.find(_=>_.id===e.get(p.id));g("[data-zone-new]")?.addEventListener("click",()=>{a(p),k("[data-zone-name]")}),g("[data-zone-edit]")?.addEventListener("click",()=>{a(p,F),k("[data-zone-name]")}),g("[data-zone-remove]")?.addEventListener("click",()=>{F&&d.remove(F)}),g("[data-zone-cancel]")?.addEventListener("click",()=>{t.delete(p.id),k("[data-zone-choice]")}),g("[data-zone-reload]")?.addEventListener("click",async()=>{t.delete(p.id),await d.reload()});const v=t.get(p.id),w=g("[data-zone-canvas]");if(!v||!w)return;const c=v,S=g("[data-zone-vertex]"),j=g("[data-zone-save]"),B=g("[data-zone-name]"),Q=g("[data-zone-type]"),X=g("[data-zone-drop-vertex]"),Y=g("[data-zone-insert]"),ie=g("[data-zone-undo]"),U=g("[data-zone-handles]"),ve=g("[data-zone-line]"),D=g("[data-zone-cursor]"),te=g("[data-zone-error]"),me=g("[data-zone-count]");function Ae(_){ve.setAttribute("points",Qi(_)),U.innerHTML=_.map((J,fe)=>`<i class="dep-zone-handle${fe===c.selected?" is-selected":""}" style="${no(J)}"></i>`).join(""),D.style.cssText=no(c.cursor)}function Be(){Ae(c.vertices);const _=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;S.innerHTML=`<option value="-1">${_}</option>`+c.vertices.map((fe,Fe)=>`<option value="${Fe}">顶点 ${Fe+1}</option>`).join(""),S.value=String(c.selected),X.disabled=c.saving||c.selected<0,Y.disabled=X.disabled||c.vertices.length>=qn,ie.disabled=c.saving||!c.history.length,me.textContent=`${c.vertices.length} 个顶点`;const J=gi(p,u,c.vertices,c.id);te.textContent=c.error||(c.vertices.length>=3?J:""),te.hidden=!te.textContent,j.disabled=c.saving||!c.name.trim()||!!J}function qe(_,J){c.history.push(c.vertices),c.vertices=_,Cn(c,J),c.error="",Be()}function ae(_){if(!c.saving)if(c.cursor=_,c.selected>=0){const J=c.vertices[c.selected];(J.x!==_.x||J.y!==_.y)&&qe(c.vertices.map((fe,Fe)=>Fe===c.selected?_:fe),c.selected)}else if(c.vertices.length<qn){const J=[...c.vertices];J.splice(c.insertAfter===void 0?J.length:c.insertAfter+1,0,_),qe(J,-1)}else c.error=`最多可绘制 ${qn} 个顶点。`,Be()}const re=_=>{const J=w.getBoundingClientRect();return{x:en((_.clientX-J.left)/J.width),y:en((_.clientY-J.top)/J.height)}};let x;w.addEventListener("pointerdown",_=>{if(_.button!==0||c.saving||x)return;_.preventDefault(),w.focus({preventScroll:!0});const J=re(_),fe=w.getBoundingClientRect();let Fe=-1,Te=_.pointerType==="touch"?13:8;c.vertices.forEach((Pe,H)=>{const se=Math.hypot((J.x-Pe.x)*fe.width,(J.y-Pe.y)*fe.height);se<Te&&(Fe=H,Te=se)}),Fe>=0&&Cn(c,Fe),x={id:_.pointerId,vertex:Fe,x:_.clientX,y:_.clientY},w.setPointerCapture(_.pointerId),Be()}),w.addEventListener("pointermove",_=>{if(x?.id!==_.pointerId||x.vertex<0)return;const J=re(_);Ae(c.vertices.map((fe,Fe)=>Fe===x.vertex?J:fe))}),w.addEventListener("pointerup",_=>{if(x?.id!==_.pointerId)return;const J=Math.hypot(_.clientX-x.x,_.clientY-x.y)>2;x.vertex<0||J?ae(re(_)):Be(),x=void 0}),w.addEventListener("pointercancel",()=>{x=void 0,Be()}),w.addEventListener("keydown",_=>{if(c.saving)return;const J=or[_.key];if(J){_.preventDefault();const fe=_.shiftKey?.05:.01;c.cursor={x:en(c.cursor.x+J[0]*fe),y:en(c.cursor.y+J[1]*fe)},D.style.cssText=no(c.cursor)}else(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),ae({...c.cursor}))}),S.addEventListener("change",()=>{Cn(c,Number(S.value)),Be(),w.focus()}),B.addEventListener("input",()=>{c.name=B.value,Be()}),Q.addEventListener("change",()=>{c.category=Q.value}),Y.addEventListener("click",()=>{const _=c.selected,J=c.vertices[_],fe=c.vertices[(_+1)%c.vertices.length];Cn(c,-1),c.insertAfter=_,c.cursor={x:en((J.x+fe.x)/2),y:en((J.y+fe.y)/2)},Be(),w.focus()}),X.addEventListener("click",()=>{qe(c.vertices.filter((_,J)=>J!==c.selected),-1),w.focus()}),ie.addEventListener("click",()=>{c.vertices=c.history.pop(),Cn(c,-1),c.error="",Be(),w.focus()}),j.addEventListener("click",async()=>{if(!(j.disabled||c.saving)){c.saving=!0;for(const _ of f.querySelectorAll("input,select,button"))_.disabled=!0;j.textContent="保存中…";try{const _=await d.save({id:c.id,name:c.name.trim(),category:c.category,floorId:p.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});t.get(p.id)===c&&t.delete(p.id),e.set(p.id,_.id),d.saved(_)}catch(_){c.saving=!1,c.conflict=[404,409,412].includes(Number(_?.status))||/^(404|409|412) /.test(String(_ instanceof Error?_.message:_)),c.error=(_ instanceof Error?_.message:String(_)).replace(/^\d{3} [A-Z_]+: /,""),f.isConnected?k(c.conflict?"[data-zone-reload]":"[data-zone-name]"):s.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===p.id&&await d.reload()}}}),Be()}return{render:o,bind:n,open(s,l){t.has(s.id)||a(s,l)},removed(s,l){t.get(s)?.id===l&&t.delete(s),e.get(s)===l&&e.delete(s)}}}const oo=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4;function Oi(t,e){const a=t.map(({x:l,y:d})=>`${l*1e3},${d*1e3}`).join(" "),o=t.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,n=t.map(({x:l,y:d})=>`<circle class="dep-boundary-vertex" cx="${l*1e3}" cy="${d*1e3}" r="7" />`).join(""),s=e?`<circle class="dep-boundary-cursor" cx="${e.x*1e3}" cy="${e.y*1e3}" r="12" />`:"";return o+n+s}function bo(t){return!t.saving&&(t.mode==="whole"||t.areaName.trim().length>0&&t.areaName.trim().length<=80&&yo(t.vertices))}function Hs(t){const e=t.managementBoundary,a=e?.mode==="partial"?structuredClone(e.vertices):[];return{expectedPlanVersion:t.plan?.planVersion??0,expectedBoundaryRevision:e?.revision??0,mode:t.plan?"partial":"whole",areaName:e?.mode==="partial"?e.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Ri(t,e){return e.expectedPlanVersion===(t.plan?.planVersion??0)&&e.expectedBoundaryRevision===(t.managementBoundary?.revision??0)}function ir(t,e){if(!Ri(t,e))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Oi(e.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${bo(e)?"":" disabled"}>${e.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function lr(){const t=new Map;function e(o,n){const s=o.managementBoundary,l=n?t.get(o.id):void 0,d=sa(o),p=s?.mode==="partial"?`${s.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${i(o.id)}" data-boundary-plan-version="${o.plan?.planVersion??0}" data-boundary-revision="${s?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${i(p)}</p>
        </div>
        ${!l&&n&&o.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${o.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!l?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${l?ir(o,l):""}
    </section>`}function a(o,n,s,l){const d=o.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==n.id||!s)return;function p(B){d?.isConnected&&(d.outerHTML=e(n,s),a(o,n,s,l),B&&o.querySelector(B)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{t.set(n.id,Hs(n)),p("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{t.set(n.id,Hs(n)),p("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{t.delete(n.id),p("[data-boundary-open]")});const u=t.get(n.id);if(!u||!Ri(n,u))return;const f=u,g=d.querySelector("[data-boundary-canvas]"),k=d.querySelector("[data-boundary-save]"),b=d.querySelector("[data-boundary-undo]"),F=d.querySelector("[data-boundary-count]"),v=d.querySelector("[data-boundary-error]");let w=f.vertices.at(-1)??{x:.5,y:.5},c=!1;function S(){g&&(g.innerHTML=Oi(f.vertices,c?w:void 0)),k&&(k.disabled=!bo(f)),b&&(b.disabled=!f.vertices.length||f.saving),F&&(F.textContent=`${f.vertices.length} 个顶点`),v&&(v.textContent=f.error,v.hidden=!f.error)}function j(B){f.saving||(f.vertices.length>=qn?f.error=`边界最多可添加 ${qn} 个顶点。`:(f.vertices.push(B),f.error=f.vertices.length>=3&&!yo(f.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),S())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",B=>{f.mode=B.currentTarget.value==="whole"?"whole":"partial",f.error="",p("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",B=>{f.areaName=B.currentTarget.value,k&&(k.disabled=!bo(f))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{f.vertices=[],f.error="",S(),g?.focus()}),b?.addEventListener("click",()=>{f.vertices.pop(),f.error=f.vertices.length>=3&&!yo(f.vertices)?"请继续调整边界顶点。":"",S(),b.disabled&&g?.focus()}),g?.addEventListener("click",B=>{const Q=g.getBoundingClientRect();!Q.width||!Q.height||(w={x:oo((B.clientX-Q.left)/Q.width),y:oo((B.clientY-Q.top)/Q.height)},j(w))}),g?.addEventListener("focus",()=>{c=!0,S()}),g?.addEventListener("blur",()=>{c=!1,S()}),g?.addEventListener("keydown",B=>{if(f.saving)return;if(B.key==="Enter"||B.key===" "){B.preventDefault(),j({...w});return}const X={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[B.key];if(!X)return;B.preventDefault();const Y=B.shiftKey?.05:.01;w={x:oo(w.x+X[0]*Y),y:oo(w.y+X[1]*Y)},S()}),k?.addEventListener("click",async()=>{if(!bo(f))return;f.saving=!0,p();let B;try{B=await l({floorId:n.id,expectedPlanVersion:f.expectedPlanVersion,expectedBoundaryRevision:f.expectedBoundaryRevision,boundary:f.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:f.areaName.trim(),vertices:structuredClone(f.vertices)}}),t.get(n.id)===f&&t.delete(n.id)}catch(U){f.error=(U instanceof Error?U.message:String(U)).replace(/^\d{3} [A-Z_]+: /,""),f.saving=!1}const Q=o.querySelector("[data-floor-management-boundary]");if(!Q||Q.dataset.floorManagementBoundary!==n.id)return;const X=Number(Q.dataset.boundaryPlanVersion),Y=Number(Q.dataset.boundaryRevision);if(X!==f.expectedPlanVersion||Y!==f.expectedBoundaryRevision&&Y!==B?.managementBoundary?.revision)return;const ie=B??n;Q.outerHTML=e(ie,s),a(o,ie,s,l),o.querySelector(B?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:e,bind:a}}function Zs(t,e){const a=e?`${e}：`:"",{status:o,detail:n}=oa(t);return o==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${n}`}}function ua(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Wo(){return{imageSequence:0,readingImage:!1,saving:!1}}const rr="pacom.web.deployState.v2";function dr(t){try{if(typeof sessionStorage<"u"){const e=sessionStorage.getItem(t);if(e)return JSON.parse(e)}}catch{}return{}}async function cr(t,e,a,o,n){let s=a;const l=Il(e),d=Zl(),p=lr(),u=sr(),f=[rr,e.mode,e.getActiveOrganizationId?.()??"",s.userId].map(encodeURIComponent).join(":"),g=dr(f),k=new URLSearchParams(window.location.hash.split("?")[1]??""),b=k.get("sec"),F=k.get("floor");let v=b?b==="floorplan"||b==="devices"?"device_marking":b==="inventory"?"device_list":b==="groups"?"device_groups":b==="network"||b==="network_topo"?"device_network":b==="connections"?"connections":b==="overview"||b==="acceptance"?"acceptance":"project_config":g.activeNav??"project_config",w=b==="floors"?"floor":!b&&g.projectDrill?g.projectDrill:"overview",c=Rn(),S=!1,j=!0,B=v,Q="";const X=[f,s.orgId??"","created-project"].map(encodeURIComponent).join(":");let Y,ie=!1,U="";try{const E=JSON.parse(sessionStorage.getItem(X)??"null");typeof E?.id=="string"&&typeof E.name=="string"&&(Y=E)}catch{}let ve=Y?{projects:[],buildings:[],floors:[],zones:[]}:await e.getSpatialTree(),D=za(ve,s.scope),te=[];const me=new Map;let Ae={};const Be=new Map;let qe=[],ae={};const re=()=>({version:0,dirty:!0,lastSyncedAt:null});let x=re(),_={};const J=new Map;let fe=[],Fe=[],Te=[],Pe=new Set,H=[],se={},Z={},T={},V={},ue=new Set;const ge=new Map;let Ge=0,W=!1;const Le=c.level==="all-projects"?g.activeProjectId:c.projectId;let he=ba(D,g.reviewScope,Le);c=ba(D,g.workScope,Le),(v==="connections"||v==="acceptance")&&(c=he);const ze=c.level!=="all-projects"?c.projectId:"",Ze=c.level==="building"||c.level==="floor"?c.buildingId:"",q=c.level==="floor"?c.floorId:"",z=F?D.floors.find(E=>E.id===F):null,ee=z?D.buildings.find(E=>E.id===z.buildingId):null,Ee=!!(F&&(!ee||!D.projects.some(E=>E.id===ee.projectId)));Ee&&(v="project_config",w="overview");let oe=(Ee?void 0:ee?.projectId)??(ze&&D.projects.some(E=>E.id===ze)?ze:g.activeProjectId&&D.projects.some(E=>E.id===g.activeProjectId)?g.activeProjectId:D.projects[0]?.id??""),xe=(Ee?void 0:ee?.id)??(Ze&&D.buildings.some(E=>E.id===Ze&&E.projectId===oe)?Ze:g.activeBuildingId&&D.buildings.some(E=>E.id===g.activeBuildingId&&E.projectId===oe)?g.activeBuildingId:D.buildings.find(E=>E.projectId===oe)?.id??""),y=(Ee?void 0:z?.id)??(q&&D.floors.some(E=>E.id===q&&E.buildingId===xe)?q:g.activeFloorId&&D.floors.some(E=>E.id===g.activeFloorId&&E.buildingId===xe)&&w==="floor"&&v==="project_config"?g.activeFloorId:"");z&&ee&&!Ee&&(c={level:"floor",projectId:ee.projectId,buildingId:ee.id,floorId:z.id},(v==="connections"||v==="acceptance")&&(he=c));let P="all",le="",O=g.projectLocation;const $=new Map;let L,R=!1,G=!1,ye=!1,ke=!1,Je=k.get("tab")==="docs"?"docs":"zones",ot=null,ut="device",Me="",tt="",Ce="all",rt=!1,mt=!1,Mt="binding",Ye=null,vt=null;const Bt=new Map;let Lt=!1,St=!1,_t=1,ht=0,Nt=0,ja="list",un="",mn=null,xa="",Ca="all",ia="all",Bn="mesh",fn=[],Fa="list",Jt="",la="all",Ut=null,Pt=null,vn=null,It=!1,M="checks",de="all",Ie=null,pe="",De=null,ct=!Y&&k.get("new")==="project"&&s.scope.canEditDeployment&&l.spatial;if(k.has("new")){const E=new URL(window.location.href);k.delete("new");const C=k.toString();E.hash="deployment"+(C?"?"+C:""),history.replaceState(history.state,"",E)}let pt=ct?qs():void 0,xt;ct&&(v="project_config",w="overview");let dt=null,Oe=Wo(),Ue=!1,et=!1,We=null,st=null,jt=!1,gn=null,Da=!1,bn=!1,Gt=[],Aa=!1,hn=[];const yn=g.markingOrigin;if(v==="device_marking"&&(!b||F===g.activeFloorId)&&yn?.userId===s.userId&&yn.orgId===e.getActiveOrganizationId?.()&&yn.level==="floor"&&yn.projectId===oe){const E=ao(D,yn,oe),C=D.floors.find(we=>we.id===E.floorId&&s.scope.allowedFloorIds.includes(we.id));C&&(De={nav:"project_config",label:`${C.name} 配置`,projectOrigin:E})}let wn=null,ra=new Set,Ha=null,Pn=!1,Ct=null,$n=null,Za=null,zn=!1,Nn="",qt=null,Ga=!1,Sn="",Un=null,Rt=null,da=null,at="",Tt="",La,va=null;function Ft(E){Tt="",va=null,v==="device_marking"?(tt=E,at=""):(at=E,tt="")}function it(E,C=null){at="",tt="",Tt=Zt(E),va=C}function Pi(){if(v==="project_config"&&(O=ao(D,{level:w,projectId:oe,buildingId:xe,floorId:y},oe)),!Ee&&F&&window.location.hash.startsWith("#deployment?")){const E=v==="device_marking"?"floorplan":v==="project_config"&&w==="floor"?"floors":"",C=E&&y?`#deployment?sec=${E}&floor=${encodeURIComponent(y)}${E==="floors"&&Je==="docs"?"&tab=docs":""}`:"#deployment";C!==window.location.hash&&history.replaceState(history.state,"",C)}try{typeof sessionStorage<"u"&&sessionStorage.setItem(f,JSON.stringify({activeNav:v,projectDrill:w,activeProjectId:oe,activeBuildingId:xe,activeFloorId:y,projectLocation:O,workScope:c,reviewScope:he,markingOrigin:v==="device_marking"&&De?.projectOrigin?{...De.projectOrigin,userId:s.userId,orgId:e.getActiveOrganizationId?.()}:void 0}))}catch{}}function Ht(E){if(!E){vt=null;return}const C=Bt.get(E.id);if(C){vt={...C.draft};return}const we=te.filter(K=>K.category==="gateway");vt={deviceId:E.id,gatewayId:E.hardwareBinding?.gatewayId??(E.category==="gateway"?E.id:we[0]?.id??""),protocol:E.hardwareBinding?.protocol??es[0],networkAddress:E.hardwareBinding?.networkAddress??"",portOrChannel:E.hardwareBinding?.portOrChannel??"",modbusUnitId:String(E.hardwareBinding?.modbusUnitId??""),physicalInstalled:E.physicalInstalled}}function Qt(E){return[...D.floors.filter(C=>C.buildingId===E)].sort((C,we)=>to(we.name)-to(C.name))}function xo(E){if(!E)return"未分配功能区";const C=D.zones.find(K=>K.id===E);if(!C)return E;const we=D.floors.find(K=>K.id===C.floorId);return we?C.name.replace(new RegExp(`^${we.name}\\s*`,"i"),""):C.name}function os(){(t.querySelector("[data-open-batch-modal]")??t.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Vn(){Rt&&(Ue||st)?Rt=null:Qe()}function Qe(){if(!(Aa||Oe.saving)){if(qt){const E=qt.batch.id;queueMicrotask(()=>t.querySelector(`[data-open-snapshot="${CSS.escape(E)}"]`)?.focus({preventScroll:!0}))}Da&&(Gt=[],hn=[],queueMicrotask(os)),pe="",ct=!1,pt=void 0,dt=null,Oe=Wo(),Ue=!1,et=!1,We=null,st=null,jt=!1,gn=null,Da=!1,wn=null,Ha=null,Pn=!1,Ct=null,$n=null,Za=null,zn=!1,qt=null,Ga=!1,Sn="",Un=null,Rt=null}}function zi(){return!!(ct||Ue||et||st||jt||Da||wn||Ha||Pn||Ct||$n||zn||qt||Un||Rt)}function In(){if(v==="connections"||v==="acceptance"){c=he=ba(D,he,oe);return}if(v==="project_config"){const E=ao(D,{level:w,projectId:oe,buildingId:xe,floorId:y},oe);E.level==="floor"?c={level:"floor",projectId:E.projectId,buildingId:E.buildingId,floorId:E.floorId}:E.level==="building"?c={level:"building",projectId:E.projectId,buildingId:E.buildingId}:c=ba(D,void 0,E.projectId)}else c=ba(D,c,oe)}function Xt(E){const C=D.floors.find($e=>$e.id===E);if(!C)return;y&&y!==C.id&&(Ye?ge.set(y,{selectedId:Ye,drawerOpen:mt,drawerTab:Mt}):ge.delete(y)),y=C.id,xe=C.buildingId;const we=D.buildings.find($e=>$e.id===C.buildingId);we&&(oe=we.projectId,c={level:"floor",projectId:we.projectId,buildingId:we.id,floorId:C.id});const K=ge.get(C.id);K?(Ye=K.selectedId,mt=K.drawerOpen,Mt=K.drawerTab):(Ye=null,mt=!1),St=!1,ot=null,_t=1,ht=0,Nt=0}function Ka(){if(v!=="project_config")return;const E=w==="building"?xe:w==="overview"?oe:"",C=t.querySelector("#deployment-content");E&&C&&$.set(E,C.scrollTop)}function ss(E){const C=ao(D,E,oe);oe=C.projectId,xe=C.buildingId??"",y=C.floorId??"",w=C.level,L=C.level==="floor"?{selector:"[data-jump-floor-marking]"}:C.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:$.get(xe)}:{selector:"[data-project-config-heading]",scrollTop:$.get(oe)}}async function lt(){const E=++Ge,C=y;if(!C){te=[],qe=[],ae={},x=re(),fe=[],Fe=[];return}let we=null;const K=[],$e=(r,m)=>{const{status:h,detail:I}=oa(m);K.push(h==="forbidden"?`无权查看${r}（403）`:`${r}加载失败：${I}`)},[Xe,nt,Ke,Ne,_e,Re,Se,Ve]=await Promise.all([e.getFloorDevices(C).catch(r=>(we=r,null)),e.listLightMarkers?e.listLightMarkers(C).catch(r=>($e("照明灯点",r),[])):Promise.resolve([]),e.listMeshRoles?e.listMeshRoles(C).catch(r=>($e("Mesh 角色",r),{})):Promise.resolve({}),e.getEdgeSyncState?e.getEdgeSyncState(C).catch(re):Promise.resolve(re()),e.listDeviceGroups?e.listDeviceGroups(C).catch(r=>($e("设备分组",r),[])):Promise.resolve([]),e.listFloorDocs?e.listFloorDocs(C).catch(r=>($e("工程资料",r),[])):Promise.resolve([]),e.getFloorFttRecord?e.getFloorFttRecord(C).catch(()=>null):Promise.resolve(null),e.getFloorCurrentSignature?e.getFloorCurrentSignature(C).catch(()=>""):Promise.resolve("")]);if(E!==Ge||C!==y)return;if(we!==null){const r=Zs(we,Ea(D,C,!0));te=[],me.delete(C),Ae[C]=r,it(r.message??"设备列表加载失败")}else te=Xe??[],me.set(C,te),Ae[C]={state:"loaded"},K.length>0&&it(K.join("；"));if(qe=nt,ae=Ke,x=Ne,_[C]=Ne,fe=_e,Fe=Re,Ve?Z[C]=Ve:delete Z[C],Se?V[C]=Se:delete V[C],e.getDeviceParams&&te.length>0&&await Promise.all(te.map(async r=>{const m=await e.getDeviceParams(r.id).catch(()=>null);m&&E===Ge&&J.set(r.id,m)})),E!==Ge||C!==y)return;Ye&&!te.some(r=>r.id===Ye)&&(Ye=null,mt=!1,Lt=!1,vt=null);const gt=te.find(r=>r.id===Ye);(!vt||vt.deviceId!==gt?.id)&&Ht(gt)}let Wn=0,Co=0;async function _a(){const E=++Co,C=c.level==="all-projects"?D.projects.map(K=>K.id):[c.projectId].filter(Boolean),we=await Promise.allSettled(C.map(K=>e.listConnections(K)));E===Co&&(Te=[],Pe=new Set,we.forEach((K,$e)=>{const Xe=C[$e];K.status==="fulfilled"?Te.push(...K.value.filter(nt=>nt.projectId===Xe)):Pe.add(Xe)}))}async function ea(){const E=++Wn,C=c,we=ko(D,C),K=we.flatMap(Se=>Qt(Se.id)).filter(Se=>C.level!=="floor"||Se.id===C.floorId),$e=v==="acceptance"||C.level==="floor",Xe=v==="device_groups"&&C.level!=="floor",nt=await Promise.all(we.map(async Se=>{const[Ve,gt,r]=await Promise.all([e.listPlanChangeAlerts?.(Se.id),$e?e.listDeferredFloorIds?.(Se.id):void 0,$e?e.listDeliverySnapshotMeta?.(Se.id):void 0]);return{alerts:Ve,deferred:gt??[],evidence:r}})),Ke=async Se=>{let Ve=null;const[gt,r,m,h,I,N]=await Promise.all([e.getFloorDevices(Se.id).catch(ne=>(Ve=ne,null)),$e?e.getEdgeSyncState?.(Se.id):void 0,$e?e.getFloorFttRecord?.(Se.id):void 0,$e?e.listDeliveryBatches(Se.id):void 0,$e?e.getFloorCurrentSignature?.(Se.id):void 0,Xe?e.listDeviceGroups?.(Se.id):void 0]);return{id:Se.id,devices:gt,deviceError:Ve,sync:r,ftt:m,deliveries:h??[],signature:I,floorGroups:N}},Ne=[];for(let Se=0;Se<K.length;Se+=4){if(E!==Wn)return;Ne.push(...await Promise.all(K.slice(Se,Se+4).map(Ke)))}if(E!==Wn)return;Be.clear(),me.clear(),Ae={},_={},V={},T={},ue=new Set,se={},Z={};const _e=new Map;for(const Se of nt){Object.assign(T,Se.alerts),Object.assign(se,Se.evidence);for(const Ve of Se.deferred)ue.add(Ve)}const Re=[];for(const Se of Ne){if(Se.deviceError!==null||Se.devices===null){const Ve=Zs(Se.deviceError,Ea(D,Se.id,!0));Ae[Se.id]=Ve,Re.push(Ve.message??"设备列表加载失败")}else me.set(Se.id,Se.devices),Ae[Se.id]={state:"loaded"};Se.floorGroups&&Be.set(Se.id,Se.floorGroups.length),Se.sync&&(_[Se.id]=Se.sync),Se.ftt&&(V[Se.id]=Se.ftt),Se.signature&&(Z[Se.id]=Se.signature);for(const Ve of Se.deliveries)Ve.floorId===Se.id&&_e.set(Ve.id,Ve)}Re.length>0&&it(Re.join("；")),H=[..._e.values()].sort((Se,Ve)=>Ve.frozenAt.localeCompare(Se.frozenAt))}async function Dt(E,C,we=!1,K=!1){Tt="",va=null;const $e=C||K?await e.getSession():await e.getSession().catch(()=>null);if((C||K)&&!$e)throw Error("当前机构授权尚未同步");if($e&&($e.userId!==s.userId||$e.orgId!==s.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const Xe=await e.getSpatialTree(),nt=za(Xe,($e??s).scope);if(C&&!nt.projects.some(Ke=>Ke.id===C.id))throw Error("当前授权空间尚未返回新项目");if($e&&(s=$e,(C||E||we||K)&&n?.($e)),ve=Xe,D=nt,C?(v="project_config",w="overview",oe=C.id,xe=y="",c=he=Ko({level:"project",projectId:C.id}),at=`已创建项目「${C.name}」。`,L={selector:"[data-open-new-bld]"}):K&&(v="project_config",w="overview",at="",L={selector:D.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),E?.kind==="project")oe=D.projects[Math.min(E.index,D.projects.length-1)]?.id??"",L={selector:oe?".pacom-path-trigger":"[data-open-new-proj]"};else if(E?.kind==="building"){const Ke=D.buildings.filter(_e=>_e.projectId===oe),Ne=Ke[Math.min(E.index,Ke.length-1)];L={selector:Ne?`[data-drill-building="${CSS.escape(Ne.id)}"]`:"[data-open-new-bld]"}}if(D.projects.length===0)oe="",xe="",y="",w="overview";else{D.projects.some(_e=>_e.id===oe)||(oe=D.projects[0].id,w="overview");const Ke=D.buildings.filter(_e=>_e.projectId===oe);Ke.some(_e=>_e.id===xe)||(xe=Ke[0]?.id??"",w!=="overview"&&(w="overview"),y=""),(xe?Qt(xe):[]).some(_e=>_e.id===y)||(y="",w==="floor"&&(w=xe?"building":"overview"))}if(In(),await Promise.all([_a(),ea()]),await lt(),E&&(La=void 0),C||K){Y=void 0;try{sessionStorage.removeItem(X)}catch{}}A()}async function Hn(E,C=!1){if(!ie){ie=!0,Y={id:E.id,name:E.name},U="正在读取当前机构的授权项目…";try{sessionStorage.setItem(X,JSON.stringify(Y))}catch{}A();try{await Dt(void 0,C?void 0:E,!1,C)}catch{if(!t.isConnected)return;U=C?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{ie=!1,t.isConnected&&Y&&(at="",L={selector:"[data-reload-created]"},A())}}}async function Fo(E){try{await Dt(E)}catch{if(!t.isConnected)return;La=E,L={selector:"[data-reload-after-deletion]"},A()}}const Do=E=>{if(!document.body.contains(t)){document.removeEventListener("keydown",Do),document.removeEventListener("click",Zn),Yn?.(),d.destroy();return}if(!(E.isComposing||E.keyCode===229)){if(E.key==="Escape"){const C=t.querySelector(".dep-action-popover:popover-open");if(C){E.preventDefault(),C.hidePopover(),t.querySelector(`[popovertarget="${CSS.escape(C.id)}"]`)?.focus();return}if(t.querySelector("dialog:modal")&&E.preventDefault(),Oe.saving)return;da?(da=null,A()):zi()?(Vn(),A()):It||Pt||R?(It=!1,Pt=null,R=!1,A()):S?(S=!1,A(),t.querySelector(".pacom-path-trigger")?.focus()):St?(St=!1,A()):mt&&vs();return}Ul(E,t)}},Zn=E=>{if(!document.body.contains(t)){document.removeEventListener("click",Zn);return}const C=E.target;It&&!C?.closest(".dep-more-wrap")&&(It=!1,A()),Pt&&!C?.closest(".dep-conn-ops")&&(Pt=null,A()),R&&!C?.closest(".dep-l2-more-wrap")&&(R=!1,A()),S&&!C?.closest('[data-role="global-space-wrap"]')&&(S=!1,A())};document.addEventListener("keydown",Do),document.addEventListener("click",Zn);function Gn(){const E=t.querySelector('[data-role="dep-viewport"]');E&&(E.style.transform=`translate(${ht}px, ${Nt}px) scale(${_t})`);const C=t.querySelector('[data-role="dep-zoom-label"]');C&&(C.textContent=`${Math.round(_t*100)}%`)}let qa,Ao=!1;function Kn(E){return E.kind==="connection_probe"?v==="connections"&&sn(Te,c,s.scope).some(C=>C.id===E.objectId&&C.projectId===E.projectId):E.kind==="floor_test"&&v==="acceptance"?ln(aa()).some(C=>C.id===E.floorId):oe===E.projectId&&y===E.floorId}async function Ya(E,C,we,K,$e=!1){if(Ao||!s.scope.canEditDeployment||!e.runDeploymentDiagnostic)return;const Xe=E==="connection_probe"?sn(Te,c,s.scope).find(Ne=>Ne.id===C):void 0;if(E==="connection_probe"&&!Xe)return;const nt=Xe?.projectId??D.buildings.find(Ne=>Ne.id===D.floors.find(_e=>_e.id===K)?.buildingId)?.projectId;if(!nt||!s.scope.allowedProjectIds.includes(nt)||K&&!s.scope.allowedFloorIds.includes(K))return;const Ke=$e?qa?.request:{requestId:crypto.randomUUID(),kind:E,objectId:C,projectId:nt,floorId:K,deviceIds:we};if(!(!Ke||!Kn(Ke))){Ao=!0,$e||(qa=void 0),Tt="",at="",A();try{const Ne=E==="floor_test"&&K?Z[K]:void 0,_e=$e&&e.getDeploymentDiagnostic?await e.getDeploymentDiagnostic(Ke.requestId,Ke):await e.runDeploymentDiagnostic(Ke),Re=Ll(Ke,_e,e.mode);if(Kn(Ke)){qa={request:Ke,receipt:_e};const Ve=`${e.mode==="demo"?"演示回执":"设备回执"}：${Re.confirmed} 已确认、${Re.waiting} 待回读、${Re.failed} 失败。`;Re.failed?it(Ve):Ft(Ve)}if(E==="floor_test"&&K&&Re.total&&Re.confirmed===Re.total&&e.recordFloorFttPass){if(!Ne||!e.getFloorCurrentSignature||await e.getFloorCurrentSignature(K)!==Ne)throw new Error("楼层配置已变化，请重新发起全层自检");const Se=await e.recordFloorFttPass(K,Re.total,{requestId:Ke.requestId,configSignature:Ne});(ln(aa()).some(Ve=>Ve.id===K)||y===K)&&(V[K]=Se)}}catch(Ne){Kn(Ke)&&it(`未取得有效设备回执。${Zt(Ne)}`)}finally{Ao=!1,A()}}}function is(E){Ya("device_test",E.id,[E.id],E.floorId)}async function ls(E){const C=me.get(E)??[],we=pn(aa(),E);if(we.deferred||we.blockers.some(K=>!K.includes("FTT"))||!C.length||_[E]?.dirty||C.some(K=>!K.planPoint||!K.physicalInstalled||!K.hardwareBinding||K.connectivity!=="online")){it("请先完成本层标记、绑定、现场复核、入网与配置同步。"),A();return}await Ya("floor_test",E,C.map(K=>K.id),E)}function Ni(){const E=te.filter(ka),C=[],we=E.filter(Re=>Re.connectivity==="offline"),K=E.filter(Re=>Re.connectivity==="unknown"||!Re.hardwareBinding&&Re.connectivity!=="offline"),$e=E.filter(Re=>Re.connectivity==="online"),Xe=E.filter(Re=>!Re.planPoint),nt=E.filter(Re=>ae[Re.id]?.proxy).length,Ke=E.filter(Re=>ae[Re.id]?.relay).length,Ne=E.length?Ke/E.length:0;E.length===0?C.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(we.length>0&&we.forEach(Re=>C.push({level:"fail",title:`无线节点不可达：${Re.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Re.id})),K.length>0&&C.push({level:"warn",title:`尚有 ${K.length} 台无线节点待绑定入网`,detail:`${K.map(Re=>Re.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:K[0]?.id}),we.length===0&&K.length===0&&$e.length>0&&C.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${$e.length} 台已绑定无线节点均正常响应心跳。`})),E.length>0&&nt<1?C.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):nt>0&&C.push({level:"ok",title:`代理节点配置合理（${nt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ne>.25&&E.length>=4&&C.push({level:"warn",title:`中继比例偏高（${Math.round(Ne*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Xe.length>0&&C.push({level:"warn",title:`尚有 ${Xe.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),fn=C;const _e=C.filter(Re=>Re.level!=="ok").length;Ft(`已完成无线蓝牙 Mesh 网络体检（检测 ${E.length} 台节点，在线 ${$e.length} 台，待处理 ${_e} 项）。`),A()}function Ui(){const E=_e=>`"${String(_e).replaceAll('"','""')}"`,C=aa(),we=_e=>Ea(D,_e,!0);if(v==="acceptance"){const _e=ln(C).filter(m=>!C.deferredFloorIds.has(m.id)),Re=_e.filter(m=>Ae[m.id]&&Ae[m.id].state!=="loaded");if(Re.length>0){const m=Re.map(h=>Ae[h.id]?.message??`${we(h.id)}：设备读取失败`).join("；");it(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${m}）。`),A();return}const Se=[`[楼层部署汇总 - ${Rs(C)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),..._e.map(m=>{const h=pn(C,m.id),I=Si(C,m.id,h);return[we(m.id),h.deferred?"本期不纳入（暂缓）":"纳入本期",h.planAlert?"换图待核对":h.hasPlan?`已就绪(v${m.plan?.planVersion??1})`:"待传底图",`${h.placedCount}/${h.deviceCount}`,`${h.boundVerifiedCount}/${h.deviceCount}`,`${h.onlineCount}/${h.deviceCount}`,h.deferred?"本期不纳入":h.deviceCount===0?"未部署":h.syncDirty?"待同步":"已同步",h.deferred?"不适用":h.deviceCount===0?"未部署":h.fttRecord?"已通过":"未自检",I.label,I.currentVersionTag||"—",h.blockers.join(" / ")||"无"].map(E).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),..._e.flatMap(m=>(me.get(m.id)??[]).map(h=>[we(m.id),h.name,h.category,xo(h.logicalZoneId),h.planPoint?`${Math.round(h.planPoint.x*100)}%/${Math.round(h.planPoint.y*100)}%`:"未标记",h.hardwareBinding?`${h.hardwareBinding.protocol} ${h.hardwareBinding.networkAddress}`:"未绑定",h.physicalInstalled?"已复核":"待复核",h.connectivity==="online"?"在线":h.connectivity==="unknown"?"待入网":"离线"].map(E).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...H.filter(m=>_e.some(h=>h.id===m.floorId)).map(m=>{const h=cn(C,m),I=se[m.id],N=I?.signedOffBy?`签收:${I.signedOffBy}`:I?.rejectedBy?`退回:${I.rejectedBy}`:"—";return[m.versionTag,we(m.floorId),`${m.verifiedCount}/${m.deviceCount}`,h.actionLabel,h.validityLabel,h.latestEffectiveVersion,m.frozenBy,N,m.frozenAt,m.note??""].map(E).join(",")})],Ve=new Blob([`\uFEFF${Se.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),gt=URL.createObjectURL(Ve),r=document.createElement("a");r.href=gt,r.download=`pacom-deployment-checklist-${Rs(C).replaceAll(" / ","-")}.csv`,r.click(),URL.revokeObjectURL(gt);return}const K=v==="device_list"?Ei(C):te,$e=(v==="device_list"&&c.level!=="floor"?Object.entries(Ae):y&&Ae[y]?[[y,Ae[y]]]:[]).filter(([,_e])=>_e.state!=="loaded");if($e.length>0&&K.length===0){it(`当前范围设备列表读取失败或无权查看，无法导出：${$e.map(([,_e])=>_e.message).filter(Boolean).join("；")}`),A();return}const Xe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...K.map(_e=>[Ea(D,_e.floorId,!0),_e.name,_e.category,xo(_e.logicalZoneId),_e.planPoint?`${Math.round(_e.planPoint.x*100)}%/${Math.round(_e.planPoint.y*100)}%`:"未标记",_e.hardwareBinding?`${_e.hardwareBinding.protocol} ${_e.hardwareBinding.networkAddress}`:"未绑定",_e.physicalInstalled?"已复核":"待复核",_e.connectivity==="online"?"在线":_e.connectivity==="unknown"?"待入网":"离线"].map(E).join(",")),...$e.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...$e.map(([_e,Re])=>[we(_e),Re.state==="forbidden"?"无权查看（403）":"读取失败",Re.message??""].map(E).join(","))]:[]],nt=new Blob([`\uFEFF${Xe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ke=URL.createObjectURL(nt),Ne=document.createElement("a");Ne.href=Ke,Ne.download="pacom-device-list.csv",Ne.click(),URL.revokeObjectURL(Ke),$e.length>0&&(it(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${$e.map(([_e])=>we(_e)).join("、")}`),A())}async function Vi(E){const C=D.buildings.find(K=>K.id===E);if(!C||!e.upsertFloor)return 0;const we=Eo(C,Qt(C.id));for(const K of we)await e.upsertFloor({buildingId:C.id,kind:K.kind,level:K.level,name:K.name});return we.length}function Wi(E,C){const we=Ne=>`"${String(Ne).replaceAll('"','""')}"`,K=cn(aa(),E,C),$e=[`[PACOM Station 单批交付快照 - ${E.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[E.versionTag,K.actionLabel,K.validityLabel,K.latestEffectiveVersion,C.floorName,C.planVersion>0?`v${C.planVersion}`:"无底图",`v${C.edgeSyncVersion}`,`${E.verifiedCount}/${E.deviceCount}`,E.frozenBy,E.frozenAt,C.signedOffBy??"—",C.signedOffAt??"—",C.rejectedBy??"—",C.rejectReason??"—",C.signOffNote??E.note??""].map(we).join(","),"","[逐设备核验快照]",...C.snapshotSource==="legacy_missing"?[we("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...C.devices.map(Ne=>[Ne.name,Ne.category,Ne.zoneLabel,Ne.placed&&Ne.planX!==void 0&&Ne.planY!==void 0?`${Math.round(Ne.planX*100)}%/${Math.round(Ne.planY*100)}%`:Ne.placed?"已标记":"未标记",Ne.gatewayName??"—",Ne.bound?`${(Ne.protocol??"").toUpperCase()} ${Ne.address??""}`:"未绑定",Ne.portOrChannel??"—",Ne.paramsSummary??"默认参数",Ne.physicalInstalled?"已复核":"待复核",Ne.connectivity==="online"?"在线":Ne.connectivity==="unknown"?"待入网":"离线"].map(we).join(","))]],Xe=new Blob([`\uFEFF${$e.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),nt=URL.createObjectURL(Xe),Ke=document.createElement("a");Ke.href=nt,Ke.download=`pacom-snapshot-${E.versionTag}.csv`,Ke.click(),URL.revokeObjectURL(nt)}function rs(){return c.level==="all-projects"?Pe.size:Number(Pe.has(c.projectId))}function Hi(){const E=sn(Te,c,s.scope).filter(wo).length,C=rs(),K=(E?`当前范围有 ${E} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(C?`${C} 个项目的通道未能读取。`:""),$e=(Xe,nt,Ke,Ne)=>`
      <button type="button" class="pacom-unified-item" aria-current="${v===Xe}" data-dep-nav="${Xe}" ${Ne&&Ke?`data-dep-hint="${i(Ne)}"`:""}>
        ${nt?je(nt,16):""}
        <span>${xn[Xe].title}</span>
        ${Ke?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Ke}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${La||Y?'inert aria-disabled="true"':""}>
        ${$e("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${v.startsWith("device_")&&!j}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${j}" aria-controls="dep-device-children" aria-label="${j?"收起":"展开"}设备部署子菜单">${je("network",16)}${je("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${j?"":"hidden"}>
            ${$e("device_marking")}
            ${$e("device_list")}
            ${$e("device_groups")}
            ${$e("device_network",void 0,y&&c.level==="floor"&&x.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${$e("connections","plug",E?"crit":C?"warn":void 0,K)}
        ${$e("acceptance","clipboard-check")}
      </nav>
    `}function ds(E){if(D.projects.length===0)return"";if(v==="project_config"){if(w!=="overview")return"";const C=ua(E,l.spatial,"待后端空间建档接口对接"),we=D.buildings.some(K=>K.projectId===oe);return`
        ${E?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${C}>${je("plus",16)} 创建项目</button>`:""}
        ${we&&E?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-bld="1" ${ua(E,l.createBuilding,"暂不支持创建楼宇与楼层")}>+ 添加楼宇</button>`:""}
      `}if(v.startsWith("device_")&&c.level!=="floor"){const C=v==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(v==="device_network")return"";const we=v==="device_groups",K=ln(aa()).length?ua(E,we?l.deviceGroups:l.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return C+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(we?"group":"device")+'" '+K+">"+(we?"+ 新建分组":"+ 新增设备")+"</button>"}if(v==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ua(E,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!E||te.length===0?`disabled title="${E?Ae[y]?.state!=="loaded"?i(Ae[y]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ua(E,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${ua(E,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(v==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ua(E,l.edgeSync,"待后端边缘同步接口对接")}>${x.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(v==="connections"){const C=ua(E,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${It}" aria-label="更多操作" title="更多操作">${je("more-horizontal",16)}</button>
          ${It?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${C}>
                     ${je("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${ua(E,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Lo(E){return{floor:E,zones:D.zones.filter(C=>C.floorId===E.id),devices:te.filter(C=>C.floorId===E.id),canWrite:C=>!!e.upsertZone&&s.scope.canEditDeployment&&s.scope.allowedFloorIds.includes(E.id)&&(!s.scope.allowedZoneIds?.length||!!(C&&s.scope.allowedZoneIds.includes(C)))}}function cs(E){Qe(),Rt={title:`删除功能区「${E.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:E.id,revision:E.revision??0}},A()}function ps(E){return!!e.saveFloorManagementBoundary&&s.scope.canEditDeployment&&!s.scope.allowedZoneIds?.length&&s.scope.allowedFloorIds.includes(E)}function aa(){return{session:s,canDiagnose:!!e.runDeploymentDiagnostic,canEdit:s.scope.canEditDeployment,isDemoMode:e.mode==="demo",caps:l,tree:D,activeNav:v,projectDrill:w,activeProjectId:oe,activeBuildingId:xe,activeFloorId:y,floorDevices:v==="device_list"&&c.level!=="floor"?[...me.values()].flat():te,buildingDevicesByFloor:me,floorDeviceLoadState:Ae,lightMarkers:qe,meshRoles:ae,edgeSync:x,edgeSyncByFloor:_,deviceParams:J,groups:fe,floorDocs:Fe,connections:Te,unreadConnectionProjects:rs(),buildingDeliveries:H,deliverySnapshotMetaMap:se,floorCurrentSignatures:Z,planChangeAlerts:T,floorFttRecords:V,deferredFloorIds:ue,floorListFilter:P,floorListSearch:le,l2MoreOpen:R,batchAreaOpen:G,batchAreaIncludeBelow:ye,batchAreaIncludeRoof:ke,floorDetailTab:Je,editingZoneId:ot,canvasBrush:ut,canvasSearch:Me,canvasNotice:tt,deviceFilter:Ce,hudPoolOpen:rt,drawerOpen:mt,drawerTab:Mt,selectedId:Ye,bindingDraft:vt,bindingDraftVersion:Ye?Bt.get(Ye)?.version:void 0,editingDeviceMeta:Lt,placingMode:St,zoom:_t,panX:ht,panY:Nt,listSearch:xa,inventoryView:ja,groupSearch:un,selectedGroupId:mn,listStatusFilter:Ca,listCategoryFilter:ia,topoMode:Bn,meshFindings:fn,connViewMode:Fa,connSearch:Jt,connStatusFilter:la,expandedConnId:Ut,selectedTopoConnId:Ut,viewScope:c,connMenuOpenId:Pt,copiedEndpointId:vn,connMoreOpen:It,acceptanceFilter:de,progressView:M,batchFttResult:Ie,modalError:pe,returnTrail:De,showNewProjectModal:ct,registration:pt,organizationName:o,projFormDraft:dt,showEditProjectModal:Ue,showNewBuildingModal:et,bldFormDraft:We,editingBuildingId:st,showNewFloorModal:jt,floorFormDraft:gn,showBatchModal:Da,batchDropActive:bn,pendingBatchUploads:Gt,batchBusy:Aa,batchCompleted:hn,copyZoneSourceFloorId:wn,copyTargetFloorIds:ra,showNewDevModal:Pn,groupModal:Ct,connModal:$n,connFormDraft:Za,showFreezeModal:zn,freezeTargetFloorId:Nn,snapshotDetailModal:qt,snapshotRejectOpen:Ga,snapshotRejectReason:Sn,planSwapReviewFloorId:Un,confirmDialog:Rt,lightboxPlan:da,sortedBuildingFloors:Qt,getZoneLabel:xo}}const us=new Map;let Yn;const Zi=Nl(t);function Gi(E){const C=Oe;if(E.matches("[data-create-project]")&&pt){xt=new AbortController,Al(E,pt,e.projectMap,async Re=>{if(C!==Oe||!t.isConnected||C.saving||!s.scope.canEditDeployment||!e.createProject)throw Error("当前账号无法创建项目。");C.saving=!0;let Se;try{Se=await e.createProject(Re)}finally{C.saving=!1}C!==Oe||!t.isConnected||(Qe(),await Hn(Se))},xt.signal);return}const we=E.matches("[data-save-project]"),K=E.matches("[data-create-bld]"),$e=C.project,Xe=C.building,nt=()=>s.scope.canEditDeployment&&(we?!!e.updateProject&&!!$e&&s.scope.allowedProjectIds.includes($e.id):K?!!e.createBuildingWithFloors&&s.scope.allowedProjectIds.includes(E.dataset.createBld??""):!!e.updateBuilding&&!!Xe&&s.scope.allowedBuildingIds.includes(Xe.id));if(!we&&K&&Wl(E),we){const Re=E.querySelector("[name=pProvince]"),Se=E.querySelector("[name=pCity]");Re.addEventListener("change",()=>{const Ve=Na[Re.value]??[];Se.innerHTML=ta(Ve,Ve.length===1?Ve[0]:"","城市"),Se.disabled=!Re.value})}C.deletion&&(En(),E.querySelector("[data-retry-object-inventory]").onclick=()=>{_o()});const Ke=Re=>{const Se=E.querySelector('button[type="submit"]');let Ve=!1;if(we){const gt=E.querySelector('[name="pConfirmLocation"]'),r=tr(E,dt?.imageUrl);Re instanceof HTMLInputElement&&["pLng","pLat"].includes(Re.name)&&(r.lng!==dt?.lng||r.lat!==dt?.lat)&&(gt.checked=r.confirmed=!1),Re instanceof HTMLSelectElement&&Re.name==="pCrs"&&(gt.checked=r.confirmed=!1);const m=Mi(r,$e?.location),h=E.querySelector("[data-manual-crs]");h&&(h.hidden=!(m.changed&&m.point&&m.valid));const I=gt.closest("label");I.hidden=!(m.changed&&m.valid),I.hidden&&(gt.checked=r.confirmed=!1),I.querySelector("span").textContent=m.point?"确认更新以上坐标"+(r.crs||$e?.location?.crs?`（${r.crs??$e?.location?.crs}）`:""):"确认清除项目坐标",E.querySelector("[data-coordinate-error]").hidden=m.valid,dt=r;const N=Vs(r,$e);Ve=!!N&&Object.keys(N).length>0}else{const gt=ar(E,We?.imageUrl);if(We=gt,K)Ve=!!gt.name.trim()&&$o(gt).ok;else if(Xe){const r=Ws(gt,Xe);Ve=!!r&&Object.keys(r).length>0}}Se.disabled=!nt()||C.saving||C.readingImage||!Ve||E.matches(":invalid")};E.addEventListener("input",Re=>Ke(Re.target)),E.addEventListener("change",Re=>Ke(Re.target)),Ke(),C.saving&&Ne();function Ne(){E.setAttribute("aria-busy","true"),E.querySelectorAll("input,button,select,textarea").forEach(Re=>{Re.disabled=!0})}const _e=E.querySelector("[data-object-image]");_e.addEventListener("cancel",()=>_e.focus({preventScroll:!0})),_e.addEventListener("change",async()=>{const Re=_e.files?.[0];if(!Re||!nt()||C.saving)return;const Se=++C.imageSequence;C.readingImage=!0,_e.value="",_e.focus({preventScroll:!0}),pe="",E.querySelector("[data-object-error]").textContent="",Ke();try{const Ve=await go(Re,we?1400:1200,we?.82:.84);if(C!==Oe||Se!==C.imageSequence||!t.isConnected)return;we&&dt&&(dt.imageUrl=Ve),!we&&We&&(We.imageUrl=Ve)}catch(Ve){if(C!==Oe||Se!==C.imageSequence)return;pe=Zt(Ve)}finally{C===Oe&&Se===C.imageSequence&&t.isConnected&&(C.readingImage=!1,A())}}),E.addEventListener("submit",async Re=>{if(Re.preventDefault(),C!==Oe||C.saving||C.readingImage||!nt()||(Ke(),E.querySelector('button[type="submit"]').disabled||!E.reportValidity()))return;const Se=dt,Ve=We;C.saving=!0,Ne();let gt,r;try{if(we&&Se){const m=Vs(Se,$e,new Date().toISOString());await e.updateProject($e.id,m),r=`已保存项目「${Se.name.trim()}」信息。`}else if(Ve&&K){const m=$o(Ve);if(!m.ok||!Ve.floorMode)throw new Error("请检查楼层范围。");const h={projectId:E.dataset.createBld,name:Ve.name.trim(),managedFloorMode:Ve.floorMode,aboveFloors:m.aboveFloors,belowFloors:m.belowFloors,hasRoof:m.hasRoof,areaSqm:Ve.area?Number(Ve.area):null,imageUrl:Ve.imageUrl,floors:m.floors.map(be=>({...be,areaSqm:be.kind==="above"&&Ve.stdFloorArea?Number(Ve.stdFloorArea):null}))},I=JSON.stringify(h);C.createRequest?.key!==I&&(C.createRequest={key:I,id:crypto.randomUUID()});const N=await e.createBuildingWithFloors({...h,requestId:C.createRequest.id});if(C!==Oe||!t.isConnected)return;Ka(),xe=N.building.id;const ne=N.floors.length===1?N.floors[0]:void 0;y=ne?.id??"",w=ne?"floor":"building",Je="zones",P="all",le="",gt={selector:"[data-project-location-current]"},r=ne?`已创建「${N.building.name}」，请上传 ${ne.name} 底图。`:`已创建「${N.building.name}」及 ${N.floors.length} 个楼层。`}else{const m=Ws(Ve,Xe);await e.updateBuilding(Xe.id,m),r=`已保存楼宇「${Ve.name.trim()}」参数。`}}catch(m){C===Oe&&t.isConnected&&(C.saving=!1,pe=Zt(m),A());return}if(!(C!==Oe||!t.isConnected)){C.saving=!1,Qe(),at=r,gt&&(L=gt);try{await Dt(void 0,void 0,!0)}catch{Tt="已保存。页面加载失败，请刷新后继续。",A()}}})}function A(){xt?.abort();const E=Zi();Yn?.(),v!==B&&v.startsWith("device_")&&(j=!0),B=v,Pi(),d.close();const C=aa(),{canEdit:we}=C,K=s.scope.activeOverrides.find(h=>h.module==="deployment"&&h.status==="active"),$e=K?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${K.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${i(K.approvedBy)} ｜ 到期自动收回：${i(K.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${i(K.reason)}</span>
          </div>
        </div>`:"",Xe=xn[v],nt=!!D.projects.length&&c.level!=="floor"&&["device_marking","device_groups","device_network"].includes(v),Ke=v==="device_marking"&&!nt,Ne=v==="project_config"&&w!=="overview",_e=D.projects.length&&!Ne?So({tree:D,session:s,scope:c,maxGranularity:Xe.granularity,isOpen:S,searchKeyword:Q,placement:"content"}):"",Re=qa?.request,Se=Re&&Kn(Re)?qa:void 0,Ve=Se?.request.kind==="connection_probe"?[Se.request.objectId]:Se?.request.deviceIds??[],gt=Se?`<details class="dep-receipts"><summary>逐对象回执（${Se.receipt.results.length} / ${Ve.length}）</summary>
      ${Ve.map(h=>{const I=Se.receipt.results.find(ne=>ne.targetId===h),N=te.find(ne=>ne.id===h)?.name??Te.find(ne=>ne.id===h)?.name??h;return`<p>${i(N)} · ${I?{queued:"已排队",confirmed:"已确认",failed:"失败"}[I.status]:"待回读"} ${I?`<time>${i(I.recordedAt)}</time> ${i(I.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",r=(Tt?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${i(Tt)}</span>
           ${va?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${va.nav}">${i(va.label)}</button>`:""}
         </div>`:"")+gt,m=Ha?{dialogs:ql(C,Ha),evidenceDock:""}:Hl(C);if(On(t,"deployment",{scrollContext:[v,c,w,oe,xe,y,ja,Fa,M],menu:Hi(),status:we?K?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:m.evidenceDock,dialogs:m.dialogs,body:`
          ${Y?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title">项目配置</h2>
                <p role="status">已创建「${i(Y.name)}」，${i(U)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${ie?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${ie?"disabled":""}>返回可访问项目</button></div></section>`:La?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${La.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Ke?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Xe.title}</h2>
                        ${De?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${i(De.label)}</span></button>`:""}
                      </div>
                      ${v==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${Xe.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${ds(we)}
                    </div>
                  </div>
                  ${_e}
                  ${$e}
                  ${r}
                  ${Gl(C)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${Ne?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${v==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Xe.title}</h2>
                              ${De?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${i(De.label)}</span></button>`:""}
                            </div>
                            ${v==="project_config"&&!D.projects.length?"":`<p class="pacom-unified-subtitle">${Xe.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${ds(we)}
                          </div>
                        </div>`}
                  ${Ne&&De?`<button type="button" class="dep-return-pill" data-return-trail>${je("arrow-left",14)} 返回${i(De.label)}</button>`:""}
                  ${_e}
                  ${$e}
                  ${at?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(at)}</span></div>`:""}
                  ${r}
                  ${nt?Ml(C,Be):v==="project_config"?Ql(C,h=>p.render(h,ps(h.id)),h=>u.render(Lo(h))):v==="device_list"?Kl(C):v==="device_groups"?Yl(C):v==="device_network"?Jl(C):v==="connections"?Pl(C):zl(C)}
                </div>
              </div>`}
      `}),Yi(),d.bind(t),E(),L){const{selector:h,scrollTop:I}=L;L=void 0;const N=t.querySelector("#deployment-content");N&&I!==void 0&&(N.scrollTop=I),(t.querySelector(h)??t.querySelector("[data-project-location-current]"))?.focus({preventScroll:I!==void 0})}}function ms(E,C){const we=E==="project"?!!e.deleteProject:!!e.deleteBuilding;Oe.deletion=Ns(E,C,ve,s.scope,we,me,Ae)}function En(){const E=t.querySelector(".dep-object-danger"),C=Oe.deleteIssue??Oe.deletion?.status();if(!E||!C)return;const we=E.querySelector("[data-delete-reason]"),K=E.querySelector("[data-retry-object-inventory]"),$e=E.querySelector("[data-delete-proj], [data-delete-building]");K===document.activeElement&&C.state!=="retry"&&we.focus({preventScroll:!0}),K.hidden=C.state!=="retry",K.disabled=Oe.saving,$e.disabled=Oe.saving||C.state!=="ready",we.textContent=C.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function _o(){const E=Oe;if(!E.deletion||E.saving||E.deleteIssue&&E.deleteIssue.state!=="retry")return;const C=()=>Oe===E&&t.isConnected;if(E.deleteIssue){const{kind:K,id:$e}=E.deletion;E.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},En();try{const[Xe,nt]=await Promise.all([e.getSession(),e.getSpatialTree()]);if(!C())return;if(!Xe)throw new Error("无权继续删除，请重新登录。");E.deletion=Ns(K,$e,nt,Xe.scope,!0,new Map,{}),E.deleteIssue=void 0}catch(Xe){C()&&fs(E,Xe);return}}const we=E.deletion.readMissing(K=>e.getFloorDevices(K),C);En(),await we,C()&&En()}function fs(E,C){const{status:we,detail:K}=oa(C);E.deleteIssue={state:we==="forbidden"?"blocked":"retry",reason:K||"删除未获确认，请重新核查。"},En()}function Jn(E,C){const we=Oe.deletion;if(!s.scope.canEditDeployment||!we||we.id!==C||we.kind!==E)return"无法核实该对象的删除权限。";const K=Oe.deleteIssue??we.status();return K.state==="ready"?"":K.reason}async function Ki(E){if(Oe.saving)return;const C=Oe,we=E.kind==="delete_project"||E.kind==="delete_building";if(we){C.saving=!0;const K=t.querySelector("[data-confirm-dialog-ok]");K&&(K.disabled=!0)}try{if(E.kind==="delete_project"){const K=D.projects.find(nt=>nt.id===E.projectId);if(!K||!e.deleteProject)throw new Error("当前对象不可删除。");const $e=Jn("project",K.id);if($e)throw new Error($e);const Xe=D.projects.indexOf(K);if(await e.deleteProject(K.id),C!==Oe||!t.isConnected)return;C.saving=!1,Qe(),w="overview",at=`已删除项目「${K?.name??E.projectId}」。`,await Fo({kind:"project",index:Xe})}else if(E.kind==="delete_building"){const K=D.buildings.find(nt=>nt.id===E.buildingId);if(!K||!e.deleteBuilding)throw new Error("当前对象不可删除。");const $e=Jn("building",K.id);if($e)throw new Error($e);const Xe=D.buildings.filter(nt=>nt.projectId===K.projectId).indexOf(K);if(await e.deleteBuilding(K.id),C!==Oe||!t.isConnected)return;C.saving=!1,Qe(),w="overview",at=`已删除楼宇「${K?.name??E.buildingId}」。`,await Fo({kind:"building",index:Xe})}else if(E.kind==="delete_floor"){const K=D.floors.find($e=>$e.id===E.floorId);await e.deleteFloor?.(E.floorId),Qe(),w="building",at=`已删除楼层「${K?.name??E.floorId}」。`,await Dt()}else if(E.kind==="clear_floor_plan"){const K=D.floors.find($e=>$e.id===E.floorId);K&&await e.upsertFloor?.({id:K.id,buildingId:K.buildingId,kind:K.kind,level:K.level,name:K.name,areaSqm:K.areaSqm,expectedPlanVersion:K.plan?.planVersion??0,planImageUrl:null}),Qe(),at=`已清空「${K?.name??""}」平面底图。`,await Dt()}else if(E.kind==="delete_zone"){const K=D.zones.find($e=>$e.id===E.zoneId);await e.deleteZone?.(E.zoneId,E.revision),K&&u.removed(K.floorId,K.id),ot===E.zoneId&&(ot=null),L={selector:"[data-zone-choice]"},Qe(),at=`已删除功能区「${K?.name??""}」。`,await Dt()}else if(E.kind==="delete_doc"){const K=Fe.find($e=>$e.id===E.docId);await e.deleteFloorDoc?.(E.docId),Qe(),at=`已移除工程资料「${K?.name??""}」。`,await lt(),A()}else if(E.kind==="delete_device"){const K=te.find($e=>$e.id===E.deviceId);await e.deleteDeploymentDevice?.(E.deviceId),Ye===E.deviceId&&(Ye=null,mt=!1,Lt=!1,vt=null),Qe(),at=`已删除设备「${K?.name??""}」（关联分组与灯点已同步清理）。`,await ea(),await lt(),A()}else if(E.kind==="delete_group"){const K=fe.find($e=>$e.id===E.groupId);await e.deleteDeviceGroup?.(E.groupId),Qe(),at=`已删除设备分组「${K?.name??""}」。`,await lt(),A()}else if(E.kind==="delete_connection"){const K=Te.find($e=>$e.id===E.connectionId);await e.deleteConnection?.(E.connectionId),Qe(),at=`已删除接入通道「${K?.name??""}」。`,await _a(),A()}else E.kind==="restart_edge"&&(await e.restartEdgeService?.(E.projectId),Qe(),at="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",A())}catch(K){if(we&&C===Oe&&t.isConnected){C.saving=!1,Rt=null,fs(C,K),A(),(t.querySelector("[data-retry-object-inventory]:not([hidden])")??t.querySelector("[data-delete-reason]"))?.focus();return}if(we)return;Qe(),it(K),A()}}let qo="binding";function vs(){if(mt=!1,St=!1,Lt=!1,A(),!Ye)return;const E=CSS.escape(Ye);(v==="device_list"?t.querySelector(qo==="binding"?`[data-view-binding="${E}"]`:`[data-object-actions="dep-device-${E}"]`):t.querySelector(`button.pacom-pin[data-pick-dev="${E}"]`)??t.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Yi(){t.querySelector("[data-reload-created]")?.addEventListener("click",()=>{Y&&Hn(Y)}),t.querySelector("[data-return-projects]")?.addEventListener("click",()=>{Y&&Hn(Y,!0)}),t.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{La&&(r.currentTarget.disabled=!0,Fo(La))}),t.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const m=t.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(m){if(!CSS.supports("position-area","bottom span-left")){const h=m.getBoundingClientRect();r.style.left=Math.max(8,Math.min(h.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(h.bottom+r.offsetHeight+8<innerHeight?h.bottom+4:Math.max(8,h.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const E=w==="overview"&&v==="project_config"?oe:xe,C=us.get(E)??{projectZoom:1,floorZoom:1,detail:!0};if(us.set(E,C),Yn=Bl(t,C),t.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(qa){const r=qa.request;Ya(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),v==="project_config"&&w==="floor"){const r=D.floors.find(m=>m.id===y&&m.buildingId===xe);r&&p.bind(t,r,ps(r.id),async m=>{if(!e.saveFloorManagementBoundary||m.floorId!==y||v!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const h=await e.saveFloorManagementBoundary(m);return D={...D,floors:D.floors.map(I=>I.id===h.id?h:I)},v==="project_config"&&w==="floor"&&y===h.id&&A(),h}),r&&u.bind(t,Lo(r),{save:m=>{if(!e.upsertZone||v!=="project_config"||w!=="floor"||y!==m.floorId)throw new Error("请返回原楼层后保存功能区。");return e.upsertZone(m)},saved:m=>{D={...D,zones:D.zones.some(h=>h.id===m.id)?D.zones.map(h=>h.id===m.id?m:h):[...D.zones,m]},v==="project_config"&&w==="floor"&&y===m.floorId&&(Ft(`已保存「${m.name}」的功能区轮廓。`),A(),t.querySelector("[data-zone-choice]")?.focus())},remove:cs,reload:Dt})}Io(t,{onToggle:()=>{S=!S,A(),t.querySelector(S?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onSearch:r=>{Q=r,A();const m=t.querySelector("[data-global-space-search]");m&&(m.focus(),m.setSelectionRange(r.length,r.length))},onPick:async r=>{const m=ba(D,r,oe);S=!1,Q="",at="",Tt="",v==="project_config"&&Ka(),(v==="connections"||v==="acceptance"||m.level==="project")&&(he=m),v==="connections"&&(la="all",Jt="",Ut=null,Pt=null),c=m,oe=m.level==="all-projects"?D.projects[0]?.id??"":m.projectId,m.level==="floor"?Xt(m.floorId):(xe=m.level==="building"?m.buildingId:"",y="",Ye=null,mt=!1,St=!1),v==="project_config"&&(w="overview",L={selector:"[data-project-config-heading]",scrollTop:$.get(oe)}),De=null,await Promise.all([ea(),_a(),lt()]),A(),t.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const we=t.querySelector("[data-device-disclosure]");function K(r){j=r,t.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(v.startsWith("device_")&&!r));const m=t.querySelector("#dep-device-children");m&&(m.hidden=!r),we?.setAttribute("aria-expanded",String(r)),we?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}we?.addEventListener("click",()=>K(!j)),t.querySelector("[data-device-entry]")?.addEventListener("click",()=>{K(!0);const r=v.startsWith("device_")?v:"device_marking",m=t.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===v?m?.focus():m?.click()}),t.querySelector("[data-pick-target]")?.addEventListener("click",r=>{Qe(),Ha=r.currentTarget.dataset.pickTarget==="group"?"group":"device",A()}),t.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const m=Ha,h=String(new FormData(r.currentTarget).get("target")??"");if(!m||!s.scope.canEditDeployment||!ln(aa()).some(N=>N.id===h))return;const I=c;Qe(),Xt(h),De={nav:v,label:xn[v].title,scope:I,floorId:h},await lt(),A(),t.querySelector(m==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),t.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const m=r.dataset.deployFloor,h=c;D.floors.some(I=>I.id===m)&&(Xt(m),De={nav:v,label:"楼层列表",scope:h,floorId:m},await lt(),A(),t.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),t.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.depNav??"project_config",h=!!r.closest(".pacom-unified-rail"),I=m==="connections"&&h;if(!(v===m&&h&&!I)){if(I&&(he=c,la=sn(Te,c,s.scope).some(wo)?"attention":"all",Jt="",Ut=null),m.startsWith("device_")&&(j=!0),Ka(),v=m,mt=!1,St=!1,It=!1,Pt=null,R=!1,De=null,at="",tt="",Tt="",va=null,m==="project_config"){ss(O),await Dt();return}if((m==="acceptance"||m==="connections")&&(he.level!=="all-projects"&&he.projectId!==oe&&(he=ba(D,void 0,oe)),c=he),c.level==="floor"?Xt(c.floorId):(y="",xe=c.level==="building"?c.buildingId:"",Ye=null),In(),await Promise.all([ea(),_a()]),await lt(),A(),h){const N=I&&la==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${m}"]`;t.querySelector(N)?.focus({preventScroll:!0})}}})}),t.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!De)return;const{nav:r,projectOrigin:m,scope:h,deviceId:I,floorId:N}=De;if(h&&(c=ba(D,h,oe),(r==="connections"||r==="acceptance")&&(he=c),y=c.level==="floor"?c.floorId:"",xe=c.level==="floor"||c.level==="building"?c.buildingId:"",c.level!=="all-projects"&&(oe=c.projectId),mt=!1,Ye=null),De=null,v=r,at="",tt="",Tt="",r==="project_config"){ss(m),await Dt();return}await ea(),r==="connections"&&await _a(),await lt(),A(),N&&t.querySelector(`[data-deploy-floor="${CSS.escape(N)}"], [data-matrix-floor="${CSS.escape(N)}"]`)?.focus(),I&&t.querySelector(`[data-open-scoped-device="${CSS.escape(I)}"], [data-topo-jump="${CSS.escape(I)}"], [data-matrix-device="${CSS.escape(I)}"]`)?.focus(),Ye&&t.querySelector(`[data-topo-jump="${CSS.escape(Ye)}"]`)?.focus({preventScroll:!0})}),t.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{tt="",A()}),t.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),R=!R,A()}),t.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{R=!1,G=!G,A()}),t.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(ye=r.checked),r.dataset.batchAreaOpt==="roof"&&(ke=r.checked),A()})}),t.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{G=!1,A()}),t.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,h=m.dataset.applyBatchArea,I=Number(new FormData(m).get("batchStdArea")??0);if(!Number.isFinite(I)||I<=0)return;const N=Qt(h).filter(ne=>ne.areaSqm?!1:ne.kind==="above"?!0:ne.kind==="below"?ye:ne.kind==="roof"?ke:!1);if(N.length===0){it("当前勾选范围内没有空缺面积的楼层。"),A();return}try{for(const ne of N)await e.upsertFloor?.({id:ne.id,buildingId:ne.buildingId,kind:ne.kind,level:ne.level,name:ne.name,areaSqm:I});G=!1,Ft(`已为 ${N.length} 个楼层（${N.map(ne=>ne.name).slice(0,4).join("、")}${N.length>4?" 等":""}）批量填入面积 ${I} m²。`),await Dt()}catch(ne){it(ne),A()}}),t.querySelectorAll("[data-drill-building]").forEach(r=>{const m=async()=>{const h=r.dataset.drillBuilding;if(!h)return;const I=D.buildings.find(N=>N.id===h);I&&(Ka(),oe=I.projectId,xe=I.id,y="",Ye=null,mt=!1,St=!1,R=!1,P="all",le="",w="building",L={selector:"[data-project-location-current]",scrollTop:$.get(I.id)},In(),await ea(),await lt(),A())};r.addEventListener("click",h=>{const I=h.target?.closest("button, label, input");I&&I!==r||m()}),r.addEventListener("keydown",h=>{!(r instanceof HTMLButtonElement)&&(h.key==="Enter"||h.key===" ")&&h.target===r&&(h.preventDefault(),m())})}),t.querySelectorAll("[data-proj-drill]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.projDrill??"overview";L=m==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(y)}"]`,scrollTop:$.get(xe)}:{selector:`[data-drill-building="${CSS.escape(xe)}"]`,scrollTop:$.get(oe)},w=m,In(),ot=null,R=!1,at="",Tt="",va=null,A()})}),t.querySelector("[data-switch-drill-building]")?.addEventListener("change",async r=>{const m=r.currentTarget.value,h=D.buildings.find(I=>I.id===m);!m||!h||(Ka(),oe=h.projectId,xe=h.id,y="",Ye=null,mt=!1,St=!1,R=!1,P="all",le="",L={selector:"[data-switch-drill-building]",scrollTop:$.get(h.id)},In(),await ea(),await lt(),A())});const $e=async r=>{D.floors.some(m=>m.id===r&&m.buildingId===xe)&&(Ka(),Xt(r),w="floor",L={selector:"[data-rail-pick][aria-pressed=true]"},await lt(),A())};t.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",m=>{if(m.target?.closest("button, label, input, [data-stop-row]"))return;const h=r.dataset.drillFloor;h&&$e(h)})}),t.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const h=r.dataset.drillFloorBtn;h&&$e(h).then(()=>{r.hasAttribute("data-rail-pick")&&t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),t.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{P=r.dataset.floorListFilter??"all",A()})}),t.querySelector("[data-floor-list-search]")?.addEventListener("input",r=>{le=r.currentTarget.value,A();const m=t.querySelector("[data-floor-list-search]");m&&(m.focus(),m.setSelectionRange(le.length,le.length))}),t.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{Je=r.dataset.floorDetailTab??"zones",A()})}),t.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async m=>{m.stopPropagation();const h=r.dataset.jumpFloorMarking,I=D.floors.find(N=>N.id===h&&N.buildingId===xe);I&&(De={nav:"project_config",label:`${I.name} 配置`,projectOrigin:{level:"floor",projectId:oe,buildingId:xe,floorId:I.id}},Xt(I.id),v="device_marking",await lt(),A())})}),t.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const m=r.currentTarget.dataset.jumpFloorConfig;m&&Xt(m),v="project_config",w=m?"floor":"overview",De=null,await lt(),A()}),t.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",m=>{m.target===r&&(m.preventDefault(),!Oe.saving&&(da?da=null:Vn(),A()))})}),t.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{Oe.saving||(Vn(),A())})}),t.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",m=>{m.target===r&&!Oe.saving&&(Vn(),A())})}),t.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Rt&&Ki(Rt.action)}),t.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{Qe(),ct=!0,pt=qs(),r.focus({preventScroll:!0}),A()})}),t.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Qe(),Oe.project=D.projects.find(r=>r.id===oe),Ue=!0,ms("project",oe),A(),_o()}),t.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{Qe(),et=!0,A()})}),t.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation(),R=!1,Qe(),st=r.dataset.editBuilding??null,Oe.building=D.buildings.find(h=>h.id===st),st&&ms("building",st),r.focus({preventScroll:!0}),A(),_o()})}),t.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{Qe(),jt=!0,A()}),t.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{Qe(),R=!1,Da=!0,A()}),t.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{Qe(),Pn=!0,A()})}),t.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{Qe(),Ct={mode:"create",track:"mesh_auto",draftName:"",draftType:ts.mesh_auto[0],draftMemberIds:[]},A()}),t.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const m=fe.find(h=>h.id===r.dataset.editGroup);m&&(Qe(),Ct={mode:"edit",groupId:m.id,track:m.track,draftName:m.name,draftType:m.groupType,draftMemberIds:[...m.deviceIds]},A())})}),t.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Ct&&(Ct.draftName=r.currentTarget.value)}),t.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Ct&&(Ct.draftType=r.currentTarget.value)}),t.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Ct)return;const m=new Set(Ct.draftMemberIds);r.checked?m.add(r.value):m.delete(r.value),Ct.draftMemberIds=Array.from(m),pe="",A()})}),t.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Ct)return;const m=r.currentTarget.value??"mesh_auto",h=ts[m],I=h.includes(Ct.draftType)?Ct.draftType:h[0],N=new Set((m==="mesh_auto"?te.filter(ka):te).map(ne=>ne.id));Ct={...Ct,track:m,draftType:I,draftMemberIds:Ct.draftMemberIds.filter(ne=>N.has(ne))},A()}),t.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{Qe(),It=!1,Pt=null,$n={mode:"create"};const r=c;Za={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},A()}),t.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.editConn;m&&(Qe(),Pt=null,$n={mode:"edit",connectionId:m},A())})}),t.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.openFreezeFloor??"";Qe(),Nn=m||y,zn=!0,A()})});const Xe=t.querySelector("form.dep-object-form");Xe&&Gi(Xe),t.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.deleteProj,h=D.projects.find(I=>I.id===m);!m||!h||Jn("project",m)||(Rt={title:`删除项目「${h.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:m}},A())}),t.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.deleteBuilding,h=D.buildings.find(I=>I.id===m);!m||!h||Jn("building",m)||(Rt={title:`删除楼宇「${h.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:m}},A())}),t.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async m=>{m.stopPropagation(),R=!1;const h=r.dataset.fillMissingFloors;if(h)try{const I=await Vi(h);Ft(I>0?`已自动补齐 ${I} 个楼层。`:"当前楼宇楼层已完整。"),await Dt()}catch(I){it(I),A()}})}),t.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,h=m.dataset.createFloor,I=new FormData(m),N=String(I.get("fName")??"").trim().toUpperCase(),ne=String(I.get("fArea")??"").trim();if(gn={name:N,area:ne},!N)return;const be=Ta(N)??N;if(Qt(h).some(Vt=>(Ta(Vt.name)??Vt.name.toUpperCase())===be)){pe=`楼层「${N}」已存在，请使用其他名称。`,A(),t.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Et=to(N),bt=Et>=999?"roof":Et<0?"below":"above",ft=Et>=999?99:Et||1;try{const Vt=await e.upsertFloor?.({buildingId:h,kind:bt,level:ft,name:N,areaSqm:ne?Number(ne):null});Qe(),Vt&&(y=Vt.id),at=`已新增楼层「${N}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Dt()}catch(Vt){pe=Zt(Vt),A()}}),t.querySelector("[data-save-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,h=m.dataset.saveFloor,I=D.floors.find(Kt=>Kt.id===h);if(!I)return;const N=new FormData(m),ne=String(N.get("fName")??"").trim()||I.name,be=String(N.get("fArea")??"").trim(),$t=Ta(ne)??ne.toUpperCase();if(Qt(I.buildingId).some(Kt=>Kt.id!==I.id&&(Ta(Kt.name)??Kt.name.toUpperCase())===$t)){Tt=`楼层「${ne}」已存在，请避免重复命名。`,A();return}const bt=to(ne),ft=bt>=999?"roof":bt<0?"below":"above",Vt=bt>=999?99:bt||I.level;try{await e.upsertFloor?.({id:I.id,buildingId:I.buildingId,kind:ft,level:Vt,name:ne,areaSqm:be?Number(be):null}),at=`已保存楼层「${ne}」属性。`,await Dt()}catch(Kt){it(Kt),A()}}),t.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.deleteFloor,h=D.floors.find(I=>I.id===m);!m||!h||(Qe(),Rt={title:`删除楼层「${h.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:m}},A())});async function nt(r,m){const h=D.floors.find(I=>I.id===r);if(h)try{const I=await go(m,1800,.84);await e.upsertFloor?.({id:h.id,buildingId:h.buildingId,kind:h.kind,level:h.level,name:h.name,areaSqm:h.areaSqm,expectedPlanVersion:h.plan?.planVersion??0,planImageUrl:I}),Ie?.floorId===h.id&&(Ie=null),Ft(`已更新「${h.name}」平面底图（${m.name}）。`),await Dt()}catch(I){it(I),A()}}t.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const m=r.dataset.uploadFloor,h=r.files?.[0];m&&h&&nt(m,h)})});const Ke=t.querySelector("[data-single-floor-drop]");Ke&&s.scope.canEditDeployment&&l.spatial&&(Ke.addEventListener("dragover",r=>{r.preventDefault(),Ke.classList.add("is-drop-active")}),Ke.addEventListener("dragleave",()=>{Ke.classList.remove("is-drop-active")}),Ke.addEventListener("drop",r=>{r.preventDefault(),Ke.classList.remove("is-drop-active");const m=Ke.dataset.singleFloorDrop,h=Array.from(r.dataTransfer?.files??[]).find(I=>I.type.startsWith("image/"));m&&h&&nt(m,h)})),t.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.clearFloorPlan,h=D.floors.find(I=>I.id===m);!m||!h||(Qe(),Rt={title:`清空「${h.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:m}},A())}),t.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const h=r.dataset.lbTitle??"平面底图预览",I=r.dataset.lbSrc??"";I&&(da={title:h,imageUrl:I},A())})}),t.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{da=null,A()}),t.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(da=null,A())});function Ne(r,m){if(!r||m.length===0)return;const h=Qt(r),I=new Map;h.forEach(N=>{const ne=Ta(N.name)??N.name.toUpperCase();I.set(ne,I.has(ne)?null:N)}),!Aa&&(Gt.push(...m.map(N=>{const ne=Ta(N.name),be=ne?I.get(ne):void 0;return{id:crypto.randomUUID(),file:N,matchedFloorId:be?.id??null,error:N.type&&!N.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),pe="",Da=!0,A())}t.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const m=r.currentTarget;Ne(m.dataset.batchUploadFloors??"",Array.from(m.files??[]))});const _e=t.querySelector("[data-batch-dropzone]");_e&&s.scope.canEditDeployment&&l.spatial&&(_e.addEventListener("dragover",r=>{r.preventDefault(),bn||(bn=!0,_e.style.borderColor="var(--pacom-accent-solid)",_e.style.background="var(--pacom-accent-soft)")}),_e.addEventListener("dragleave",()=>{bn=!1,_e.style.borderColor="",_e.style.background=""}),_e.addEventListener("drop",r=>{r.preventDefault(),bn=!1;const m=Array.from(r.dataTransfer?.files??[]);Ne(_e.dataset.batchDropzone??"",m)})),t.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const m=Gt.find(h=>h.id===r.dataset.batchOverrideFloor);m&&(m.matchedFloorId=r.value||null,A())})}),t.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Gt=[],A()}),t.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{Aa||(Gt=Gt.filter(m=>m.id!==r.dataset.removeBatchFile),A())}}),t.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Aa||!s.scope.canEditDeployment||!e.upsertFloor)return;const r=Qt(xe);if(!ki(Gt,r).ready){pe="请逐张选择不同的目标楼层，或移除不需要的文件。",A();return}const m=[...Gt];Aa=!0,pe="",A();for(const h of m){const I=r.find(N=>N.id===h.matchedFloorId);try{if(!s.scope.allowedFloorIds.includes(I.id))throw new Error("当前账号无法更换该楼层图纸");const N=await go(h.file,1800,.84);await e.upsertFloor({id:I.id,buildingId:I.buildingId,kind:I.kind,level:I.level,name:I.name,areaSqm:I.areaSqm,expectedPlanVersion:I.plan?.planVersion??0,planImageUrl:N}),Gt=Gt.filter(ne=>ne.id!==h.id),hn.push(`${h.file.name} → ${I.name}`),Ie?.floorId===I.id&&(Ie=null)}catch(N){h.error=Zt(N)}}Aa=!1,Gt.length?pe="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(at=`已导入 ${hn.length} 张底图：${hn.join("、")}。`,Qe()),await Dt(),Da||os()}),t.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const m=hi.find(I=>I.key===r.dataset.applyZoneTpl),h=D.floors.find(I=>I.id===r.dataset.tplFloor);if(!(!m||!h))try{for(const I of m.items)await e.upsertZone?.({floorId:h.id,name:`${h.name} ${I.suffix}`,category:I.category});at=`已按「${m.label}」模板为 ${h.name} 创建 ${m.items.length} 个功能区。`,await Dt()}catch(I){it(I),A()}})}),t.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const m=r.currentTarget,h=m.dataset.attachDoc,I=m.files?.[0],N=D.floors.find(be=>be.id===h);if(!h||!I||!N||!e.attachFloorDoc)return;const ne=I.size>=1024*1024?`${(I.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(I.size/1024))} KB`;try{if(!I.size||I.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const be=await wi(I);await e.attachFloorDoc({floorId:h,name:I.name,category:jl(I.name),boundScope:`${N.name} ｜ 工程资料`,planVersion:N.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:ne,fileUrl:be,mimeType:I.type||void 0}),at=`已为 ${N.name} 关联文档「${I.name}」。`,await lt(),A()}catch(be){it(be),A()}}),t.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const m=r.dataset.docCategory;if(!(!m||!e.updateFloorDocCategory))try{await e.updateFloorDocCategory(m,r.value),at=`已更新资料分类为「${r.value}」。`,await lt(),A()}catch(h){it(h),A()}})}),t.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delDoc,h=Fe.find(I=>I.id===m);!m||!h||(Qe(),Rt={title:`移除工程资料「${h.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:m}},A())})}),t.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const m=Fe.find(I=>I.id===r.dataset.previewDoc);if(!m)return;let h=m.fileUrl;if(e.getFloorDocContent)try{if(h=(await e.getFloorDocContent(m.id)).fileUrl,!h||!/^data:[\w.+/-]*;base64,/i.test(h))throw new Error("附件内容不可用，请重新打开资料。");if(y!==m.floorId||!Fe.some(I=>I.id===m.id))return}catch(I){it(I),A();return}if(h&&(m.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(m.name))){da={title:m.name,imageUrl:h},A();return}if(h){const I=document.createElement("a");I.href=h,I.download=m.name,I.target="_blank",I.rel="noopener noreferrer",I.click(),at=`已打开 / 下载工程附件「${m.name}」。`,A();return}at=`「${m.name}」（${m.category} ｜ ${m.size} ｜ 更新于 ${m.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,A()})}),t.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget.dataset.addZone,h=new FormData(r.currentTarget),I=String(h.get("zoneName")??"").trim(),N=String(h.get("zoneCat")??"office");if(I)try{await e.upsertZone?.({floorId:m,name:I,category:N}),at=`已添加功能区「${I}」。`,await Dt()}catch(ne){it(ne),A()}}),t.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const m=D.floors.find(I=>I.id===y),h=D.zones.find(I=>I.id===r.dataset.zoneListDraw&&I.floorId===y);!m||!h||!Lo(m).canWrite(h.id)||(u.open(m,h),A(),t.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),t.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{ot=r.dataset.editZone??null,A()})}),t.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ot=null,A()}),t.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,h=new FormData(m),I=String(h.get("zName")??"").trim(),N=String(h.get("zCat")??"office");if(I)try{await e.upsertZone?.({id:m.dataset.saveEditZone,floorId:m.dataset.zoneFloor,name:I,category:N,expectedRevision:D.zones.find(ne=>ne.id===m.dataset.saveEditZone)?.revision??0}),ot=null,at=`已更新功能区「${I}」。`,await Dt()}catch(ne){it(ne),A()}}),t.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delZone,h=D.zones.find(I=>I.id===m);h&&cs(h)})}),t.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.openCopyZones??null;Qe(),wn=m,ra=new Set,A()})}),t.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.copyPreset,h=Qt(xe).filter(I=>I.id!==wn);m==="empty"?ra=new Set(h.filter(I=>I.kind==="above"&&D.zones.filter(N=>N.floorId===I.id).length===0).map(I=>I.id)):m==="above"?ra=new Set(h.filter(I=>I.kind==="above").map(I=>I.id)):ra.clear(),A()})}),t.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const m=r.dataset.copyTargetFloor;m&&(r.checked?ra.add(m):ra.delete(m),A())})}),t.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const m=r.currentTarget.dataset.confirmCopyZones,h=Array.from(ra);if(!(!m||h.length===0))try{const I=await e.copyZonesToFloors?.(m,h)??0;Qe(),ra.clear(),at=`已将当前层功能区复用至 ${h.length} 个目标楼层（共新增 ${I} 个功能区）。`,await Dt()}catch(I){it(I),A()}}),t.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.scrubberFloor;m&&(Xt(m),await lt(),A(),t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),t.querySelector("[data-compact-search]")?.addEventListener("click",()=>{rt=!0,A(),t.querySelector("[data-dep-canvas-search]")?.focus()});const Re=t.querySelector("[data-dep-canvas-search]");Re?.addEventListener("focus",()=>{rt||(rt=!0,A(),t.querySelector("[data-dep-canvas-search]")?.focus())}),Re?.addEventListener("input",r=>{Me=r.currentTarget.value,rt=!0,A();const m=t.querySelector("[data-dep-canvas-search]");m&&(m.focus(),m.setSelectionRange(Me.length,Me.length))}),t.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{rt=!rt,A()}),t.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{rt=!1,A();const r=t.querySelector("[data-compact-search]");(r?.getClientRects().length?r:t.querySelector("[data-toggle-hud-pool]"))?.focus()}),t.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{Ce=r.dataset.devFilter??"all",A()})}),t.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{ut=r.dataset.brush??"device",A()})}),t.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.depZoom;m==="in"?_t=Math.min(2.6,Number((_t+.2).toFixed(2))):m==="out"?_t=Math.max(.6,Number((_t-.2).toFixed(2))):(_t=1,ht=0,Nt=0),Gn()})});const Se=t.querySelector('[data-role="dep-stage"]');if(Se&&!St){let r=!1,m=0,h=0,I=0,N=0;Se.addEventListener("pointerdown",be=>{be.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,m=be.clientX,h=be.clientY,I=ht,N=Nt,Se.classList.add("is-panning"),Se.setPointerCapture?.(be.pointerId))}),Se.addEventListener("pointermove",be=>{r&&(ht=I+(be.clientX-m),Nt=N+(be.clientY-h),Gn())});const ne=()=>{r&&(r=!1,Se.classList.remove("is-panning"))};Se.addEventListener("pointerup",ne),Se.addEventListener("pointercancel",ne),Se.addEventListener("wheel",be=>{be.preventDefault();const $t=be.deltaY<0?.12:-.12;_t=Math.max(.6,Math.min(2.6,Number((_t+$t).toFixed(2)))),Gn()},{passive:!1}),Se.addEventListener("dblclick",be=>{be.target?.closest("button")||(_t=1,ht=0,Nt=0,Gn())})}t.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",m=>{if(m.button!==0||St||ut!=="device"||!s.scope.canEditDeployment)return;const h=t.querySelector('[data-role="deploy-plan"]');if(!h)return;const I=r.dataset.dragPin,N=r.style.left,ne=r.style.top,be=m.clientX,$t=m.clientY;let Et=!1,bt=.5,ft=.5;const Vt=Yt=>{const Ma=Math.hypot(Yt.clientX-be,Yt.clientY-$t);if(!Et&&Ma<5)return;Et=!0,r.classList.add("is-dragging");const Ja=h.getBoundingClientRect();bt=Math.max(.02,Math.min(.98,(Yt.clientX-Ja.left)/Ja.width)),ft=Math.max(.02,Math.min(.98,(Yt.clientY-Ja.top)/Ja.height)),r.style.left=`${(bt*100).toFixed(2)}%`,r.style.top=`${(ft*100).toFixed(2)}%`},Kt=()=>{window.removeEventListener("pointermove",Vt),window.removeEventListener("pointerup",gs),window.removeEventListener("pointercancel",ga),r.classList.remove("is-dragging")},ga=()=>{Kt(),r.style.left=N,r.style.top=ne},gs=async()=>{if(Kt(),!Et)return;W=!0,window.setTimeout(()=>{W=!1},120);const Yt=te.find(Ma=>Ma.id===I);if(Yt){if(Yt.planPoint&&Math.abs(Yt.planPoint.x-bt)<.001&&Math.abs(Yt.planPoint.y-ft)<.001){r.style.left=N,r.style.top=ne;return}try{const Ma=D.floors.find(Ja=>Ja.id===y)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:Yt.id,floorId:y,planVersion:Ma,x:bt,y:ft,expectedVersion:Yt.version}),Ft(`已拖拽微调「${Yt.name}」坐标（硬件绑定与物理复核保持不变）。`),await lt(),A()}catch(Ma){r.style.left=N,r.style.top=ne,it(Ma),A()}}};window.addEventListener("pointermove",Vt),window.addEventListener("pointerup",gs),window.addEventListener("pointercancel",ga)})}),t.querySelector("[data-list-search]")?.addEventListener("input",r=>{xa=r.currentTarget.value,A();const m=t.querySelector("[data-list-search]");m&&(m.focus(),m.setSelectionRange(xa.length,xa.length))}),t.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Ca=r.currentTarget.value??"all",A()}),t.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{ia=r.currentTarget.value??"all",A()}),t.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{xa="",Ca="all",ia="all",A()}),t.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Dt(),t.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),t.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.createDeploymentDevice)return;const m=new FormData(r.currentTarget),h=String(m.get("devName")??"").trim(),I=String(m.get("devPreset")??"sensor"),N=String(m.get("devZone")??"")||null,ne=Xo.find(be=>be.key===I)??Xo[0];if(!(!h||!y))try{const be=await e.createDeploymentDevice({projectId:oe,buildingId:xe,floorId:y,logicalZoneId:N,name:h,category:ne.category,defaultProxy:ne.defaultProxy,defaultRelay:ne.defaultRelay});Qe(),Ye=be.id,mt=!0,Mt="binding",Lt=!1;const $t=!!D.floors.find(Et=>Et.id===y)?.plan;St=v==="device_marking"&&$t,!$t&&v==="device_marking"&&(rt=!0),Ft(St?`已新增「${h}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${h}」（待入网 ｜ 未标记，${ne.hint}）。`),await lt(),Ht(te.find(Et=>Et.id===be.id)),A()}catch(be){pe=Zt(be),A()}}),t.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",m=>{if(m.stopPropagation(),W)return;Ye=r.dataset.pickDev??null,mt=!0,Mt="binding",Lt=!1;const h=te.find(I=>I.id===Ye);Ht(h),A()})}),t.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",m=>{if(m.target?.closest("button"))return;Ye=r.dataset.openDevDrawer??null,mt=!0,Mt="binding",Lt=!1;const h=te.find(I=>I.id===Ye);Ht(h),A()})}),t.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation(),qo="more",Ye=r.dataset.openDevParams??null,mt=!0,Mt="params",Lt=!1;const h=te.find(I=>I.id===Ye);Ht(h),A()})}),t.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async m=>{m.stopPropagation();const h=te.find(I=>I.id===r.dataset.quickVerifyDev);if(!(!h||!h.hardwareBinding))try{await e.updateDeviceHardwareBinding({deviceId:h.id,gatewayId:h.hardwareBinding.gatewayId,protocol:h.hardwareBinding.protocol,networkAddress:h.hardwareBinding.networkAddress,portOrChannel:h.hardwareBinding.portOrChannel,modbusUnitId:h.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:h.version}),at=`已完成「${h.name}」现场物理安装一键复核。`,await lt(),Ye===h.id&&Ht(te.find(I=>I.id===h.id)),A()}catch(I){it(I),A()}})}),t.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{Lt=!Lt,A()})}),t.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.updateDeploymentDevice)return;const m=r.currentTarget,h=m.dataset.saveDevMeta,I=new FormData(m),N=String(I.get("editDevName")??"").trim(),ne=String(I.get("editDevZone")??"")||null;if(N)try{await e.updateDeploymentDevice(h,{name:N,logicalZoneId:ne}),Lt=!1,at=`已更新设备基础信息「${N}」。`,await lt(),A()}catch(be){it(be),A()}}),t.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.delDev,h=te.find(I=>I.id===m);!m||!h||(Qe(),Rt={title:`删除设备「${h.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:m}},A())}),t.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.openPlanSwapReview??y;Qe(),Un=m,A()}),t.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const m=r.currentTarget.dataset.clearPlanAlert;if(!(!m||!e.clearPlanChangeAlert))try{const h=T[m];if(!h||m!==y)return;await e.clearPlanChangeAlert(m,{expectedPlanVersion:h.currentVersion,devices:te.filter(I=>I.floorId===m&&I.planPoint).map(I=>({deviceId:I.id,version:I.version})),lightMarkers:qe.filter(I=>I.floorId===m).map(({id:I,x:N,y:ne})=>({id:I,x:N,y:ne}))}),await lt(),delete T[m],Qe(),Ft("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),A()}catch(h){it(h),A()}}),t.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{Mt=r.dataset.drawerTab??"binding",A()})}),t.querySelector("[data-close-sel]")?.addEventListener("click",vs),t.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{v!=="device_marking"?(v="device_marking",St=!0):St=!St,A()})}),t.querySelectorAll("[data-binding-field]").forEach(r=>{const m=()=>{const h=te.find(N=>N.id===Ye);if(!h||((!vt||vt.deviceId!==h.id)&&Ht(h),!vt))return;const I=r.dataset.bindingField;if(I==="protocol"?vt.protocol=r.value:I==="gatewayId"?vt.gatewayId=r.value:I==="networkAddress"?vt.networkAddress=r.value:I==="portOrChannel"?vt.portOrChannel=r.value:I==="modbusUnitId"&&(vt.modbusUnitId=r.value),I==="protocol"){const N=t.querySelector("[data-modbus-unit]");N&&(N.hidden=!r.value.startsWith("modbus_"))}Bt.set(h.id,{draft:{...vt},version:Bt.get(h.id)?.version??h.version})};r.addEventListener("input",m),r.addEventListener("change",m)}),t.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=te.find(m=>m.id===Ye);r&&((!vt||vt.deviceId!==r.id)&&Ht(r),vt&&(vt.physicalInstalled=!vt.physicalInstalled,Bt.set(r.id,{draft:{...vt},version:Bt.get(r.id)?.version??r.version})),A())}),t.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const h=te.find(I=>I.id===r.dataset.pingDev);h&&Ya("identify",h.id,[h.id],h.floorId)})}),t.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!e.addLightMarker)return;const m=r.currentTarget.dataset.addLightMarker,h=qe.filter(I=>I.deviceId===m).length+1;try{await e.addLightMarker({deviceId:m,floorId:y,channel:`回路 ${h}`,label:`照明点位 ${h}`,x:Math.min(.86,.35+h*.1),y:.42}),ut="light_marker",Ft(`已新增「回路 ${h}」可视化灯点。`),await lt(),A()}catch(I){it(I),A()}}),t.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.deleteLightMarker)return;const m=r.dataset.delLightMarker;if(m)try{await e.deleteLightMarker(m),await lt(),A()}catch(h){it(h),A()}})}),t.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.updateMeshRole)return;const m=r.dataset.meshDev,h=r.dataset.toggleMeshRole,I=ae[m]??{proxy:!1,relay:!1,meshUuid:yi(y)};try{await e.updateMeshRole(m,y,{[h]:!I[h]}),Ie?.floorId===y&&(Ie=null),Ft(`已更新节点 ${h.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await lt(),A()}catch(N){it(N),A()}})}),t.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(W)return;const m=te.find(ne=>ne.id===Ye),h=r.currentTarget.getBoundingClientRect(),I=Math.max(.02,Math.min(.98,(r.clientX-h.left)/h.width)),N=Math.max(.02,Math.min(.98,(r.clientY-h.top)/h.height));if(St&&m){try{const ne=D.floors.find(be=>be.id===y)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:m.id,floorId:y,planVersion:ne,x:I,y:N,expectedVersion:m.version}),St=!1,Ft(`已更新「${m.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await lt(),A()}catch(ne){it(ne),A()}return}if(ut==="light_marker"&&m?.category==="lighting"&&s.scope.canEditDeployment&&e.addLightMarker){const ne=qe.filter(be=>be.deviceId===m.id).length+1;try{await e.addLightMarker({deviceId:m.id,floorId:y,channel:`回路 ${ne}`,label:`灯点 ${ne}`,x:Number(I.toFixed(4)),y:Number(N.toFixed(4))}),Ft(`已为「${m.name}」布置「回路 ${ne}」可视化灯点。`),await lt(),A()}catch(be){it(be),A()}}}),t.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=Ye;r&&(Bt.delete(r),await lt(),Ht(te.find(m=>m.id===r)),A(),t.querySelector('[data-binding-field="networkAddress"]')?.focus())}),t.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const m=te.find(be=>be.id===Ye);if(!m)return;const h=new FormData(r.currentTarget),I=String(h.get("gatewayId")??"").trim(),N=String(h.get("networkAddress")??"").trim(),ne=String(h.get("portOrChannel")??"").trim();if(m.category!=="gateway"&&!I){Tt="请先为本层登记并选择所属上游网关，再保存硬件绑定。",A();return}if(!N){Tt="请填写设备网络地址或通信主题后再保存硬件绑定。",A();return}try{await e.updateDeviceHardwareBinding({deviceId:m.id,gatewayId:m.category==="gateway"?m.id:I,protocol:String(h.get("protocol")),networkAddress:N,portOrChannel:ne,modbusUnitId:String(h.get("protocol")).startsWith("modbus_")&&h.get("modbusUnitId")?Number(h.get("modbusUnitId")):void 0,physicalInstalled:vt?.deviceId===m.id?vt.physicalInstalled:m.physicalInstalled,expectedVersion:Bt.get(m.id)?.version??m.version}),Bt.delete(m.id),Tt="",Ie?.floorId===y&&(Ie=null),Ft(`已保存「${m.name}」硬件绑定与物理复核状态。`),await lt(),Ye===m.id&&Ht(te.find(be=>be.id===m.id)),A()}catch(be){it(be),A()}}),t.querySelector("[data-save-dev-params]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.saveDeviceParams)return;const m=r.currentTarget,h=m.dataset.saveDevParams,I=m.dataset.devCat??"sensor",N=new FormData(m),ne=J.get(h)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},be={...ne};I==="hvac"?(be.coolMinC=Number(N.get("coolMinC")??ne.coolMinC??22),be.heatMaxC=Number(N.get("heatMaxC")??ne.heatMaxC??26),be.unoccupiedDelayMin=Number(N.get("unoccupiedDelayMin")??ne.unoccupiedDelayMin??20),be.minCycleMin=Number(N.get("minCycleMin")??ne.minCycleMin??5)):I==="gateway"?(be.heartbeatSec=Number(N.get("heartbeatSec")??ne.heartbeatSec??30),be.offlineHoldMin=Number(N.get("offlineHoldMin")??ne.offlineHoldMin??120),be.cacheFlushSec=Number(N.get("cacheFlushSec")??ne.cacheFlushSec??60)):I==="meter"?(be.pollSec=Number(N.get("pollSec")??ne.pollSec??15),be.ctRatio=Number(N.get("ctRatio")??ne.ctRatio??1),be.demandWindowMin=Number(N.get("demandWindowMin")??ne.demandWindowMin??15)):(be.offDelayMin=Number(N.get("offDelayMin")??ne.offDelayMin),be.restoreMin=Number(N.get("restoreMin")??ne.restoreMin),be.luxOn=Number(N.get("luxOn")??ne.luxOn),be.luxOff=Number(N.get("luxOff")??ne.luxOff));try{await e.saveDeviceParams(h,y,be),Ie?.floorId===y&&(Ie=null),Ft("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await lt(),A()}catch($t){it($t),A()}}),t.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=te.find(m=>m.id===Ye);r&&is(r)}),t.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const h=te.find(I=>I.id===r.dataset.fttDev);h&&is(h)})}),t.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void ls(y))}),t.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.floorFtt;m&&ls(m)})}),t.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Ie=null,A()}),t.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>Ui())}),t.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Ct)return;const r=te.filter(h=>ka(h)&&(h.category==="lighting"||h.category==="sensor")).map(h=>h.id),m=new Set([...Ct.draftMemberIds,...r]);Ct.draftMemberIds=Array.from(m),pe="",A()}),t.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertDeviceGroup)return;const m=r.currentTarget,h=m.dataset.saveGroup||void 0,I=new FormData(m),N=String(I.get("gName")??"").trim(),ne=I.get("gTrack")??"mesh_auto",be=String(I.get("gType")??"灯光联动组"),$t=Array.from(new Set(I.getAll("gMemberIds").map(bt=>String(bt)).filter(Boolean)));if(!N)return;const Et=$t.map(bt=>te.find(ft=>ft.id===bt)).filter(bt=>!!(bt&&bt.category!=="gateway"));if(ne==="mesh_auto"&&be.includes("灯")&&!Et.some(bt=>bt.category==="lighting")){pe="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",A();return}if(Et.length===0){pe="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",A();return}try{await e.upsertDeviceGroup({id:h,track:ne,groupType:be,name:N,floorId:y,includesAdapter:ne==="mesh_auto",deviceIds:$t}),Qe(),Ft(`${h?"已更新":"已新建"}${ne==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${N}」（${$t.length} 台成员）。`),await lt(),A()}catch(bt){pe=Zt(bt),A()}}),t.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delGroup,h=fe.find(I=>I.id===m);!m||!h||(Qe(),Rt={title:`删除设备分组「${h.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:m}},A())})}),t.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const m=fe.find(I=>I.id===r.dataset.testGroup);if(!m)return;const h=te.filter(I=>m.deviceIds.includes(I.id)&&I.category!=="gateway");h.length&&Ya("group_test",m.id,h.map(I=>I.id),y)})}),t.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Ni()),t.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{fn=[],A()}),t.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!e.syncEdgeGateway||!y){it("当前未选中可同步的楼层或后端同步接口未就绪。"),A();return}const r=x.version,m=x.dirty;try{const h=await e.syncEdgeGateway(y);x=h,_[y]=h,!m&&h.version===r?Ft(`本层已是最新边缘基线 v${h.version}（无新增配置变更），已重新校验网关连通。`):(delete V[y],Ie?.floorId===y&&(Ie=null),Ft(`已将本层配置下发至边缘网关（基线 v${h.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),A()}catch(h){it(h,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),A()}}),t.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{Bn=r.dataset.topoMode??"mesh",A()})}),t.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{ja=r.dataset.inventoryView==="topology"?"topology":"list",A(),t.querySelector(`[data-inventory-view="${ja}"]`)?.focus()}});const Ve=t.querySelector("[data-group-search]");Ve?.addEventListener("input",()=>{un=Ve.value,A(),t.querySelector("[data-group-search]")?.focus()}),t.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{mn=r.dataset.selectGroup??null,A(),t.querySelector(`[data-select-group="${CSS.escape(mn??"")}"]`)?.focus()}}),t.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{qo="binding",Ye=r.dataset.viewBinding??null,mt=!0,Mt="binding",Ht(te.find(m=>m.id===Ye)),A()}});async function gt(r,m){const h=[...me.values()].flat().find(ne=>ne.id===r);if(!h||!s.scope.allowedFloorIds.includes(h.floorId))return;const I=c,N=v;v=m,Xt(h.floorId),await lt(),!(y!==h.floorId||!te.some(ne=>ne.id===r))&&(Ye=r,mt=!0,Mt="binding",De={nav:N,label:xn[N].title,scope:I,deviceId:r},Ht(h),A(),t.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}t.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{gt(r.dataset.openScopedDevice,"device_list")}}),t.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(c.level!=="floor"){gt(r.dataset.topoJump,"device_marking");return}Ye=r.dataset.topoJump??null,mt=!0,Mt="binding",Lt=!1,De={nav:v,label:xn[v].title},v="device_marking";const m=te.find(h=>h.id===Ye);Ht(m),A()})}),t.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await _a(),A(),(t.querySelector("[data-retry-connections]")??t.querySelector("[data-conn-status-filter]"))?.focus()}),t.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{Ut=r.currentTarget.dataset.inspectConnection??null,la="attention",Jt="",A(),Ut&&t.querySelector(`[data-select-topo-conn="${CSS.escape(Ut)}"],[data-expand-conn="${CSS.escape(Ut)}"]`)?.focus()}),t.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),It=!It,Pt=null,A()}),t.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const h=r.dataset.toggleConnRowMenu??null;Pt=Pt===h?null:h,It=!1,A()})}),t.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{Ut=r.dataset.selectTopoConn??null,A()})}),t.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.connJumpDev??null,h=r.dataset.connJumpFloor??"",I=c;h&&Xt(h),Ye=m,mt=!0,Mt="binding",De={nav:"connections",label:"系统接入",scope:I},v="device_list",await lt(),Ht(te.find(N=>N.id===m)),A()})}),t.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{It=!1,Qe(),Rt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:oe}},A()}),t.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{Fa=r.dataset.connView??"list",A()})}),t.querySelector("[data-conn-search]")?.addEventListener("input",r=>{Jt=r.currentTarget.value,A();const m=t.querySelector("[data-conn-search]");m&&(m.focus(),m.setSelectionRange(Jt.length,Jt.length))}),t.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{la=r.currentTarget.value??"all",A()}),t.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const m=r.currentTarget.value,h=t.querySelector("[data-save-conn]"),I=new FormData(h);Za={projectId:m,buildingId:"",floorId:"",name:String(I.get("cName")??""),protocol:String(I.get("cProto")??"bacnet_ip"),endpoint:String(I.get("cEndpoint")??"")},A(),t.querySelector("[data-conn-project]")?.focus()}),t.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const m=r.currentTarget.value,h=t.querySelector('[data-save-conn] select[name="cFloor"]');if(!h)return;if(!m){h.disabled=!0,h.innerHTML='<option value="">全项目不限楼层</option>';return}h.disabled=!1;const I=Qt(m);h.innerHTML=`<option value="">整栋 / 不限楼层</option>${I.map(N=>`<option value="${i(N.id)}">${i(N.name)}</option>`).join("")}`}),t.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertConnection)return;const m=r.currentTarget,h=m.dataset.saveConn||void 0,I=new FormData(m),N=String(I.get("cName")??"").trim(),ne=String(I.get("cProto")??"bacnet_ip"),be=String(I.get("cEndpoint")??"").trim(),$t=String(I.get("cBuilding")??"").trim(),Et=String(I.get("cFloor")??"").trim(),bt=Te.find(ft=>ft.id===h)?.projectId??String(I.get("cProject")??Za?.projectId??"");if(Za={projectId:bt,name:N,buildingId:$t,floorId:Et,protocol:ne,endpoint:be},!N||!be||!D.projects.some(ft=>ft.id===bt)||$t&&!D.buildings.some(ft=>ft.id===$t&&ft.projectId===bt)||Et&&!D.floors.some(ft=>ft.id===Et&&ft.buildingId===$t)){pe="请选择有效的项目和服务范围。",A();return}try{const ft=await e.upsertConnection({id:h,projectId:bt,buildingId:$t,floorId:Et,name:N,protocol:ne,endpoint:be});Qe(),Tt="";const Vt=sn([ft],c,s.scope).length>0;if(at=`已保存通道「${N}」。${vo[ft.status]?.label??""}`,Vt)Jt="",la="all",Ut=ft.id;else{const Kt=[D.projects.find(ga=>ga.id===ft.projectId)?.name,D.buildings.find(ga=>ga.id===ft.buildingId)?.name,D.floors.find(ga=>ga.id===ft.floorId)?.name].filter(Boolean).join(" / ");at+=` · 归属 ${Kt}，超出当前查看范围。`}await _a(),A(),Vt&&t.querySelector(`[data-expand-conn="${CSS.escape(ft.id)}"],[data-select-topo-conn="${CSS.escape(ft.id)}"]`)?.focus()}catch(ft){pe=Zt(ft),A(),t.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),t.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delConn,h=Te.find(I=>I.id===m);!m||!h||(Qe(),Pt=null,Rt={title:`删除接入通道「${h.name}」`,body:`删除后将停止对端点 ${h.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:m}},A())})}),t.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.expandConn??null;Ut=Ut===m?null:m,A()})}),t.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=Te.find(h=>h.id===r.dataset.pingConn);m&&Ya("connection_probe",m.id,[],m.floorId||void 0)})}),t.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.endpointVal??"",h=r.dataset.copyEndpoint??null;Pt=null;try{await navigator.clipboard.writeText(m),vn=h,at=`已复制接入端点：${m}`,A(),window.setTimeout(()=>{vn=null,A()},1600)}catch{}})}),t.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{de=r.dataset.accFilter??"all",A()})}),t.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.toggleDeferFloor,h=r.dataset.deferNext==="1";if(!(!m||!e.toggleFloorDeferred))try{const I=await e.toggleFloorDeferred(m,h);ue=new Set(I);const N=D.floors.find(ne=>ne.id===m)?.name??m;at=h?`已将「${N}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${N}」恢复纳入本期交付范围。`,A()}catch(I){it(I),A()}})}),t.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.openSnapshot,h=H.find(N=>N.id===m);if(!m||!h)return;Qe();const I=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(m).catch(()=>null):null;if(I)qt={batch:h,meta:I};else{const N=D.floors.find(ne=>ne.id===h.floorId)?.name??h.floorId;qt={batch:h,meta:{batchId:h.id,floorId:h.floorId,floorName:N,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}A()})}),t.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.signOffDeliveryBatch||!s.scope.canReceiveDelivery)return;const m=r.currentTarget,h=m.dataset.signOffDelivery,I=new FormData(m),N=String(I.get("signRecipient")??"").trim(),ne=String(I.get("signNote")??"").trim();if(!N){pe="请填写接收方签收人姓名与部门后再确认签收。",A();return}try{const be=qt?.meta;if(!be||be.batchId!==h||!be.configSignature||!qt||!cn(aa(),qt.batch,be).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const $t=await e.signOffDeliveryBatch(h,N,ne,be.configSignature);await ea();const Et=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(h).catch(()=>null):null;Et&&(qt={batch:$t,meta:Et}),pe="",Ft(`交付基线 ${$t.versionTag} 已由「${N}」正式签收交付（状态：已交付）。`),A()}catch(be){pe=Zt(be),A()}}),t.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Ga=!Ga,pe="",A(),Ga&&t.querySelector("[data-reject-reason-input]")?.focus()}),t.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Ga=!1,Sn="",pe="",A()}),t.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{Sn=r.currentTarget.value}),t.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.rejectDeliveryBatch||!s.scope.canReceiveDelivery)return;const m=r.currentTarget,h=m.dataset.confirmRejectDelivery,I=String(new FormData(m).get("rejectReason")??"").trim();if(Sn=I,!I){pe="请填写具体退回整改原因后再确认退回。",A(),t.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!qt||qt.batch.id!==h||qt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(m.inert)return;m.inert=!0;const N=qt.batch,ne=qt.meta?.configSignature;if(!ne)throw new Error("缺少冻结版本，请刷新交付记录。");const be=await e.rejectDeliveryBatch(h,I,ne);if(be.id!==N.id||be.floorId!==N.floorId||be.projectId!==N.projectId||be.versionTag!==N.versionTag||be.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(qt?.batch.id!==h||!m.isConnected)return;await ea(),Qe(),Ft(`基线 ${be.versionTag} 已退回整改（原因：${I}）。`),A()}catch(N){pe=Zt(N),A()}}),t.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{qt&&Wi(qt.batch,qt.meta)}),t.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{M=r.dataset.progressView==="history"?"history":"checks",A(),t.querySelector(`[data-progress-view="${M}"]`)?.focus({preventScroll:!0})}),t.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.matrixFloor,h=r.dataset.matrixNav??"device_marking",I=r.dataset.matrixOffline==="1",N=c;v=h,m&&Xt(m),De={nav:"acceptance",label:"配置进度",scope:N,deviceId:r.dataset.matrixDevice,floorId:m},Ye=r.dataset.matrixDevice||null,mt=!!Ye,Ye&&(Mt="binding"),h==="project_config"&&(w=m?"floor":"overview"),h==="device_list"&&I&&(Ca="offline"),await lt(),A()})}),t.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async r=>{if(!e.saveDeliveryStageSnapshot)return;const m=r.currentTarget.dataset.submitStageSnapshot||Nn;if(!m)return;const h=t.querySelector("[data-confirm-freeze]"),I=h?String(new FormData(h).get("freezeNote")??"").trim():"";try{const N=await e.saveDeliveryStageSnapshot(m,I||"阶段性施工留档");Qe(),Tt="",at=`已保存阶段留档 ${N.versionTag}（已核验 ${N.verifiedCount}/${N.deviceCount} 台，状态：阶段留档）。`,await ea(),await lt(),A()}catch(N){pe=Zt(N),A()}}),t.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,h=m.dataset.confirmFreeze||Nn||y;if(!h)return;const I=new FormData(m),N=String(I.get("freezeNote")??"").trim();try{const ne=Z[h];if(!ne||!pn(aa(),h).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const be=await e.freezeDeliveryBatch(h,N||"全层自检通过，正式交付冻结",ne);Qe(),Ft(`已生成正式交付冻结基线 ${be.versionTag}（核验 ${be.verifiedCount}/${be.deviceCount}），可在下方记录中执行「去签收」。`),await ea(),await lt(),A()}catch(ne){pe=Zt(ne),A()}})}return Y?await Hn(Y):await Dt(),Ee&&(Tt="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",A()),()=>{Ge+=1,Wn+=1,Co+=1,document.removeEventListener("keydown",Do),document.removeEventListener("click",Zn),Oe=Wo(),xt?.abort(),Yn?.(),d.destroy()}}const pr=new Set(["lighting","hvac","alarm_rules"]),Gs={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},so=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function ur(t){const e=new Set;for(const a of t.actions)a.command.startsWith("lighting")?e.add("照明"):a.command.startsWith("hvac")?e.add("暖通"):e.add("综合");return Array.from(e)}function mr(t,e,a){const o=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Ks(t,e){return t?e.startsWith("lighting.")&&t.category!=="lighting"?{ok:!1,error:`设备「${t.name}」不支持照明指令（${e}）。`}:e.startsWith("hvac.")&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」不支持暖通空调指令（${e}）。`}:t.category!=="lighting"&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Ti(t){return t?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:t?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function io(t){const a=Ti(t)[0];return{deviceId:t?.id??"",command:a.value,targetValue:a.defaultVal}}function fr(t){return t.receipts.length?t.receipts.some(e=>e.status==="timeout"||e.status==="failed"||e.status==="rejected")?"timeout":t.receipts.every(e=>e.status==="verified_success")?"verified":"pending":"pending"}function vr(t,e){const a=e.trim();if(t==="lighting.power"){const n=a.toLowerCase();return n==="true"?{ok:!0,value:!0}:n==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(t==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const n=Number(a);return Number.isFinite(n)?n<0||n>100?{ok:!1,error:`照明调光目标值 ${n} 超出允许范围（0–100%）。`}:{ok:!0,value:n}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(t==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const n=Number(a);return Number.isFinite(n)?n<16||n>32?{ok:!1,error:`空调设定温度 ${n}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:n}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${t} 的目标值不能为空。`};const o=Number(a);return Number.isFinite(o)?{ok:!0,value:o}:{ok:!1,error:`指令 ${t} 的目标值「${a}」无效。`}}function gr(t,e){const a=t.floors.find(s=>s.id===e);if(!a)return e;const o=t.buildings.find(s=>s.id===a.buildingId);return[(o?t.projects.find(s=>s.id===o.projectId):void 0)?.name,o?.name,a.name].filter(Boolean).join(" / ")}function Bi(t,e){const a=t.floors.find(n=>n.id===e);return a?t.buildings.find(n=>n.id===a.buildingId)?.projectId??"":""}function Ys(t,e){if(e.level==="floor"&&t.floors.some(s=>s.id===e.floorId)){const s=t.floors.find(p=>p.id===e.floorId),l=t.buildings.find(p=>p.id===s.buildingId);return{projectId:l?.projectId??"",scopeFloorIds:[s.id],defaultCreateFloorId:s.id,scopeLabel:[l?.name,s.name].filter(Boolean).join(" ")||s.name}}if(e.level==="building"&&t.buildings.some(s=>s.id===e.buildingId)){const s=t.buildings.find(d=>d.id===e.buildingId),l=t.floors.filter(d=>d.buildingId===s.id).map(d=>d.id);return{projectId:s.projectId,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:s.name}}if(e.level==="project"&&t.projects.some(s=>s.id===e.projectId)){const s=t.projects.find(p=>p.id===e.projectId),l=new Set(t.buildings.filter(p=>p.projectId===s.id).map(p=>p.id)),d=t.floors.filter(p=>l.has(p.buildingId)).map(p=>p.id);return{projectId:s.id,scopeFloorIds:d,defaultCreateFloorId:d[0]??"",scopeLabel:s.name}}const a=t.floors.map(s=>s.id),o=a[0]??"";return{projectId:o?Bi(t,o):t.projects[0]?.id??"",scopeFloorIds:a,defaultCreateFloorId:o,scopeLabel:t.projects.length>1?`全部项目（${t.projects.length}）`:t.projects[0]?.name??"当前范围"}}const lo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function br(t,e,a){let o=Rn(),n=!1,s="";const l=await e.getSpatialTree(),d=za(l,a.scope);let p=Ys(d,o),u=p.projectId,f=p.scopeFloorIds,g=p.defaultCreateFloorId,k=p.scopeLabel,b=[],F=lo,v=[];const w=new Map;let c=[],S=0,j=!1,B=!1,Q="",X="manual",Y="balanced",ie="all",U=null,ve="",D=!1,te="",me="",Ae=!1,Be=!1,qe="all",ae=null,re="",x="";const _=e.mode==="demo",J=new Set,fe=new Map;let Fe=0,Te="",Pe=_?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const H=_?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],se=_?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let Z=[];function T(){return g?w.get(g)??[]:[]}function V(){return _?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${F.calendar.workdayStart} – ${F.calendar.workdayEnd}（节假日跳过）`,scope:`${k} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${k} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${F.calendar.nightGuardStart} – 次日 ${F.calendar.nightGuardEnd}`,scope:`${k} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let ue=[];function ge(he,ze){if(!he.batchId||he.floorId!==ze.floorId)throw new Error("场景回执范围不一致。");const Ze=[...ze.actions];for(const z of he.receipts){const ee=Ze.findIndex(Ee=>Ee.deviceId===z.deviceId&&Ee.command===z.command&&Ee.targetValue===z.targetValue);if(ee<0)throw new Error("场景回执的设备、指令或目标值不一致。");Ze.splice(ee,1)}const q=fr(he);return Ze.length&&q==="verified"?"pending":q}async function Ge(){const he=++S,ze=[...f],Ze=u;B=!0,c.forEach(le=>le()),c=[];let q=!1;const[z,ee,Ee]=await Promise.all([Promise.allSettled(ze.map(le=>e.listScenes(le))),Ze?e.getRuntimeSettings(Ze).catch(()=>(q=!0,lo)):Promise.resolve(lo),Promise.allSettled(ze.map(le=>e.getFloorDevices(le)))]);if(j||he!==S)return;J.clear();const oe=[];Ze&&(ee.projectId!==Ze||ee.rules.some(le=>le.projectId!==Ze))&&(q=!0),Fe=z.filter(le=>le.status==="rejected").length,q&&oe.push("项目策略读取失败");const xe=new Map;z.forEach((le,O)=>{const $=ze[O];le.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&Ee[O]?.status==="rejected"&&Fe++,le.status==="rejected"&&oe.push(`${d.floors.find(G=>G.id===$)?.name??$} 场景读取失败`);const L=Ee[O],R=new Set(Go(L?.status==="fulfilled"?L.value:[],$,a.scope).map(G=>G.id));if(le.status==="fulfilled")for(const G of le.value)G.floorId!==$||a.scope.allowedZoneIds?.length&&!G.actions.every(ye=>R.has(ye.deviceId))||xe.has(G.id)||xe.set(G.id,G)}),b=Array.from(xe.values()),F=q?lo:ee,Q=q?"":Ze,w.clear();const y=[];ze.forEach((le,O)=>{const $=Ee[O];$?.status!=="fulfilled"&&(J.add(le),oe.push(`${d.floors.find(R=>R.id===le)?.name??le} 设备读取失败`));const L=$?.status==="fulfilled"?Go($.value,le,a.scope):[];w.set(le,L),y.push(...L)}),v=y,Te=oe.join("；"),(!g||!ze.includes(g))&&(g=ze[0]??"");const P=T();Z=[io(P[0])],ue=V(),B=!1;for(const le of ze){const O=e.subscribeFloorEvents(le,async $=>{if(j||he!==S||$.type!=="control.receipt.updated")return;const L=fe.get($.batchId);if(!L||L.scene.floorId!==le)return;const R=++L.revision;try{const G=await e.getControlBatch($.batchId);if(j||he!==S||R!==L.revision)return;if(G.batchId!==$.batchId)throw new Error("返回的回执批次不一致。");const ye=ge(G,L.scene),ke=H.find(Je=>Je.batchId===$.batchId);ke&&(ke.status=ye),U?.batchId===$.batchId&&(U=G)}catch(G){if(j||he!==S||R!==L.revision)return;x=G instanceof Error?G.message:"回执读取失败。"}W()});c.push(O)}}await Ge();function W(){const he=ve.trim().toLowerCase(),ze=he?b.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(he)):b,Ze=F.rules.filter($=>pr.has($.category)),q=ie==="all"?Ze:ie==="cbm"?[]:Ze.filter($=>$.category===ie),z=ie==="all"||ie==="cbm",ee=qe==="issues"?H.filter($=>$.status!=="verified"):H,Ee=so.find($=>$.id===Y)??so[1],oe=a.scope.canControlDevices,xe=a.scope.canEditScenes,y=a.scope.canEditSettings,P=a.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");On(t,"scenes",{scrollContext:[X,o],body:`
          <div class="pacom-workspace-tools">
            ${So({placement:"content",tree:d,session:a,scope:o,isOpen:n,searchKeyword:s})}
            <div class="pacom-workspace-actions">
              ${X==="rules"?y?P?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${_?`<button type="button" class="pacom-badge ${Pe.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${Pe.length>0?`人工覆盖中：${Pe.length} 台 ${je("chevron-down",12)}`:`全部自动托管 ${je("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Be?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${H.length}）</button>
              ${X==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${xe?"":"disabled"}>${D?"收起表单":"+ 新建场景"}</button>`:X==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Ae?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${Pe.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${je("x",16)}</button>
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${X==="manual"}" data-scene-tab="manual">快捷场景${Fe===0?`（${b.length}）`:Fe<f.length?`（已读 ${b.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${X==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${X==="rules"}" data-scene-tab="rules">条件联动（${Ze.length+se.length}）</button>
          </nav>

        ${Be?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${je("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${qe==="all"}" data-log-filter="all">全部（${H.length}）</button>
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
          ${re?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(re)}</span></div>`:""}
          ${Te?`<div class="pacom-alert-banner" role="status">${i(Te)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${x?`<div class="pacom-alert-banner">${i(x)}</div>`:""}

          ${X==="manual"?`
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

              ${D?(()=>{const $=T();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${f.length>1?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${B?"disabled":""}>
                                ${f.map(L=>`<option value="${i(L)}" ${L===g?"selected":""}>${i(gr(d,L))}</option>`).join("")}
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
                          <span class="pacom-setting-title">联动动作列表（${Z.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${B||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':Z.map((L,R)=>{const G=$.find(ke=>ke.id===L.deviceId)??$[0],ye=Ti(G);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${R}" data-draft-dev="${R}" aria-label="目标设备" ${B?"disabled":""}>
                                ${$.map(ke=>`<option value="${i(ke.id)}" ${ke.id===L.deviceId?"selected":""}>${i(ke.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${R}" data-draft-cmd="${R}" aria-label="执行指令" ${B?"disabled":""}>
                                ${ye.map(ke=>`<option value="${ke.value}" ${L.command===ke.value?"selected":""}>${i(ke.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${R}" data-draft-val="${R}" value="${i(L.targetValue)}" placeholder="目标值" aria-label="目标值" ${B?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${R}" ${Z.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!xe||B||!g||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${i(ve)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Fe?"已读取的场景":`共 ${ze.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ze.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Fe?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ze.map($=>{const L=ur($),R=$.actions.slice(0,3).map(G=>{const ye=v.find(Je=>Je.id===G.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??G.deviceId,ke=G.command==="lighting.dimming"?`亮度 ${G.targetValue}%`:G.command==="hvac.setpoint"?`设温 ${G.targetValue}°C`:G.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${i(ye)} → ${i(ke)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${i($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${L.map(G=>`<span class="pacom-badge pacom-badge--accent">${i(G)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${i($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${R}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${i($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${i($.id)}" ${oe?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:X==="schedule_oss"?_?`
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
                    ${so.map($=>`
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
                                <td>${mr($.startHour,$.endHour,$.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const L=$==="all"?"全部":Gs[$]??$,R=$==="all"?Ze.length+se.length:$==="cbm"?se.length:Ze.filter(G=>G.category===$).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${ie===$}" data-rule-cat="${$}">
                              <span>${L}</span><span class="pacom-count-num">${R}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${q.map($=>{const L=ae===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${i(Gs[$.category]??$.category)}</span>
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
    `}),Io(t,{onToggle:()=>{n=!n,W(),n&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:$=>{s=$,W();const L=t.querySelector("[data-global-space-search]");L&&(L.focus(),L.setSelectionRange($.length,$.length))},onPick:$=>{o=$,n=!1,p=Ys(d,$),u=p.projectId,f=p.scopeFloorIds,g=p.defaultCreateFloorId,k=p.scopeLabel,U=null,_||(H.length=0),fe.clear(),Te="",re="",x="",B=!0,W(),Ge().then(()=>W())}}),t.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{X=$.dataset.sceneTab??"manual",re="",W()})}),t.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{Ae=!Ae,W()})}),t.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{oe&&(Pe=[],re="已释放全部人工覆盖设备，自动节能策略已恢复托管。",W())}),t.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!oe)return;const L=$.dataset.releaseOne;Pe=Pe.filter(R=>R.id!==L),re="已恢复该设备的自动策略托管。",W()})}),t.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{Be=!Be,W()})}),t.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{qe=$.dataset.logFilter??"all",W()})}),t.querySelector("[data-close-batch]")?.addEventListener("click",()=>{U=null,W()}),t.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),t.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!oe)return;const L=$.dataset.ossMode;if(!L)return;Y=L;const R=so.find(G=>G.id===L);re=`已切换至「${R?.title??L}」模式（明日预测启动 ${R?.predictedStart??""}）。`,W()})}),t.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!oe)return;const L=$.dataset.toggleSchedule,R=ue.find(G=>G.id===L);R&&(R.enabled=!R.enabled,re=`排程「${R.name}」已${R.enabled?"恢复启用":"临时暂停"}。`,W())})}),t.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{ie=$.dataset.ruleCat??"all",W()})}),t.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.expandRule??null;ae=ae===L?null:L,W()})}),t.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!y)return;const L=se.find(R=>R.id===$.dataset.toggleCbm);L&&(L.enabled=!L.enabled,re=`工时维保规则「${L.name}」已${L.enabled?"启用":"停用"}。`,W())})}),t.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const L=u,R=S,G=$.dataset.toggleStrategyRule,ye=F.rules.find(ke=>ke.id===G&&ke.projectId===L);if(!(!y||!ye||B||Q!==L||o.level==="all-projects"&&d.projects.length!==1)){x="";try{if(await e.toggleRuntimeRule(ye.id,$.dataset.ruleNext==="true",ye.version),j||R!==S)return;const ke=await e.getRuntimeSettings(L);if(j||R!==S)return;if(ke.projectId!==L||ke.rules.some(Je=>Je.projectId!==L))throw new Error("返回的规则范围与当前项目不一致。");F=ke,re="条件联动规则已更新。"}catch(ke){if(j||R!==S)return;x=ke instanceof Error?ke.message:String(ke)}W()}})}),t.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!xe&&!D||(D=!D,W())})}),t.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const L=$.currentTarget.value;if(f.includes(L)){g=L;const R=T();Z=[io(R[0])],x="",W()}});const le=t.querySelector('[data-role="new-scene-form"]');le?.querySelector('input[name="name"]')?.addEventListener("input",$=>{te=$.currentTarget.value}),le?.querySelector('input[name="description"]')?.addEventListener("input",$=>{me=$.currentTarget.value}),t.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!xe||B)return;const $=T();Z.push(io($[0])),W()}),t.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!xe)return;const L=Number($.dataset.delDraftAction);Z.length>1&&(Z.splice(L,1),W())})}),t.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!xe)return;const L=Z[Number($.dataset.draftDev)];if(!L)return;L.deviceId=$.value;const R=T().find(G=>G.id===$.value);if(R&&!Ks(R,L.command).ok){const G=io(R);L.command=G.command,L.targetValue=G.targetValue}W()})}),t.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!xe)return;const L=Z[Number($.dataset.draftCmd)];L&&(L.command=$.value)})}),t.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!xe)return;const L=Z[Number($.dataset.draftVal)];L&&(L.targetValue=$.value)})}),t.querySelector("[data-scene-search]")?.addEventListener("input",$=>{const L=$.currentTarget,R=L.selectionStart??L.value.length;ve=L.value,W();const G=t.querySelector("[data-scene-search]");G&&(G.focus(),G.setSelectionRange(R,R))}),t.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ge().then(W)),t.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!oe)return;x="";const L=b.find(G=>G.id===$.dataset.execScene),R=S;try{if(!L||B||J.has(L.floorId)||$.disabled)return;$.disabled=!0;const G=await e.executeScene(L.id);if(j||R!==S)return;const ye=ge(G,L);fe.set(G.batchId,{scene:L,revision:0}),U=G,L.lastExecutedAt=G.createdAt,H.unshift({id:`cmd-${Date.now()}`,batchId:U.batchId,at:"刚刚",source:"快捷场景",device:L?.name??"快捷场景",action:`${U.receipts.length} 台设备联动下发`,status:ye}),W()}catch(G){if(j||R!==S)return;x=G instanceof Error?G.message:String(G),W()}})}),t.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!xe||B)return;const L=new FormData($.currentTarget);te=String(L.get("name")??te),me=String(L.get("description")??me),x="";const R=g,G=R?Bi(d,R):"";if(!G||!R||!f.includes(R)){x="当前无可用的已授权项目或楼层，无法创建场景。",W();return}const ye=T(),ke=[];for(let Je=0;Je<Z.length;Je++){const ot=Z[Je];if(!ot.deviceId){x=`第 ${Je+1} 条动作未选择有效目标设备。`,W();return}const ut=ye.find(Ce=>Ce.id===ot.deviceId);if(!ut||ut.floorId&&ut.floorId!==R){x=`第 ${Je+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,W();return}const Me=Ks(ut,ot.command);if(!Me.ok){x=`第 ${Je+1} 条动作指令与设备能力不匹配：${Me.error}`,W();return}const tt=vr(ot.command,ot.targetValue);if(!tt.ok){x=`第 ${Je+1} 条动作参数无效：${tt.error}`,W();return}ke.push({deviceId:ot.deviceId,command:ot.command,targetValue:tt.value})}try{await e.createScene({projectId:G,floorId:R,name:te,description:me,actions:ke}),te="",me="",await Ge(),D=!1,re=`快捷场景已保存（共绑定 ${ke.length} 条联动动作）。`,W()}catch(Je){x=Je instanceof Error?Je.message:String(Je),W()}})}W();const Le=()=>{j||(j=!0,S+=1,c.forEach(he=>he()),c=[])};return window.addEventListener("hashchange",Le,{once:!0}),Le}const Js={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Fn(t,e){return t.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':t.map(a=>`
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
      </div>`).join("")}async function hr(t,e,a){let o="calendar",n=Rn(),s=!1,l="";const d=za(await e.getSpatialTree(),a.scope);function p(re){return re.level!=="all-projects"&&d.projects.some(x=>x.id===re.projectId)?re.projectId:d.projects[0]?.id??""}function u(re=""){return{projectId:re,calendar:{projectId:re,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function f(re){const x=d.projects.find(Pe=>Pe.id===re)?.name??"当前项目",J=d.buildings.filter(Pe=>Pe.projectId===re)[0],fe=J?d.floors.find(Pe=>Pe.buildingId===J.id):void 0,Fe=J?`${x} / ${J.name}`:x,Te=J&&fe?`${J.name} ${fe.name}`:Fe;return[{id:"nr-1",groupName:"暖通运维组",scope:Fe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Te,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${x}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let g=p(n),k="",b=0,F=!1,v="",w=u(""),c=w.calendar.workdayStart,S=w.calendar.workdayEnd,j=!0,B=[];const Q=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let X="flat";const Y=e.mode!=="demo",ie={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},U={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ve={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},D={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let te=f(g),me="",Ae="";async function Be(re,x=!0){const _=++b;if(g=re,k="",F=!!re,v="",B=[],me="",Ae="",te=f(re),!re){w=u(""),c=w.calendar.workdayStart,S=w.calendar.workdayEnd,F=!1,ae();return}x&&ae();try{const J=await e.getRuntimeSettings(re);if(_!==b||g!==re)return;w={...J,projectId:re,calendar:{...J.calendar,projectId:re}},k=re,c=w.calendar.workdayStart,S=w.calendar.workdayEnd,F=!1,ae()}catch(J){if(_!==b||g!==re)return;const fe=oa(J);k="",w=u(""),F=!1,v=fe.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${fe.detail}`,ae()}}function qe(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(x=>{const _=Js[x];return`
                <button type="button" class="pacom-unified-item" aria-current="${o===x}" data-stab="${x}">
                  ${je(_.icon,16)}
                  <span>${_.label}</span>
                </button>`}).join("")}
      </nav>
    `}function ae(){const re=!!g&&!F&&!v&&k===g&&w.projectId===g,x=a.scope.canEditSettings&&re,_=a.scope.activeOverrides.find(H=>H.module==="settings"&&H.status==="active"),J=d.projects.find(H=>H.id===g)?.name??"当前项目",fe=re?w.rules.filter(H=>H.category==="weather_area"):[],Fe=re?w.rules.filter(H=>H.category==="metering_carbon"):[],Te=re?w.rules.filter(H=>H.category==="templates"):[],Pe=Js[o];On(t,"settings",{scrollContext:[o,g,n],menu:qe(),status:F?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?_?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Pe.label}</h2>
                <p class="pacom-unified-subtitle">${Pe.subtitle}</p>
              </div>
              ${So({placement:"content",tree:d,session:a,scope:n,maxGranularity:"project",isOpen:s,searchKeyword:l})}
              ${_?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${_.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${i(_.approvedBy)} ｜ 到期自动收回：${i(_.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${i(_.reason)}</span>
                      </div>
                    </div>`:""}
              ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(me)}</span></div>`:""}
              ${v?`<div class="pacom-alert-banner">${i(v)}</div>`:""}
              ${Ae?`<div class="pacom-alert-banner">${i(Ae)}</div>`:""}

              ${o==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${re?`版本 v${w.calendar.version}`:F?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${i(c)}" aria-label="工作日上班时间" ${x?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${i(S)}" aria-label="工作日下班时间" ${x?"":"disabled"} />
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
                          <span class="pacom-row-sub">${j?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${j}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${x?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${re?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${x?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Y?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${Q.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${Q.map(H=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${i(H.date)}</span><span class="pacom-badge pacom-badge--accent">${i(H.mode)}</span></span>
                              <span class="pacom-setting-desc">${i(H.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${i(H.id)}" ${x?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${x?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${x?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${x?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${x?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${B.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${B.length} 条</span>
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
                                ${B.map(H=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${i(H.ruleName)}</div>
                                        ${H.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${i(H.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${i(H.beforeWindow)}</td>
                                      <td><strong>${i(H.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${H.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${H.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Y?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${o==="energy_weather"?"计费、气象基准参数尚未接入。":o==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${o==="energy_weather"?Fn([...fe,...Fe],x):o==="guardrails"?Fn(Te,x):""}</section>`:o==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!x||Y?"disabled":""}>
                              <option value="regional_station" ${ie.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ie.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${i(J)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${i(ie.billingArea)}" aria-label="计费面积" ${x?"":"disabled"} />
                          </div>
                        </div>
                        ${Fn(fe,x)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${X==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${X==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${X==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${i(ie.tariffYuan)}" aria-label="综合电价" ${x?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${i(ie.tariffPeak)}" aria-label="峰段电价" ${x?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${i(ie.tariffFlat)}" aria-label="平段电价" ${x?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${i(ie.tariffValley)}" aria-label="谷段电价" ${x?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${x?"":"disabled"}>
                              <option value="0.5271" ${ie.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ie.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Fn(Fe,x)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Y?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!x||Y?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${i(U.minTemp)}" aria-label="最低设定温度" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${i(U.maxTemp)}" aria-label="最高设定温度" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${x?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${i(U.readbackTimeoutSec)}" aria-label="回读超时阈值" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Y?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!x||Y?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Fn(Te,x)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${i(D.dailyDigestTime)}" aria-label="每日简报发送时间" ${x?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${D.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${x?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${D.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${x?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${i(ve.delayMin)}" aria-label="自动派单延迟分钟数" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${x?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${x?"":"disabled"}>
                                <option value="暖通运维组" ${ve.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ve.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ve.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ve.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${x?"":"disabled"}>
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
                                ${te.map(H=>`
                                    <tr>
                                      <td><strong>${i(H.groupName)}</strong></td>
                                      <td>${i(H.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${i(H.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${i(H.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${H.enabled}" data-toggle-nr="${i(H.id)}" aria-label="切换 ${i(H.groupName)} 通知规则" ${x?"":"disabled"}>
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
          </div>`}),Io(t,{onToggle:()=>{s=!s,ae(),s&&t.querySelector("[data-global-space-search]")?.focus()},onSearch:H=>{l=H,ae();const se=t.querySelector("[data-global-space-search]");se&&(se.focus(),se.setSelectionRange(H.length,H.length))},onPick:H=>{n=H,s=!1;const se=p(H);if(se!==g||!re){Be(se,!0);return}ae()}}),t.querySelectorAll("[data-stab]").forEach(H=>{H.addEventListener("click",()=>{o=H.dataset.stab??"calendar",me="",Ae="",ae()})}),t.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!x||Y||(j=!j,me=`法定节假日自动跳过已${j?"开启":"关闭"}。`,ae())}),t.querySelector("[data-add-sd-form]")?.addEventListener("submit",H=>{if(H.preventDefault(),!x||Y)return;const se=new FormData(H.currentTarget);Q.push({id:`sd-${Date.now()}`,date:String(se.get("date")??""),label:String(se.get("label")??""),mode:String(se.get("mode")??"保持工作日工况")}),me="已添加特殊例外日期，当日自动覆盖默认节假日排程。",ae()}),t.querySelectorAll("[data-del-sd]").forEach(H=>{H.addEventListener("click",()=>{if(!x||Y)return;const se=Q.findIndex(Z=>Z.id===H.dataset.delSd);se>=0&&Q.splice(se,1),ae()})}),t.querySelectorAll("[data-tariff-mode]").forEach(H=>{H.addEventListener("click",()=>{X=H.dataset.tariffMode??"flat",ae()})}),t.querySelectorAll("[data-energy-field]").forEach(H=>{H.addEventListener("change",()=>{if(!x||Y)return;const se=H.dataset.energyField;se&&(ie[se]=H.value)})}),t.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!x||Y||(me=X==="flat"?`能耗计费与气象口径已保存（面积 ${ie.billingArea} m² ｜ 综合电价 ¥${ie.tariffYuan}/kWh ｜ 因子 ${ie.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ie.tariffPeak} / 平 ¥${ie.tariffFlat} / 谷 ¥${ie.tariffValley}）。`,ae())}),t.querySelectorAll("[data-guard-field]").forEach(H=>{H.addEventListener("change",()=>{if(!x||Y)return;const se=H.dataset.guardField;se&&(U[se]=H.value)})}),t.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!x||Y||(me=`控制保护参数已保存（温区 ${U.minTemp}–${U.maxTemp}°C ｜ 超时 ${U.readbackTimeoutSec}s）。`,ae())}),t.querySelectorAll("[data-auto-wo]").forEach(H=>{H.addEventListener("change",()=>{if(!x)return;const se=H.dataset.autoWo;se&&(ve[se]=H.value),me="超时自动派单配置已更新。",ae()})}),t.querySelectorAll("[data-toggle-autowo]").forEach(H=>{H.addEventListener("click",()=>{if(!x)return;const se=H.dataset.toggleAutowo;se&&(ve[se]=!ve[se],me="自动派单保护策略已更新。",ae())})}),t.querySelector("[data-digest-time]")?.addEventListener("change",H=>{x&&(D.dailyDigestTime=H.currentTarget.value,me=`每日晨间简报发送时刻已更新为 ${D.dailyDigestTime}。`,ae())}),t.querySelectorAll("[data-notify-key]").forEach(H=>{H.addEventListener("click",()=>{if(!x)return;const se=H.dataset.notifyKey;se&&(D[se]=!D[se],me="消息通知偏好已更新。",ae())})}),t.querySelectorAll("[data-toggle-nr]").forEach(H=>{H.addEventListener("click",()=>{if(!x)return;const se=te.find(Z=>Z.id===H.dataset.toggleNr);se&&(se.enabled=!se.enabled,me=`工作组「${se.groupName}」的分流推送规则已${se.enabled?"启用":"停用"}。`,ae())})}),t.querySelector("[data-cal-start]")?.addEventListener("change",H=>{x&&(c=H.currentTarget.value)}),t.querySelector("[data-cal-end]")?.addEventListener("change",H=>{x&&(S=H.currentTarget.value)}),t.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!re||!g)return;const H=b,se=g;Ae="";try{const Z=await e.previewCalendarImpact(se,c,S);if(H!==b||g!==se)return;B=Z,ae()}catch(Z){if(H!==b||g!==se)return;Ae=Z instanceof Error?Z.message:String(Z),ae()}}),t.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!x||!g||k!==g||w.projectId!==g)return;const H=b,se=g,Z=w.calendar.version;Ae="";try{const T=await e.saveWorkCalendar(se,c,S,Z);if(H!==b||g!==se)return;w={...w,calendar:{...T,projectId:se}},c=T.workdayStart,S=T.workdayEnd,me=`工作时间配置已保存至 v${T.version}（工作日 ${T.workdayStart}–${T.workdayEnd}）`,B=[],ae()}catch(T){if(H!==b||g!==se)return;Ae=T instanceof Error?T.message:String(T),ae()}}),t.querySelectorAll("[data-toggle-rule]").forEach(H=>{H.addEventListener("click",async()=>{if(!x||!g||k!==g||w.projectId!==g)return;const se=H.dataset.toggleRule,Z=w.rules.find(ue=>ue.id===se);if(!Z)return;const T=b,V=g;Ae="";try{if(await e.toggleRuntimeRule(se,H.dataset.ruleNext==="true",Z.version),T!==b||g!==V)return;const ue=await e.getRuntimeSettings(V);if(T!==b||g!==V)return;w={...ue,projectId:V,calendar:{...ue.calendar,projectId:V}},k=V,me="策略状态与版本回执已更新。",ae()}catch(ue){if(T!==b||g!==V)return;Ae=ue instanceof Error?ue.message:String(ue),ae()}})})}await Be(g,!1)}const Qs="pacom.web.sidebar.collapsed",yr=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Xs=[{id:"home",label:na.home,icon:"building-2"},{id:"analysis",label:na.analysis,icon:"chart-column"},{id:"alarms",label:na.alarms,icon:"triangle-alert"},{id:"scenes",label:na.scenes,icon:"sparkles"},{id:"settings",label:na.settings,icon:"settings-2"},{id:"deployment",label:na.deployment,icon:"network"}];function Ho(){const t=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(na,t)?t:"home"}function wt(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const An=new WeakMap;function wr(t){An.get(t)?.()}async function $r(t,e,a,o,n,s){An.get(t)?.(),t.classList.remove("bare-login");const{adapter:l,clear:d}=ul(e);let p=a,u=Ho(),f=localStorage.getItem(Qs)==="1";const g=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",k=window.matchMedia("(max-width: 850px)");let b=!1,F=!1,v=!1,w="",c=!1,S=!1,j=!1;function B(O){return p.orgId||p.orgName?[{id:p.orgId??"org-current",name:p.orgName??"当前机构",projectCount:O}]:O===0&&p.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:O}]}let Q=l.listOrganizations?await l.listOrganizations().catch(()=>B(p.scope.allowedProjectIds.length)):B(p.scope.allowedProjectIds.length),X=l.getActiveOrganizationId?.()||Q[0]?.id||"",Y="",ie=!1,U=null,ve=0,D={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function te(O){return p.scope.visibleModules.includes(O)}te(u)||(u="home",window.location.hash="#home");function me(){return Q.find(O=>O.id===X)??Q[0]??{id:p.orgId??"",name:p.orgName??"暂无机构信息",projectCount:0}}function Ae(O){if(l.mode==="demo"&&O.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const $=O.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${wt($)}</span>`}async function Be(O,$=qe){if(l.listOrganizations){const L=await l.listOrganizations().catch(()=>B(O??p.scope.allowedProjectIds.length));if($!==qe||S||j)return;Q=L,X=l.getActiveOrganizationId?.()||Q[0]?.id||""}else Q=B(O??p.scope.allowedProjectIds.length),X=Q[0]?.id??""}let qe=0,ae="loading",re=[],x=[],_=new Map;async function J(){if(S||j)return;const O=++qe;ae="loading";let $=!1;const L=R=>R.catch(()=>($=!0,[]));re=[],x=[],_=new Map,D={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const R=za(await l.getSpatialTree(),p.scope);if(O!==qe)return;const G=new Map(R.projects.map(Ce=>[Ce.id,Ce.name])),ye=new Map(R.buildings.map(Ce=>[Ce.id,[G.get(Ce.projectId),Ce.name].join(" / ")]));x=[...R.projects.map(Ce=>({id:Ce.id,title:Ce.name,category:"项目",hash:"#home?project="+encodeURIComponent(Ce.id)})),...R.buildings.map(Ce=>({id:Ce.id,title:ye.get(Ce.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(Ce.id)})),...R.floors.map(Ce=>({id:Ce.id,title:[ye.get(Ce.buildingId),Ce.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(Ce.id)}))],Te(),await Be(R.projects.length,O);const ke=[],Je=[],ot=[],ut=[],Me=new Map,tt=[];for(let Ce=0;Ce<R.floors.length;Ce+=6){if(O!==qe)return;await Promise.all(R.floors.slice(Ce,Ce+6).map(async rt=>{const[mt,Mt,Ye,vt]=await Promise.all([L(l.getFloorDevices(rt.id)),te("alarms")?L(l.listAlarms(rt.id)):[],te("alarms")?L(l.listWorkOrders(rt.id)):[],te("scenes")?L(l.listScenes(rt.id)):[]]),Bt=R.buildings.find(ht=>ht.id===rt.buildingId),Lt=[R.projects.find(ht=>ht.id===Bt?.projectId)?.name,Bt?.name,rt.name].filter(Boolean).join(" / ");if(te("deployment")){const ht="#deployment?sec=floors&floor="+encodeURIComponent(rt.id);rt.plan&&tt.push({id:rt.id,title:Lt+" · 楼层图",category:"图纸",hash:ht});for(const Nt of l.listFloorDocs?await L(l.listFloorDocs(rt.id)):[])tt.push({id:Nt.id,title:Lt+" · "+Nt.name,category:Nt.category,hash:ht+"&tab=docs"})}for(const ht of mt)ht.floorId===rt.id&&(!p.scope.allowedZoneIds?.length||p.scope.allowedZoneIds.includes(ht.logicalZoneId??""))&&(ke.push(ht),Me.set(ht.id,Lt));const St=oi(rt.id,p.scope,mt,Mt,Ye);Je.push(...St.alarms),ot.push(...St.orders);const _t=new Set(ke.map(ht=>ht.id));ut.push(...vt.filter(ht=>ht.floorId===rt.id&&(!p.scope.allowedZoneIds?.length||ht.actions.every(Nt=>_t.has(Nt.deviceId)))))}))}if(O!==qe)return;re=tt.sort((Ce,rt)=>Ce.title.localeCompare(rt.title,"zh-CN",{numeric:!0})),_=Me,D={devices:ke,zones:R.zones,alarms:Je,workOrders:ot,scenes:ut},ve=Je.filter(Ce=>Ce.status==="active").length,Ze()}catch{$=!0}finally{O===qe&&(ae=$?"partial":"ready",Te())}}function fe(){const O=Xs.filter(L=>te(L.id));let $=!1;return O.map(L=>`
        ${(L.id==="settings"||L.id==="deployment")&&!$?($=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${L.id}" data-route="${L.id}" aria-current="${u===L.id?"page":"false"}" aria-label="${L.label}" title="${L.label}">
          ${je(L.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${L.label}</span>
          ${L.id==="alarms"&&ve>0?`<span class="pacom-nav-count" title="待处理告警 ${ve} 条">${ve}</span>`:""}
        </a>`).join("")}function Fe(){const O=Y.trim().toLowerCase(),$=Xs.filter(Me=>te(Me.id)),L=O?$.filter(Me=>Me.label.toLowerCase().includes(O)).slice(0,4):$,R=O?D.devices.filter(Me=>`${Me.name} ${Me.id} ${Me.category} ${_.get(Me.id)??""}`.toLowerCase().includes(O)).slice(0,5):D.devices.slice(0,3),G=O?D.zones.filter(Me=>Me.name.toLowerCase().includes(O)).slice(0,3):[],ye=te("alarms")?O?D.alarms.filter(Me=>`${Me.title} ${Me.message} ${Me.id}`.toLowerCase().includes(O)).slice(0,4):D.alarms.filter(Me=>Me.status==="active").slice(0,2):[],ke=te("alarms")?O?D.workOrders.filter(Me=>`${Me.title} ${Me.id}`.toLowerCase().includes(O)).slice(0,3):[]:[],Je=te("scenes")?O?D.scenes.filter(Me=>`${Me.name} ${Me.description}`.toLowerCase().includes(O)).slice(0,3):[]:[],ot=te("deployment")?O?re.filter(Me=>`${Me.title} ${Me.category}`.toLowerCase().includes(O)).slice(0,4):re.slice(0,2):[],ut=[];if(O){const Me=O.split(/\s+/),tt=x.filter(Ce=>Me.every(rt=>Ce.title.toLowerCase().includes(rt))).slice(0,6);tt.length&&ut.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+tt.map(Ce=>`<button type="button" class="pacom-search-hit" data-search-hash="${wt(Ce.hash)}"><span>${wt(Ce.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ce.category}</span></button>`).join(""))}return R.length&&ut.push(`<div class="pacom-search-group">${O?"设备（首页）":"常用设备直达"}</div>`+R.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Me.floorId)}&amp;device=${encodeURIComponent(Me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(Me.name)}<small class="pacom-row-sub" style="display:block">${wt(_.get(Me.id)??"")}</small></span><span class="pacom-badge ${Me.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Me.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),G.length&&ut.push('<div class="pacom-search-group">功能区</div>'+G.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Me.floorId)}&amp;zone=${encodeURIComponent(Me.id)}"><span>${wt(Me.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ye.length&&ut.push(`<div class="pacom-search-group">${O?"告警":"待处理告警"}</div>`+ye.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(Me.title)}</span><span class="pacom-badge pacom-badge--warning">${Me.status==="active"?"待处理":"已确认"}</span></button>`).join("")),ke.length&&ut.push('<div class="pacom-search-group">运维工单</div>'+ke.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Me.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(Me.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Je.length&&ut.push('<div class="pacom-search-group">场景</div>'+Je.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${wt(Me.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ot.length&&ut.push('<div class="pacom-search-group">图纸与工程文档</div>'+ot.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="${Me.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${wt(Me.title)}</span><span class="pacom-badge pacom-badge--neutral">${wt(Me.category)}</span></button>`).join("")),L.length&&ut.push('<div class="pacom-search-group">工作区</div>'+L.map(Me=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Me.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${je(Me.icon,14)}${wt(Me.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ae!=="ready"&&ut.push(`<div class="pacom-nav-empty" role="status">${ae==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ut.length?ut.join(""):`<div class="pacom-nav-empty">未找到与「${wt(Y)}」匹配的设备、区域、告警、工单或图纸</div>`}function Te(){const O=t.querySelector('[data-role="cmd-body"]');if(!ie||!O)return;const $=document.activeElement,L=$&&O.contains($)?$.dataset.searchHash:void 0;O.innerHTML=Fe(),Pe(O),L&&(O.querySelector(`[data-search-hash="${CSS.escape(L)}"]`)??t.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Pe(O){O.querySelectorAll("[data-search-hash]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.searchHash||"#home";ie=!1,Y="",Z(),b=!1,window.location.hash===L?(u=Ho(),Ee(!0)):window.location.hash=L})})}function H(){ie=!1,Z();const O=k.matches&&!b?"mobile-menu-btn":"open-cmd";(U?.isConnected?U:t.querySelector(`[data-role="${O}"]`))?.focus(),U=null}function se(){const O=document.activeElement;U=O instanceof HTMLElement&&O!==document.body?O:null,F=!1,q(),ie=!0,Z()}function Z(){if(t.querySelector('[data-role="cmd-scrim"]')?.remove(),!ie)return;const O=document.createElement("div");O.className="pacom-cmd-scrim",O.dataset.role="cmd-scrim",O.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${je("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${wt(Y)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Fe()}
        </div>
      </div>
    `,t.appendChild(O),O.addEventListener("click",R=>{R.target===O&&H()});const $=O.querySelector('[data-role="cmd-input"]'),L=O.querySelector('[data-role="cmd-body"]');L&&Pe(L),O.addEventListener("keydown",R=>{const G=Array.from(O.querySelectorAll("[data-search-hash]")),ye=G.indexOf(document.activeElement);if(G.length&&(R.key==="ArrowDown"||R.key==="ArrowUp"))R.preventDefault(),G[R.key==="ArrowDown"?(ye+1)%G.length:ye<=0?G.length-1:ye-1]?.focus();else if(R.key==="Tab"){const ke=G.at(-1)??$;R.shiftKey&&document.activeElement===$?(R.preventDefault(),ke?.focus()):!R.shiftKey&&document.activeElement===ke&&(R.preventDefault(),$?.focus())}}),$?.focus(),$?.addEventListener("input",R=>{Y=R.currentTarget.value,Te()})}function T(){if(!F)return"";const O=p.displayName.slice(0,1)||"U",$=!!(l.createOrganization&&p.role==="org_admin");return`
      <div class="pacom-org-popover ${f?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${w?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${wt(w)}</div>`:""}
        ${Q.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':Q.map(L=>{const R=L.id===X;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${R}" data-pop-org="${wt(L.id)}" ${c?"disabled":""}>
                    ${Ae(L)}
                    <span class="pacom-pop-text">
                      <b>${wt(L.name)}</b>
                      <small>${L.projectCount>0?`${L.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${R?je("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${$?v?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${je("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${je("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${wt(O)}</span>
          <span class="pacom-pop-text">
            <b>${wt(p.displayName)}</b>
            <small>${wt(p.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${je("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let V=null,ue=0,ge=null;function Ge(){const O=t.querySelector(".pacom-skip-to-content");O&&(O.hidden=!ge);const $=k.matches&&ge?t.querySelector(".pacom-mobile-bar"):ge;s?.($)}function W(O){O.target instanceof HTMLElement&&(ge=O.target,Ge())}function Le(){ue++,ge=null,Ge(),V?.(),V=null}async function he(O){Le();const $=ue,L=new Proxy(l,{get(G,ye){const ke=Reflect.get(G,ye);if(typeof ke!="function")return ke;const Je=()=>{if($!==ue)throw new DOMException("工作区已关闭","AbortError")};return(...ot)=>{Je();const ut=ke.apply(G,ot);return ut instanceof Promise?ut.then(Me=>(Je(),Me)):ut}}}),R=G=>{$===ue?V=G??null:G?.()};te(u)||(u="home",window.location.hash="#home"),document.title=`${na[u]} ｜ PACOM Station`;try{switch(u){case"home":R(await el(O,L,p));return;case"analysis":await Xi(O,L,p);return;case"alarms":await yl(O,L,p);return;case"scenes":R(await br(O,L,p));return;case"settings":await hr(O,L,p);return;case"deployment":R(await cr(O,L,p,me().name,G=>{$!==ue||j||S||(p=G,n?.(G),Ze(),J())}));return;case"account":await fl(O,L,p,G=>{$===ue&&(p=G,n?.(G),Ze(),q())},ze);return}}catch(G){if($===ue)throw G}}async function ze(){F=!1,b=!1,ie=!1,bs(),le();try{await l.logout()}finally{window.location.hash="#login",o()}}function Ze(){const O=t.querySelector('[data-role="nav-list"]');if(!O)return;const $=document.activeElement,L=$ instanceof HTMLElement&&O.contains($)?$.dataset.route:void 0;O.innerHTML=fe(),L&&O.querySelector(`[data-route="${CSS.escape(L)}"]`)?.focus({preventScroll:!0})}function q(){t.querySelector('[data-role="org-popover"]')?.remove();const O=t.querySelector('[data-role="org-menu-btn"]');if(O&&O.setAttribute("aria-expanded",String(F)),!F)return;const $=document.createElement("div");$.innerHTML=T().trim();const L=$.firstElementChild;L&&(t.appendChild(L),ee())}async function z(O){if(!l.switchOrganization||c)return;c=!0,w="";const $=Rn();let L=!1;S=!0,qe++,Le(),d(),F=!1,ie=!1,ve=0,re=[],x=[],_.clear(),D={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},bs();const R=(ye,ke=!1)=>{j||(t.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${wt(ye)}</p>${ke?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,t.querySelector("[data-retry-session]")?.addEventListener("click",()=>void G()),t.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ze()))},G=async()=>{R("正在确认机构和访问范围…");try{const ye=await l.getSession();if(j)return;if(!ye){le(),window.location.hash="#login",o();return}if(L&&(ye.orgId??(l.mode==="demo"?l.getActiveOrganizationId?.():""))!==O)throw new Error("会话尚未确认目标机构，请重新读取。");const[ke,Je]=await Promise.all([l.getSpatialTree(),l.listOrganizations?.()]);if(j)return;p=ye,n?.(ye),Q=Je??B(ke.projects.length),X=ye.orgId??l.getActiveOrganizationId?.()??"";const ot=za(ke,ye.scope).projects;Ko(ot.length===1?{level:"project",projectId:ot[0].id}:{level:"all-projects"}),S=!1,c=!1,b=!1,v=!1,u="home",history.replaceState(null,"","#home"),await Ee(!0),J()}catch(ye){R(ye instanceof Error?ye.message:"机构权限加载失败。",!0)}};R("正在切换机构…");try{await l.switchOrganization(O),L=!0,j||await G()}catch(ye){if(j)return;typeof ye=="object"&&ye!==null&&"status"in ye&&ye.status===403?(S=!1,c=!1,F=!0,w=ye instanceof Error?ye.message:"无权切换机构",Ko($),await Ee(!0),J()):R(ye instanceof Error?ye.message:"未能确认机构切换结果。",!0)}}function ee(){t.querySelectorAll("[data-pop-org]").forEach(O=>{O.addEventListener("click",()=>{const $=O.dataset.popOrg;if($){if($===X){F=!1,w="",q();return}z($)}})}),t.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",O=>{O.stopPropagation(),w="",v=!v,q(),v&&t.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),t.querySelector("[data-create-org-form]")?.addEventListener("submit",async O=>{if(O.preventDefault(),!l.createOrganization||c)return;const $=new FormData(O.currentTarget),L=String($.get("orgName")??"").trim();if(!L)return;c=!0,w="",q();let R;try{R=await l.createOrganization(L)}catch(G){c=!1,w=G instanceof Error&&G.message.trim()?G.message.trim():"新建机构失败，请稍后重试。",q();return}c=!1,await z(R.id)}),t.querySelectorAll('[data-pop-act="go-account"]').forEach(O=>{O.addEventListener("click",()=>{F=!1,v=!1,b=!1,u="account",window.location.hash==="#account"?Ee(!0):window.location.hash="#account"})}),t.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ze()})}async function Ee(O){if(S||j)return;const $=t.querySelector('[data-role="main-stage"]');if(!O&&$){const R=t.querySelector(".pacom-nav-rail");R&&(R.classList.toggle("is-collapsed",f&&!k.matches),R.classList.toggle("is-mobile-open",b),R.inert=k.matches&&!b);const G=t.querySelector('[data-role="mobile-scrim"]');G&&G.classList.toggle("is-open",b),t.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(b)),q();return}t.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${u}-content" hidden>跳至${u==="deployment"?"部署":na[u]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${b}" aria-label="打开导航菜单">
            ${je("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${na[u]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${wt(p.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${b?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${f&&!k.matches?"is-collapsed":""} ${b?"is-mobile-open":""}" aria-label="主导航" ${k.matches&&!b?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${yr}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${f?"展开侧栏":"收起侧栏"}" aria-label="${f?"展开侧栏":"收起侧栏"}">
              ${je("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${g}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${je("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${g}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${fe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${u==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${F}" aria-label="${wt(me().name)}，机构与账户" title="${wt(me().name)} ｜ ${wt(p.displayName)}">
              ${Ae(me())}
              <span class="pacom-org-name">${wt(me().name)}</span>
              ${je("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,t.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{f=!f,F=!1,localStorage.setItem(Qs,f?"1":"0");const R=t.querySelector(".pacom-nav-rail"),G=t.querySelector('[data-role="toggle-sidebar"]');R&&R.classList.toggle("is-collapsed",f),G&&(G.title=f?"展开侧栏":"收起侧栏",G.setAttribute("aria-label",G.title),G.innerHTML=je("panel-left",16)),q()}),t.querySelector('[data-role="open-cmd"]')?.addEventListener("click",se),t.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{b=!b,Ee(!1)}),t.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{b=!1,F=!1,Ee(!1)}),t.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",R=>{R.stopPropagation(),F=!F,F||(w=""),q()}),t.querySelector('[data-role="nav-list"]')?.addEventListener("click",R=>{if(R.button!==0||R.ctrlKey||R.metaKey||R.shiftKey||R.altKey)return;const G=R.target instanceof Element?R.target.closest("a[data-route]"):null;G?.dataset.route===u&&(b&&G.hash!==window.location.hash||(R.preventDefault(),b&&(b=!1,Ee(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),t.querySelector(".pacom-skip-to-content")?.addEventListener("click",R=>{R.preventDefault(),b&&(b=!1,Ee(!1));const G=t.querySelector(".pacom-workspace-content");G&&(G.scrollTop=0,G.focus())}),q(),Z();const L=t.querySelector('[data-role="main-stage"]');L&&await he(L)}const oe=O=>{const $=O.target;F&&!$?.closest('[data-role="org-popover"]')&&!$?.closest('[data-role="org-menu-btn"]')&&(F=!1,w="",q())},xe=O=>{if(O.isComposing||O.keyCode===229||S||j)return;const $=(O.metaKey||O.ctrlKey)&&O.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){$&&O.preventDefault();return}if($){O.preventDefault(),ie?H():se();return}O.key==="Escape"&&(ie?(O.preventDefault(),O.stopImmediatePropagation(),H()):F?(O.preventDefault(),O.stopImmediatePropagation(),F=!1,w="",q(),t.querySelector('[data-role="org-menu-btn"]')?.focus()):b&&(O.preventDefault(),O.stopImmediatePropagation(),b=!1,Ee(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},y=()=>{if(S||j)return;d(),u=Ho(),F=!1,b=!1,ie=!1,Ee(!0),J()},P=()=>{b=!1,Ge(),Ee(!1)};function le(){j=!0,qe++,Le(),d(),t.removeEventListener("pacom-workspace-header",W),document.removeEventListener("click",oe),document.removeEventListener("keydown",xe,!0),k.removeEventListener("change",P),window.removeEventListener("hashchange",y),An.get(t)===le&&An.delete(t)}An.set(t,le),t.addEventListener("pacom-workspace-header",W),document.addEventListener("click",oe),document.addEventListener("keydown",xe,!0),k.addEventListener("change",P),window.addEventListener("hashchange",y),await Ee(!0),J()}const ma=["password","sms"];function Zo(t){const e=tl(t);return e==="cn"||e==="phone"}const Ln=new WeakMap;function ei(t){Ln.get(t)?.()}function Sr(t,e,a,o){Ln.get(t)?.(),t.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let n=!1,s=!1,l=(o?.prefillAccount??"").trim(),d="",p=Zo(l)?l:"",u="",f=!1,g=(o?.notice??"").trim(),k={},b="",F=!1,v="",w=0,c=null,S=0,j=null,B=1,Q="",X="",Y="",ie="",U=!1,ve=!1,D={},te="",me=0,Ae=null,Be=0,qe=null,ae=null,re=null,x=null,_=!1;const J=di();function fe(y){if(y.key==="Escape"){if(J.isOpen()){y.preventDefault(),J.close(!0);return}j&&(y.preventDefault(),Ze())}}function Fe(y){const P=t.querySelector('[data-role="mode-seg"]'),le=P?.querySelector(".au-mode-indicator"),O=P?.querySelector('.au-mode-tab[aria-selected="true"]');!le||!O||(le.style.transition=y?"":"none",le.style.transform=`translateX(${O.offsetLeft}px)`,le.style.width=`${O.offsetWidth}px`,y||(le.offsetWidth,le.style.transition=""))}function Te(){Fe(!1)}function Pe(){w=0,c!==null&&(window.clearInterval(c),c=null)}function H(){me=0,Ae!==null&&(window.clearInterval(Ae),Ae=null)}function se(){ae?.(),ae=null,re?.(),re=null}function Z(){_=!0,x?.(),x=null,se(),J.destroy(),Pe(),H(),document.removeEventListener("keydown",fe),window.removeEventListener("resize",Te),t.classList.remove("bare-login"),Ln.get(t)===Z&&Ln.delete(t)}document.addEventListener("keydown",fe),window.addEventListener("resize",Te),Ln.set(t,Z);function T(y=60){Pe(),w=y,c=window.setInterval(()=>{w-=1,w<=0&&Pe();const P=t.querySelector('[data-act="send-sms"]');P&&(P.disabled=w>0,P.textContent=w>0?`${w} 秒后重发`:v?"重新获取":"获取验证码")},1e3)}function V(y=60){H(),me=y,Ae=window.setInterval(()=>{me-=1,me<=0&&H();const P=t.querySelector('[data-act="reset-resend"]');P&&(P.disabled=me>0||ve,P.textContent=me>0?`${me} 秒后重发`:"重新获取")},1e3)}function ue(y){g=y.trim();const P=t.querySelector('[data-role="login-notice"]');if(!g){P?.remove();return}if(P){const O=P.querySelector("span");O&&(O.textContent=g);return}const le=t.querySelector(".au-h1");le&&le.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${i(g)}</span></div>`)}function ge(){const y=t.querySelector("#au-login-ferr");if(y)if(b){y.hidden=!1;const P=y.querySelector('[data-role="ferr-text"]');P&&(P.textContent=b)}else y.hidden=!0}function Ge(y){const P=t.querySelector(`.au-field[data-f="${y}"]`),le=t.querySelector(`#au-${y}`),O=t.querySelector(`#au-${y}-err`),$=k[y]??"";P?.classList.toggle("bad",!!$),le?.setAttribute("aria-invalid",$?"true":"false"),O&&(O.textContent=$)}function W(y,P){const le=y.querySelector(`.au-field[data-f="${P}"]`),O=y.querySelector(`#au-${P}`),$=y.querySelector(`#au-${P}-err`),L=D[P]??"";le?.classList.toggle("bad",!!L),O?.setAttribute("aria-invalid",L?"true":"false"),$&&($.textContent=L)}function Le(y){const P=y.querySelector("#au-rs-ferr");if(P)if(te){P.hidden=!1;const le=P.querySelector('[data-role="rs-ferr-text"]');le&&(le.textContent=te)}else P.hidden=!0}function he(){const y=t.querySelector('form[data-form="login"] fieldset'),P=t.querySelector('form[data-form="login"] button[type="submit"]');y&&(y.disabled=F),P&&(P.disabled=F,P.innerHTML=F?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function ze(y,P){J.close(!1),qe=P??(document.activeElement instanceof HTMLElement?document.activeElement:null),j=y,ee(),y==="reset"?t.querySelector(B===1?"#au-rs_id":"#au-rs_code")?.focus():t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ze(y=!0){if(!j)return;J.close(!1),j=null,Be+=1,ve=!1,H(),se(),ee();const P=qe;qe=null,y&&P&&document.contains(P)&&P.focus({preventScroll:!0})}function q(y){const P=y?"au-account-scrim is-no-anim":"au-account-scrim";if(B===1){const O=Q.trim().length>0&&!ve;return`
        <div class="${P}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ho}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${ve?"disabled":""}>
                  <div class="au-field ${D.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Q)}" aria-invalid="${D.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${i(D.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                    ${wa}
                    <span data-role="rs-ferr-text">${i(te)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${O?"":"disabled"}>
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
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ho}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${uo}<span>如该账户已注册，验证码已发送至 ${i(X)}</span></span>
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
                      ${an("au-rs-pwd-info","设置新密码说明",Jo)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${U?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(ie)}" aria-invalid="${D.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${U?"隐藏密码":"显示密码"}">
                      ${U?Ia:Sa}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${i(D.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                  ${wa}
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
    `}function z(y){return j?j==="reset"?q(y):j==="contact"?vi():"":""}function ee(){const y=t.querySelector('[data-role="modal-host"]');if(!y)return;const P=y.childElementCount>0;if(se(),J.close(!1),y.innerHTML=z(P),!j)return;J.bind(y),ae=mi(y.querySelector(".au-account-dlg")),re=fi(y),y.querySelectorAll('[data-act="close-modal"]').forEach(R=>{R.addEventListener("click",()=>Ze())}),y.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",R=>{R.target===R.currentTarget&&Ze()});const le=y.querySelector("#au-rs_id"),O=y.querySelector('[data-role="reset-submit"]');le?.addEventListener("input",()=>{Q=le.value,O&&(O.disabled=Q.trim().length===0||ve),(D.rs_id||te)&&(delete D.rs_id,te="",W(y,"rs_id"),Le(y))}),y.querySelector("#au-reset-form")?.addEventListener("submit",async R=>{if(R.preventDefault(),ve)return;D={},te="";const G=At(le?.value??Q);Q=G;const ye=mo(G);if(ye){D.rs_id=ye,W(y,"rs_id"),le?.focus({preventScroll:!0});return}const ke=++Be;ve=!0,ee();try{const Je=await e.sendVerificationCode({target:G,purpose:"reset"});if(_||j!=="reset"||ke!==Be)return;ve=!1,X=Je.maskedTarget||$a(G),Y="",ie="",D={},te="",B=2,V(Je.cooldownSeconds||60),ee(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Je){if(_||j!=="reset"||ke!==Be)return;ve=!1,te=Je instanceof Error?Je.message:"暂时无法发送验证码，请稍后再试。",ee(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),y.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{ve||(Be+=1,H(),B=1,Y="",ie="",D={},te="",ee(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const $=y.querySelector("#au-rs_code"),L=y.querySelector("#au-rs_pwd");$?.addEventListener("input",()=>{Y=$.value.replace(/\D/g,"").slice(0,6),$.value=Y,(D.rs_code||te)&&(delete D.rs_code,te="",W(y,"rs_code"),Le(y))}),L?.addEventListener("input",()=>{ie=L.value,(D.rs_pwd||te)&&(delete D.rs_pwd,te="",W(y,"rs_pwd"),Le(y))}),y.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",R=>{U=!U;const G=R.currentTarget;if(L){const ye=L.selectionStart,ke=L.selectionEnd;L.type=U?"text":"password",L.focus({preventScroll:!0}),ye!==null&&ke!==null&&L.setSelectionRange(ye,ke)}G.setAttribute("aria-label",U?"隐藏密码":"显示密码"),G.innerHTML=U?Ia:Sa}),y.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(me>0||ve)return;const R=At(Q),G=++Be,ye=y.querySelector('[data-act="reset-resend"]');ye&&(ye.disabled=!0,ye.textContent="发送中…"),te="",Le(y);try{const ke=await e.sendVerificationCode({target:R,purpose:"reset"});if(_||j!=="reset"||B!==2||G!==Be)return;X=ke.maskedTarget||$a(R),V(ke.cooldownSeconds||60),ye&&(ye.disabled=!0,ye.textContent=`${me} 秒后重发`),$?.focus({preventScroll:!0})}catch(ke){if(_||j!=="reset"||B!==2||G!==Be)return;ye&&(ye.disabled=!1,ye.textContent="重新获取"),te=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",Le(y)}}),y.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async R=>{if(R.preventDefault(),ve)return;D={},te="",/^\d{6}$/.test(Y.trim())||(D.rs_code="请输入 6 位验证码");const G=Yo(ie);if(G&&(D.rs_pwd=G),W(y,"rs_code"),W(y,"rs_pwd"),Le(y),Object.keys(D).length>0){const ke=Object.keys(D)[0];y.querySelector(`#au-${ke}`)?.focus({preventScroll:!0});return}const ye=At(Q);ve=!0,ee();try{if(await e.confirmPasswordReset({account:ye,verificationCode:Y.trim(),newPassword:ie}),_)return;Ze(!1),l=ye,d="",Zo(ye)&&(p=ye),b="",k={},n?oe("password",!1):(Ee(),ge()),ue("密码已重置，请使用新密码登录"),t.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch(ke){if(_||j!=="reset")return;ve=!1,te=ke instanceof Error?ke.message:"验证码不正确或已过期，请检查后重试。",ee(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function Ee(){J.close(!1);const y=`
      <span data-role="login-novcode-wrap" ${v?"":"hidden"}>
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
              ${w>0?`${w} 秒后重发`:v?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${i(k.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${v?`验证码已发送至 ${i(v)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${k.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(l)}" aria-invalid="${k.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${i(k.id??"")}</p>
        </div>
      `,le=n?`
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
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${s?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(d)}" aria-invalid="${k.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${s?"隐藏密码":"显示密码"}">
              ${s?Ia:Sa}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${i(k.pwd??"")}</p>
        </div>
      `,O=t.querySelector('[data-role="fields-host"]');O&&(O.innerHTML=`${P}${le}`,xe(O))}function oe(y,P=!1){const le=y==="sms";n===le||F||(le&&!p.trim()&&Zo(l)?p=l.trim():!le&&!l.trim()&&p.trim()&&(l=p.trim()),n=le,k={},b="",t.querySelectorAll('[data-act="switch-mode"]').forEach(O=>{const $=O.dataset.mode===y;O.setAttribute("aria-selected",String($)),O.tabIndex=$?0:-1,$&&P&&O.focus({preventScroll:!0})}),Fe(!0),Ee(),ge(),P||(n?v?t.querySelector("#au-scode")?.focus({preventScroll:!0}):p.trim()?t.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):t.querySelector("#au-sphone")?.focus({preventScroll:!0}):t.querySelector(l.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function xe(y){J.bind(y);const P=y.querySelector("#au-id"),le=y.querySelector("#au-pwd"),O=y.querySelector("#au-sphone"),$=y.querySelector("#au-scode");P?.addEventListener("input",()=>{l=P.value,(k.id||b)&&(delete k.id,b="",Ge("id"),ge())}),le?.addEventListener("input",()=>{d=le.value,(k.pwd||b)&&(delete k.pwd,b="",Ge("pwd"),ge())}),O?.addEventListener("input",()=>{if(p=O.value,S+=1,v||w>0){v="",Pe();const L=y.querySelector("#au-sphone-hint");L&&(L.textContent="");const R=y.querySelector('[data-role="login-novcode-wrap"]');R&&(R.hidden=!0),J.close(!1);const G=y.querySelector('[data-act="send-sms"]');G&&(G.disabled=!1,G.textContent="获取验证码")}(k.sphone||b)&&(delete k.sphone,b="",Ge("sphone"),ge())}),$?.addEventListener("input",()=>{u=$.value.replace(/\D/g,"").slice(0,6),$.value=u,(k.scode||b)&&(delete k.scode,b="",Ge("scode"),ge())}),y.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",L=>{s=!s;const R=L.currentTarget,G=y.querySelector("#au-pwd");if(G){const ye=G.selectionStart,ke=G.selectionEnd;G.type=s?"text":"password",G.focus({preventScroll:!0}),ye!==null&&ke!==null&&G.setSelectionRange(ye,ke)}R.setAttribute("aria-label",s?"隐藏密码":"显示密码"),R.innerHTML=s?Ia:Sa}),y.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const L=ya(p);if(L){k={...k,sphone:L},Ge("sphone"),y.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete k.sphone,Ge("sphone");const R=At(p),G=++S,ye=y.querySelector('[data-act="send-sms"]');ye&&(ye.disabled=!0,ye.textContent="发送中…");try{const ke=await e.sendVerificationCode({target:R,purpose:"login"});if(_||G!==S||At(p)!==R)return;v=ke.maskedTarget||$a(R);const Je=y.querySelector("#au-sphone-hint");Je&&(Je.textContent=`验证码已发送至 ${v}`);const ot=y.querySelector('[data-role="login-novcode-wrap"]');ot&&(ot.hidden=!1),T(ke.cooldownSeconds||60),ye&&(ye.disabled=!0,ye.textContent=`${w} 秒后重发`),y.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(ke){if(_||G!==S||At(p)!==R)return;ye&&(ye.disabled=!1,ye.textContent=v?"重新获取":"获取验证码"),b=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",ge()}}),y.querySelector('[data-act="open-reset"]')?.addEventListener("click",L=>{B=1,Q=(n?p:l).trim(),X="",Y="",ie="",U=!1,ve=!1,D={},te="",H(),ze("reset",L.currentTarget)})}t.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${ci}</div>
            <h1 class="au-h1">登录</h1>
            ${g?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${i(g)}</span></div>`:""}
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
        ${pi()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,t.querySelector('input[name="keep"]')?.addEventListener("change",y=>{f=y.currentTarget.checked}),t.querySelector('form[data-form="login"]')?.addEventListener("submit",async y=>{if(y.preventDefault(),!F){if(k={},b="",n){const P=ya(p);P&&(k.sphone=P),/^\d{6}$/.test(u.trim())||(k.scode="请输入 6 位验证码"),Ge("sphone"),Ge("scode")}else l.trim()||(k.id="请输入电子邮箱或手机号码"),d||(k.pwd="请输入密码"),Ge("id"),Ge("pwd");if(ge(),Object.keys(k).length>0){const P=Object.keys(k)[0];t.querySelector(`#au-${P}`)?.focus({preventScroll:!0});return}F=!0,he();try{const P=await e.login({method:n?"sms":"password",account:At(n?p:l),...n?{smsCode:u.trim()}:{password:d},rememberMe:f});if(_)return;Z(),a(P)}catch(P){if(_)return;F=!1,b=P instanceof Error?P.message:n?"验证码不正确或已过期":"账户或密码不正确",he(),ge()}}}),t.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{o?.onOpenRegister?(Z(),o.onOpenRegister()):window.location.hash="#register"}),t.querySelectorAll('[data-act="switch-mode"]').forEach(y=>{y.addEventListener("click",()=>{const P=y.dataset.mode;P&&oe(P,!1)}),y.addEventListener("keydown",P=>{const le=n?"sms":"password",O=ma.indexOf(le);P.key==="ArrowRight"?(P.preventDefault(),oe(ma[(O+1)%ma.length],!0)):P.key==="ArrowLeft"?(P.preventDefault(),oe(ma[(O-1+ma.length)%ma.length],!0)):P.key==="Home"?(P.preventDefault(),oe(ma[0],!0)):P.key==="End"&&(P.preventDefault(),oe(ma[ma.length-1],!0))})}),t.querySelector('[data-act="open-contact"]')?.addEventListener("click",y=>{ze("contact",y.currentTarget)}),Ee(),Fe(!1),x=ui(t),l.trim()&&t.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{_||Fe(!1)})}const fa=["join","apply"],Ra=1e3,tn=50,ro=60,ti=110,_n=new WeakMap;function ai(t){_n.get(t)?.()}function Ir(t,e,a){_n.get(t)?.(),t.classList.add("bare-login");let o=!1,n=a.initialMode??"join",s=null,l=null,d=null,p=null,u=null,f=a.initialJoinReceipt??null,g=a.initialApplyReceipt??null,k="",b=!1,F=null;const v=(a.inviteToken??"").trim(),w=!!(a.isInviteRoute||v),c=a.currentSession??null;let S=!!(w&&v),j=null,B="",Q="",X="",Y="",ie="",U=0,ve=null,D=0,te="",me=!1,Ae=!1,Be=hs(a.prefillCode??""),qe="",ae=!1,re=0,x="",_="",J="",fe="",Fe="",Te=!1,Pe=!1,H="",se=0,Z=null,T=0,V="",ue="",ge="",Ge="",W="",Le="",he="",ze="",Ze="",q=!1,z="",ee=0,Ee=null,oe=0,xe=null,y={},P="",le=!1;const O=di();function $(M){if(M.key==="Escape"){if(O.isOpen()){M.preventDefault(),O.close(!0);return}s&&(M.preventDefault(),Mt())}}function L(M){const de=t.querySelector('[data-role="reg-seg"]'),Ie=de?.querySelector(".au-mode-indicator"),pe=de?.querySelector('.au-mode-tab[aria-selected="true"]');!Ie||!pe||(Ie.style.transition=M?"":"none",Ie.style.transform=`translateX(${pe.offsetLeft}px)`,Ie.style.width=`${pe.offsetWidth}px`,M||(Ie.offsetWidth,Ie.style.transition=""))}function R(){L(!1)}function G(){se=0,Z!==null&&(window.clearInterval(Z),Z=null)}function ye(){ee=0,Ee!==null&&(window.clearInterval(Ee),Ee=null)}function ke(){U=0,ve!==null&&(window.clearInterval(ve),ve=null)}function Je(){p?.(),p=null,u?.(),u=null}function ot(){o=!0,F?.(),F=null,Je(),O.destroy(),G(),ye(),ke(),xe!==null&&(window.clearTimeout(xe),xe=null),document.removeEventListener("keydown",$),window.removeEventListener("resize",R),t.classList.remove("bare-login"),_n.get(t)===ot&&_n.delete(t)}document.addEventListener("keydown",$),window.addEventListener("resize",R),_n.set(t,ot);function ut(M){G(),se=M,Z=window.setInterval(()=>{se-=1,se<=0&&G();const de=t.querySelector('[data-act="jn-send-code"]');de&&(de.disabled=se>0,de.textContent=se>0?`${se} 秒后重发`:H?"重新获取":"获取验证码")},1e3)}function Me(M){ye(),ee=M,Ee=window.setInterval(()=>{ee-=1,ee<=0&&ye();const de=t.querySelector('[data-act="ap-send-code"]');de&&(de.disabled=ee>0,de.textContent=ee>0?`${ee} 秒后重发`:z?"重新获取":"获取验证码")},1e3)}function tt(){const M=t.querySelector("#au-reg-ferr");if(M)if(P){M.hidden=!1;const de=M.querySelector('[data-role="ferr-text"]');de&&(de.textContent=P)}else M.hidden=!0}function Ce(M){const de=t.querySelector(`.au-field[data-f="${M}"]`),Ie=t.querySelector(`#au-${M}`),pe=t.querySelector(`#au-${M}-err`),De=y[M]??"";de?.classList.toggle("bad",!!De),Ie?.setAttribute("aria-invalid",De?"true":"false"),pe&&(pe.textContent=De)}function rt(M,de){const Ie=t.querySelector("form[data-reg-form] fieldset"),pe=t.querySelector('form[data-reg-form] button[type="submit"]');Ie&&(Ie.disabled=le),pe&&(pe.disabled=le,pe.innerHTML=le?`<span class="au-spinner" aria-hidden="true"></span><span>${i(M)}</span>`:`<span>${i(de)}</span>`)}function mt(M,de){O.close(!1),l=de??(document.activeElement instanceof HTMLElement?document.activeElement:null),s=M,Bt(),t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Mt(){if(!s)return;s=null,d=null,Je(),Bt();const M=l;l=null,M&&document.contains(M)&&M.focus({preventScroll:!0})}function Ye(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ho}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Qa?`<a class="au-consent-link" href="${i(Qa)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${i(Qa)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function vt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${ho}</button>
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
    `}function Bt(){const M=t.querySelector('[data-role="modal-host"]');if(M){if(Je(),!s){M.innerHTML="";return}M.innerHTML=s==="contact"?vi():s==="withdraw_confirm"?vt():Ye(),p=mi(M.querySelector(".au-account-dlg")),u=fi(M),M.querySelectorAll('[data-act="close-modal"]').forEach(de=>{de.addEventListener("click",()=>Mt())}),M.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",de=>{de.target===de.currentTarget&&Mt()}),M.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const de=d;d=null,s=null,Je(),Bt(),de?.()}),M.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!f||!e.withdrawJoinApplication||b)){s=null,Je(),Bt(),b=!0,P="",It();try{if(await e.withdrawJoinApplication(f.requestId,f.withdrawToken),o)return;b=!1,f=null,fe="",H="",T+=1,G(),k="申请已撤回，修改信息并重新验证后即可再次提交。",It()}catch(de){if(o)return;b=!1,P=de instanceof Error?de.message:"暂时无法撤回申请，请稍后再试。",It()}}})}}function Lt(M,de,Ie,pe){return`
      <div class="au-field au-consent-field ${y[pe]?"bad":""}" data-f="${pe}">
        <div class="au-check au-consent-row">
          <input id="${M}" type="checkbox" name="${de}" ${Ie?"checked":""} aria-invalid="${y[pe]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${M}">我已阅读并同意 PACOM </label>${Qa?`<a class="au-consent-link" href="${i(Qa)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${M}">和</label><a class="au-consent-link" href="${i(Qa)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${M}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${pe}-err" aria-live="polite">${i(y[pe]??"")}</p>
      </div>
    `}async function St(M){const de=M.replace(/\D/g,"");if(de.length!==9){qe="",ae=!1,_t();return}const Ie=++re;ae=!0,qe="",_t();try{const pe=await e.resolveInviteCode(de);if(o||Ie!==re)return;ae=!1,pe.valid&&pe.organizationName?(qe=pe.organizationName,delete y.jn_code):(qe="",y.jn_code=pe.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ce("jn_code"),_t()}catch(pe){if(o||Ie!==re)return;ae=!1,qe="",y.jn_code=pe instanceof Error?pe.message:"暂时无法核验邀请码，请稍后再试。",Ce("jn_code"),_t()}}function _t(){const M=t.querySelector('[data-role="jn-code-match"]'),de=t.querySelector('[data-role="jn-nocode-wrap"]');M&&(qe?(M.hidden=!1,M.innerHTML=`${$s}<span>目标机构：${i(qe)}</span>`):(M.hidden=!0,M.innerHTML="")),de&&(de.hidden=!!qe)}function ht(){const M=`
      <span data-role="jn-nocode-wrap" ${qe?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,de=`
      <span data-role="jn-novcode-wrap" ${H?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${k?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${uo}<span>${i(k)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${le?"disabled":""}>
          <div class="au-field ${y.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${M}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Be)}" aria-invalid="${y.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${qe?"":"hidden"}>
              ${qe?`${$s}<span>目标机构：${i(qe)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${i(y.jn_code??"")}</p>
          </div>

          <div class="au-field ${y.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${i(x)}" aria-invalid="${y.jn_name?"true":"false"}" />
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
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(J)}" aria-invalid="${y.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${se>0?"disabled":""}>
                ${se>0?`${se} 秒后重发`:H?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${i(y.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${H?`验证码已发送至 ${i(H)}`:""}</p>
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
                ${an("au-jn-pwd-info","设置密码说明",Jo)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Te?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Fe)}" aria-invalid="${y.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Te?"隐藏密码":"显示密码"}">
                ${Te?Ia:Sa}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${i(y.jn_pwd??"")}</p>
          </div>

          ${Lt("au-jn_consent","jn_consent",Pe,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
            ${wa}
            <span data-role="ferr-text">${i(P)}</span>
          </div>

          <button type="submit" class="au-primary" ${le?"disabled":""}>
            ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Nt(){const M=Ss(ue),de=ca(Ze),Ie=de>=Ra*.8?`${de} / ${Ra}`:"",pe=`
      <span data-role="ap-novcode-wrap" ${z?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${le?"disabled":""}>
          <div class="au-field ${y.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${an("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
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
                  ${nl.map(([De])=>`<option value="${i(De)}" ${ue===De?"selected":""}>${i(De)}</option>`).join("")}
                </select>
                ${Is}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ge?"":"is-placeholder"}" aria-label="城市" ${ue?"":"disabled"} aria-invalid="${y.ap_region?"true":"false"}">
                  <option value="" ${ge?"":"selected"}>城市</option>
                  ${M.map(De=>`<option value="${i(De)}" ${ge===De?"selected":""}>${i(De)}</option>`).join("")}
                </select>
                ${Is}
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
                ${an("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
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

          ${Lt("au-ap_consent","ap_consent",q,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
            ${wa}
            <span data-role="ferr-text">${i(P)}</span>
          </div>

          <button type="submit" class="au-primary" ${le?"disabled":""}>
            ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ja(){const M=mo(J);if(M){y.jn_account=M,Ce("jn_account"),t.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete y.jn_account,Ce("jn_account");const de=At(J),Ie=++T,pe=t.querySelector('[data-act="jn-send-code"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const De=await e.sendVerificationCode({target:de,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(o||Ie!==T||At(J)!==de)return;H=De.maskedTarget||$a(de);const ct=t.querySelector("#au-jn_account-hint");ct&&(ct.textContent=`验证码已发送至 ${H}`);const pt=t.querySelector('[data-role="jn-novcode-wrap"]');pt&&(pt.hidden=!1),ut(De.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${se} 秒后重发`),t.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(De){if(o||Ie!==T||At(J)!==de)return;pe&&(pe.disabled=!1,pe.textContent=H?"重新获取":"获取验证码"),P=De instanceof Error?De.message:"暂时无法发送验证码，请稍后再试。",tt()}}async function un(){const M=ya(he);if(M){y.ap_phone=M,Ce("ap_phone"),t.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete y.ap_phone,Ce("ap_phone");const de=At(he),Ie=++oe,pe=t.querySelector('[data-act="ap-send-code"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const De=await e.sendVerificationCode({target:de,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(o||Ie!==oe||At(he)!==de)return;z=De.maskedTarget||$a(de);const ct=t.querySelector("#au-ap_phone-hint");ct&&(ct.textContent=`验证码已发送至 ${z}`);const pt=t.querySelector('[data-role="ap-novcode-wrap"]');pt&&(pt.hidden=!1),Me(De.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${ee} 秒后重发`),t.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(De){if(o||Ie!==oe||At(he)!==de)return;pe&&(pe.disabled=!1,pe.textContent=z?"重新获取":"获取验证码"),P=De instanceof Error?De.message:"暂时无法发送验证码，请稍后再试。",tt()}}function mn(M){O.bind(M);const de=M.querySelector("#au-jn_code"),Ie=M.querySelector("#au-jn_name"),pe=M.querySelector("#au-jn_dept"),De=M.querySelector("#au-jn_account"),ct=M.querySelector("#au-jn_vcode"),pt=M.querySelector("#au-jn_pwd"),xt=M.querySelector("#au-jn_consent");de?.addEventListener("input",()=>{Be=hs(de.value),de.value=Be,(y.jn_code||P)&&(delete y.jn_code,P="",Ce("jn_code"),tt()),St(Be)}),Ie?.addEventListener("input",()=>{x=Ie.value,(y.jn_name||P)&&(delete y.jn_name,P="",Ce("jn_name"),tt())}),pe?.addEventListener("input",()=>{_=pe.value,y.jn_dept&&(delete y.jn_dept,Ce("jn_dept"))}),De?.addEventListener("input",()=>{if(J=De.value,T+=1,H||se>0){H="",G();const dt=M.querySelector("#au-jn_account-hint");dt&&(dt.textContent="");const Oe=M.querySelector('[data-role="jn-novcode-wrap"]');Oe&&(Oe.hidden=!0),O.close(!1);const Ue=M.querySelector('[data-act="jn-send-code"]');Ue&&(Ue.disabled=!1,Ue.textContent="获取验证码")}(y.jn_account||P)&&(delete y.jn_account,P="",Ce("jn_account"),tt())}),ct?.addEventListener("input",()=>{fe=ct.value.replace(/\D/g,"").slice(0,6),ct.value=fe,(y.jn_vcode||P)&&(delete y.jn_vcode,P="",Ce("jn_vcode"),tt())}),pt?.addEventListener("input",()=>{Fe=pt.value,(y.jn_pwd||P)&&(delete y.jn_pwd,P="",Ce("jn_pwd"),tt())}),xt?.addEventListener("change",()=>{Pe=xt.checked,Pe&&y.jn_consent&&(delete y.jn_consent,Ce("jn_consent"))}),M.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",dt=>{Te=!Te;const Oe=dt.currentTarget;if(pt){const Ue=pt.selectionStart,et=pt.selectionEnd;pt.type=Te?"text":"password",pt.focus({preventScroll:!0}),Ue!==null&&et!==null&&pt.setSelectionRange(Ue,et)}Oe.setAttribute("aria-label",Te?"隐藏密码":"显示密码"),Oe.innerHTML=Te?Ia:Sa}),M.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",dt=>{const Oe=mo(J);if(Oe){y.jn_account=Oe,Ce("jn_account"),De?.focus({preventScroll:!0});return}if(!Pe){d=()=>{Pe=!0,xt&&(xt.checked=!0),delete y.jn_consent,Ce("jn_consent"),ja()},mt("consent_ask",dt.currentTarget);return}ja()}),M.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async dt=>{if(dt.preventDefault(),le)return;y={},P="",k&&(k="",M.querySelector('[data-role="jn-form-notice"]')?.remove());const Oe=Be.replace(/\D/g,"");if(Oe.length!==9)y.jn_code="请输入 9 位机构邀请码";else if(!qe){const We=++re;ae=!0;try{const st=await e.resolveInviteCode(Oe);if(o||We!==re)return;ae=!1,st.valid&&st.organizationName?(qe=st.organizationName,_t()):y.jn_code=st.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(st){if(o||We!==re)return;ae=!1,y.jn_code=st instanceof Error?st.message:"暂时无法核验邀请码，请稍后再试。"}}x.trim()?ca(x.trim())>tn&&(y.jn_name=`姓名不超过 ${tn} 个字`):y.jn_name="请输入姓名",ca(_.trim())>ro&&(y.jn_dept=`部门 / 职务不超过 ${ro} 个字`);const Ue=mo(J);Ue&&(y.jn_account=Ue),/^\d{6}$/.test(fe.trim())||(y.jn_vcode="请输入 6 位验证码");const et=Yo(Fe);et&&(y.jn_pwd=et),Pe||(y.jn_consent="请阅读并同意隐私政策和使用条款");for(const We of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ce(We);if(tt(),Object.keys(y).length>0){const We=Object.keys(y)[0];M.querySelector(`#au-${We}`)?.focus({preventScroll:!0});return}le=!0,rt("正在提交…","注册并申请加入");try{if(f=await e.registerAndJoin({inviteCode:Oe,displayName:x.trim(),departmentTitle:_.trim()||void 0,account:At(J),verificationCode:fe.trim(),password:Fe,consentAcceptedAt:new Date().toISOString()}),o)return;le=!1,It()}catch(We){if(o)return;le=!1,P=We instanceof Error?We.message:"暂时无法提交申请，请稍后再试。",rt("正在提交…","注册并申请加入"),tt()}})}function xa(M){O.bind(M),li(M);const de=M.querySelector("#au-ap_org"),Ie=M.querySelector("#au-ap_prov"),pe=M.querySelector("#au-ap_city"),De=M.querySelector("#au-ap_name"),ct=M.querySelector("#au-ap_dept"),pt=M.querySelector("#au-ap_email"),xt=M.querySelector("#au-ap_phone"),dt=M.querySelector("#au-ap_sms"),Oe=M.querySelector("#au-ap_overview"),Ue=M.querySelector("#au-ap_overview-count"),et=M.querySelector("#au-ap_consent");de?.addEventListener("input",()=>{V=de.value,(y.ap_org||P)&&(delete y.ap_org,P="",Ce("ap_org"),tt())}),Ie?.addEventListener("change",()=>{ue=Ie.value,Ie.classList.toggle("is-placeholder",!ue);const We=Ss(ue);ge=We.length===1?We[0]:"",pe&&(pe.disabled=!ue,pe.innerHTML=`<option value="" ${ge?"":"selected"}>城市</option>`+We.map(st=>`<option value="${i(st)}" ${ge===st?"selected":""}>${i(st)}</option>`).join(""),pe.classList.toggle("is-placeholder",!ge)),ue&&ge&&y.ap_region&&(delete y.ap_region,Ce("ap_region"))}),pe?.addEventListener("change",()=>{ge=pe.value,pe.classList.toggle("is-placeholder",!ge),ue&&ge&&y.ap_region&&(delete y.ap_region,Ce("ap_region"))}),De?.addEventListener("input",()=>{Ge=De.value,(y.ap_name||P)&&(delete y.ap_name,P="",Ce("ap_name"),tt())}),ct?.addEventListener("input",()=>{W=ct.value,y.ap_dept&&(delete y.ap_dept,Ce("ap_dept"))}),pt?.addEventListener("input",()=>{Le=pt.value,(y.ap_email||P)&&(delete y.ap_email,P="",Ce("ap_email"),tt())}),xt?.addEventListener("input",()=>{if(he=xt.value,oe+=1,z||ee>0){z="",ye();const We=M.querySelector("#au-ap_phone-hint");We&&(We.textContent="");const st=M.querySelector('[data-role="ap-novcode-wrap"]');st&&(st.hidden=!0),O.close(!1);const jt=M.querySelector('[data-act="ap-send-code"]');jt&&(jt.disabled=!1,jt.textContent="获取验证码")}(y.ap_phone||P)&&(delete y.ap_phone,P="",Ce("ap_phone"),tt())}),dt?.addEventListener("input",()=>{ze=dt.value.replace(/\D/g,"").slice(0,6),dt.value=ze,(y.ap_sms||P)&&(delete y.ap_sms,P="",Ce("ap_sms"),tt())}),Oe?.addEventListener("input",()=>{Ze=Oe.value;const We=ca(Ze);Ue&&(We>=Ra*.8?(Ue.textContent=`${We} / ${Ra}`,Ue.hidden=!1):Ue.hidden=!0),y.ap_overview&&We<=Ra&&(delete y.ap_overview,Ce("ap_overview"))}),et?.addEventListener("change",()=>{q=et.checked,q&&y.ap_consent&&(delete y.ap_consent,Ce("ap_consent"))}),M.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",We=>{const st=ya(he);if(st){y.ap_phone=st,Ce("ap_phone"),xt?.focus({preventScroll:!0});return}if(!q){d=()=>{q=!0,et&&(et.checked=!0),delete y.ap_consent,Ce("ap_consent"),un()},mt("consent_ask",We.currentTarget);return}un()}),M.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async We=>{if(We.preventDefault(),le)return;y={},P="",V.trim()?ca(V.trim())>ti&&(y.ap_org=`机构名称不超过 ${ti} 个字`):y.ap_org="请输入机构名称",(!ue||!ge)&&(y.ap_region="请选择所在地区"),Ge.trim()?ca(Ge.trim())>tn&&(y.ap_name=`姓名不超过 ${tn} 个字`):y.ap_name="请输入姓名",ca(W.trim())>ro&&(y.ap_dept=`部门 / 职务不超过 ${ro} 个字`),Qn(Le)||(y.ap_email="请输入有效的电子邮箱");const st=ya(he);st&&(y.ap_phone=st),/^\d{6}$/.test(ze.trim())||(y.ap_sms="请输入 6 位短信验证码"),ca(Ze)>Ra&&(y.ap_overview=`项目概况不超过 ${Ra} 个字`),q||(y.ap_consent="请阅读并同意隐私政策和使用条款");for(const jt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ce(jt);if(tt(),Object.keys(y).length>0){const jt=Object.keys(y)[0],gn=jt==="ap_region"?ue?"au-ap_city":"au-ap_prov":`au-${jt}`;M.querySelector(`#${gn}`)?.focus({preventScroll:!0});return}le=!0,rt("正在提交…","提交开通申请");try{if(g=await e.submitOrgApplication({organizationName:V.trim(),province:ue,city:ge,contactName:Ge.trim(),departmentTitle:W.trim()||void 0,email:At(Le),phone:At(he),smsCode:ze.trim(),projectOverview:Ze.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),o)return;le=!1,It()}catch(jt){if(o)return;le=!1,P=jt instanceof Error?jt.message:"暂时无法提交开通申请，请稍后再试。",rt("正在提交…","提交开通申请"),tt()}})}function Ca(){O.close(!1);const M=t.querySelector('[data-role="reg-body-host"]');M&&(n==="join"?(M.innerHTML=ht(),mn(M)):(M.innerHTML=Nt(),xa(M)))}function ia(M,de=!1){n===M||le||(n=M,y={},P="",k="",t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(Ie=>{const pe=Ie.dataset.tab===M;Ie.setAttribute("aria-selected",String(pe)),Ie.tabIndex=pe?0:-1,pe&&de&&Ie.focus({preventScroll:!0})}),L(!0),Ca(),t.querySelector(".au-left")?.scrollTo({top:0}))}function Bn(){if(g)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${i(g.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${i(g.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Mo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${i(g.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${i(g.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const M=f;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${i(M.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${i(M.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${i(M.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Mo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(M.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${i(M.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
          ${wa}
          <span data-role="ferr-text">${i(P)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${e.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${b?"disabled":""}>${b?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function fn(M){ke(),U=M,ve=window.setInterval(()=>{U-=1,U<=0&&ke();const de=t.querySelector('[data-act="iv-send-sec"]');de&&(de.disabled=U>0,de.textContent=U>0?`${U} 秒后重发`:ie?"重新获取":"获取验证码")},1e3)}function Fa(M){return M.requiredSecondaryChannel!==void 0?M.requiredSecondaryChannel:nn(M.kind,M.role,M.targetChannel)}function Jt(M){return At(M).toLowerCase().replace(/[\s\-()]/g,"")}function la(M,de){if(!M)return!1;const Ie=Jt(de.targetValue);if(!Ie)return!1;const pe=de.targetChannel==="email"?M.email:M.phone;return!!pe&&Jt(pe)===Ie}async function Ut(M){const de=M==="phone"?ya(X):Qn(X)?"":"请输入有效的电子邮箱";if(de){y.iv_sec=de,Ce("iv_sec"),t.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete y.iv_sec,Ce("iv_sec");const Ie=At(X),pe=++D,De=t.querySelector('[data-act="iv-send-sec"]');De&&(De.disabled=!0,De.textContent="发送中…");try{const ct=await e.sendVerificationCode({target:Ie,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(o||pe!==D||At(X)!==Ie)return;ie=ct.maskedTarget||$a(Ie);const pt=t.querySelector("#au-iv_sec-hint");pt&&(pt.textContent=`验证码已发送至 ${ie}`);const xt=t.querySelector('[data-role="iv-novcode-wrap"]');xt&&(xt.hidden=!1),fn(ct.cooldownSeconds||60),De&&(De.disabled=!0,De.textContent=`${U} 秒后重发`),t.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(ct){if(o||pe!==D||At(X)!==Ie)return;De&&(De.disabled=!1,De.textContent=ie?"重新获取":"获取验证码"),P=ct instanceof Error?ct.message:"暂时无法发送验证码，请稍后再试。",tt()}}function Pt(){if(S)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(j&&j.status==="accepted"){const Ue=j.kind==="owner",et=Ue?"机构已完成开通":"邀请已被接受",We=c?`该${Ue?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${i(j.organizationName)}</b>。`:`该${Ue?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${i(j.organizationName)}</b>。`;return{title:`${et} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${et}</h1>
          <p class="au-lead">${We}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"进入工作区":"前往登录"}</span></button>
        `}}if(B||!j||j.status!=="pending"){const Ue=j?.kind==="owner",et=j?.organizationName?i(j.organizationName):"",We=j?.inviterName?i(j.inviterName):"机构管理员";let st="邀请链接已失效",jt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return B?jt=i(B):j?.status==="expired"?(st=Ue?"开通链接已过期":"邀请链接已过期",jt=Ue?`开通${et?`<b>${et}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${et?`<b>${et}</b>的`:""}邀请链接已过期，请联系${We}重新发送。`):j?.status==="revoked"&&(st=Ue?"开通链接已撤销":"邀请已撤销",jt=Ue?`开通${et?`<b>${et}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${et?`<b>${et}</b>的`:""}邀请已被撤销，如需加入请联系${We}重新发送。`),{title:`${st} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${st}</h1>
          <p class="au-lead">${jt}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"返回工作区":"返回登录"}</span></button>
        `}}const M=j,de=M.kind==="owner",Ie=de?"开通机构":"加入机构",pe=M.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",De=M.targetChannel==="phone"?ys(M.targetValue):M.targetValue;if(c){if(la(c,M)){const st=de?`<b>${i(M.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${i(M.expiresAt)}</span>`:`${i(M.inviterName||"机构管理员")}邀请你以${i(M.roleLabel||"成员")}身份加入<b>${i(M.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${i(M.expiresAt)}</span>`;return{title:`${Ie} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${Ie}</h1>
            <p class="au-lead">${st}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(M.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${i(M.roleLabel||(de?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${i(c.displayName)} ｜ ${i(De)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
              ${wa}
              <span data-role="ferr-text">${i(P)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${le?"disabled":""}>
              ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${de?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ue=$a(M.targetValue),et=c.email||(c.phone?ys(c.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${de?`该开通链接面向 <b>${i(Ue)}</b> 开通${i(M.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${i(Ue)}</b> 加入${i(M.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${i(c.displayName)}${et?` ｜ ${i(et)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${i(Ue)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(M.accountExists){const Ue=de?`<b>${i(M.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${i(M.expiresAt)}</span>`:`${i(M.inviterName||"机构管理员")}邀请你以${i(M.roleLabel||"成员")}身份加入<b>${i(M.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${i(M.expiresAt)}</span>`;return{title:`${Ie} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Ie}</h1>
          <p class="au-lead">${Ue}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(M.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${i(M.roleLabel||(de?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${i(De)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${de?"登录并开通":"登录并加入"}</span></button>
        `}}const ct=de?`<b>${i(M.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${i(M.expiresAt)}</span>`:`${i(M.inviterName||"机构管理员")}邀请你以${i(M.roleLabel||"成员")}身份加入<b>${i(M.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${i(M.expiresAt)}</span>`,pt=de?"完成开通":"注册并加入",xt=Fa(M),dt=de?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${ws}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${M.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${i(De)}</span>
            </div>
            ${M.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${M.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${i(M.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${pe}</span>
            <span class="au-lab-status">${ws}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${i(De)}</span>
          </div>
        </div>`,Oe=xt?(()=>{const Ue=xt==="phone",et=Ue?"手机号码":"电子邮箱",We=Ue?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",st=Ue?"短信验证码":"邮件验证码",jt=Ue?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${y.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${et}</label>
                  ${an("au-iv-sec-info",`${et}说明`,[We])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ue?"tel":"email"}" inputmode="${Ue?"tel":"email"}" autocomplete="${Ue?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(X)}" aria-invalid="${y.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${U>0?"disabled":""}>
                  ${U>0?`${U} 秒后重发`:ie?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${i(y.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ie?`验证码已发送至 ${i(ie)}`:""}</p>
            </div>

            <div class="au-field ${y.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${st}</label>
                <span data-role="iv-novcode-wrap" ${ie?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${jt}</span>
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
        <p class="au-lead">${ct}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${le?"disabled":""}>
            ${dt}

            <div class="au-field ${y.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${i(Q)}" aria-invalid="${y.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${i(y.iv_name??"")}</p>
            </div>

            ${Oe}

            <div class="au-field ${y.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${an("au-iv-pwd-info","设置密码说明",Jo)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${me?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(te)}" aria-invalid="${y.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${me?"隐藏密码":"显示密码"}">
                  ${me?Ia:Sa}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${i(y.iv_pwd??"")}</p>
            </div>

            ${Lt("au-iv_consent","iv_consent",Ae,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${P?"":"hidden"}>
              ${wa}
              <span data-role="ferr-text">${i(P)}</span>
            </div>

            <button type="submit" class="au-primary" ${le?"disabled":""}>
              ${le?`<span class="au-spinner" aria-hidden="true"></span><span>${de?"正在开通…":"正在提交…"}</span>`:`<span>${pt}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function vn(){O.bind(t),t.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{ot(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),t.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!j)return;const Oe=`#invite?token=${encodeURIComponent(j.token)}`,Ue=j.kind==="owner"?`登录后即可开通${j.organizationName}`:`登录后即可加入${j.organizationName}`;ot(),a.onGoLoginForInvite?a.onGoLoginForInvite(j.targetValue,Ue,Oe):a.onBackToLogin()}),t.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!j)return;const Oe=`#invite?token=${encodeURIComponent(j.token)}`,et=`请使用 ${$a(j.targetValue)} 登录以${j.kind==="owner"?"开通机构":"接受邀请"}`;ot(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(Oe,et):a.onBackToLogin()}),t.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(le||!j)){le=!0,P="",It();try{const Oe=await e.acceptInvitation({token:j.token});if(o)return;ot(),a.onAuthenticated(Oe)}catch(Oe){if(o)return;le=!1,P=Oe instanceof Error?Oe.message:"暂时无法确认加入，请稍后再试。",It()}}});const M=t.querySelector('form[data-reg-form="invite"]');if(!M||!j)return;const de=t.querySelector("#au-iv_name"),Ie=t.querySelector("#au-iv_sec"),pe=t.querySelector("#au-iv_seccode"),De=t.querySelector("#au-iv_pwd"),ct=t.querySelector("#au-iv_consent"),pt=j.kind==="owner",xt=pt?"完成开通":"注册并加入",dt=Fa(j);de?.addEventListener("input",()=>{Q=de.value,(y.iv_name||P)&&(delete y.iv_name,P="",Ce("iv_name"),tt())}),Ie?.addEventListener("input",()=>{if(X=Ie.value,D+=1,ie||U>0){ie="",ke();const Oe=t.querySelector("#au-iv_sec-hint");Oe&&(Oe.textContent="");const Ue=t.querySelector('[data-role="iv-novcode-wrap"]');Ue&&(Ue.hidden=!0),O.close(!1);const et=t.querySelector('[data-act="iv-send-sec"]');et&&(et.disabled=!1,et.textContent="获取验证码")}(y.iv_sec||P)&&(delete y.iv_sec,P="",Ce("iv_sec"),tt())}),pe?.addEventListener("input",()=>{Y=pe.value.replace(/\D/g,"").slice(0,6),pe.value=Y,(y.iv_seccode||P)&&(delete y.iv_seccode,P="",Ce("iv_seccode"),tt())}),De?.addEventListener("input",()=>{te=De.value,(y.iv_pwd||P)&&(delete y.iv_pwd,P="",Ce("iv_pwd"),tt())}),ct?.addEventListener("change",()=>{Ae=ct.checked,Ae&&y.iv_consent&&(delete y.iv_consent,Ce("iv_consent"))}),t.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",Oe=>{if(!dt)return;const Ue=dt==="phone"?ya(X):Qn(X)?"":"请输入有效的电子邮箱";if(Ue){y.iv_sec=Ue,Ce("iv_sec"),Ie?.focus({preventScroll:!0});return}if(!Ae){d=()=>{Ae=!0,ct&&(ct.checked=!0),delete y.iv_consent,Ce("iv_consent"),Ut(dt)},mt("consent_ask",Oe.currentTarget);return}Ut(dt)}),t.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",Oe=>{me=!me;const Ue=Oe.currentTarget;if(De){const et=De.selectionStart,We=De.selectionEnd;De.type=me?"text":"password",De.focus({preventScroll:!0}),et!==null&&We!==null&&De.setSelectionRange(et,We)}Ue.setAttribute("aria-label",me?"隐藏密码":"显示密码"),Ue.innerHTML=me?Ia:Sa}),M.addEventListener("submit",async Oe=>{if(Oe.preventDefault(),le||!j)return;if(y={},P="",Q.trim()?ca(Q.trim())>tn&&(y.iv_name=`姓名不超过 ${tn} 个字`):y.iv_name="请输入姓名",dt){const We=dt==="phone"?ya(X):Qn(X)?"":"请输入有效的电子邮箱";We&&(y.iv_sec=We),/^\d{6}$/.test(Y.trim())||(y.iv_seccode=dt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ue=Yo(te);Ue&&(y.iv_pwd=Ue),Ae||(y.iv_consent="请阅读并同意隐私政策和使用条款");const et=dt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const We of et)Ce(We);if(tt(),Object.keys(y).length>0){const We=Object.keys(y)[0];t.querySelector(`#au-${We}`)?.focus({preventScroll:!0});return}le=!0,rt(pt?"正在开通…":"正在提交…",xt);try{const We=await e.acceptInvitation({token:j.token,displayName:Q.trim(),password:te,consentAcceptedAt:new Date().toISOString(),...dt?{secondaryContact:At(X),secondaryVerificationCode:Y.trim()}:{}});if(o)return;ot(),a.onAuthenticated(We)}catch(We){if(o)return;le=!1,P=We instanceof Error?We.message:"暂时无法完成激活，请稍后再试。",rt(pt?"正在开通…":"正在提交…",xt),tt()}})}function It(){F?.(),F=null,O.close(!1);let M="";if(f||g){const de=Bn();document.title=de.title,M=de.bodyHtml}else if(w){const de=Pt();document.title=de.title,M=de.bodyHtml}else document.title="注册 ｜ PACOM Station",M=`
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
              <div class="au-logo">${ci}</div>
              ${M}
            </main>
          </div>
          ${pi()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,t.querySelectorAll('[data-act="back-login"]').forEach(de=>{de.addEventListener("click",()=>{ot(),a.onBackToLogin()})}),t.querySelectorAll('[data-act="open-contact"]').forEach(de=>{de.addEventListener("click",Ie=>{mt("contact",Ie.currentTarget)})}),t.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",de=>{!f||!e.withdrawJoinApplication||b||mt("withdraw_confirm",de.currentTarget)}),t.querySelectorAll('[data-act="copy-receipt"]').forEach(de=>{de.addEventListener("click",()=>{const Ie=de.dataset.copyVal??"";Ie&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(Ie).catch(()=>{}),de.classList.add("is-copied"),de.setAttribute("aria-label","已复制申请单号"),de.innerHTML=al,xe!==null&&window.clearTimeout(xe),xe=window.setTimeout(()=>{xe=null,de.classList.remove("is-copied"),de.setAttribute("aria-label","复制申请单号"),de.innerHTML=Mo},1800))})}),!f&&!g&&!w?(t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(de=>{de.addEventListener("click",()=>{const Ie=de.dataset.tab;Ie&&ia(Ie,!1)}),de.addEventListener("keydown",Ie=>{const pe=fa.indexOf(n);Ie.key==="ArrowRight"?(Ie.preventDefault(),ia(fa[(pe+1)%fa.length],!0)):Ie.key==="ArrowLeft"?(Ie.preventDefault(),ia(fa[(pe-1+fa.length)%fa.length],!0)):Ie.key==="Home"?(Ie.preventDefault(),ia(fa[0],!0)):Ie.key==="End"&&(Ie.preventDefault(),ia(fa[fa.length-1],!0))})}),Ca(),L(!1),document.fonts?.ready.then(()=>{o||L(!1)})):w&&!S&&vn(),F=ui(t)}It(),w&&v&&!f&&!g?(async()=>{try{const M=await e.getInvitationPreview(v);if(o)return;if(j=M,Q=M.prefillName??"",S=!1,It(),!c&&M.status==="pending"&&!M.accountExists){const de=Fa(M),Ie=Q.trim()?de?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";t.querySelector(Ie)?.focus({preventScroll:!0})}}catch(M){if(o)return;S=!1,B=M instanceof Error?M.message:"暂时无法读取邀请信息，请稍后再试。",It()}})():!w&&!f&&!g&&Be.replace(/\D/g,"").length===9&&(St(Be),t.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function Dn(t){const e=t.replace(/^#\/?/,"").split("?")[0]??"";return e==="login"||e==="register"||e==="join"||e==="apply"||e==="invite"}function co(t){const e=t.replace(/^#\/?/,""),[a="",o=""]=e.split("?"),n=new URLSearchParams(o);if(a==="invite")return{kind:"invite",inviteToken:(n.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const s=n.get("tab");return{kind:"register",initialMode:a==="apply"||s==="apply"?"apply":"join",prefillCode:n.get("code")??void 0}}return{kind:"login"}}const Er=["org_admin","project_admin","operator","space_user"],po=[{key:"login",label:"登录",group:"auth",hash:"#login",sessionRole:null},{key:"reg-join",label:"加入已有机构",group:"auth",hash:"#register",sessionRole:null},{key:"status-join",label:"加入申请已提交",group:"auth",hash:"#register",sessionRole:null,joinReceipt:{requestId:"JR-20261127-8421",organizationName:"广州国家实验室",maskedAccount:"138 •••• 8000",status:"pending_approval",submittedAt:"2026-11-27T09:30:00Z",withdrawToken:"demo-preset-wt-8421"}},{key:"reg-apply",label:"申请开通机构",group:"auth",hash:"#apply",sessionRole:null},{key:"status-apply",label:"开通申请已提交",group:"auth",hash:"#apply",sessionRole:null,applyReceipt:{applicationId:"APP-20261127-3902",organizationName:"广州天环智能科技有限公司",region:"广东省 广州市",maskedEmail:"c•••@company.com",status:"pending_review",submittedAt:"2026-11-27T09:35:00Z"}},{key:"inv-member",label:"成员邀请 ｜ 新账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:null},{key:"inv-admin-email",label:"机构管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=admin-email",sessionRole:null},{key:"inv-admin-phone",label:"机构管理员邀请 ｜ 补绑邮箱",group:"invite",hash:"#invite?token=admin-phone",sessionRole:null},{key:"inv-proj-email",label:"项目管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=project-admin-email",sessionRole:null},{key:"inv-owner",label:"机构审核通过 ｜ 开通机构",group:"invite",hash:"#invite?token=owner-demo",sessionRole:null},{key:"inv-existing",label:"已有账户受邀 ｜ 引导登录",group:"invite",hash:"#invite?token=existing-demo",sessionRole:null},{key:"inv-signed-match",label:"已登录 ｜ 确认加入",group:"invite",hash:"#invite?token=existing-demo",sessionRole:"operator"},{key:"inv-signed-mismatch",label:"已登录 ｜ 切换受邀账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:"org_admin"},{key:"inv-expired",label:"邀请链接已过期",group:"terminal",hash:"#invite?token=expired",sessionRole:null},{key:"inv-revoked",label:"邀请已撤销",group:"terminal",hash:"#invite?token=revoked",sessionRole:null},{key:"inv-accepted",label:"邀请已被接受",group:"terminal",hash:"#invite?token=accepted",sessionRole:null},{key:"inv-invalid",label:"邀请链接已失效",group:"terminal",hash:"#invite",sessionRole:null}];async function kr(t){const e=new pl;let a=await e.getSession(),o="login",n="",s="",l="",d=window.location.hash&&!Dn(window.location.hash)?window.location.hash:"",p=!1;document.querySelector("[data-demo-fab-root]")?.remove();const u=document.createElement("div");u.className="pacom-demo-fab-wrap",u.dataset.demoFabRoot="1",document.body.appendChild(u);function f(v){const w=v??document.body;u.parentElement!==w&&w.appendChild(u),u.classList.toggle("is-docked",!!v)}function g(v,w){const c=v.trim();if(c==="#login")return"login";if(c==="#apply"||c==="#register?tab=apply")return"reg-apply";if(c.startsWith("#register")||c.startsWith("#join"))return"reg-join";if(c.startsWith("#invite")){const j=co(c).inviteToken??"";return j?j==="expired"?"inv-expired":j==="revoked"?"inv-revoked":j==="accepted"?"inv-accepted":j.startsWith("owner")?"inv-owner":j==="admin-email"?"inv-admin-email":j==="admin-phone"?"inv-admin-phone":j==="project-admin-email"?"inv-proj-email":j==="existing-demo"?w?"inv-signed-match":"inv-existing":w?"inv-signed-mismatch":"inv-member":"inv-invalid"}return""}function k(){const v=po.filter(j=>j.group==="auth"),w=po.filter(j=>j.group==="invite"),c=po.filter(j=>j.group==="terminal"),S=j=>{const B=o!=="app"&&s===j.key;return`
        <button type="button" class="pacom-demo-role-btn" aria-pressed="${B}" data-demo-preset="${j.key}">
          <span>${j.label}</span>
          ${B?je("check",14):"<span>→</span>"}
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
              ${Er.map(j=>`
                  <button type="button" class="pacom-demo-role-btn" aria-pressed="${o==="app"&&a?.role===j}" data-demo-pick="${j}">
                    <span>${Ot[j]}</span>
                    ${o==="app"&&a?.role===j?je("check",14):""}
                  </button>`).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">登录与注册</span>
              ${v.map(S).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">邀请与开通激活</span>
              ${w.map(S).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">链接异常与终态</span>
              ${c.map(S).join("")}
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
    `,u.querySelector("[data-demo-fab-toggle]")?.addEventListener("click",j=>{j.stopPropagation(),p=!p,k(),(p?u.querySelector("[aria-pressed=true]")??u.querySelector("[data-demo-pick]"):u.querySelector("[data-demo-fab-toggle]"))?.focus()}),u.querySelectorAll("[data-demo-pick]").forEach(j=>{j.addEventListener("click",async()=>{const B=j.dataset.demoPick;B&&(p=!1,a=await e.switchDemoRole(B),await F(a))})}),u.querySelectorAll("[data-demo-preset]").forEach(j=>{j.addEventListener("click",async()=>{const B=j.dataset.demoPreset,Q=po.find(X=>X.key===B);Q&&(p=!1,l="",Q.sessionRole&&(a=await e.switchDemoRole(Q.sessionRole)),await b(Q.hash,Q.sessionRole===null,{presetKey:Q.key,initialJoinReceipt:Q.joinReceipt??null,initialApplyReceipt:Q.applyReceipt??null}))})})}document.addEventListener("click",v=>{p&&(v.target?.closest("[data-demo-fab-root]")||(p=!1,k()))}),u.addEventListener("keydown",v=>{v.key==="Escape"&&p&&(v.preventDefault(),v.stopPropagation(),p=!1,k(),u.querySelector("[data-demo-fab-toggle]")?.focus())}),u.addEventListener("focusout",v=>{p&&v.relatedTarget instanceof HTMLElement&&!u.contains(v.relatedTarget)&&(p=!1,k())});async function b(v,w,c){wr(t),ei(t),ai(t),w&&a&&(await e.logout(),a=null);const S=co(v);if(o=S.kind,n=v,s=c?.presetKey??g(v,!!a),window.location.hash!==v&&(window.location.hash=v),k(),S.kind==="register"||S.kind==="invite"){Ir(t,e,{initialMode:S.initialMode,prefillCode:S.prefillCode,isInviteRoute:S.kind==="invite",inviteToken:S.inviteToken,currentSession:S.kind==="invite"?a:null,initialJoinReceipt:c?.initialJoinReceipt??null,initialApplyReceipt:c?.initialApplyReceipt??null,onBackToLogin:()=>{l="",b("#login",!1)},onGoLoginForInvite:(j,B,Q)=>{l=Q,b("#login",!1,{prefillAccount:j,notice:B})},onSwitchAccountForInvite:(j,B)=>{l=j,b("#login",!0,{notice:B})},onBackToWorkspace:()=>{a?F(a):b("#login",!1)},onAuthenticated:j=>{l="",F(j)}});return}Sr(t,e,j=>{if(a=j,l){const B=l;l="",b(B,!1);return}F(j)},{prefillAccount:c?.prefillAccount,notice:c?.notice,onOpenRegister:()=>{l="",b("#register",!1)}})}async function F(v){ei(t),ai(t),a=v,o="app",n="",s="",k(),(!window.location.hash||Dn(window.location.hash))&&(window.location.hash=d||"#home"),d="",await $r(t,e,v,()=>{l="",d="",b("#login",!0)},void 0,f)}if(window.addEventListener("hashchange",()=>{if(Dn(window.location.hash)){if(window.location.hash===n)return;const v=co(window.location.hash);(o!==v.kind||window.location.hash!==n)&&b(window.location.hash,o==="app"&&v.kind!=="invite")}}),!a||Dn(window.location.hash)){const v=Dn(window.location.hash)?window.location.hash:"#login",w=co(v);await b(v,!!(a&&w.kind!=="invite"));return}await F(a)}async function jr(){const t=document.getElementById("app");if(t)try{await kr(t)}catch(e){t.innerHTML=`<div class="pacom-shell"><div class="pacom-alert-banner">演示环境初始化失败：${String(e)}</div></div>`}}jr();
