import{w as nt,r as gi,a as Da,b as Pn,c as ia,d as Ie,g as zn,e as bi,f as ns,h as i,i as Fo,p as hi,j as Va,k as yi,l as wi,m as ml,t as us,n as Za,o as $i,s as fl,q as vl,u as gl,v as fn,x as bl,W as sa,y as hl,z as yl,A as Ds,B as Si,P as Ii,I as ho,C as Ia,D as Ei,E as Ft,F as ki,G as wl,H as ka,J as ji,K as xi,L as yo,M as Ea,N as ja,O as os,Q as Sa,R as Ci,S as Eo,T as ln,U as ss,V as Fs,X as $l,Y as Vo,Z as As,_ as Ls,$ as oo,a0 as ua,a1 as _s,a2 as an,a3 as qs,a4 as Ms,a5 as Sl,a6 as Il}from"./spatial-overview-view-C_Hi07Ad.js";import{R as qt,g as rn,n as la,i as Os,c as Wo,a as ko,b as El,z as Di,d as Wa,h as is,B as kt,e as Rs,M as Tn}from"./contracts-C5-AyxBQ.js";const kl="/assets/project-location-map-BAFPESt9.webp",jl={imageUrl:kl,crs:"WGS84",extentLabel:"广州演示区域",bounds:{west:113.37127772,north:23.07440802,east:113.37409666,south:23.07250166},attribution:"天地图 · GS（2026）4921号",attributionUrl:"https://www.tianditu.gov.cn/"};function Ho(t,e,a){return{label:t,address:"海珠区"+t,province:"广东省",city:"广州市",point:{lng:e,lat:a,crs:"WGS84"}}}const Zo=[Ho("寰宇一路与星际三路交叉口",113.37350065,23.07279353),Ho("寰宇一路与星际二路交叉口",113.3714992,23.07279353),Ho("星岛环北路与星际二路交叉口",113.3714992,23.07392035)],xl={label:"广州市",province:"广东省",city:"广州市"};function Ts(t,e){return(!t||t==="广东省")&&(!e||["广州","广州市"].includes(e))}function Cl(t,e){return Math.hypot((t.lng-e.lng)*Math.cos(t.lat*Math.PI/180),t.lat-e.lat)}const Dl={async search(t,e){if(!Ts(e.province,e.city))return[];const a=t.trim().replace(/^广东省/,"").replace(/^广州市/,"").replace(/^海珠区/,""),n=a?Zo.filter(o=>o.label.includes(a)):Zo;return/^(广东省)?广州(市)?$/.test(t.trim())?[xl,...n]:n},async frame(t){if(!Ts(t.province,t.city))throw new Error("演示底图覆盖广州市海珠区。其他地区可手填地址。");return jl},async reverse(t){const e=Zo.map(a=>({item:a,d:Cl(t,a.point)})).sort((a,n)=>a.d-n.d)[0];return e&&e.d<8e-4?e.item:null}},de={projectId:"project-3989b2e6-da39-4723-aff1-f1618e396cc5",project1Id:"project-6fb7b56d-2ac3-4301-97c2-9c0a18cc5d58",buildingId:"building-455b8ac0-d092-47f8-a293-ea0b74765773",buildingFId:"building-a5c34dec-5fa3-455a-a49b-3c7c68288277",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-7",lockedFloor8Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-8",lockedFloor6Id:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-6"};function Fl(){const t="2026-11-25T09:00:00Z",e=[];for(let s=1;s<=22;s+=1){const l=s===7?de.floorId:s===8?de.lockedFloor8Id:s===6?de.lockedFloor6Id:`structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-${s}`,d=String(s).padStart(2,"0");e.push({id:l,buildingId:de.buildingId,kind:"above",level:s,name:`${s}F`,areaSqm:s===7?1383.1:s===1?2680:s<=4?1920:1480,plan:{floorId:l,imageUrl:`./media/floors/e/${d}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const a="structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-roof-1";e.push({id:a,buildingId:de.buildingId,kind:"roof",level:99,name:"RF",areaSqm:1260,plan:{floorId:a,imageUrl:"./media/floors/e/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}});const n=[];for(let s=1;s<=12;s+=1){const l=`structure-f-above-${s}`,d=String(s).padStart(2,"0");n.push({id:l,buildingId:de.buildingFId,kind:"above",level:s,name:`${s}F`,areaSqm:s===1?2450:s<=3?2100:1580,plan:{floorId:l,imageUrl:`./media/floors/f/${d}F.webp`,planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}})}const o="structure-f-roof-1";return n.push({id:o,buildingId:de.buildingFId,kind:"roof",level:99,name:"RF",areaSqm:960,plan:{floorId:o,imageUrl:"./media/floors/f/RF.webp",planVersion:1,widthPx:3840,heightPx:2160,updatedAt:t}}),{projects:[{id:de.projectId,name:"广实2号园",city:"广州市",address:"官洲街道星际四路",timezone:"Asia/Shanghai",location:{lat:23.0652,lng:113.3824,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"},{id:de.project1Id,name:"广实1号园",city:"广州市",address:"官洲街道寰宇一路",timezone:"Asia/Shanghai",location:{lat:23.0681,lng:113.3792,crs:"GCJ02",confirmed:!0,confirmedAt:t},imageUrl:"./media/gzlab.webp"}],buildings:[{id:de.buildingId,projectId:de.projectId,name:"E栋",aboveFloors:22,belowFloors:0,hasRoof:!0,areaSqm:34656.3,imageUrl:"./media/building-e.webp"},{id:de.buildingFId,projectId:de.projectId,name:"F栋",aboveFloors:12,belowFloors:0,hasRoof:!0,areaSqm:21400,imageUrl:"./media/building-f.webp"}],floors:[...e,...n],zones:[{id:"zone-e1f-lobby",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 首层大堂与庭院入口",category:"corridor"},{id:"zone-e1f-power",floorId:"structure-31b5f945-6a76-4070-b2f1-ed6de64391d4-above-1",name:"1F 配电房与后勤区",category:"utility"},{id:"zone-e7f-lab-east",floorId:de.floorId,name:"7F 东侧实验区",category:"lab"},{id:"zone-e7f-office-west",floorId:de.floorId,name:"7F 西侧办公区",category:"office"},{id:"zone-e7f-meeting-702",floorId:de.floorId,name:"702 会议室",category:"meeting"},{id:"zone-e7f-corridor",floorId:de.floorId,name:"核心走廊与弱电井",category:"corridor"},{id:"zone-erf-hvac",floorId:a,name:"RF 屋面空调主机与稳压泵区",category:"utility"},{id:"zone-f1f-lobby",floorId:"structure-f-above-1",name:"1F 南入口大堂与弧形展示翼",category:"corridor"},{id:"zone-f8f-office",floorId:"structure-f-above-8",name:"8F 会议与行政办公区",category:"office"},{id:"zone-f11f-sports",floorId:"structure-f-above-11",name:"11F 体育活动与茶歇区",category:"outdoor"},{id:"zone-f12f-lounge",floorId:"structure-f-above-12",name:"12F 休息区、母婴室与桌球室",category:"office"},{id:"zone-frf-plant",floorId:o,name:"RF 屋面设备基础与机房区",category:"utility"}]}}const Fi=Fl(),Bs=Fi.floors.map(t=>t.id),Nt={org_admin:{userId:"demo-org-admin",displayName:"林致远",email:"lin.zhiyuan@pacom.cn",phone:"13800138001",role:"org_admin",roleLabel:qt.org_admin,authMode:"demo",scope:{canReceiveDelivery:!0,allowedProjectIds:[de.projectId,de.project1Id],allowedBuildingIds:[de.buildingId,de.buildingFId],allowedFloorIds:[...Bs],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},project_admin:{userId:"demo-project-admin",displayName:"陈明轩",email:"chen.mingxuan@pacom.cn",phone:"13800138002",role:"project_admin",roleLabel:qt.project_admin,authMode:"demo",scope:{allowedProjectIds:[de.projectId],allowedBuildingIds:[de.buildingId,de.buildingFId],allowedFloorIds:[...Bs],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!0,canEditDeployment:!0,canManageMembers:!0,canGrantOverride:!0,canViewAuditLogs:!0,activeOverrides:[]}},operator:{userId:"demo-operator-e7f",displayName:"周宁",email:"zhou.ning@pacom.cn",phone:"13800138003",role:"operator",roleLabel:qt.operator,authMode:"demo",scope:{allowedProjectIds:[de.projectId],allowedBuildingIds:[de.buildingId],allowedFloorIds:[de.floorId],visibleModules:["home","analysis","alarms","scenes","settings","deployment","account"],canControlDevices:!0,canManageAlarms:!0,canEditScenes:!0,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}},space_user:{userId:"demo-space-user-e7f",displayName:"沈嘉",email:"shen.jia@pacom.cn",phone:"13800138004",role:"space_user",roleLabel:qt.space_user,authMode:"demo",scope:{allowedProjectIds:[de.projectId],allowedBuildingIds:[de.buildingId],allowedFloorIds:[de.floorId],allowedZoneIds:["zone-e7f-lab-east","zone-e7f-meeting-702"],visibleModules:["home","account"],canControlDevices:!0,canManageAlarms:!1,canEditScenes:!1,canEditSettings:!1,canEditDeployment:!1,canManageMembers:!1,canGrantOverride:!1,canViewAuditLogs:!1,activeOverrides:[]}}},nn="pacom.web.demo.role",Ps="pacom.web.demo.spatial.v5",ma="pacom.web.demo.orgs.v1",zs="pacom.web.demo.activeOrg.v1",so="pacom.web.demo.deployExt.v1",$t="org-gzlab";function Ns(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Us(){return{extraDevices:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{[de.floorId]:1},layoutRevisionByFloor:{[de.floorId]:1},deliverySnapshotMeta:{},deferredFloorIds:[],lightMarkers:[{id:"lm-1",deviceId:"dev-e7f-lt-01",floorId:de.floorId,channel:"回路 1",label:"东侧实验台主灯",x:.68,y:.28},{id:"lm-2",deviceId:"dev-e7f-lt-01",floorId:de.floorId,channel:"回路 2",label:"东侧靠窗辅灯",x:.78,y:.36},{id:"lm-3",deviceId:"dev-e7f-lt-02",floorId:de.floorId,channel:"回路 1",label:"702 会议室主灯",x:.24,y:.34}],meshRoles:{"dev-e7f-gw-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-01":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-lt-02":{proxy:!1,relay:!1,meshUuid:"mesh-e7f-01"},"dev-e7f-env-01":{proxy:!0,relay:!0,meshUuid:"mesh-e7f-01"}},edgeSyncByFloor:{[de.floorId]:{version:3,dirty:!1,lastSyncedAt:"2026-11-25T09:00:00Z"}},deviceParams:{},groups:[{id:"grp-mesh-auto-1",track:"mesh_auto",groupType:"灯光联动组（传感-面板）",name:"7F 东侧实验区人感自治联动",floorId:de.floorId,includesAdapter:!0,deviceIds:["dev-e7f-env-01","dev-e7f-lt-01","dev-e7f-gw-01"]},{id:"grp-mesh-dim-1",track:"mesh_auto",groupType:"调光器群控组",name:"7F 照明统一节能群控",floorId:de.floorId,includesAdapter:!0,deviceIds:["dev-e7f-lt-01","dev-e7f-lt-02","dev-e7f-gw-01"]},{id:"grp-cloud-hvac-1",track:"cloud_biz",groupType:"空调业务组",name:"7F 暖通末端统调组",floorId:de.floorId,includesAdapter:!1,deviceIds:["dev-e7f-hvac-01","dev-e7f-hvac-02"]},{id:"grp-cloud-dept-1",track:"cloud_biz",groupType:"行政 / 标牌管控组",name:"702 会议室标牌管控集",floorId:de.floorId,includesAdapter:!1,deviceIds:["dev-e7f-lt-02","dev-e7f-hvac-01"]}],docs:[{id:"doc-hvac-7f",floorId:de.floorId,name:"E7F_暖通空调与末端竣工图_v2.3.pdf",category:"竣工图纸",boundScope:"E栋 7F ｜ 空调末端",updatedAt:"2026-09-12",size:"4.8 MB"},{id:"doc-light-7f",floorId:de.floorId,name:"E7F_强电照明与调光回路拓扑.pdf",category:"回路图纸",boundScope:"E栋 7F ｜ 东侧实验区 / 702 会议室",updatedAt:"2026-09-10",size:"2.6 MB"},{id:"doc-point-map",floorId:de.floorId,name:"E7F_协议点位与蓝牙Mesh映射表.xlsx",category:"点位清单",boundScope:"E栋 7F ｜ 主控网关",updatedAt:"2026-10-04",size:"640 KB"},{id:"doc-fcu-manual",floorId:de.floorId,name:"风机盘管维保与排障手册.pdf",category:"设备手册",boundScope:"东侧实验区 ｜ FCU-01",updatedAt:"2026-08-21",size:"3.1 MB"}]}}class Al{constructor(e){this.initialOrganization=e,this.orgs=this.loadOrgs();const a=nt.persistent?nt.persistent.getItem(zs):null,n=this.orgs.find(l=>l.id===a)??this.orgs[0];this.activeOrgId=n.id,this.spatial=n.spatial,this.overrides=[],this.syncAdminScopesFromSpatial();const o=nt.tab?nt.tab.getItem(nn):null;o&&Nt[o]&&(this.activeSession=this.sessionForDemoRole(o),this.applyOverridesToSession());const s=new Date().toISOString();if(e){this.deployExt=this.loadDeployExtensions(),this.devices=[],this.alarms=[],this.workOrders=[],this.connections=this.deployExt.connectionsOverride??[],this.deliveryBatches=this.deployExt.deliveryBatchesOverride??[],this.scenes=[],this.calendarsByProject=new Map,this.rules=[];const l=this.sessionForDemoRole("org_admin");this.members=[{userId:l.userId,displayName:l.displayName,email:l.email??"",role:l.role,roleLabel:l.roleLabel,scopeSummary:"机构全部项目",status:"active",lastActiveAt:s}],this.auditLogs=[];return}this.devices=[{id:"dev-e7f-gw-01",name:"E7F 主控网关-01",category:"gateway",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,logicalZoneId:"zone-e7f-corridor",planPoint:{floorId:de.floorId,planVersion:1,x:.48,y:.52},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.10",portOrChannel:"UDP/47808",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:3,telemetry:{cpuLoad:{key:"cpuLoad",label:"网关负载",value:24,unit:"%",writable:!1,collectedAt:s,stale:!1},subDevicesOnline:{key:"subDevicesOnline",label:"在线子设备",value:"5 / 6",writable:!1,collectedAt:s,stale:!1}}},{id:"dev-e7f-lt-01",name:"东侧实验区主照明回路",category:"lighting",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:de.floorId,planVersion:1,x:.72,y:.34},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G01",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:5,telemetry:{power:{key:"power",label:"开关状态",value:!0,writable:!0,collectedAt:s,stale:!1},dimming:{key:"dimming",label:"亮度",value:80,unit:"%",writable:!0,collectedAt:s,stale:!1}}},{id:"dev-e7f-lt-02",name:"702 会议室调光回路",category:"lighting",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,logicalZoneId:"zone-e7f-meeting-702",planPoint:{floorId:de.floorId,planVersion:1,x:.28,y:.38},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"dali",networkAddress:"DALI-BUS-1",portOrChannel:"G04",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{power:{key:"power",label:"开关状态",value:!1,writable:!0,collectedAt:s,stale:!1},dimming:{key:"dimming",label:"亮度",value:0,unit:"%",writable:!0,collectedAt:s,stale:!1}}},{id:"dev-e7f-hvac-01",name:"东侧实验区 FCU-01",category:"hvac",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:de.floorId,planVersion:1,x:.66,y:.62},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"bacnet_ip",networkAddress:"10.7.1.21",portOrChannel:"AI-1 / AO-1",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:4,telemetry:{power:{key:"power",label:"运行状态",value:!0,writable:!0,collectedAt:s,stale:!1},mode:{key:"mode",label:"模式",value:"cooling",writable:!0,collectedAt:s,stale:!1},temp:{key:"temp",label:"室内温度",value:23.4,unit:"°C",writable:!1,collectedAt:s,stale:!1},setpoint:{key:"setpoint",label:"设定温度",value:24,unit:"°C",writable:!0,collectedAt:s,stale:!1}}},{id:"dev-e7f-hvac-02",name:"西侧办公区 VAV-02",category:"hvac",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,logicalZoneId:"zone-e7f-office-west",planPoint:{floorId:de.floorId,planVersion:1,x:.24,y:.68},physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"modbus_tcp",networkAddress:"10.7.1.32",portOrChannel:"Slave 12",boundAt:s,boundBy:"commissioning-lead"},connectivity:"offline",version:1,telemetry:{power:{key:"power",label:"运行状态",value:!1,writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0},setpoint:{key:"setpoint",label:"设定温度",value:25,unit:"°C",writable:!0,collectedAt:"2026-11-22T12:10:00Z",stale:!0}}},{id:"dev-e7f-env-01",name:"东侧环境传感（温湿/CO₂）",category:"sensor",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,logicalZoneId:"zone-e7f-lab-east",planPoint:{floorId:de.floorId,planVersion:1,x:.78,y:.54},physicalInstalled:!0,physicalVerifiedAt:s,hardwareBinding:{gatewayId:"dev-e7f-gw-01",protocol:"mqtt",networkAddress:"pacom/e7f/env-01",portOrChannel:"QoS1",boundAt:s,boundBy:"commissioning-lead"},connectivity:"online",version:2,telemetry:{temp:{key:"temp",label:"温度",value:23.2,unit:"°C",writable:!1,collectedAt:s,stale:!1},humidity:{key:"humidity",label:"湿度",value:52,unit:"%RH",writable:!1,collectedAt:s,stale:!1},co2:{key:"co2",label:"CO₂",value:640,unit:"ppm",writable:!1,collectedAt:s,stale:!1}}}],this.alarms=[{id:"alm-e7f-001",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,deviceId:"dev-e7f-hvac-02",severity:"major",status:"active",title:"西侧办公区 VAV-02 通讯离线",message:"Modbus TCP (10.7.1.32 / Slave 12) 超过 3 个采集周期无心跳响应。",triggeredAt:"2026-11-22T13:15:00Z",workOrderId:"wo-e7f-101"},{id:"alm-e7f-002",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,deviceId:"dev-e7f-env-01",severity:"minor",status:"active",title:"东侧实验区 CO₂ 接近提示阈值",message:"当前 CO₂ 为 640 ppm，建议检查新风联动策略。",triggeredAt:"2026-11-22T13:42:00Z",workOrderId:null}],this.workOrders=[{id:"wo-e7f-101",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,deviceId:"dev-e7f-hvac-02",alarmId:"alm-e7f-001",title:"排查 E7F 西侧 VAV-02 网关链路与物理安装状态",description:"现场确认设备已接线但未完成物理安装复核，需排查终端电阻与地址冲突。",status:"assigned",assigneeId:"eng-field-02",createdAt:"2026-11-22T13:20:00Z",updatedAt:"2026-11-22T13:25:00Z"}],this.connections=[{id:"conn-e7f-bacnet",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,name:"E7F BACnet/IP 暖通采集通道",protocol:"bacnet_ip",endpoint:"10.7.1.10:47808",status:"connected",collectedPoints:48,calculatedPoints:12,lastHeartbeatAt:s},{id:"conn-e7f-dali",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,name:"E7F DALI-2 照明总线",protocol:"dali",endpoint:"DALI-BUS-1 (GW-01)",status:"connected",collectedPoints:24,calculatedPoints:4,lastHeartbeatAt:s},{id:"conn-e7f-modbus",projectId:de.projectId,buildingId:de.buildingId,floorId:de.floorId,name:"E7F 西侧 VAV Modbus TCP",protocol:"modbus_tcp",endpoint:"10.7.1.32:502",status:"degraded",collectedPoints:16,calculatedPoints:2,lastHeartbeatAt:"2026-11-22T12:10:00Z"}],this.deployExt=this.loadDeployExtensions(),this.deployExt.seedDevicesOverride&&this.activeOrgId===$t&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),this.deployExt.connectionsOverride&&(this.connections=structuredClone(this.deployExt.connectionsOverride)),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):[{id:"dlv-e7f-20261120",projectId:de.projectId,floorId:de.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}],this.scenes=[{id:"scn-e7f-morning",projectId:de.projectId,floorId:de.floorId,name:"E7F 晨间科研开启",description:"开启东侧实验区主照明至 80%，并将 FCU-01 设定为 24.0°C 制冷",enabled:!0,scheduleSummary:"工作日 08:30 自动触发",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.dimming",targetValue:80},{deviceId:"dev-e7f-hvac-01",command:"hvac.setpoint",targetValue:24}],lastExecutedAt:"2026-11-22T00:30:00Z"},{id:"scn-e7f-meeting",projectId:de.projectId,floorId:de.floorId,name:"702 会议投影模式",description:"将 702 会议室调光降至 30% 柔光",enabled:!0,scheduleSummary:"手动触发",actions:[{deviceId:"dev-e7f-lt-02",command:"lighting.dimming",targetValue:30}],lastExecutedAt:null},{id:"scn-e7f-night",projectId:de.projectId,floorId:de.floorId,name:"E7F 夜间节能全关",description:"关闭实验区与会议室照明并关闭空调机组",enabled:!0,scheduleSummary:"每日 21:30 夜间巡检",actions:[{deviceId:"dev-e7f-lt-01",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-lt-02",command:"lighting.power",targetValue:!1},{deviceId:"dev-e7f-hvac-01",command:"hvac.power",targetValue:!1},{deviceId:"dev-e7f-hvac-02",command:"hvac.power",targetValue:!1}],lastExecutedAt:null}],this.calendarsByProject=new Map([[de.projectId,{projectId:de.projectId,version:3,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:"2026-11-20T08:00:00Z"}]]),this.rules=[{id:"rule-lt-01",projectId:de.projectId,category:"lighting",name:"工作日照明定时开启",scopeLabel:"广实2号园 / E栋 7F",summary:"随运行日历上班前 15 分钟开启主照明",enabled:!0,version:2,lastAppliedAt:s,receiptSummary:"2/2 设备回读确认"},{id:"rule-hvac-01",projectId:de.projectId,category:"hvac",name:"实验区暖通预冷与下班关闭",scopeLabel:"广实2号园 / E栋 7F",summary:"上班前 30 分钟预冷至 24°C，下班后 30 分钟关闭",enabled:!0,version:4,lastAppliedAt:s,receiptSummary:"1/2 确认，1 离线待重试"},{id:"rule-wx-01",projectId:de.projectId,category:"weather_area",name:"广州官洲气象源与计费面积口径",scopeLabel:"广实2号园",summary:"采用官洲气象站实况；E栋 34,656.3 m²",enabled:!0,version:1,lastAppliedAt:s,receiptSummary:"已同步报表引擎"},{id:"rule-mtr-01",projectId:de.projectId,category:"metering_carbon",name:"电网碳排放因子（南方电网）",scopeLabel:"广实2号园",summary:"0.5271 kgCO₂/kWh ｜ 计量支路自动去重",enabled:!0,version:1,lastAppliedAt:s,receiptSummary:"生效中"},{id:"rule-alm-01",projectId:de.projectId,category:"alarm_rules",name:"关键暖通离线 5 分钟升级工单",scopeLabel:"广实2号园 / E栋 7F",summary:"连续 3 周期无心跳触发重要告警，响应 SLA 30 分钟",enabled:!0,version:2,lastAppliedAt:s,receiptSummary:"已生效"},{id:"rule-tpl-01",projectId:de.projectId,category:"templates",name:"实验室标准 FCU 参数模板",scopeLabel:"项目模板库",summary:"制冷 23–25°C，防冻保护 6°C，回读超时 10s",enabled:!0,version:1,lastAppliedAt:s,receiptSummary:"已绑定 2 台设备"}],this.members=Object.values(Nt).map((l,d)=>({userId:l.userId,displayName:l.displayName,email:`${l.role.replaceAll("_",".")}@gzlab.ac.cn`,role:l.role,roleLabel:l.roleLabel,scopeSummary:l.scope.allowedZoneIds?.length?`E栋 7F（${l.scope.allowedZoneIds.length} 个授权功能区）`:`${l.scope.allowedProjectIds.length} 项目 / ${l.scope.allowedFloorIds.length} 授权楼层`,status:"active",lastActiveAt:d===0?s:"2026-11-22T12:40:00Z"})),this.auditLogs=[{id:"aud-001",at:"2026-11-22T13:20:00Z",actor:"周宁",role:"operator",action:"work_order.create",target:"wo-e7f-101",result:"success",detail:"由告警 alm-e7f-001 转单"},{id:"aud-002",at:"2026-11-22T13:05:00Z",actor:"陈明轩",role:"project_admin",action:"device.hardware_binding",target:"dev-e7f-lt-01",result:"success",detail:"绑定 DALI-BUS-1 / G01"},{id:"aud-003",at:"2026-11-22T12:50:00Z",actor:"沈嘉",role:"space_user",action:"floor.read",target:"E栋 8F",result:"denied",detail:"403 FORBIDDEN 超出授权楼层"}]}projectMap=Dl;mode="demo";batches=new Map;listeners=new Set;traces=[];activeSession=null;inviteMissTimestamps=[];inviteLockedUntil=0;sentCodeTargets=new Set;joinReceipts=new Map;joinWithdrawTokens=new Map;joinAccountByRequestId=new Map;pendingApprovalAccounts=new Set;orgs;activeOrgId;spatial;devices;alarms;workOrders;connections;deliveryBatches;scenes;calendarsByProject;rules;members;auditLogs;overrides;deployExt;reconcileOverrides(){const e=Date.now();for(const a of this.overrides)a.status==="active"&&new Date(a.expiresAt).getTime()<=e&&(a.status="expired")}applyOverridesToSession(){if(this.reconcileOverrides(),!this.activeSession)return;const e=Nt[this.activeSession.role].scope,a=this.overrides.filter(n=>n.targetUserId===this.activeSession.userId&&n.status==="active");this.activeSession.scope.activeOverrides=structuredClone(a),this.activeSession.scope.canEditDeployment=e.canEditDeployment||a.some(n=>n.module==="deployment"),this.activeSession.scope.canEditSettings=e.canEditSettings||a.some(n=>n.module==="settings")}record(e,a,n,o,s){this.traces.unshift({at:new Date().toISOString(),channel:e,operation:a,endpoint:n,request:s,response:o}),this.traces.length>40&&this.traces.pop()}pushAudit(e,a,n,o){const s=this.activeSession;this.auditLogs.unshift({id:`aud-${Date.now().toString(36)}`,at:new Date().toISOString(),actor:s?.displayName??"anonymous",role:s?.role??"space_user",action:e,target:a,result:n,detail:o})}requireSession(){if(!this.activeSession)throw new Error("401 UNAUTHORIZED: 当前未登录");return this.applyOverridesToSession(),this.activeSession}async getSession(){return this.applyOverridesToSession(),this.record("REST","getSession","GET /api/v1/auth/me",this.activeSession??{authenticated:!1}),this.activeSession?structuredClone(this.activeSession):null}async login(e){const a=e.method??"password",n=e.account.trim(),o=this.normalizeContactKey(n);if(!n)throw new Error("400 BAD_REQUEST: 请输入电子邮箱或手机号码");if(a==="sms"){const p=(e.smsCode??e.password??"").trim();if(!/^\d{6}$/.test(p))throw new Error("验证码不正确或已过期");const u=`login:${o}`;if(!this.sentCodeTargets.has(u))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(u)}else if(!(e.password??"").trim())throw new Error("400 BAD_REQUEST: 请输入账户和密码");if(this.pendingApprovalAccounts.has(o))throw new Error("你的加入申请正在等待机构管理员审批，批准后即可登录。");const s=Object.values(Nt).find(p=>{const u=!!p.email&&this.normalizeContactKey(p.email)===o,m=!!p.phone&&this.normalizeContactKey(p.phone)===o;return u||m}),l=n.toLowerCase(),d=s?s.role:l.includes("org")||l.includes("admin")?"org_admin":l.includes("proj")?"project_admin":l.includes("space")||l.includes("member")?"space_user":"operator";return this.activeSession=this.sessionForDemoRole(d),this.applyOverridesToSession(),nt.tab.setItem(nn,d),this.record("REST","login","POST /api/v1/auth/login",this.activeSession,{method:a,account:n,rememberMe:!!e.rememberMe}),this.pushAudit("auth.login",this.activeSession.userId,"success",a==="sms"?"短信验证码登录":"密码登录"),structuredClone(this.activeSession)}async logout(){this.pushAudit("auth.logout",this.activeSession?.userId??"-","success"),this.activeSession=null,nt.tab.removeItem(nn),this.record("REST","logout","POST /api/v1/auth/logout",{ok:!0})}maskTarget(e){const a=e.trim();if(a.includes("@")){const[o,s]=a.split("@");return o&&s?`${o[0]}•••@${s}`:"••••"}const n=a.replace(/\D/g,"");return n.length===11?`${n.slice(0,3)} •••• ${n.slice(7)}`:n.length>=6?`${n.slice(0,3)} •••• ${n.slice(-4)}`:"••••"}async sendVerificationCode(e){const a=e.target.trim(),n=a.includes("@")?"email":"sms";this.sentCodeTargets.add(`${e.purpose}:${this.normalizeContactKey(a)}`);const o={maskedTarget:this.maskTarget(a),channel:n,cooldownSeconds:60};return this.record("REST","sendVerificationCode","POST /api/v1/auth/verification-codes",o,{purpose:e.purpose,channel:n}),o}async confirmPasswordReset(e){const a=e.account.trim(),n=this.normalizeContactKey(a);if(!a)throw new Error("请输入电子邮箱或手机号码");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const o=`reset:${n}`;if(!this.sentCodeTargets.has(o))throw new Error("请先获取验证码");if(!e.newPassword||e.newPassword.length<8)throw new Error("密码至少需要 8 个字符");this.sentCodeTargets.delete(o),this.record("REST","confirmPasswordReset","POST /api/v1/auth/password-reset/confirm",{ok:!0},{account:this.maskTarget(a)}),this.pushAudit("auth.password_reset",this.maskTarget(a),"success")}async resolveInviteCode(e){const a=Date.now();if(this.inviteLockedUntil>a)return{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const n=e.replace(/\D/g,""),s={482916305:this.orgs[0]?.name??"广州国家实验室",618204917:"天环智慧园区"}[n];if(!s){if(this.inviteMissTimestamps=this.inviteMissTimestamps.filter(p=>a-p<36e5),this.inviteMissTimestamps.push(a),this.inviteMissTimestamps.length>=10)return this.inviteLockedUntil=a+36e5,this.inviteMissTimestamps=[],{valid:!1,rateLimitedUntil:new Date(this.inviteLockedUntil).toISOString(),message:"尝试次数过多，请稍后再试。"};const d={valid:!1,message:"邀请码不正确或已失效，请向机构管理员确认。"};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",d,{code:n}),d}const l={valid:!0,organizationName:s};return this.record("REST","resolveInviteCode","POST /api/v1/org/invite-codes/resolve",l,{code:n}),l}async registerAndJoin(e){const a=await this.resolveInviteCode(e.inviteCode);if(!a.valid||!a.organizationName)throw new Error(a.message??"邀请码不正确或已失效，请向机构管理员确认。");if(!/^\d{6}$/.test(e.verificationCode.trim()))throw new Error("验证码不正确或已过期");const n=this.normalizeContactKey(e.account),o=`register_join:${n}`;if(!this.sentCodeTargets.has(o))throw new Error("请先获取验证码");const s=e.account.includes("@")?"email":"phone";if(this.isContactOccupied(s,e.account))throw new Error("该账户已注册，请直接登录或联系机构管理员发送定向邀请。");if(this.pendingApprovalAccounts.has(n))throw new Error("该账户已提交加入申请，正在等待机构管理员审批。");this.sentCodeTargets.delete(o);const l=`JR-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,d=`wt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,p={requestId:l,organizationName:a.organizationName,maskedAccount:this.maskTarget(e.account),status:"pending_approval",submittedAt:new Date().toISOString(),withdrawToken:d};return this.joinReceipts.set(l,p),this.joinWithdrawTokens.set(l,d),this.joinAccountByRequestId.set(l,n),this.pendingApprovalAccounts.add(n),this.record("REST","registerAndJoin","POST /api/v1/auth/register-join",p,{organizationName:a.organizationName,displayName:e.displayName}),p}async withdrawJoinApplication(e,a){const n=this.joinWithdrawTokens.get(e);if(n&&a!==n)throw new Error("撤回凭证无效或已失效，请刷新后重试。");this.joinReceipts.delete(e),this.joinWithdrawTokens.delete(e);const o=this.joinAccountByRequestId.get(e);o&&(this.pendingApprovalAccounts.delete(o),this.joinAccountByRequestId.delete(e)),this.record("REST","withdrawJoinApplication",`DELETE /api/v1/org/join-requests/${e}`,{ok:!0})}async submitOrgApplication(e){if(!/^\d{6}$/.test(e.smsCode.trim()))throw new Error("验证码不正确或已过期");const a=`org_apply:${this.normalizeContactKey(e.phone)}`;if(!this.sentCodeTargets.has(a))throw new Error("请先获取短信验证码");this.sentCodeTargets.delete(a);const n=e.province===e.city?e.province:`${e.province} ${e.city}`,o={applicationId:`APP-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(Math.floor(1e3+Math.random()*9e3))}`,organizationName:e.organizationName.trim(),region:n,maskedEmail:this.maskTarget(e.email),status:"pending_review",submittedAt:new Date().toISOString()};return this.record("REST","submitOrgApplication","POST /api/v1/org/applications",o,{organizationName:o.organizationName,region:n}),o}async getInvitationPreview(e){const a=e.trim(),n=this.orgs[0]?.name??"广州国家实验室",o=new Date(Date.now()+7*864e5).toISOString().slice(0,10);return a==="expired"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"operator",roleLabel:qt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:"2026-11-20",status:"expired"}:a==="revoked"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"operator",roleLabel:qt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!1,requiredSecondaryChannel:null,expiresAt:o,status:"revoked"}:a==="accepted"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"operator",roleLabel:qt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",accountExists:!0,requiredSecondaryChannel:null,expiresAt:o,status:"accepted"}:a.startsWith("owner")?{token:a,kind:"owner",organizationName:"广州天环智能科技有限公司",role:"org_admin",roleLabel:qt.org_admin,targetChannel:"email",targetValue:"chen@company.com",prefillName:"陈志远",accountExists:!1,requiredSecondaryChannel:null,verifiedSecondaryMasked:"139 •••• 9000",expiresAt:o,status:"pending"}:a==="admin-email"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"org_admin",roleLabel:qt.org_admin,targetChannel:"email",targetValue:"zhao.admin@pacom.cn",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:rn("member","org_admin","email"),expiresAt:o,status:"pending"}:a==="admin-phone"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"org_admin",roleLabel:qt.org_admin,targetChannel:"phone",targetValue:"13900139088",prefillName:"赵启明",accountExists:!1,requiredSecondaryChannel:rn("member","org_admin","phone"),expiresAt:o,status:"pending"}:a==="project-admin-email"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"project_admin",roleLabel:qt.project_admin,targetChannel:"email",targetValue:"wu.proj@pacom.cn",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:rn("member","project_admin","email"),expiresAt:o,status:"pending"}:a==="project-admin-phone"?{token:a,kind:"member",organizationName:n,inviterName:"林致远",role:"project_admin",roleLabel:qt.project_admin,targetChannel:"phone",targetValue:"13700137066",prefillName:"吴承志",accountExists:!1,requiredSecondaryChannel:rn("member","project_admin","phone"),expiresAt:o,status:"pending"}:a==="existing-demo"?{token:a,kind:"member",organizationName:"天环智慧园区",inviterName:"林致远",role:"operator",roleLabel:qt.operator,targetChannel:"email",targetValue:"zhou.ning@pacom.cn",prefillName:"周宁",accountExists:!0,requiredSecondaryChannel:null,expiresAt:o,status:"pending"}:{token:a||"member-demo",kind:"member",organizationName:n,inviterName:"林致远",role:"operator",roleLabel:qt.operator,targetChannel:"email",targetValue:"lin.mingyuan@pacom.cn",prefillName:"林明远",accountExists:!1,requiredSecondaryChannel:null,expiresAt:o,status:"pending"}}normalizeContactKey(e){return e.trim().toLowerCase().replace(/[\s\-()]/g,"")}isContactOccupied(e,a){const n=this.normalizeContactKey(a);return Object.values(Nt).some(o=>{const s=e==="email"?o.email:o.phone;return!!s&&this.normalizeContactKey(s)===n})}async acceptInvitation(e){const a=await this.getInvitationPreview(e.token);if(a.status!=="pending")throw new Error("邀请已过期或已失效，请联系邀请人重新发送。");const n=a.kind==="owner"?"org_admin":a.role??"operator",o=this.activeSession;if(!!o&&(a.targetChannel==="email"&&!!o?.email&&this.normalizeContactKey(o.email)===this.normalizeContactKey(a.targetValue)||a.targetChannel==="phone"&&!!o?.phone&&this.normalizeContactKey(o.phone)===this.normalizeContactKey(a.targetValue))&&o){const u=structuredClone(o);return this.activeSession=u,this.applyOverridesToSession(),nt.tab.setItem(nn,u.role),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,u),this.pushAudit("auth.invite.accept",u.userId,"success","已有账户确认加入"),structuredClone(u)}if(a.accountExists)throw new Error("该账户已注册，请使用原账户登录后再接受邀请。");const l=a.requiredSecondaryChannel!==void 0?a.requiredSecondaryChannel:rn(a.kind,a.role,a.targetChannel);let d="";if(l){const u=(e.secondaryContact??"").trim(),m=(e.secondaryVerificationCode??"").trim();if(!u)throw new Error(l==="phone"?"请补充并验证手机号码":"请补充并验证电子邮箱");if(!/^\d{6}$/.test(m))throw new Error("验证码不正确或已过期");const v=`bind:${this.normalizeContactKey(u)}`;if(!this.sentCodeTargets.has(v))throw new Error("请先获取验证码");if(this.isContactOccupied(l,u))throw new Error(l==="phone"?"该手机号码已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。":"该电子邮箱已绑定其他账户，请更换后重试；如原账户为你本人所有，请使用原账户登录或联系管理员重新邀请。");this.sentCodeTargets.delete(v),d=u}const p=this.sessionForDemoRole(n);return e.displayName?.trim()&&(p.displayName=e.displayName.trim()),a.targetChannel==="email"?(p.email=a.targetValue,p.phone=d||(a.kind==="owner"?"13900139000":void 0)):(p.phone=a.targetValue,p.email=d||void 0),this.activeSession=p,this.applyOverridesToSession(),nt.tab.setItem(nn,n),this.record("REST","acceptInvitation",`POST /api/v1/auth/invites/${e.token}/accept`,p),this.pushAudit("auth.invite.accept",p.userId,"success"),structuredClone(p)}async switchDemoRole(e){return this.activeSession=this.sessionForDemoRole(e),this.applyOverridesToSession(),nt.tab.setItem(nn,e),this.record("REST","switchDemoRole",`POST /api/v1/auth/demo-role/${e}`,this.activeSession),structuredClone(this.activeSession)}loadLegacySpatial(){try{if(nt.persistent){const e=nt.persistent.getItem(Ps);if(e){const a=JSON.parse(e);if(Array.isArray(a?.projects)&&Array.isArray(a?.buildings)&&Array.isArray(a?.floors)&&Array.isArray(a?.zones))return a}}}catch{}return structuredClone(Fi)}loadOrgs(){try{if(nt.persistent){const e=nt.persistent.getItem(ma);if(e){const a=JSON.parse(e);if(Array.isArray(a)&&a.length>0&&a.every(n=>n?.id&&n?.name&&Array.isArray(n?.spatial?.projects)))return a}}}catch{}return this.initialOrganization?[structuredClone(this.initialOrganization)]:[{id:$t,name:"广州国家实验室",spatial:this.loadLegacySpatial()}]}persistSpatial(){const e=this.orgs.find(a=>a.id===this.activeOrgId);e&&(e.spatial=this.spatial),this.syncAdminScopesFromSpatial();try{nt.persistent&&(nt.persistent.setItem(ma,JSON.stringify(this.orgs)),nt.persistent.setItem(zs,this.activeOrgId),this.activeOrgId===$t&&nt.persistent.setItem(Ps,JSON.stringify(this.spatial)))}catch{}}async listOrganizations(){return this.orgs.map(e=>({id:e.id,name:e.name,projectCount:e.spatial.projects.length}))}getActiveOrganizationId(){return this.activeOrgId}loadDeployExtensions(){try{if(nt.persistent){const e=nt.persistent.getItem(`${so}.${this.activeOrgId}`);if(e){const a=JSON.parse(e),n=this.activeOrgId===$t?Us():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]};return{extraDevices:Array.isArray(a.extraDevices)?a.extraDevices:n.extraDevices,seedDevicesOverride:Array.isArray(a.seedDevicesOverride)?a.seedDevicesOverride:void 0,lightMarkers:Array.isArray(a.lightMarkers)?a.lightMarkers:n.lightMarkers,meshRoles:a.meshRoles&&typeof a.meshRoles=="object"?a.meshRoles:n.meshRoles,edgeSyncByFloor:a.edgeSyncByFloor&&typeof a.edgeSyncByFloor=="object"?a.edgeSyncByFloor:n.edgeSyncByFloor,deviceParams:a.deviceParams&&typeof a.deviceParams=="object"?a.deviceParams:n.deviceParams,groups:Array.isArray(a.groups)?a.groups:n.groups,docs:Array.isArray(a.docs)?a.docs:n.docs,connectionsOverride:Array.isArray(a.connectionsOverride)?a.connectionsOverride:void 0,deliveryBatchesOverride:Array.isArray(a.deliveryBatchesOverride)?a.deliveryBatchesOverride:void 0,planChangeAlerts:a.planChangeAlerts&&typeof a.planChangeAlerts=="object"?a.planChangeAlerts:n.planChangeAlerts,floorFttRecords:a.floorFttRecords&&typeof a.floorFttRecords=="object"?a.floorFttRecords:n.floorFttRecords,configRevisionByFloor:a.configRevisionByFloor&&typeof a.configRevisionByFloor=="object"?a.configRevisionByFloor:n.configRevisionByFloor,layoutRevisionByFloor:a.layoutRevisionByFloor&&typeof a.layoutRevisionByFloor=="object"?a.layoutRevisionByFloor:n.layoutRevisionByFloor,deliverySnapshotMeta:a.deliverySnapshotMeta&&typeof a.deliverySnapshotMeta=="object"?a.deliverySnapshotMeta:n.deliverySnapshotMeta,deferredFloorIds:Array.isArray(a.deferredFloorIds)?a.deferredFloorIds:n.deferredFloorIds}}}}catch{}return this.activeOrgId===$t?Us():{extraDevices:[],lightMarkers:[],meshRoles:{},edgeSyncByFloor:{},deviceParams:{},groups:[],docs:[],planChangeAlerts:{},floorFttRecords:{},configRevisionByFloor:{},layoutRevisionByFloor:{},deliverySnapshotMeta:{},deferredFloorIds:[]}}persistDeployExtensions(){try{nt.persistent&&nt.persistent.setItem(`${so}.${this.activeOrgId}`,JSON.stringify(this.deployExt))}catch{}}findAllDevices(){return[...this.activeOrgId===$t?this.devices:[],...this.deployExt.extraDevices]}markEdgeSyncDirty(e,a=this.deployExt){const n=a.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};a.edgeSyncByFloor[e]={...n,dirty:!0}}getFloorElectricalSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,n=this.spatial.floors.find(o=>o.id===e)?.plan?.planVersion??0;return`cfg-${a}-plan-${n}`}getFloorConfigSignature(e){const a=this.deployExt.configRevisionByFloor[e]??1,n=this.deployExt.layoutRevisionByFloor[e]??1,o=this.spatial.floors.find(d=>d.id===e),s=o?.plan?.planVersion??0,l=o?.managementBoundary?.revision;return`cfg-${a}-lay-${n}-plan-${s}${l?`-boundary-${l}`:""}${o?.zoneLayoutRevision?`-zones-${o.zoneLayoutRevision}`:""}`}invalidateFloorVerification(e,a=!0,n=this.deployExt){n.configRevisionByFloor[e]=(n.configRevisionByFloor[e]??1)+1,delete n.floorFttRecords[e],a&&this.markEdgeSyncDirty(e,n)}summarizeDeviceParams(e){const a=this.deployExt.deviceParams[e.id];return a?e.category==="hvac"?`制冷≥${a.coolMinC??22}°C / 制热≤${a.heatMaxC??26}°C / 节能${a.unoccupiedDelayMin??20}分`:e.category==="gateway"?`心跳${a.heartbeatSec??30}s / 断网自治${a.offlineHoldMin??120}分`:e.category==="meter"?`轮询${a.pollSec??15}s / CT×${a.ctRatio??1}`:`关灯${a.offDelayMin}分 / 恢复${a.restoreMin}分 / ${a.luxOn}–${a.luxOff}lx`:"默认出厂参数"}buildSnapshotMetaForFloor(e,a){const n=this.spatial.floors.find(u=>u.id===a),o=this.findAllDevices().filter(u=>u.floorId===a),s=new Map(o.map(u=>[u.id,u.name])),l=new Map(this.spatial.zones.map(u=>[u.id,u.name])),d=this.deployExt.edgeSyncByFloor[a]??{version:1},p=this.deployExt.floorFttRecords[a]??null;return{batchId:e,floorId:a,floorName:n?.name??a,planVersion:n?.plan?.planVersion??0,edgeSyncVersion:d.version,configSignature:this.getFloorConfigSignature(a),fttPassedAt:p?.passedAt??null,snapshotSource:"recorded",devices:o.map(u=>({id:u.id,name:u.name,category:u.category,zoneId:u.logicalZoneId,zoneLabel:u.logicalZoneId?l.get(u.logicalZoneId)??"未分配功能区":"未分配功能区",placed:!!u.planPoint,planX:u.planPoint?.x,planY:u.planPoint?.y,bound:!!u.hardwareBinding,gatewayName:u.hardwareBinding?.gatewayId?s.get(u.hardwareBinding.gatewayId)??u.hardwareBinding.gatewayId:void 0,protocol:u.hardwareBinding?.protocol,address:u.hardwareBinding?.networkAddress,portOrChannel:u.hardwareBinding?.portOrChannel,paramsSummary:this.summarizeDeviceParams(u),diagnostic:(()=>{const m=p?.diagnosticReceipt,v=m?.results.find(k=>k.targetId===u.id);return v&&m?{requestId:m.requestId,mode:m.mode,recordedAt:v.recordedAt,status:v.status}:void 0})(),physicalInstalled:u.physicalInstalled,connectivity:u.connectivity}))}}async switchOrganization(e){const a=this.orgs.find(n=>n.id===e);if(!a)throw new Error(`404 NOT_FOUND: 机构 ${e} 不存在`);this.activeOrgId=a.id,this.spatial=a.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=this.deployExt.deliveryBatchesOverride?structuredClone(this.deployExt.deliveryBatchesOverride):this.activeOrgId===$t?[{id:"dlv-e7f-20261120",projectId:de.projectId,floorId:de.floorId,versionTag:"E7F-v1.0-freeze",deviceCount:6,verifiedCount:5,status:"frozen",frozenAt:"2026-11-20T09:30:00Z",frozenBy:"黄工（调试工程师）",note:"VAV-02 待现场物理复核后补齐交付"}]:[],this.persistSpatial()}async createOrganization(e){if(this.requireSession().role!=="org_admin")throw new Error("403 FORBIDDEN: 仅机构管理员可新建机构");const n=e.trim()||"新建机构",o={id:`org-${Date.now().toString(36)}`,name:n,spatial:{projects:[],buildings:[],floors:[],zones:[]}};return this.orgs.push(o),this.activeOrgId=o.id,this.spatial=o.spatial,this.deployExt=this.loadDeployExtensions(),this.deliveryBatches=[],this.persistSpatial(),this.pushAudit("org.create",o.id,"success",n),{id:o.id,name:o.name,projectCount:0}}sessionForDemoRole(e){const a=structuredClone(Nt[e]);return this.initialOrganization&&(a.displayName="示例"+a.roleLabel,a.email=e+"@example.invalid"),this.applyOrganizationResourceScope(a),a}applyOrganizationResourceScope(e){if(this.activeOrgId===$t)return;const a=this.orgs.find(s=>s.id===this.activeOrgId)?.projectGrants?.[e.userId]??[],n=this.spatial.projects.filter(s=>e.role==="org_admin"||a.includes(s.id));e.scope.allowedProjectIds=n.map(s=>s.id);const o=this.spatial.buildings.filter(s=>e.scope.allowedProjectIds.includes(s.projectId));e.scope.allowedBuildingIds=o.map(s=>s.id),e.scope.allowedFloorIds=this.spatial.floors.filter(s=>e.scope.allowedBuildingIds.includes(s.buildingId)).map(s=>s.id),e.scope.allowedZoneIds=void 0}syncAdminScopesFromSpatial(){if(this.activeOrgId!==$t){this.activeSession&&this.applyOrganizationResourceScope(this.activeSession);return}const e=this.spatial.projects.map(o=>o.id),a=this.spatial.buildings.map(o=>o.id),n=this.spatial.floors.map(o=>o.id);for(const o of[Nt.org_admin,Nt.project_admin])o.scope.allowedProjectIds=[...e],o.scope.allowedBuildingIds=[...a],o.scope.allowedFloorIds=[...n];if(this.activeSession){const{scope:o}=Nt[this.activeSession.role];this.activeSession.scope.allowedProjectIds=[...o.allowedProjectIds],this.activeSession.scope.allowedBuildingIds=[...o.allowedBuildingIds],this.activeSession.scope.allowedFloorIds=[...o.allowedFloorIds],this.activeSession.scope.allowedZoneIds=o.allowedZoneIds?.slice()}}async getSpatialTree(){const e=this.requireSession();if(nt.persistent&&nt.persistent.getItem(ma)){const u=this.loadOrgs(),m=u.find(v=>v.id===this.activeOrgId);m&&(this.orgs=u,this.spatial=m.spatial)}this.applyOrganizationResourceScope(e);const a=this.spatial.projects.filter(u=>e.scope.allowedProjectIds.includes(u.id)),n=this.spatial.buildings.filter(u=>e.scope.allowedBuildingIds.includes(u.id)),o=new Set(n.map(u=>u.id)),s=this.spatial.floors.filter(u=>o.has(u.buildingId)),l=new Set(s.map(u=>u.id)),d=this.spatial.zones.filter(u=>l.has(u.floorId)&&e.scope.allowedFloorIds.includes(u.floorId)&&(!e.scope.allowedZoneIds?.length||e.scope.allowedZoneIds.includes(u.id))),p=structuredClone({projects:a,buildings:n,floors:s,zones:d});return this.record("REST","getSpatialTree","GET /api/v1/spatial/tree",{projects:p.projects.length,buildings:p.buildings.length,floors:p.floors.length}),p}async createProject(e){const{requestId:a,...n}=e,o=this.requireSession().userId,s=this.activeOrgId,l=a?Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(n)))),d=>d.toString(16).padStart(2,"0")).join(""):"";if(s!==this.activeOrgId||o!==this.requireSession().userId)throw Error("409 CONFLICT: 当前机构或账号已切换。");return this.withSpatialOrg((d,p)=>{const u=this.requireSession();if(!u.scope.canEditDeployment)throw new Error("403 FORBIDDEN: 当前角色无权创建项目");const m=e.name.trim();if(!m)throw new Error("400 BAD_REQUEST: 请填写项目名称");const v=JSON.stringify([u.userId,a]),k=a?d.projectCreationRequests?.[v]:void 0;if(k){const c=d.spatial.projects.find(E=>E.id===k.projectId&&u.scope.allowedProjectIds.includes(E.id));if(k.signature!==l||!c)throw Error("409 CONFLICT: 此次创建的记录已变化或不可访问，请核对项目清单。");return structuredClone(c)}const g={id:`project-${crypto.randomUUID()}`,name:m,timezone:e.timezone||"Asia/Shanghai",province:e.province?.trim()||void 0,projectType:e.projectType?.trim()||void 0,description:e.description?.trim()||void 0,city:e.city?.trim()||void 0,address:e.address?.trim()||void 0,location:e.location,imageUrl:e.imageUrl},A=d.projectGrants??{},b=this.activeOrgId!==$t&&u.role!=="org_admin",y=p.map(c=>c.id!==d.id?c:{...c,projectGrants:b?{...A,[u.userId]:[...A[u.userId]??[],g.id]}:c.projectGrants,projectCreationRequests:a?{...c.projectCreationRequests,[v]:{projectId:g.id,signature:l}}:c.projectCreationRequests});if(this.saveSpatialChange(y,{...d.spatial,projects:[...d.spatial.projects,g]}),u.scope.allowedProjectIds.push(g.id),this.activeOrgId===$t){const c=new Set([Nt.org_admin,Nt[u.role]]);for(const E of c)E.scope.allowedProjectIds.push(g.id)}return this.record("REST","createProject","POST /api/v1/projects",g,e),this.pushAudit("project.create",g.id,"success",m),structuredClone(g)})}async updateProject(e,a){return this.withSpatialOrg((n,o)=>{const s=this.requireSession();if(!s.scope.canEditDeployment||!s.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 当前角色无权修改项目");const l=n.spatial.projects.find(u=>u.id===e);if(!l)throw new Error("404 NOT_FOUND: 目标项目不存在");const d={...l,...a,location:a.location===void 0?l.location:a.location??void 0};if(!d.name.trim())throw new Error("400 BAD_REQUEST: 请填写项目名称");const p={...n.spatial,projects:n.spatial.projects.map(u=>u.id===e?d:u)};return this.saveSpatialChange(o,p),this.record("REST","updateProject",`PATCH /api/v1/projects/${e}`,d,a),this.pushAudit("project.update",e,"success",d.name),structuredClone(d)})}async deleteProject(e){return this.deleteSpatialObject("project",e)}async createBuildingWithFloors(e){const a=()=>{const n=this.requireSession();if(!n.scope.canEditDeployment||!n.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 当前角色无权在该项目创建楼宇。");let o=this.orgs;if(nt.persistent){const E=nt.persistent.getItem(ma);if(E){const C=JSON.parse(E);if(!Array.isArray(C)||!C.every(q=>q?.id&&Array.isArray(q.spatial?.projects)))throw new Error("409 CONFLICT: 机构资料已变化，请重新加载后创建。");o=C}}const s=o.find(E=>E.id===this.activeOrgId);if(!s?.spatial.projects.some(E=>E.id===e.projectId))throw new Error("404 NOT_FOUND: 当前机构不存在目标项目。");const l=e.requestId?.trim(),d=e.name?.trim(),p=E=>E==null||Number.isFinite(E)&&E>=0;if(!l||!d||!Number.isInteger(e.aboveFloors)||e.aboveFloors<0||e.aboveFloors>kt.above||!Number.isInteger(e.belowFloors)||e.belowFloors<0||e.belowFloors>kt.below||typeof e.hasRoof!="boolean"||!["whole","selected"].includes(e.managedFloorMode)||!p(e.areaSqm)||!Array.isArray(e.floors)||e.floors.length>kt.total)throw new Error("400 BAD_REQUEST: 请核对楼宇名称、请求编号、地上及地下层数和面积。");const u=new Set,m=new Set,v=e.floors.map(E=>{const C=E.name?.trim(),q=Number.isInteger(E.level)&&(E.kind==="above"?E.level>=1&&E.level<=e.aboveFloors:E.kind==="below"?E.level<=-1&&E.level>=-e.belowFloors:E.kind==="roof"&&e.hasRoof&&E.level===kt.roofLevel),O=`${E.kind}:${E.level}`,N=C?.normalize("NFKC").toLocaleLowerCase();if(!q||!C||!p(E.areaSqm)||u.has(O)||m.has(N))throw new Error("400 BAD_REQUEST: 楼层名称或层号重复、超出楼宇结构范围，或面积无效。");return u.add(O),m.add(N),{kind:E.kind,level:E.level,name:C,areaSqm:E.areaSqm??null}}),k=e.aboveFloors+e.belowFloors+Number(e.hasRoof);if(!v.length||e.managedFloorMode==="whole"&&v.length!==k)throw new Error("400 BAD_REQUEST: 整栋管理须包含全部声明楼层，指定楼层至少选择一层。");const g={projectId:e.projectId,name:d,aboveFloors:e.aboveFloors,belowFloors:e.belowFloors,hasRoof:e.hasRoof,managedFloorMode:e.managedFloorMode,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl,floors:v},A=JSON.stringify({...g,floors:[...v].sort((E,C)=>E.kind.localeCompare(C.kind)||E.level-C.level)}),b=Object.hasOwn(s.buildingCreationRequests??{},l)?s.buildingCreationRequests[l]:void 0;let y;if(b){if(b.userId!==n.userId||!n.scope.allowedBuildingIds.includes(b.result.building.id)||!b.result.floors.every(E=>n.scope.allowedFloorIds.includes(E.id)))throw new Error("403 FORBIDDEN: 当前会话无权读取该楼宇创建记录。");if(b.signature!==A)throw new Error("409 CONFLICT: 请求编号已用于其他楼宇创建内容。");if(y=structuredClone(b.result),!s.spatial.buildings.some(E=>E.id===y.building.id)||y.floors.some(E=>!s.spatial.floors.some(C=>C.id===E.id&&C.buildingId===y.building.id)))throw new Error("409 CONFLICT: 该请求创建的楼宇或楼层已移除，请重新核对。")}else{const E=d.normalize("NFKC").toLocaleLowerCase();if(s.spatial.buildings.some(se=>se.projectId===e.projectId&&se.name.trim().normalize("NFKC").toLocaleLowerCase()===E))throw new Error("409 CONFLICT: 当前项目已存在同名楼宇。");const C=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,q={id:`building-${C}`,projectId:g.projectId,name:g.name,aboveFloors:g.aboveFloors,belowFloors:g.belowFloors,hasRoof:g.hasRoof,managedFloorMode:g.managedFloorMode,areaSqm:g.areaSqm,imageUrl:g.imageUrl};y={building:q,floors:v.map(se=>({...se,id:`floor-${C}-${se.kind}-${Math.abs(se.level)}`,buildingId:q.id,plan:null}))};const O={...s.spatial,buildings:[...s.spatial.buildings,y.building],floors:[...s.spatial.floors,...y.floors]},N={...s,spatial:O,buildingCreationRequests:{...s.buildingCreationRequests,[l]:{userId:n.userId,signature:A,result:structuredClone(y)}}},K=o.map(se=>se.id===s.id?N:se);nt.persistent&&nt.persistent.setItem(ma,JSON.stringify(K)),o=K}this.orgs=o,this.spatial=this.orgs.find(E=>E.id===this.activeOrgId).spatial;const c=new Set([n]);if(this.activeOrgId===$t)for(const E of[Nt.org_admin,Nt.project_admin])E.scope.allowedProjectIds.includes(e.projectId)&&c.add(E);for(const{scope:E}of c)E.allowedBuildingIds=[...new Set([...E.allowedBuildingIds,y.building.id])],E.allowedFloorIds=[...new Set([...E.allowedFloorIds,...y.floors.map(C=>C.id)])];return this.record("REST","createBuildingWithFloors","POST /api/v1/buildings/with-floors",y,e),b||this.pushAudit("building.create_with_floors",y.building.id,"success",`${y.building.name} · ${y.floors.length} 层`),structuredClone(y)};return typeof window<"u"&&typeof navigator<"u"&&navigator.locks?navigator.locks.request(ma,a):a()}async upsertBuilding(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护楼宇`);let n=e.id?this.spatial.buildings.find(o=>o.id===e.id):void 0;return n?(n.name=e.name.trim()||n.name,n.aboveFloors=Math.max(0,e.aboveFloors),n.belowFloors=Math.max(0,e.belowFloors),n.hasRoof=e.hasRoof,e.areaSqm!==void 0&&(n.areaSqm=e.areaSqm),e.imageUrl!==void 0&&(n.imageUrl=e.imageUrl)):(n={id:`building-${Date.now().toString(36)}`,projectId:e.projectId,name:e.name.trim()||"新建楼宇",aboveFloors:Math.max(1,e.aboveFloors),belowFloors:Math.max(0,e.belowFloors),hasRoof:e.hasRoof,areaSqm:e.areaSqm??null,imageUrl:e.imageUrl??"./media/building-e.webp"},this.spatial.buildings.push(n)),this.persistSpatial(),this.record("REST","upsertBuilding","PUT /api/v1/buildings",n,e),this.pushAudit("building.upsert",n.id,"success",n.name),structuredClone(n)}async updateBuilding(e,a){return this.withSpatialOrg((n,o)=>{this.requireFloorWriteScope(e,void 0,n.spatial);const s=n.spatial.buildings.find(p=>p.id===e);if(s.managedFloorMode==="selected"&&(a.aboveFloors!==void 0||a.belowFloors!==void 0||a.hasRoof!==void 0))throw new Error("400 BAD_REQUEST: 指定楼层由楼层清单维护");const l={...s,...a};if(!l.name.trim())throw new Error("400 BAD_REQUEST: 请填写楼宇名称");const d={...n.spatial,buildings:n.spatial.buildings.map(p=>p.id===e?l:p)};return this.saveSpatialChange(o,d),this.record("REST","updateBuilding",`PATCH /api/v1/buildings/${e}`,l,a),this.pushAudit("building.update",e,"success",l.name),structuredClone(l)})}async deleteBuilding(e){return this.deleteSpatialObject("building",e)}async deleteSpatialObject(e,a){return this.withSpatialOrg((n,o)=>{const{spatial:s}=n,{scope:l}=this.requireSession(),d=e==="project",p=d?a:s.buildings.find(b=>b.id===a)?.projectId;if(!p||!s.projects.some(b=>b.id===p))throw new Error("404 NOT_FOUND: 目标对象不存在。");const u=new Set(s.buildings.filter(b=>d?b.projectId===a:b.id===a).map(b=>b.id)),m=new Set(s.floors.filter(b=>u.has(b.buildingId)).map(b=>b.id));if(!l.canEditDeployment||l.allowedZoneIds?.length||!l.allowedProjectIds.includes(p)||[...u].some(b=>!l.allowedBuildingIds.includes(b))||[...m].some(b=>!l.allowedFloorIds.includes(b)))throw new Error("403 FORBIDDEN: 删除需要整个对象的管理权限。");const v=this.orgDevices(this.latestDeployExtensions()).filter(b=>m.has(b.floorId)),k=gi(v);if(k)throw new Error(`409 CONFLICT: ${k}`);this.saveSpatialChange(o,{...s,projects:d?s.projects.filter(b=>b.id!==a):s.projects,buildings:s.buildings.filter(b=>!u.has(b.id)),floors:s.floors.filter(b=>!m.has(b.id)),zones:s.zones.filter(b=>!m.has(b.floorId))});const g=new Set([l]);if(this.activeOrgId===$t)for(const b of Object.values(Nt))g.add(b.scope);for(const b of g)d&&(b.allowedProjectIds=b.allowedProjectIds.filter(y=>y!==a)),b.allowedBuildingIds=b.allowedBuildingIds.filter(y=>!u.has(y)),b.allowedFloorIds=b.allowedFloorIds.filter(y=>!m.has(y));const A=d?"projects":"buildings";this.record("REST",d?"deleteProject":"deleteBuilding",`DELETE /api/v1/${A}/${a}`,{ok:!0}),this.pushAudit(`${e}.delete`,a,"success")})}requireFloorWriteScope(e,a,n=this.spatial){const o=this.requireSession(),s=n.buildings.find(l=>l.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼宇不存在。");if(a&&!n.floors.some(l=>l.id===a&&l.buildingId===e))throw new Error("404 NOT_FOUND: 目标楼层不存在或不属于当前楼宇。");if(!o.scope.canEditDeployment||!o.scope.allowedProjectIds.includes(s.projectId)||!o.scope.allowedBuildingIds.includes(e)||a&&!o.scope.allowedFloorIds.includes(a))throw new Error("403 FORBIDDEN: 当前角色无权维护该楼宇或楼层。")}requireManagedFloorPoint(e,a){const n=e.managementBoundary;if(n?.mode==="partial"){if(la(e))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");if(!Os(a)||!Wo(n.vertices,a))throw new Error("400 BAD_REQUEST: 点位须在当前楼层的管理边界内。")}}async upsertFloor(e){return this.withSpatialOrg((a,n)=>{const{spatial:o}=a;this.requireFloorWriteScope(e.buildingId,e.id,o);const s=o.floors.find(u=>u.id===e.id),l=s?{...s}:{id:`floor-${crypto.randomUUID()}`,buildingId:e.buildingId,plan:null,name:"",kind:e.kind,level:e.level};l.name=e.name.trim()||s?.name||`${e.level}F`,l.kind=e.kind,l.level=e.level,e.areaSqm!==void 0&&(l.areaSqm=e.areaSqm);const d=s?.plan?.planVersion??0;let p;if(e.planImageUrl!==void 0){if(e.expectedPlanVersion!==void 0&&e.expectedPlanVersion!==d)throw new Error("409 CONFLICT: 图纸版本已变化，请重新载入该楼层。");if(e.planImageUrl===null&&(l.managementBoundary?.mode==="partial"||o.zones.some(u=>u.floorId===l.id&&u.outline)))throw new Error("409 CONFLICT: 当前楼层带有已绘制的区域，不能清空基础图纸。请更换图纸后复核。");if(e.planImageUrl!==(s?.plan?.imageUrl??null)){const u=new Date().toISOString(),m=d+1;if(l.plan=e.planImageUrl?{floorId:l.id,imageUrl:e.planImageUrl,planVersion:m,updatedAt:u}:null,s?.plan){const v=this.latestDeployExtensions();(this.orgDevices(v).some(g=>g.floorId===l.id)||!l.plan)&&(p=structuredClone(v),l.plan?p.planChangeAlerts[l.id]={floorId:l.id,planChangedAt:u,previousVersion:d,currentVersion:m}:delete p.planChangeAlerts[l.id],delete p.floorFttRecords[l.id],p.configRevisionByFloor[l.id]=(p.configRevisionByFloor[l.id]??1)+1)}}}return this.saveSpatialChange(n,{...o,floors:s?o.floors.map(u=>u.id===l.id?l:u):[...o.floors,l]},p),s||(this.syncAdminScopesFromSpatial(),this.activeSession&&!this.activeSession.scope.allowedFloorIds.includes(l.id)&&this.activeSession.scope.allowedFloorIds.push(l.id)),this.record("REST","upsertFloor","PUT /api/v1/floors",{id:l.id,name:l.name,hasPlan:!!l.plan}),this.pushAudit("floor.upsert",l.id,"success",l.name),structuredClone(l)})}latestDeployExtensions(){const e=`${so}.${this.activeOrgId}`;return nt.persistent&&nt.persistent.getItem(e)?this.loadDeployExtensions():this.deployExt}orgDevices(e){return[...this.activeOrgId===$t?e.seedDevicesOverride??this.devices:[],...e.extraDevices]}async saveFloorManagementBoundary(e){return this.withSpatialOrg((a,n)=>this.commitFloorManagementBoundary(e,a,n))}async withSpatialOrg(e){const a=this.activeOrgId,n=this.requireSession().userId,o=()=>{if(a!==this.activeOrgId||n!==this.requireSession().userId)throw new Error("409 CONFLICT: 当前机构或账号已切换。");const l=nt.persistent?nt.persistent.getItem(ma):null,d=l?JSON.parse(l):this.orgs,p=d.find(u=>u.id===a);if(!p)throw new Error("404 NOT_FOUND: 目标机构不存在。");return e(p,d)},s=typeof window>"u"?void 0:window.navigator?.locks;return s?s.request(ma,o):o()}saveSpatialChange(e,a,n){const o=e.map(s=>s.id===this.activeOrgId?{...s,spatial:a}:s);if(nt.persistent){const s=`${so}.${this.activeOrgId}`,l=n?nt.persistent.getItem(s):null;let d=!1;try{n&&(nt.persistent.setItem(s,JSON.stringify(n)),d=!0),nt.persistent.setItem(ma,JSON.stringify(o))}catch{throw d&&(l===null?nt.persistent.removeItem(s):nt.persistent.setItem(s,l)),new Error("507 INSUFFICIENT_STORAGE: 本地存储不可用，更改未保存。")}}this.orgs=o,this.spatial=a,n&&(this.deployExt=n,n.seedDevicesOverride&&this.activeOrgId===$t&&(this.devices=structuredClone(n.seedDevicesOverride)))}commitFloorManagementBoundary(e,a,n){const o=a.spatial.floors.find(C=>C.id===e.floorId);if(!o)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(o.buildingId,o.id,a.spatial),this.requireSession().scope.allowedZoneIds?.length)throw new Error("403 FORBIDDEN: 当前仅有部分功能区权限。");const s=o.plan?.planVersion??0,l=o.managementBoundary,d=l?.revision??0;if(e.expectedPlanVersion!==s||e.expectedBoundaryRevision!==d)throw new Error("409 CONFLICT: 楼层图纸或管理边界已变更，请刷新后重新核对。");const p=e.boundary;if(p.mode==="whole"&&l?.mode!=="partial")return structuredClone(o);if(p.mode==="partial"&&(!o.plan||!ko(p.vertices)))throw new Error("400 BAD_REQUEST: 先上传楼层图，再沿管理区域绘制至少 3 个不交叉的边界顶点。");const u=p.mode==="partial"?p.areaName.trim():"";if(p.mode==="partial"&&(!u||u.length>80))throw new Error("400 BAD_REQUEST: 管理区域名称应为 1 到 80 个字符。");const m=p.mode==="partial"&&l?.mode==="partial"&&l.vertices.length===p.vertices.length&&l.vertices.every((C,q)=>C.x===p.vertices[q]?.x&&C.y===p.vertices[q]?.y);if(m&&l?.mode==="partial"&&l.areaName===u&&l.planVersion===s)return structuredClone(o);const v=this.latestDeployExtensions(),k=this.orgDevices(v).filter(C=>C.floorId===o.id),g=v.lightMarkers.filter(C=>C.floorId===o.id),A=a.spatial.zones.filter(C=>C.floorId===o.id),b=(l?.mode??"whole")!==p.mode;if(!m&&(b&&(A.length||k.length||g.length)||A.some(C=>!C.outline)))throw new Error("409 CONFLICT: 本层已有功能区或设备。请先核对现有配置并迁移，再调整管理范围。");if(!m&&p.mode==="partial"&&A.some(C=>C.outline&&!El(p.vertices,C.outline.vertices)))throw new Error("409 CONFLICT: 新管理边界会截断已有功能区。请先核对其轮廓。");if(p.mode==="partial"&&(k.some(C=>C.planPoint&&!Wo(p.vertices,C.planPoint))||g.some(C=>!Wo(p.vertices,C))))throw new Error("409 CONFLICT: 新边界会排除已有设备或回路灯点。请先核对点位。");const y=p.mode==="whole"?{mode:"whole",revision:d+1}:{mode:"partial",revision:d+1,areaName:u,planVersion:s,vertices:structuredClone(p.vertices)},c={...o,managementBoundary:y},E={...a.spatial,floors:a.spatial.floors.map(C=>C.id===o.id?c:C)};return this.saveSpatialChange(n,E),this.record("REST","saveFloorManagementBoundary",`PUT /api/v1/floors/${o.id}/management-boundary`,c),this.pushAudit("floor.management_boundary",o.id,"success",p.mode==="whole"?"整层":u),structuredClone(c)}async deleteFloor(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除楼层`);const n=this.findAllDevices().filter(o=>o.floorId===e).length;if(n>0)throw new Error(`400 BAD_REQUEST: 当前楼层已关联 ${n} 台设备，请先清理或解绑后再删除`);this.spatial.floors=this.spatial.floors.filter(o=>o.id!==e),this.spatial.zones=this.spatial.zones.filter(o=>o.floorId!==e),delete this.deployExt.planChangeAlerts[e],delete this.deployExt.floorFttRecords[e],this.persistSpatial(),this.persistDeployExtensions(),this.record("REST","deleteFloor",`DELETE /api/v1/floors/${e}`,{ok:!0}),this.pushAudit("floor.delete",e,"success")}requireZoneScope(e,a,n){this.requireFloorWriteScope(e.buildingId,e.id,a);const o=this.requireSession().scope.allowedZoneIds;if(o?.length&&(!n||!o.includes(n)))throw new Error("403 FORBIDDEN: 功能区不在授权范围内。")}async upsertZone(e){return this.withSpatialOrg((a,n)=>{const{spatial:o}=a,s=o.floors.find(g=>g.id===e.floorId);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");this.requireZoneScope(s,o,e.id);const l=e.id?o.zones.find(g=>g.id===e.id&&g.floorId===s.id):void 0;if(e.id&&!l)throw new Error("404 NOT_FOUND: 该功能区不属于当前楼层或已删除。");const d=l?.revision??0,{drawing:p}=e;if((p||e.expectedRevision!==void 0)&&e.expectedRevision!==d)throw new Error("409 CONFLICT: 功能区已变更，请重新载入楼层。");const u=e.name.trim();if(!u||u.length>80||!["lab","office","corridor","meeting","utility","outdoor"].includes(e.category))throw new Error("400 BAD_REQUEST: 请填写 1 至 80 个字符的功能区名称并选择有效类型。");let m=l?.outline;if(p){if(p.expectedPlanVersion!==s.plan?.planVersion||p.expectedBoundaryRevision!==(s.managementBoundary?.revision??0))throw new Error("409 CONFLICT: 楼层图或管理边界已变更，请重新核对。");const g=Di(s,o.zones,p.vertices,l?.id);if(g)throw new Error(`400 BAD_REQUEST: ${g}`);m={planVersion:p.expectedPlanVersion,vertices:structuredClone(p.vertices)}}if(l&&l.name===u&&l.category===e.category&&(!p||l.outline?.planVersion===m?.planVersion&&l.outline?.vertices.length===p.vertices.length&&l.outline.vertices.every((g,A)=>g.x===p.vertices[A]?.x&&g.y===p.vertices[A]?.y)))return structuredClone(l);const v={id:l?.id??`zone-${crypto.randomUUID()}`,floorId:s.id,name:u,category:e.category,revision:d+1,...m?{outline:m}:{}},k=l?o.zones.map(g=>g.id===l.id?v:g):[...o.zones,v];return this.saveSpatialChange(n,{...o,zones:k,floors:o.floors.map(g=>g.id===s.id?{...g,zoneLayoutRevision:(g.zoneLayoutRevision??0)+1}:g)}),this.record("REST","upsertZone","PUT /api/v1/zones",v),this.pushAudit("zone.upsert",v.id,"success",u),structuredClone(v)})}async deleteZone(e,a){await this.withSpatialOrg((n,o)=>{const{spatial:s}=n,l=s.zones.find(g=>g.id===e),d=s.floors.find(g=>g.id===l?.floorId);if(!l||!d)throw new Error("404 NOT_FOUND: 功能区已删除。");if(this.requireZoneScope(d,s,l.id),a!==void 0&&a!==(l.revision??0))throw new Error("409 CONFLICT: 功能区已变更，请重新确认删除。");const p=this.latestDeployExtensions(),u=n.id===$t?p.seedDevicesOverride??this.devices:[],m=g=>g.floorId===d.id&&g.logicalZoneId===e,v=g=>m(g)?{...g,logicalZoneId:null,version:g.version+1}:g,k=u.some(m)||p.extraDevices.some(m)?{...p,extraDevices:p.extraDevices.map(v),...u.some(m)?{seedDevicesOverride:u.map(v)}:{}}:void 0;this.saveSpatialChange(o,{...s,zones:s.zones.filter(g=>g.id!==e),floors:s.floors.map(g=>g.id===d.id?{...g,zoneLayoutRevision:(g.zoneLayoutRevision??0)+1}:g)},k),this.record("REST","deleteZone",`DELETE /api/v1/zones/${e}`,{ok:!0}),this.pushAudit("zone.delete",e,"success",l.name)})}async copyZonesToFloors(e,a){return this.withSpatialOrg((n,o)=>{const{spatial:s}=n,l=s.floors.find(m=>m.id===e);if(!l)throw new Error("404 NOT_FOUND: 找不到来源楼层。");this.requireZoneScope(l,s);const d=s.zones.filter(m=>m.floorId===l.id),p=[],u=new Set;for(const m of new Set(a)){if(m===l.id)continue;const v=s.floors.find(g=>g.id===m&&g.buildingId===l.buildingId);if(!v)throw new Error("404 NOT_FOUND: 目标楼层不属于当前楼宇。");this.requireZoneScope(v,s);const k=new Set(s.zones.filter(g=>g.floorId===m).map(g=>g.name));for(const g of d){const A=g.name.startsWith(l.name+" ")?g.name.slice(l.name.length).trimStart():g.name,b=`${v.name} ${A}`;k.has(b)||(p.push({id:`zone-${crypto.randomUUID()}`,floorId:m,name:b,category:g.category,revision:1}),k.add(b),u.add(m))}}return p.length&&this.saveSpatialChange(o,{...s,zones:[...s.zones,...p],floors:s.floors.map(m=>u.has(m.id)?{...m,zoneLayoutRevision:(m.zoneLayoutRevision??0)+1}:m)}),this.record("REST","copyZonesToFloors","POST /api/v1/zones/copy",{sourceFloorId:e,added:p.length}),p.length})}async getFloorDevices(e){const a=this.requireSession();if(!e)return[];if(!a.scope.allowedFloorIds.includes(e)){const o={code:"FORBIDDEN",status:403,message:`当前角色「${a.roleLabel}」无权访问目标楼层`};throw this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,o),this.pushAudit("floor.read",e,"denied",o.message),new Error(`403 FORBIDDEN: ${o.message}`)}let n=structuredClone(this.findAllDevices().filter(o=>o.floorId===e));return a.scope.allowedZoneIds?.length&&(n=n.filter(o=>o.logicalZoneId&&a.scope.allowedZoneIds.includes(o.logicalZoneId))),this.record("REST","getFloorDevices",`GET /api/v1/floors/${e}/devices`,{count:n.length}),n}async dispatchControlBatch(e){const a=this.requireSession();if(!a.scope.canControlDevices||!a.scope.allowedFloorIds.includes(e.floorId))throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权下发控制指令`);const n=`batch-e7f-${Date.now().toString(36)}`,o={batchId:n,floorId:e.floorId,createdBy:a.userId,createdAt:new Date().toISOString(),receipts:e.targets.map(s=>({deviceId:s.deviceId,command:s.command,targetValue:s.targetValue,status:"queued"}))};return this.batches.set(n,o),this.record("REST","dispatchControlBatch","POST /api/v1/control/batches",o,e),this.pushAudit("control.dispatch",n,"success",`下发 ${e.targets.length} 台设备`),o.receipts.forEach((s,l)=>{const d=this.devices.find(p=>p.id===s.deviceId);setTimeout(()=>{s.status="dispatched",s.dispatchedAt=new Date().toISOString(),this.emit({type:"control.receipt.updated",batchId:n,deviceId:s.deviceId,status:"dispatched",at:s.dispatchedAt})},280+l*120),setTimeout(()=>{const p=new Date().toISOString();!d||d.connectivity==="offline"?(s.status="timeout",s.errorCode="GATEWAY_READBACK_TIMEOUT",s.errorMessage="设备离线，网关未收到回读确认",s.verifiedAt=p):(s.status="verified_success",s.observedValue=s.targetValue,s.verifiedAt=p,this.applyObservedTelemetry(d,s.command,s.targetValue,p)),this.emit({type:"control.receipt.updated",batchId:n,deviceId:s.deviceId,status:s.status,observedValue:s.observedValue,at:p})},900+l*220)}),structuredClone(o)}applyObservedTelemetry(e,a,n,o){a==="lighting.dimming"&&e.telemetry.dimming?(e.telemetry.dimming={...e.telemetry.dimming,value:n,collectedAt:o,stale:!1},e.telemetry.power&&(e.telemetry.power={...e.telemetry.power,value:Number(n)>0,collectedAt:o,stale:!1})):(a==="lighting.power"||a==="hvac.power")&&e.telemetry.power?e.telemetry.power={...e.telemetry.power,value:n,collectedAt:o,stale:!1}:a==="hvac.setpoint"&&e.telemetry.setpoint&&(e.telemetry.setpoint={...e.telemetry.setpoint,value:n,collectedAt:o,stale:!1}),this.emit({type:"telemetry.updated",floorId:e.floorId,deviceId:e.id,collectedAt:o,values:{[a]:n}})}async getControlBatch(e){this.requireSession();const a=this.batches.get(e);if(!a)throw new Error(`404 NOT_FOUND: 批次 ${e} 不存在`);return structuredClone(a)}async listAlarms(e){const a=this.requireSession();return this.activeOrgId!==$t?[]:!a.scope.allowedFloorIds.includes(e)||e!==de.floorId?[]:structuredClone(this.alarms)}async acknowledgeAlarm(e,a){const n=this.requireSession();if(!n.scope.canManageAlarms){const s=`角色「${n.roleLabel}」仅可查看告警，无权确认`;throw this.pushAudit("alarm.acknowledge",e,"denied",s),new Error(`403 FORBIDDEN: ${s}`)}const o=this.alarms.find(s=>s.id===e);if(!o)throw new Error(`404 NOT_FOUND: 告警 ${e} 不存在`);return o.status="acknowledged",o.acknowledgedAt=new Date().toISOString(),o.acknowledgedBy=n.displayName,this.record("REST","acknowledgeAlarm",`POST /api/v1/alarms/${e}/acknowledge`,o,{note:a}),this.pushAudit("alarm.acknowledge",e,"success",a),this.emit({type:"alarm.changed",floorId:o.floorId,alarmId:e,status:"acknowledged",at:o.acknowledgedAt}),structuredClone(o)}async listWorkOrders(e){const a=this.requireSession();return this.activeOrgId!==$t?[]:!a.scope.allowedFloorIds.includes(e)||e!==de.floorId?[]:structuredClone(this.workOrders)}async createWorkOrder(e){const a=this.requireSession();if(!a.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建工单`);const n=new Date().toISOString(),o={id:`wo-e7f-${Date.now().toString(36)}`,projectId:de.projectId,buildingId:de.buildingId,floorId:e.floorId,deviceId:e.deviceId??null,alarmId:e.alarmId??null,title:e.title,description:e.description,status:"open",assigneeId:null,createdAt:n,updatedAt:n};if(this.workOrders.unshift(o),e.alarmId){const s=this.alarms.find(l=>l.id===e.alarmId);s&&(s.workOrderId=o.id)}return this.record("REST","createWorkOrder","POST /api/v1/work-orders",o,e),this.pushAudit("work_order.create",o.id,"success",o.title),structuredClone(o)}async updateWorkOrderStatus(e,a){const n=this.requireSession();if(!n.scope.canManageAlarms)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权流转工单`);const o=this.workOrders.find(s=>s.id===e);if(!o)throw new Error(`404 NOT_FOUND: 工单 ${e} 不存在`);return o.status=a,o.updatedAt=new Date().toISOString(),this.record("REST","updateWorkOrderStatus",`PATCH /api/v1/work-orders/${e}`,o,{status:a}),this.pushAudit("work_order.update",e,"success",`状态更新为 ${a}`),structuredClone(o)}editFloorDevice(e,a,n){return this.withSpatialOrg((o,s)=>{const l=this.latestDeployExtensions(),d=o.id===$t?l.seedDevicesOverride??this.devices:[],p=d.find(A=>A.id===e)??l.extraDevices.find(A=>A.id===e),u=o.spatial.floors.find(A=>A.id===p?.floorId&&A.buildingId===p.buildingId);if(!p||!u)throw new Error("404 NOT_FOUND: 找不到设备或其所属楼层。");if(this.requireZoneScope(u,o.spatial,p.logicalZoneId??void 0),a!==void 0&&p.version!==a)throw new Error(`409 CONFLICT: 设备版本已变更为 v${p.version}，请刷新后重试。`);const m=structuredClone(l),v=n(p,u,m,o.spatial);if(v===p)return structuredClone(p);const k={...v,version:p.version+1},g=A=>A.id===e?k:A;return d.includes(p)?m.seedDevicesOverride=d.map(g):m.extraDevices=m.extraDevices.map(g),this.saveSpatialChange(s,o.spatial,m),structuredClone(k)})}async updateDevicePlanPoint(e){const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(n,o,s)=>{if(n.floorId!==e.floorId)throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");if(!o.plan||o.plan.planVersion!==e.planVersion)throw new Error("409 CONFLICT: 楼层图纸版本已变更，请刷新后重试。");if(!Os(e))throw new Error("400 BAD_REQUEST: 坐标须在楼层图内。");const l=Number(e.x.toFixed(4)),d=Number(e.y.toFixed(4));this.requireManagedFloorPoint(o,{x:l,y:d});const p=n.planPoint;return p?.floorId===o.id&&p.planVersion===e.planVersion&&Math.abs(p.x-l)<1e-4&&Math.abs(p.y-d)<1e-4?n:(s.layoutRevisionByFloor[o.id]=(s.layoutRevisionByFloor[o.id]??1)+1,{...n,planPoint:{floorId:o.id,planVersion:e.planVersion,x:l,y:d}})});return a.version!==e.expectedVersion&&(this.record("REST","updateDevicePlanPoint",`PATCH /api/v1/devices/${e.deviceId}/plan-point`,a,e),this.pushAudit("device.plan_point",e.deviceId,"success",`坐标更新 (${a.planPoint.x}, ${a.planPoint.y})`)),a}async updateDeviceHardwareBinding(e){if(e.modbusUnitId!==void 0&&(!e.protocol.startsWith("modbus_")||!Number.isInteger(e.modbusUnitId)||e.modbusUnitId<(e.protocol==="modbus_rtu"?1:0)||e.modbusUnitId>(e.protocol==="modbus_rtu"?247:255)))throw new Error("400 BAD_REQUEST: Modbus 单元地址超出协议范围");const a=await this.editFloorDevice(e.deviceId,e.expectedVersion,(n,o,s)=>{const l=new Date().toISOString();return this.invalidateFloorVerification(o.id,!0,s),{...n,physicalInstalled:e.physicalInstalled,physicalVerifiedAt:e.physicalInstalled?l:null,hardwareBinding:{gatewayId:e.gatewayId,protocol:e.protocol,networkAddress:e.networkAddress,portOrChannel:e.portOrChannel,...e.modbusUnitId!==void 0?{modbusUnitId:e.modbusUnitId}:{},boundAt:l,boundBy:this.requireSession().displayName},connectivity:n.connectivity==="unknown"?"online":n.connectivity}});return this.record("REST","updateDeviceHardwareBinding",`PUT /api/v1/devices/${e.deviceId}/hardware-binding`,a,e),this.pushAudit("device.hardware_binding",e.deviceId,"success",`${e.protocol} ${e.networkAddress}`),a}deploymentDiagnostics=new Map;async diagnosticTargets(e){const a=this.requireSession();if(!a.scope.canEditDeployment||!a.scope.allowedProjectIds.includes(e.projectId))throw new Error("403 FORBIDDEN: 无权诊断此项目");if(e.kind==="connection_probe"){const p=(await this.listConnections(e.projectId)).find(u=>u.id===e.objectId&&(u.floorId||void 0)===e.floorId);if(!p)throw new Error("通道不在当前范围");return[{id:p.id,online:p.status==="connected"}]}const n=this.spatial.floors.find(p=>p.id===e.floorId),o=this.spatial.buildings.find(p=>p.id===n?.buildingId&&p.projectId===e.projectId);if(!n||!o||!a.scope.allowedFloorIds.includes(n.id)||!a.scope.allowedBuildingIds.includes(o.id))throw new Error("403 FORBIDDEN: 楼层超出当前授权范围");const s=await this.getFloorDevices(n.id),l=[...new Set(e.deviceIds)].sort(),d=e.kind==="group_test"?(await this.listDeviceGroups(n.id)).find(p=>p.id===e.objectId)?.deviceIds.filter(p=>s.some(u=>u.id===p&&u.category!=="gateway")):e.kind==="floor_test"?e.objectId===n.id?s.map(p=>p.id):void 0:[e.objectId];if(!l.length||!d||JSON.stringify(l)!==JSON.stringify([...new Set(d)].sort()))throw new Error("诊断范围已变化，请重新选择");return l.map(p=>{const u=s.find(m=>m.id===p);if(!u)throw new Error("诊断对象不在当前范围");return{id:p,online:u.connectivity==="online"&&!!u.hardwareBinding}})}async runDeploymentDiagnostic(e){const a=this.requireSession(),n=[this.activeOrgId,a.userId,e.requestId].join("/"),o=await this.diagnosticTargets(e),s=this.deploymentDiagnostics.get(n);if(s){if(s.request.objectId!==e.objectId||s.request.kind!==e.kind||s.request.projectId!==e.projectId||s.request.floorId!==e.floorId||JSON.stringify([...s.request.deviceIds].sort())!==JSON.stringify([...e.deviceIds].sort()))throw new Error("请求编号已由其他诊断使用");return structuredClone(s.receipt)}const l={requestId:e.requestId,kind:e.kind,objectId:e.objectId,mode:"demo",results:o.map(d=>({targetId:d.id,status:d.online?"confirmed":"failed",recordedAt:new Date().toISOString(),message:d.online?"演示模拟回读":"演示对象未连通或未绑定"}))};return this.deploymentDiagnostics.set(n,{request:structuredClone(e),signature:e.floorId?this.getFloorConfigSignature(e.floorId):void 0,receipt:l}),structuredClone(l)}async getDeploymentDiagnostic(e){const a=this.deploymentDiagnostics.get([this.activeOrgId,this.requireSession().userId,e].join("/"));if(!a)throw new Error("没有此诊断记录");return await this.diagnosticTargets(a.request),structuredClone(a.receipt)}async listConnections(e){const{scope:a}=this.requireSession(),n=this.deployExt.connectionsOverride??(this.activeOrgId===$t?this.connections:[]);return structuredClone(n.filter(o=>(!e||o.projectId===e)&&a.allowedProjectIds.includes(o.projectId)&&(!o.buildingId||a.allowedBuildingIds.includes(o.buildingId))&&(!o.floorId||a.allowedFloorIds.includes(o.floorId))))}async listDeliveryBatches(e){const a=this.requireSession(),n=new Set(a.scope.allowedFloorIds);if(e&&!n.has(e))return[];const o=this.deliveryBatches.filter(s=>(!e||s.floorId===e)&&n.has(s.floorId)&&a.scope.allowedProjectIds.includes(s.projectId));return structuredClone(o)}withDeliveryState(e){return this.withSpatialOrg(a=>(this.spatial=structuredClone(a.spatial),this.deployExt=this.latestDeployExtensions(),this.deployExt.deliveryBatchesOverride&&(this.deliveryBatches=structuredClone(this.deployExt.deliveryBatchesOverride)),this.deployExt.seedDevicesOverride&&(this.devices=structuredClone(this.deployExt.seedDevicesOverride)),e()))}async freezeDeliveryBatch(e,a,n){return this.withDeliveryState(()=>this.freezeCurrentFloor(e,a,n))}freezeCurrentFloor(e,a,n){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权冻结交付批次`);const s=this.spatial.floors.find(K=>K.id===e),l=s?this.spatial.buildings.find(K=>K.id===s.buildingId):void 0,d=this.findAllDevices().filter(K=>K.floorId===e);if(d.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，无法生成正式交付冻结快照。");const p=d.filter(K=>K.physicalInstalled&&K.hardwareBinding).length,u=d.filter(K=>!!K.planPoint).length,m=d.filter(K=>K.connectivity==="online").length,v=this.deployExt.planChangeAlerts[e],k=this.deployExt.edgeSyncByFloor[e]??{dirty:!1,lastSyncedAt:null},g=this.getFloorConfigSignature(e);if(n&&n!==g)throw new Error("409 CONFLICT: 待冻结的配置版本已变化");if(!l)throw new Error("楼层不属于当前项目");if(this.requireFloorWriteScope(l.id,e),this.deployExt.deferredFloorIds.includes(e))throw new Error("本期暂缓楼层无法冻结");const A=this.getFloorElectricalSignature(e),b=this.deployExt.floorFttRecords[e],y=b&&!k.dirty&&b.diagnosticReceipt?.kind==="floor_test"&&b.diagnosticReceipt.objectId===e&&b.electricalSignature===A&&k.lastSyncedAt&&d.every(K=>b.diagnosticReceipt?.results.some(se=>se.targetId===K.id&&se.status==="confirmed"))?b:null,c=[];if(s?.plan||c.push("缺少平面底图"),la(s)&&c.push("管理边界待复核"),s&&this.spatial.zones.some(K=>K.floorId===s.id&&Wa(K,s))&&c.push("功能区轮廓待复核"),u<d.length&&c.push(`尚有 ${d.length-u} 台设备未标记`),p<d.length&&c.push(`尚有 ${d.length-p} 台设备未完成硬件绑定与物理复核`),m<d.length&&c.push(`尚有 ${d.length-m} 台设备未在线入网`),k.dirty&&c.push("存在待同步边缘配置"),v&&c.push("更换底图后尚未复核点位"),y||c.push("配置变更或同步后尚未重新通过全层自检（FTT）"),c.length>0)throw new Error(`400 BAD_REQUEST: 尚未满足正式冻结门槛（${c.join("；")}），可先保存为「阶段留档」。`);if(!n)throw new Error("409 CONFLICT: 缺少待冻结楼层的期望版本");const E=this.deliveryBatches.find(K=>{if(K.floorId!==e||K.status==="draft")return!1;const se=this.deployExt.deliverySnapshotMeta[K.id];return se&&se.snapshotSource!=="legacy_missing"&&se.configSignature===g&&(K.status==="delivered"||is(se.devices,K.deviceCount,"demo"))});if(E)throw E.status==="delivered"?new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已完成签收交付（${E.versionTag}），无新增变更无需重复冻结，可在下方记录中「查看交付」。`):new Error(`400 BAD_REQUEST: 当前配置与图纸点位基线已正式冻结为「${E.versionTag}」，无新增变更无需重复冻结；如需移交请对既有基线执行「去签收」。`);const C=`${l?.name??"FL"}-${s?.name??e.slice(-4)}`.replace(/\s+/g,""),q=this.deliveryBatches.filter(K=>K.floorId===e).map(K=>{const se=K.versionTag.match(/-v1\.(\d+)$/);return se?Number(se[1]):-1}).filter(K=>K>=0),O=q.length>0?Math.max(...q)+1:0,N={id:`dlv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:l?.projectId??this.spatial.projects[0]?.id??de.projectId,floorId:e,versionTag:`${C}-v1.${O}`,deviceCount:d.length,verifiedCount:p,status:"frozen",frozenAt:new Date().toISOString(),frozenBy:o.displayName,note:a||"全层自检通过，正式交付冻结"};return this.deliveryBatches.unshift(N),this.deployExt.deliverySnapshotMeta[N.id]=this.buildSnapshotMetaForFloor(N.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.record("REST","freezeDeliveryBatch",`POST /api/v1/floors/${e}/deliveries/freeze`,N,{note:a}),this.pushAudit("delivery.freeze",N.id,"success",`${p}/${d.length} 正式冻结`),structuredClone(N)}async saveDeliveryStageSnapshot(e,a){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权生成阶段留档`);const o=this.spatial.floors.find(v=>v.id===e),s=o?this.spatial.buildings.find(v=>v.id===o.buildingId):void 0,l=this.findAllDevices().filter(v=>v.floorId===e);if(!s)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(s.id,e),l.length===0)throw new Error("400 BAD_REQUEST: 本层尚无已登记设备，请先添加并配置设备后再留档。");const d=l.filter(v=>v.physicalInstalled&&v.hardwareBinding).length,p=`${s?.name??"FL"}-${o?.name??e.slice(-4)}`.replace(/\s+/g,""),u=this.deliveryBatches.filter(v=>v.floorId===e&&v.status==="draft").length+1,m={id:`stg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,projectId:s?.projectId??this.spatial.projects[0]?.id??de.projectId,floorId:e,versionTag:`${p}-stage-${u}`,deviceCount:l.length,verifiedCount:d,status:"draft",frozenAt:new Date().toISOString(),frozenBy:n.displayName,note:a||"阶段性施工留档（待补齐剩余门控项后正式冻结）"};return this.deliveryBatches.unshift(m),this.deployExt.deliverySnapshotMeta[m.id]=this.buildSnapshotMetaForFloor(m.id,e),this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.stage_snapshot",m.id,"success",`${d}/${l.length} 阶段留档`),structuredClone(m)}async signOffDeliveryBatch(e,a,n,o){return this.withDeliveryState(()=>this.signCurrentBatch(e,a,n,o))}signCurrentBatch(e,a,n,o){const s=this.requireSession();if(!s.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」未获接收方签收授权`);const l=this.deliveryBatches.find(A=>A.id===e);if(!l)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!s.scope.allowedProjectIds.includes(l.projectId)||!s.scope.allowedFloorIds.includes(l.floorId))throw new Error("403 FORBIDDEN: 无权签收此范围");if(this.deployExt.deferredFloorIds.includes(l.floorId))throw new Error("本期暂缓楼层无法签收");if(l.status!=="frozen")throw new Error(l.status==="delivered"?"400 BAD_REQUEST: 该基线已完成签收交付。":"400 BAD_REQUEST: 阶段留档（草稿）不可直接签收，请先满足门控并生成正式冻结基线。");const d=a.trim();if(!d)throw new Error("400 BAD_REQUEST: 请填写接收方签收人姓名与部门后再确认签收。");const p=this.deployExt.deliverySnapshotMeta[l.id];if(!p||p.snapshotSource==="legacy_missing"||p.devices.length===0)throw new Error("400 BAD_REQUEST: 该历史基线缺失冻结时刻的原始逐设备证据，禁止直接签收；请完成现场复核与全层自检后重新冻结新版再签收。");if(!p.fttPassedAt||!is(p.devices,l.deviceCount,"demo")||l.verifiedCount!==l.deviceCount)throw new Error(`400 BAD_REQUEST: 该基线核验不完整（${l.verifiedCount}/${l.deviceCount}），禁止正式签收交付；请补齐剩余设备核验后重新冻结。`);const u=this.getFloorConfigSignature(l.floorId);if(this.deliveryBatches.some(A=>A.floorId===l.floorId&&A.id!==l.id&&A.status!=="draft"&&A.frozenAt>l.frozenAt)||!!this.deployExt.planChangeAlerts[l.floorId]||!!this.deployExt.edgeSyncByFloor[l.floorId]?.dirty||p.configSignature!==u||!!(o&&o!==u))throw new Error("400 BAD_REQUEST: 该冻结基线已过期（现场配置、图纸或点位已发生变更），禁止签收旧版本，请完成新版核验与冻结后再签收。");if(!o)throw new Error("409 CONFLICT: 缺少待签收记录的期望版本");const k=new Date().toISOString();l.status="delivered";const g=p;return g.signedOffBy=d,g.signedOffAccountId=s.userId,g.signedOffAccountName=s.displayName,g.signedOffAt=k,g.signOffNote=n?.trim()||"现场验收通过，正式签收移交运维",this.deployExt.deliverySnapshotMeta[l.id]=g,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.sign_off",l.id,"success",`签收人：${d}`),structuredClone(l)}async rejectDeliveryBatch(e,a,n){const o=this.requireSession();if(!o.scope.canReceiveDelivery)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权退回整改`);const s=this.deliveryBatches.find(u=>u.id===e);if(!s)throw new Error(`404 NOT_FOUND: 交付记录 ${e} 不存在`);if(!o.scope.allowedFloorIds.includes(s.floorId)||!o.scope.allowedProjectIds.includes(s.projectId))throw new Error("403 FORBIDDEN: 记录超出当前授权范围");if(s.status!=="frozen")throw new Error("400 BAD_REQUEST: 仅处于「已冻结（待签收）」状态的基线支持退回整改。");const l=this.deployExt.deliverySnapshotMeta[s.id];if(!l||l.snapshotSource==="legacy_missing")throw new Error("400 BAD_REQUEST: 历史缺证基线仅支持只读查阅，请重新核验后冻结新版。");if(n&&l.configSignature!==n)throw new Error("409 CONFLICT: 冻结版本已变化");const d=a.trim();if(!d)throw new Error("400 BAD_REQUEST: 请填写具体退回整改原因后再提交。");const p=new Date().toISOString();return s.status="draft",s.note=`退回整改：${d}`,l.rejectedBy=o.displayName,l.rejectedAt=p,l.rejectReason=d,this.deployExt.deliveryBatchesOverride=structuredClone(this.deliveryBatches),this.persistDeployExtensions(),this.pushAudit("delivery.reject",s.id,"success",d),structuredClone(s)}async getDeliverySnapshotMeta(e){const a=this.requireSession(),n=this.deliveryBatches.find(d=>d.id===e);if(!n||!a.scope.allowedFloorIds.includes(n.floorId)||!a.scope.allowedProjectIds.includes(n.projectId))return null;const o=d=>{const p=a.scope.allowedZoneIds;if(!p||p.length===0)return d;const u=new Set(this.spatial.zones.filter(m=>p.includes(m.id)).map(m=>m.name));return{...d,devices:d.devices.filter(m=>m.zoneId?p.includes(m.zoneId):u.has(m.zoneLabel))}},s=this.deployExt.deliverySnapshotMeta[e];if(s)return o(structuredClone(s));const l=this.spatial.floors.find(d=>d.id===n.floorId);return{batchId:n.id,floorId:n.floorId,floorName:l?.name??n.floorId,planVersion:l?.plan?.planVersion??0,edgeSyncVersion:this.deployExt.edgeSyncByFloor[n.floorId]?.version??1,configSignature:"legacy-seed",fttPassedAt:null,snapshotSource:"legacy_missing",devices:[]}}async listDeliverySnapshotMeta(e){const a=this.requireSession(),n=new Set(a.scope.allowedFloorIds),o=this.activeOrgId===$t,s=new Set(this.spatial.floors.filter(d=>d.buildingId===e&&(!o||n.has(d.id))).map(d=>d.id)),l={};for(const d of this.deliveryBatches){if(!s.has(d.floorId))continue;const p=await this.getDeliverySnapshotMeta(d.id);p&&(l[d.id]=p)}return l}async getFloorCurrentSignature(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看楼层版本");return this.getFloorConfigSignature(e)}async listDeferredFloorIds(e){this.requireSession();const a=new Set(this.spatial.floors.filter(n=>n.buildingId===e).map(n=>n.id));return this.deployExt.deferredFloorIds.filter(n=>a.has(n))}async toggleFloorDeferred(e,a){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权调整本期验收范围`);const o=this.spatial.floors.find(d=>d.id===e);if(!o)throw new Error("目标楼层不存在");this.requireFloorWriteScope(o.buildingId,e);const s=new Set(this.deployExt.deferredFloorIds);s.has(e)!==a&&(this.deployExt.layoutRevisionByFloor[e]=(this.deployExt.layoutRevisionByFloor[e]??1)+1),a?s.add(e):s.delete(e),this.deployExt.deferredFloorIds=Array.from(s),this.persistDeployExtensions();const l=this.spatial.floors.find(d=>d.id===e);return l?this.listDeferredFloorIds(l.buildingId):this.deployExt.deferredFloorIds}async createDeploymentDevice(e){return this.withSpatialOrg((a,n)=>{const o=a.spatial.floors.find(p=>p.id===e.floorId&&p.buildingId===e.buildingId);if(!o||!a.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId))throw new Error("404 NOT_FOUND: 目标楼层不属于该项目或楼宇。");this.requireDeviceZone(o,a.spatial,e.logicalZoneId);const s=structuredClone(this.latestDeployExtensions()),l=`dev-custom-${crypto.randomUUID()}`,d={id:l,name:e.name.trim(),category:e.category,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId,logicalZoneId:e.logicalZoneId,planPoint:null,physicalInstalled:!1,physicalVerifiedAt:null,hardwareBinding:null,connectivity:"unknown",version:1,telemetry:{}};return s.extraDevices.push(d),e.category!=="hvac"&&e.category!=="meter"&&(s.meshRoles[l]={proxy:!!e.defaultProxy,relay:!!e.defaultRelay,meshUuid:Ns(e.floorId)}),this.invalidateFloorVerification(e.floorId,!0,s),this.saveSpatialChange(n,a.spatial,s),this.pushAudit("device.create",l,"success",d.name),structuredClone(d)})}requireDeviceZone(e,a,n){if(this.requireZoneScope(e,a,n??void 0),n&&!a.zones.some(o=>o.floorId===e.id&&o.id===n))throw new Error("404 NOT_FOUND: 所选功能区不属于该设备所在楼层。")}async updateDeploymentDevice(e,a){const n=await this.editFloorDevice(e,void 0,(o,s,l,d)=>(a.logicalZoneId!==void 0&&this.requireDeviceZone(s,d,a.logicalZoneId),this.invalidateFloorVerification(s.id,!0,l),{...o,name:a.name?.trim()||o.name,logicalZoneId:a.logicalZoneId===void 0?o.logicalZoneId:a.logicalZoneId}));return this.pushAudit("device.update",e,"success",n.name),n}async deleteDeploymentDevice(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备`);const n=this.findAllDevices().find(o=>o.id===e);if(!n)throw new Error(`404 NOT_FOUND: 设备 ${e} 不存在`);this.devices=this.devices.filter(o=>o.id!==e),this.deployExt.extraDevices=this.deployExt.extraDevices.filter(o=>o.id!==e),this.activeOrgId===$t&&(this.deployExt.seedDevicesOverride=structuredClone(this.devices)),this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(o=>o.deviceId!==e),this.deployExt.groups=this.deployExt.groups.map(o=>({...o,deviceIds:o.deviceIds.filter(s=>s!==e)})),delete this.deployExt.meshRoles[e],delete this.deployExt.deviceParams[e],this.invalidateFloorVerification(n.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device.delete",e,"success",n.name)}async listLightMarkers(e){return this.requireSession(),structuredClone(this.deployExt.lightMarkers.filter(a=>a.floorId===e))}async addLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权编辑回路灯点`);const n=this.spatial.floors.find(s=>s.id===e.floorId);if(!n)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(n.buildingId,n.id),!this.findAllDevices().some(s=>s.id===e.deviceId&&s.floorId===n.id))throw new Error("400 BAD_REQUEST: 设备与目标楼层不一致。");this.requireManagedFloorPoint(n,e);const o={...e,id:`lm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`};return this.deployExt.lightMarkers.push(o),this.deployExt.layoutRevisionByFloor[e.floorId]=(this.deployExt.layoutRevisionByFloor[e.floorId]??1)+1,this.persistDeployExtensions(),structuredClone(o)}async deleteLightMarker(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除回路灯点`);const n=this.deployExt.lightMarkers.find(o=>o.id===e);this.deployExt.lightMarkers=this.deployExt.lightMarkers.filter(o=>o.id!==e),n&&(this.deployExt.layoutRevisionByFloor[n.floorId]=(this.deployExt.layoutRevisionByFloor[n.floorId]??1)+1),this.persistDeployExtensions()}async listMeshRoles(e){this.requireSession();const a=new Set(this.findAllDevices().filter(o=>o.floorId===e).map(o=>o.id)),n={};for(const[o,s]of Object.entries(this.deployExt.meshRoles))a.has(o)&&(n[o]={...s});return n}async updateMeshRole(e,a,n){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权修改蓝牙 Mesh 节点角色`);const l={...this.deployExt.meshRoles[e]??{proxy:!1,relay:!1,meshUuid:Ns(a)},...n};return this.deployExt.meshRoles[e]=l,this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...l}}async getEdgeSyncState(e){return this.requireSession(),{...this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null}}}async syncEdgeGateway(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权执行边缘同步`);if(!this.findAllDevices().filter(d=>d.floorId===e).some(d=>d.category==="gateway"&&d.connectivity==="online"&&!!d.hardwareBinding))throw new Error("400 BAD_REQUEST: 本层尚无已绑定且在线的边缘网关 / 蓝牙适配器，请先完成网关硬件绑定后再执行同步。");const s=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1};if(!s.dirty){const d={version:s.version,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=d,this.persistDeployExtensions(),this.pushAudit("edge.sync_verify",e,"success",`边缘基线 v${d.version} 无变更校验通过`),{...d}}const l={version:s.version+1,dirty:!1,lastSyncedAt:new Date().toISOString()};return this.deployExt.edgeSyncByFloor[e]=l,delete this.deployExt.floorFttRecords[e],this.persistDeployExtensions(),this.pushAudit("edge.sync",e,"success",`边缘基线同步至 v${l.version}`),{...l}}async getDeviceParams(e){return this.requireSession(),{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15,...this.deployExt.deviceParams[e]??{}}}async saveDeviceParams(e,a,n){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权下发设备参数`);const s=(await this.getFloorDevices(a)).find(l=>l.id===e);if(!s)throw new Error("403 FORBIDDEN: 设备不在当前授权楼层");return this.requireFloorWriteScope(s.buildingId,a),this.deployExt.deviceParams[e]={...n},this.invalidateFloorVerification(a,!0),this.persistDeployExtensions(),{...n}}async listDeviceGroups(e){const{scope:a}=this.requireSession();if(!a.allowedFloorIds.includes(e))return[];const n=new Set((await this.getFloorDevices(e)).map(o=>o.id));return structuredClone(this.deployExt.groups.filter(o=>o.floorId===e).map(o=>({...o,deviceIds:o.deviceIds.filter(s=>n.has(s))})))}async upsertDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护设备分组`);const n=e.id?this.deployExt.groups.find(d=>d.id===e.id):void 0,o=this.spatial.floors.find(d=>d.id===e.floorId);if(!o||e.id&&(!n||n.floorId!==o.id))throw new Error("无权修改本层以外的分组");this.requireFloorWriteScope(o.buildingId,o.id);const s=new Set((await this.getFloorDevices(o.id)).map(d=>d.id));if(e.deviceIds.some(d=>!s.has(d)))throw new Error("分组成员不属于当前楼层或授权范围");let l;return n?(n.name=e.name.trim()||n.name,n.track=e.track,n.groupType=e.groupType,n.includesAdapter=e.includesAdapter,n.deviceIds=[...e.deviceIds],l=n):(l={...e,id:`grp-${Date.now().toString(36)}`,name:e.name.trim(),deviceIds:[...e.deviceIds]},this.deployExt.groups.unshift(l)),l.track==="mesh_auto"&&this.invalidateFloorVerification(l.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.upsert",l.id,"success",l.name),structuredClone(l)}async deleteDeviceGroup(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除设备分组`);const n=this.deployExt.groups.find(s=>s.id===e),o=this.spatial.floors.find(s=>s.id===n?.floorId);if(!o)throw new Error("分组不存在");this.requireFloorWriteScope(o.buildingId,o.id),this.deployExt.groups=this.deployExt.groups.filter(s=>s.id!==e),n?.track==="mesh_auto"&&this.invalidateFloorVerification(n.floorId,!0),this.persistDeployExtensions(),this.pushAudit("device_group.delete",e,"success")}async listFloorDocs(e){if(!this.requireSession().scope.allowedFloorIds.includes(e))throw new Error("403 FORBIDDEN: 无权查看此楼层资料");return structuredClone(this.deployExt.docs.filter(a=>a.floorId===e))}async attachFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权关联工程资料`);const n=this.spatial.floors.find(s=>s.id===e.floorId);if(!n)throw new Error("目标楼层不存在");if(this.requireFloorWriteScope(n.buildingId,n.id),e.planVersion!==void 0&&e.planVersion!==n.plan?.planVersion)throw new Error("底图版本已变化，请刷新后重新关联");const o={...e,planVersion:n.plan?.planVersion,id:`doc-${Date.now().toString(36)}`};return this.deployExt.docs.unshift(o),this.persistDeployExtensions(),structuredClone(o)}async updateFloorDocCategory(e,a){const n=this.requireSession();if(!n.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${n.roleLabel}」无权修改工程资料分类`);const o=this.deployExt.docs.find(l=>l.id===e);if(!o)throw new Error(`404 NOT_FOUND: 工程资料 ${e} 不存在`);const s=this.spatial.floors.find(l=>l.id===o.floorId);if(!s)throw new Error("目标楼层不存在");return this.requireFloorWriteScope(s.buildingId,s.id),o.category=a.trim()||o.category,this.persistDeployExtensions(),structuredClone(o)}async deleteFloorDoc(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除工程资料`);const n=this.deployExt.docs.find(s=>s.id===e),o=this.spatial.floors.find(s=>s.id===n?.floorId);if(!o)throw new Error("目标楼层资料不存在");this.requireFloorWriteScope(o.buildingId,o.id),this.deployExt.docs=this.deployExt.docs.filter(s=>s.id!==e),this.persistDeployExtensions()}async upsertConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权维护系统接入通道`);const n=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===$t?structuredClone(this.connections):[],o=e.endpoint.trim(),s=n.find(p=>p.endpoint===o&&p.id!==e.id&&p.projectId===e.projectId);if(s)throw new Error(`端口冲突警告：局域网端点「${o}」已被通道「${s.name}」占用，请更换端口后重试。`);if(!a.scope.allowedProjectIds.includes(e.projectId)||e.buildingId&&!this.spatial.buildings.some(p=>p.id===e.buildingId&&p.projectId===e.projectId&&a.scope.allowedBuildingIds.includes(p.id))||e.floorId&&!this.spatial.floors.some(p=>p.id===e.floorId&&p.buildingId===e.buildingId&&a.scope.allowedFloorIds.includes(p.id)))throw new Error("403 FORBIDDEN: 接入通道超出授权范围");let l;const d=e.id?n.find(p=>p.id===e.id):void 0;if(e.id&&(!d||d.projectId!==e.projectId||!(await this.listConnections(e.projectId)).some(p=>p.id===e.id)))throw new Error("403 FORBIDDEN: 无权修改此通道");if(d){const p=d.endpoint!==o||d.protocol!==e.protocol||d.floorId!==(e.floorId??"")||d.buildingId!==e.buildingId;d.name=e.name.trim()||d.name,d.protocol=e.protocol,d.endpoint=o,d.buildingId=e.buildingId,d.floorId=e.floorId??"",p&&(d.status="pending",d.lastHeartbeatAt=null,d.gatewayId=null,d.pointMappings=[],d.collectedPoints=0,d.calculatedPoints=0),l=d}else l={id:`conn-${Date.now().toString(36)}`,projectId:e.projectId,buildingId:e.buildingId,floorId:e.floorId??"",name:e.name.trim(),protocol:e.protocol,endpoint:o,status:"pending",collectedPoints:0,calculatedPoints:0,lastHeartbeatAt:null},n.unshift(l);return this.deployExt.connectionsOverride=n,this.connections=structuredClone(n),this.persistDeployExtensions(),this.pushAudit("connection.upsert",l.id,"success",`${l.name} (${l.endpoint})`),structuredClone(l)}async deleteConnection(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权删除系统接入通道`);const n=this.deployExt.connectionsOverride?[...this.deployExt.connectionsOverride]:this.activeOrgId===$t?structuredClone(this.connections):[];if(!(await this.listConnections("")).some(s=>s.id===e))throw new Error("403 FORBIDDEN: 无权删除此通道");const o=n.filter(s=>s.id!==e);this.deployExt.connectionsOverride=o,this.connections=structuredClone(o),this.persistDeployExtensions(),this.pushAudit("connection.delete",e,"success")}async restartEdgeService(e){const a=this.requireSession();if(!a.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权重启边缘服务`);if(!a.scope.allowedProjectIds.includes(e))throw new Error("403 FORBIDDEN: 无权重启此项目");this.pushAudit("edge.restart",e,"success","已下发重启边缘服务指令")}async listPlanChangeAlerts(e){const{scope:a}=this.requireSession();if(!a.allowedBuildingIds.includes(e))return{};const n=new Set(a.allowedFloorIds),o=this.spatial.floors.filter(d=>d.buildingId===e&&n.has(d.id)),{planChangeAlerts:s}=this.latestDeployExtensions(),l={};for(const{id:d}of o)s[d]&&(l[d]={...s[d]});return l}async clearPlanChangeAlert(e,a){await this.withSpatialOrg((n,o)=>{const s=n.spatial.floors.find(g=>g.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireZoneScope(s,n.spatial),!s.plan||s.plan.planVersion!==a.expectedPlanVersion||la(s))throw new Error("409 CONFLICT: 请先核对当前图纸及管理边界。");const l=this.latestDeployExtensions();if(!l.planChangeAlerts[e])return;const d=this.orgDevices(l).filter(g=>g.floorId===e&&g.planPoint),p=l.lightMarkers.filter(g=>g.floorId===e),u=new Map(a.devices.map(g=>[g.deviceId,g.version])),m=new Map(a.lightMarkers.map(g=>[g.id,g]));if(u.size!==d.length||d.some(g=>u.get(g.id)!==g.version)||m.size!==p.length||p.some(g=>m.get(g.id)?.x!==g.x||m.get(g.id)?.y!==g.y))throw new Error("409 CONFLICT: 待核对的设备或灯点已变更，请重新打开核对清单。");for(const g of d)this.requireManagedFloorPoint(s,g.planPoint);for(const g of p)this.requireManagedFloorPoint(s,g);const v=structuredClone(l),k=g=>g.floorId===e&&g.planPoint&&g.planPoint.planVersion!==a.expectedPlanVersion?{...g,planPoint:{...g.planPoint,planVersion:a.expectedPlanVersion},version:g.version+1}:g;v.extraDevices=v.extraDevices.map(k),n.id===$t&&(v.seedDevicesOverride=(v.seedDevicesOverride??this.devices).map(k)),delete v.planChangeAlerts[e],this.saveSpatialChange(o,n.spatial,v),this.pushAudit("floor.plan_point_review",e,"success",`v${a.expectedPlanVersion} · ${d.length} 台设备`)})}async getFloorFttRecord(e){this.requireSession();const a=this.deployExt.floorFttRecords[e];if(!a)return null;const n=this.deployExt.edgeSyncByFloor[e]??{dirty:!1},o=this.getFloorElectricalSignature(e);return n.dirty||this.deployExt.planChangeAlerts[e]||!a.diagnosticReceipt||a.electricalSignature!==o?null:{...a}}async recordFloorFttPass(e,a,n){const o=this.requireSession();if(!o.scope.canEditDeployment)throw new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权登记全层自检凭证`);const s=this.spatial.floors.find(m=>m.id===e);if(!s)throw new Error("404 NOT_FOUND: 目标楼层不存在。");if(this.requireFloorWriteScope(s.buildingId,s.id),la(s))throw new Error("409 CONFLICT: 当前图纸的管理边界待复核。");const l=this.deployExt.edgeSyncByFloor[e]??{version:1,dirty:!1,lastSyncedAt:null};if(!n)throw new Error("缺少已确认的逐设备回执");const d=this.deploymentDiagnostics.get([this.activeOrgId,o.userId,n.requestId].join("/")),p=this.findAllDevices().filter(m=>m.floorId===e);if(n.configSignature!==this.getFloorConfigSignature(e)||!d||d.signature!==n.configSignature||d.request.kind!=="floor_test"||d.request.floorId!==e||d.receipt.results.length!==p.length||a!==p.length||!a||l.dirty||!l.lastSyncedAt||this.deployExt.deferredFloorIds.includes(e)||this.deployExt.planChangeAlerts[e]||this.spatial.zones.some(m=>m.floorId===e&&Wa(m,s))||p.some(m=>!m.planPoint||!m.physicalInstalled||!m.hardwareBinding||m.connectivity!=="online"||!d.receipt.results.some(v=>v.targetId===m.id&&v.status==="confirmed")))throw new Error("409 CONFLICT: 全层回执、配置或本期范围已变化");const u={floorId:e,passedAt:new Date().toISOString(),deviceCount:a,edgeSyncVersion:l.version,configSignature:this.getFloorConfigSignature(e),electricalSignature:this.getFloorElectricalSignature(e),mode:"demo_sim",diagnosticReceipt:structuredClone(d.receipt)};return this.deployExt.floorFttRecords[e]=u,this.persistDeployExtensions(),{...u}}getOrCreateProjectCalendar(e){const a=e||de.projectId,n=this.calendarsByProject.get(a);if(n)return n;const o={projectId:a,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:new Date().toISOString()};return this.calendarsByProject.set(a,o),o}async getAnalysisReport(e,a,n){const{scope:o}=this.requireSession(),s=Da(this.spatial,o),l=a==="today"?1:a==="7d"?7:30,d=a==="today"?["08:00","10:00","12:00","14:00","16:00","18:00","20:00","22:00"]:["D1","D2","D3","D4","D5","D6","D7","D8"],p=s.floors.find(O=>O.id===n),u=p?s.buildings.find(O=>O.id===p.buildingId):s.buildings.find(O=>O.id===n),m=u?s.projects.find(O=>O.id===u.projectId):s.projects.find(O=>O.id===n);if(!m)throw new Error("403 FORBIDDEN: 无权读取该范围的报表");const v=p?[m?.name,u?.name,p.name].filter(Boolean).join(" / "):u?[m?.name,u.name].filter(Boolean).join(" / "):m?.name??n,k=new Set(p?[p.id]:u?s.floors.filter(O=>O.buildingId===u.id).map(O=>O.id):m?s.floors.filter(O=>s.buildings.some(N=>N.id===O.buildingId&&N.projectId===m.id)).map(O=>O.id):[]),g=s.zones.filter(O=>k.has(O.floorId)),A=o.allowedZoneIds?.length?new Set(g.map(O=>O.id)):null,b=this.findAllDevices().filter(O=>k.has(O.floorId)&&(!A||O.logicalZoneId&&A.has(O.logicalZoneId))),y=new Set(b.map(O=>O.id)),c={energy:"kWh",environment:"ppm",occupancy:"%",health:"%",carbon:"kgCO₂"};if(b.length===0){const O=c[e],N={category:e,range:a,scopeId:n,scopeLabel:v,updatedAt:new Date().toISOString(),unit:O,kpis:[{key:"total",label:"当前范围数据",value:"0",unit:O,delta:"暂无设备接入",trend:"flat"}],series:d.map(K=>({label:K,value:0})),zoneBreakdown:g.map(K=>({zoneId:K.id,zoneName:K.name,value:0,unit:O,status:"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${n}`,{kpis:N.kpis.length}),N}const C={energy:{unit:"kWh",kpis:[{key:"total",label:"累计用电量",value:String(Math.round(318*l)),unit:"kWh",delta:"-6.4%",trend:"down"},{key:"hvac",label:"暖通占比",value:"54.2",unit:"%",delta:"-2.1%",trend:"down"},{key:"lighting",label:"照明占比",value:"28.6",unit:"%",delta:"-4.8%",trend:"down"},{key:"eui",label:"单位面积能耗",value:(.23*l).toFixed(2),unit:"kWh/m²",delta:"优于基准",trend:"flat"}],base:[28,34,48,52,49,44,38,25]},environment:{unit:"ppm",kpis:[{key:"temp",label:"平均室内温度",value:"23.3",unit:"°C",delta:"达标 98%",trend:"flat"},{key:"hum",label:"平均相对湿度",value:"52.0",unit:"%RH",delta:"舒适区间",trend:"flat"},{key:"co2",label:"峰值 CO₂",value:"640",unit:"ppm",delta:"< 800 ppm",trend:"up"},{key:"pm25",label:"室内 PM2.5",value:"14",unit:"μg/m³",delta:"优",trend:"down"}],base:[420,480,560,640,610,590,520,450]},occupancy:{unit:"%",kpis:[{key:"peak",label:"峰值工位占用率",value:"76",unit:"%",delta:"+4.2%",trend:"up"},{key:"avg",label:"工作日均值",value:"58",unit:"%",delta:"+1.5%",trend:"up"},{key:"meeting",label:"会议室利用率",value:"64",unit:"%",delta:"4 场/日",trend:"flat"},{key:"idle",label:"空置能耗浪费",value:"3.1",unit:"%",delta:"-1.8%",trend:"down"}],base:[12,45,72,76,68,74,52,18]},health:{unit:"%",kpis:[{key:"online",label:"设备在线率",value:(b.filter(O=>O.connectivity==="online").length/b.length*100).toFixed(1),unit:"%",delta:`${b.filter(O=>O.connectivity==="online").length} / ${b.length} 在线`,trend:"down"},{key:"ack",label:"指令回读成功率",value:"96.2",unit:"%",delta:"排除离线 100%",trend:"flat"},{key:"mttr",label:"平均修复时长",value:"28",unit:"min",delta:"-12%",trend:"down"},{key:"alarms",label:"活跃告警数",value:String(this.alarms.filter(O=>k.has(O.floorId)&&(!A||y.has(O.deviceId))&&O.status==="active").length),unit:"条",delta:"当前范围",trend:"up"}],base:[100,100,100,83,83,83,83,83]},carbon:{unit:"kgCO₂",kpis:[{key:"total",label:"累计碳排放",value:(167.6*l).toFixed(1),unit:"kgCO₂",delta:"-6.4%",trend:"down"},{key:"factor",label:"电网排放因子",value:"0.5271",unit:"kg/kWh",delta:"南方电网",trend:"flat"},{key:"saved",label:"策略减排估算",value:(19.4*l).toFixed(1),unit:"kgCO₂",delta:"照明+暖通",trend:"up"},{key:"intensity",label:"碳排强度",value:(.12*l).toFixed(2),unit:"kg/m²",delta:"达标",trend:"down"}],base:[15,18,25,27,26,23,20,13]}}[e],q={category:e,range:a,scopeId:n,scopeLabel:v,updatedAt:new Date().toISOString(),kpis:C.kpis,unit:C.unit,series:C.base.map((O,N)=>({label:d[N],value:Math.round(O*(e==="energy"||e==="carbon"?l/2+.5:1)),baseline:Math.round(O*1.08)})),zoneBreakdown:g.slice(0,4).map((O,N)=>({zoneId:O.id,zoneName:O.name,value:C.base[(N+1)%C.base.length],unit:C.unit,status:e==="health"&&N===1?"warning":"normal"}))};return this.record("REST","getAnalysisReport",`GET /api/v1/analytics/${e}?range=${a}&scopeId=${n}`,{kpis:q.kpis.length}),q}async listScenes(e){return this.requireSession(),this.activeOrgId!==$t?[]:structuredClone(this.scenes.filter(a=>!e||a.floorId===e))}async createScene(e){const a=this.requireSession();if(!a.scope.canEditScenes)throw new Error(`403 FORBIDDEN: 角色「${a.roleLabel}」无权创建场景`);const n={id:`scn-${Date.now().toString(36)}`,projectId:e.projectId,floorId:e.floorId,name:e.name,description:e.description,enabled:!0,scheduleSummary:"手动触发",actions:e.actions,lastExecutedAt:null};return this.scenes.unshift(n),this.record("REST","createScene","POST /api/v1/scenes",n,e),this.pushAudit("scene.create",n.id,"success",n.name),structuredClone(n)}async executeScene(e){const a=this.scenes.find(o=>o.id===e);if(!a)throw new Error(`404 NOT_FOUND: 场景 ${e} 不存在`);const n=await this.dispatchControlBatch({floorId:a.floorId,idempotencyKey:`scene-${e}-${Date.now()}`,targets:a.actions,reason:`触发场景：${a.name}`});return a.lastExecutedAt=new Date().toISOString(),a.lastBatchId=n.batchId,n}async getRuntimeSettings(e){this.requireSession();const a=e||de.projectId,n=this.getOrCreateProjectCalendar(a),o=this.rules.filter(s=>s.projectId===a);return structuredClone({projectId:a,calendar:n,rules:o})}async previewCalendarImpact(e,a,n){this.requireSession();const o=this.getOrCreateProjectCalendar(e),s=n>=o.nightGuardStart?`下班时间 ${n} 与夜间巡检起点 ${o.nightGuardStart} 存在交叠冲突`:void 0,l=[{ruleId:"rule-lt-01",ruleName:"工作日照明定时开启",category:"lighting",beforeWindow:`${o.workdayStart} - ${o.workdayEnd}`,afterWindow:`${a} - ${n}`},{ruleId:"rule-hvac-01",ruleName:"实验区暖通预冷与下班关闭",category:"hvac",beforeWindow:`${o.workdayStart} (-30m) ~ ${o.workdayEnd} (+30m)`,afterWindow:`${a} (-30m) ~ ${n} (+30m)`,conflictWarning:s},{ruleId:"scn-e7f-night",ruleName:"夜间节能巡检窗口",category:"night_guard",beforeWindow:`${o.nightGuardStart} - ${o.nightGuardEnd}`,afterWindow:`${o.nightGuardStart} - ${o.nightGuardEnd}`,conflictWarning:s}];return this.record("REST","previewCalendarImpact","POST /api/v1/settings/calendar/impact-preview",l,{projectId:e,workdayStart:a,workdayEnd:n}),l}async saveWorkCalendar(e,a,n,o){const s=this.requireSession(),l=e||de.projectId;if(!s.scope.canEditSettings)throw this.pushAudit("settings.calendar",l,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${s.roleLabel}」无权修改应用设置`);const d=this.getOrCreateProjectCalendar(l);if(d.version!==o)throw new Error(`409 CONFLICT: 运行日历已被更新至 v${d.version}`);if(a>=n)throw new Error("400 BAD_REQUEST: 上班时间必须早于下班时间");const p={...d,projectId:l,workdayStart:a,workdayEnd:n,version:d.version+1,updatedAt:new Date().toISOString()};return this.calendarsByProject.set(l,p),this.record("REST","saveWorkCalendar","PUT /api/v1/settings/calendar",p,{projectId:l,workdayStart:a,workdayEnd:n,expectedVersion:o}),this.pushAudit("settings.calendar",l,"success",`${a}-${n}`),structuredClone(p)}async toggleRuntimeRule(e,a,n){const o=this.requireSession();if(!o.scope.canEditSettings)throw this.pushAudit("settings.rule_toggle",e,"denied","无应用设置修改权限"),new Error(`403 FORBIDDEN: 角色「${o.roleLabel}」无权启停应用设置规则`);const s=this.rules.find(l=>l.id===e);if(!s)throw new Error(`404 NOT_FOUND: 规则 ${e} 不存在`);if(s.version!==n)throw new Error(`409 CONFLICT: 规则版本冲突（当前 v${s.version}）`);return s.enabled=a,s.version+=1,s.lastAppliedAt=new Date().toISOString(),this.record("REST","toggleRuntimeRule",`PATCH /api/v1/settings/rules/${e}`,s,{enabled:a,expectedVersion:n}),this.pushAudit("settings.rule_toggle",e,"success",a?"启用":"停用"),structuredClone(s)}async listOrgMembers(){return this.requireSession(),structuredClone(this.members)}async inviteOrgMember(e,a){if(!this.requireSession().scope.canManageMembers)throw this.pushAudit("org.invite",e,"denied","仅管理员可邀请成员"),new Error("403 FORBIDDEN: 仅管理员可邀请成员");const o=Nt[a],s={userId:`inv-${Date.now().toString(36)}`,displayName:e.split("@")[0]||e,email:e,role:a,roleLabel:o.roleLabel,scopeSummary:"待激活后分配范围",status:"invited",lastActiveAt:null};return this.members.unshift(s),this.record("REST","inviteOrgMember","POST /api/v1/org/invites",s,{email:e,role:a}),this.pushAudit("org.invite",e,"success",o.roleLabel),structuredClone(s)}async listAuditLogs(){if(!this.requireSession().scope.canViewAuditLogs)throw this.pushAudit("audit.read","org.audit_logs","denied","仅授权管理员可只读查阅审计日志"),new Error("403 FORBIDDEN: 仅授权管理员可查阅审计日志");return structuredClone(this.auditLogs)}async listOverrides(){const e=this.requireSession();return this.reconcileOverrides(),e.scope.canGrantOverride?structuredClone(this.overrides):structuredClone(this.overrides.filter(a=>a.targetUserId===e.userId))}async grantOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.grant",e.targetUserId,"denied","仅机构/项目管理员可审批临时提权"),new Error("403 FORBIDDEN: 仅管理员可授予限时提权");const n=e.reason.trim();if(!n)throw new Error("400 BAD_REQUEST: 必须填写提权事由");if(![2,8,24].includes(e.durationHours))throw new Error("400 BAD_REQUEST: 提权有效期必须为 2h / 8h / 24h");const o=this.members.find(d=>d.userId===e.targetUserId);if(!o)throw new Error(`404 NOT_FOUND: 目标成员 ${e.targetUserId} 不存在`);if(o.role!=="operator")throw new Error("400 BAD_REQUEST: 仅支持为运营人员授予临时提权");const s=Date.now(),l={id:`ovr-${s.toString(36)}`,targetUserId:o.userId,targetUserName:o.displayName,module:e.module,durationHours:e.durationHours,grantedAt:new Date(s).toISOString(),expiresAt:new Date(s+e.durationHours*36e5).toISOString(),approvedBy:a.displayName,reason:n,status:"active",revokedAt:null,revokedBy:null};return this.overrides.unshift(l),this.applyOverridesToSession(),this.record("REST","grantOverride","POST /api/v1/org/overrides",l,e),this.pushAudit("override.grant",`${o.displayName} ｜ ${e.module==="deployment"?"系统部署":"应用设置"}`,"success",`${e.durationHours}h ｜ ${n}`),structuredClone(l)}async revokeOverride(e){const a=this.requireSession();if(!a.scope.canGrantOverride)throw this.pushAudit("override.revoke",e,"denied","仅管理员可收回临时提权"),new Error("403 FORBIDDEN: 仅管理员可收回限时提权");const n=this.overrides.find(o=>o.id===e);if(!n)throw new Error(`404 NOT_FOUND: 提权记录 ${e} 不存在`);return n.status="revoked",n.revokedAt=new Date().toISOString(),n.revokedBy=a.displayName,this.applyOverridesToSession(),this.record("REST","revokeOverride",`POST /api/v1/org/overrides/${e}/revoke`,n),this.pushAudit("override.revoke",`${n.targetUserName} ｜ ${n.module==="deployment"?"系统部署":"应用设置"}`,"success","管理员提前收回"),structuredClone(n)}subscribeFloorEvents(e,a){return e!==de.floorId?()=>{}:(this.listeners.add(a),()=>{this.listeners.delete(a)})}emit(e){this.record("WS",e.type,`WS /ws/v1/stream?floorId=${de.floorId}`,e),this.listeners.forEach(a=>a(e))}}function Ll(t){const e=new Map,a=2e3,n=()=>e.clear(),o=(l,d)=>{const p=e.get(l);if(p&&p.expiresAt>Date.now())return p.promise;const u={promise:d(),expiresAt:1/0};return e.set(l,u),u.promise.then(()=>{u.expiresAt=Date.now()+a},()=>{e.get(l)===u&&e.delete(l)}),u.promise};return{adapter:new Proxy(t,{get(l,d,p){if(d==="subscribeFloorEvents")return(m,v)=>l.subscribeFloorEvents(m,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&e.delete(`getFloorDevices:${m}`),k.type==="alarm.changed"&&(e.delete(`listAlarms:${m}`),e.delete(`listWorkOrders:${m}`)),v(k)));if(d==="getSpatialTree")return()=>o("getSpatialTree",()=>l.getSpatialTree());if(d==="getFloorDevices")return m=>o(`getFloorDevices:${m}`,()=>l.getFloorDevices(m));if(d==="listAlarms")return m=>o(`listAlarms:${m}`,()=>l.listAlarms(m));if(d==="listWorkOrders")return m=>o(`listWorkOrders:${m}`,()=>l.listWorkOrders(m));const u=Reflect.get(l,d,p);if(typeof u=="function"){const m=String(d),v=m.startsWith("get")||m.startsWith("list")||m.startsWith("subscribe")||m.startsWith("preview");return(...k)=>(v||n(),u.apply(l,k))}return u}}),clear:n}}const Go=["org_admin","project_admin","operator","space_user"],_l=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function We(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ko(t){return t?t.slice(0,16).replace("T"," "):"—"}function io(t){return t==="deployment"?"系统部署":"运行设置"}async function ql(t,e,a,n,o){const s=a.scope.canManageMembers,l=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,p=l||a.role==="operator",u=a.role!=="space_user";let m="profile";const v=e.mode==="live";let k=[],g=[],A=[],b={state:"loaded"},y={state:"loaded"},c={state:"loaded"};function E(G,B){const{status:W,detail:ce}=ia(G);return W==="forbidden"?{state:"forbidden",message:`无权查看${B}（403）`}:{state:"error",message:`${B}加载失败：${ce}`}}let C="",q="all",O="all",N="all",K=!1,se=!1,V="",me=a.displayName,L=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",te=v?"":"138-0013-8072",pe="",Fe="";const Re={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Le(G){const[B,W,ce,ve]=await Promise.allSettled([G?e.getSession():Promise.resolve(null),u?e.listOrgMembers():Promise.resolve([]),p?e.listOverrides():Promise.resolve([]),d?e.listAuditLogs():Promise.resolve([])]);W.status==="fulfilled"?(k=W.value,b={state:"loaded"}):(k=[],b=E(W.reason,"成员列表")),ce.status==="fulfilled"?(g=ce.value,y={state:"loaded"}):(g=[],y=E(ce.reason,"限时提权记录")),ve.status==="fulfilled"?(A=ve.value,c={state:"loaded"}):(A=[],c=E(ve.reason,"审计日志")),G&&B.status==="fulfilled"&&B.value&&(a=B.value,n(B.value))}async function ae(){await Le(!0),Y()}await Le(!1);function re(){const G=["profile"];return u&&G.push("members","roles"),p&&G.push("overrides"),d&&G.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${G.map(B=>{const W=Re[B],ce=B==="overrides"?g.filter(ve=>ve.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${m===B}" data-anav="${B}">
                  ${Ie(W.icon,16)}
                  <span>${W.label}</span>
                  ${ce>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ce}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function x(){return m==="members"&&s?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':m==="overrides"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':m==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function M(){const G=a.scope.activeOverrides.filter(W=>W.status==="active"),B=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ ${a.scope.allowedBuildingIds.length} 栋楼宇 ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${We(a.roleLabel)}</span>
        </div>
        ${v?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${We(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${We(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${We(a.orgName??"当前机构")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${We(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${We(me)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${We(L)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${We(te)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${We(B)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${We(Rs[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${We(a.roleLabel)}</span>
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
          ${G.length>0?G.map(W=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${We(io(W.module))}（${W.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${We(W.approvedBy)} ｜ 到期时间：${We(Ko(W.expiresAt))} ｜ 事由：${We(W.reason)}</span>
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
    `}function X(){if(b.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${We(b.message??"成员列表加载失败")}</div>`;const G=C.trim().toLowerCase(),B=k.filter(W=>q!=="all"&&W.role!==q?!1:G?`${W.displayName} ${W.email} ${W.roleLabel} ${W.scopeSummary}`.toLowerCase().includes(G):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${We(C)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${q==="all"?"selected":""}>全部角色（${k.length}）</option>
            ${Go.map(W=>`<option value="${W}" ${q===W?"selected":""}>${We(qt[W])}</option>`).join("")}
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
              ${B.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':B.map(W=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${We(W.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${We(W.displayName)}</div>
                                ${s?`<div class="pacom-row-sub">${We(W.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${W.role==="org_admin"||W.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${We(W.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${We(W.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${W.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${W.status==="active"?"正常":W.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ue(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Go.map(G=>{const B=k.filter(W=>W.role===G).length;return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${We(qt[G])}</span>
                  <span class="pacom-setting-desc">${We(Rs[G])}</span>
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
                ${_l.map(G=>`
                  <tr>
                    <td><strong style="font-weight:450;">${We(G.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${G.org_admin.tone}">${We(G.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${G.project_admin.tone}">${We(G.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${G.operator.tone}">${We(G.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${G.space_user.tone}">${We(G.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ce(){return y.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${We(y.message??"限时提权记录加载失败")}</div>`:`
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
                ${g.length===0?`<tr><td colspan="${l?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${l?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(B=>`
                          <tr>
                            <td><strong style="font-weight:450;">${We(B.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${We(io(B.module))}</span></td>
                            <td>
                              <div>${B.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${We(Ko(B.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${We(B.approvedBy)}</div>
                              <div class="pacom-row-sub">${We(B.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${B.status==="active"?"pacom-badge--online":B.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${B.status==="active"?"生效中":B.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${l?`<td style="text-align:right;">
                                    ${B.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${We(B.id)}">提前收回</button>`:`<span class="pacom-row-sub">${B.revokedBy?`${We(B.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Me(){if(c.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${We(c.message??"审计日志加载失败")}</div>`;const G=A.filter(B=>{if(O==="success"&&B.result!=="success"||O==="denied"&&B.result==="success")return!1;if(N!=="all"){const W=`${B.action} ${B.target}`.toLowerCase();if(N==="control"&&!W.includes("control")&&!W.includes("scene")||N==="alarm"&&!W.includes("alarm")&&!W.includes("work")||N==="deploy"&&!W.includes("deploy")&&!W.includes("plan")&&!W.includes("hardware")&&!W.includes("project")&&!W.includes("building")&&!W.includes("floor")&&!W.includes("zone")||N==="settings"&&!W.includes("settings")||N==="override"&&!W.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${N==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${N==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${N==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${N==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${N==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${N==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="all"}" data-audit-filter="all">全部（${A.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="denied"}" data-audit-filter="denied">已拦截</button>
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
                            <div style="font-weight:450;">${We(B.action)}</div>
                            ${B.detail?`<div class="pacom-row-sub">${We(B.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${We(B.target)}</code></td>
                          <td>
                            <div>${We(B.actor)}</div>
                            <div class="pacom-row-sub">${We(qt[B.role]??B.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${We(Ko(B.at))}</span></td>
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
    `}function Te(){const G=[];if(K&&s){const B=a.role==="org_admin"?Go:["project_admin","operator","space_user"];G.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${V?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${We(V)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${B.map(W=>`<option value="${W}" ${W==="space_user"?"selected":""}>${We(qt[W])}</option>`).join("")}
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
        </div>`)}if(se&&l){const B=k.filter(W=>W.role==="operator");G.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong style="font-size:15px; font-weight:500;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${V?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${We(V)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${B.length===0?'<option value="">暂无运营人员</option>':B.map(W=>`<option value="${We(W.userId)}">${We(W.displayName)}（${We(W.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${We(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${B.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return G.join("")}function Y(){const G=Re[m],B=x();Pn(t,"account",{scrollContext:[m],menu:re(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${We(a.roleLabel)}</span>`,dialogs:Te(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${B?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${G.label}</h2>
                  <p class="pacom-unified-subtitle">${G.subtitle}</p>
                </div>
                ${B?`<div class="pacom-unified-head-actions">${B}</div>`:""}
              </div>
              ${pe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${We(pe)}</span></div>`:""}
              ${Fe?`<div class="pacom-alert-banner">${We(Fe)}</div>`:""}
              ${m==="profile"?M():m==="members"?X():m==="roles"?ue():m==="overrides"?Ce():Me()}
            </div>
          </div>`}),ie()}function ie(){t.querySelectorAll("[data-anav]").forEach(B=>{B.addEventListener("click",()=>{m=B.dataset.anav??"profile",pe="",Fe="",Y()})}),t.querySelector('[data-role="profile-form"]')?.addEventListener("submit",B=>{B.preventDefault();const W=new FormData(B.currentTarget);me=String(W.get("displayName")??"").trim()||a.displayName,L=String(W.get("jobTitle")??"").trim()||L,te=String(W.get("phone")??"").trim()||te,pe=`已保存个人资料：${me}（${L}）｜ ${te}`,Y()}),t.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{o()}),t.querySelector("[data-open-invite]")?.addEventListener("click",()=>{K=!0,se=!1,V="",Y()}),t.querySelector("[data-open-grant]")?.addEventListener("click",()=>{se=!0,K=!1,V="",Y()}),t.querySelectorAll("[data-close-modals]").forEach(B=>{B.addEventListener("click",()=>{K=!1,se=!1,V="",Y()})}),t.querySelectorAll("[data-modal-scrim]").forEach(B=>{B.addEventListener("click",W=>{W.target===B&&(K=!1,se=!1,V="",Y())})}),t.querySelector("[data-member-search]")?.addEventListener("input",B=>{const W=B.currentTarget,ce=W.selectionStart??W.value.length;C=W.value,Y();const ve=t.querySelector("[data-member-search]");ve&&(ve.focus(),ve.setSelectionRange(ce,ce))}),t.querySelector("[data-role-filter]")?.addEventListener("change",B=>{q=B.currentTarget.value,Y()}),t.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),V="",Fe="";const W=B.currentTarget;if(W.inert)return;const ce=new FormData(W);W.inert=!0;try{const ve=await e.inviteOrgMember(String(ce.get("email")??""),String(ce.get("role")));K=!1,V="",pe=`已向 ${ve.email} 发送「${ve.roleLabel}」邀请。`,await ae()}catch(ve){if(V=ve instanceof Error?ve.message:String(ve),W.isConnected){const Ze=W.querySelector('[data-role="account-modal-error"]'),H=Ze??document.createElement("div");H.className="pacom-alert-banner",H.setAttribute("role","alert"),H.setAttribute("data-role","account-modal-error"),H.textContent=V,Ze||W.querySelector(".dep-modal-body")?.prepend(H)}}finally{W.inert=!1,V&&W.isConnected&&W.querySelector('[type="submit"]')?.focus()}}),t.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),V="",Fe="";const W=B.currentTarget;if(W.inert)return;const ce=new FormData(W);W.inert=!0;try{const ve=await e.grantOverride({targetUserId:String(ce.get("targetUserId")??""),module:String(ce.get("module")??"deployment"),durationHours:Number(ce.get("durationHours")??8),reason:String(ce.get("reason")??"")});se=!1,V="",pe=`已为「${ve.targetUserName}」开启「${io(ve.module)}」${ve.durationHours} 小时限时修改权，到期自动收回。`,await ae()}catch(ve){if(V=ve instanceof Error?ve.message:String(ve),W.isConnected){const Ze=W.querySelector('[data-role="account-modal-error"]'),H=Ze??document.createElement("div");H.className="pacom-alert-banner",H.setAttribute("role","alert"),H.setAttribute("data-role","account-modal-error"),H.textContent=V,Ze||W.querySelector(".dep-modal-body")?.prepend(H)}}finally{W.inert=!1,V&&W.isConnected&&W.querySelector('[type="submit"]')?.focus()}}),t.querySelectorAll("[data-revoke-override]").forEach(B=>{B.addEventListener("click",async()=>{const W=B.dataset.revokeOverride;if(W){Fe="";try{const ce=await e.revokeOverride(W);pe=`已提前收回「${ce.targetUserName}」的「${io(ce.module)}」限时修改权。`,await ae()}catch(ce){Fe=ce instanceof Error?ce.message:String(ce),Y()}}})}),t.querySelectorAll("[data-audit-filter]").forEach(B=>{B.addEventListener("click",()=>{O=B.dataset.auditFilter??"all",Y()})}),t.querySelector("[data-audit-cat]")?.addEventListener("change",B=>{N=B.currentTarget.value??"all",Y()})}Y()}const Ba={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Ml={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Ol={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Rl(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("modbus")||e.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":e.includes("co₂")||e.includes("co2")||e.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Tl(t){return t.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:t.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Yo(t){const e=`${t.title} ${t.message}`.toLowerCase();return e.includes("离线")||e.includes("vav")||t.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:e.includes("co₂")||e.includes("co2")||t.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Bl(t,e,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),o=n.get("alarm"),s=n.get("wo"),l=a.scope.canManageAlarms;let d=Da(await e.getSpatialTree(),a.scope);function p(G){return G.level==="floor"?d.floors.some(B=>B.id===G.floorId)?G:{level:"all-projects"}:G.level==="building"?d.buildings.some(B=>B.id===G.buildingId)?G:{level:"all-projects"}:G.level==="project"?d.projects.some(B=>B.id===G.projectId)?G:{level:"all-projects"}:{level:"all-projects"}}let u=p(zn());const m=Fo();let v=!1,k=[],g=[],A=[],b=s?"workorders":"alarms",y="all",c="all",E="all",C="impact",q=!1,O="",N=o,K=s,se=null,V=null,me="resolved";const L=new Set,te=new Map,pe=new Map,Fe=new Map,Re=new Map;let Le=0,ae="loaded",re="loaded",x=[],M="",X="";function ue(G){if(G.level==="floor")return d.floors.some(B=>B.id===G.floorId)?[G.floorId]:[];if(G.level==="building")return d.buildings.some(B=>B.id===G.buildingId)?d.floors.filter(B=>B.buildingId===G.buildingId).map(B=>B.id):[];if(G.level==="project"){if(!d.projects.some(W=>W.id===G.projectId))return[];const B=new Set(d.buildings.filter(W=>W.projectId===G.projectId).map(W=>W.id));return d.floors.filter(W=>B.has(W.buildingId)).map(W=>W.id)}return d.floors.map(B=>B.id)}function Ce(G){const B=Re.get(G.id);if(B)return B;const W=G.id.match(/(\d+)$/),ce=`WO-2026-${W?W[1]:G.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,ve={estCost:"¥ 450",actualCost:G.status==="closed"?"¥ 380":"--",cmmsNo:ce,assigneeGroup:"暖通运维组",tasks:[{id:`${G.id}-t1`,label:"核查设备供电与现场指示灯状态",done:G.status!=="open"},{id:`${G.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:G.status==="resolved"||G.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:G.createdAt?G.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${ce}）`}]};return Re.set(G.id,ve),ve}async function Me(){const G=++Le,B=ue(u);if(ae="loaded",re="loaded",x=[],B.length===0){k=[],g=[],A=[],L.clear(),ie();return}const W=[],ce=[],ve=[],Ze=[];let H=0,xe=0,De=0,Be=0,Ke=0,R=0;for(let ee=0;ee<B.length;ee+=4){const Ee=await Promise.all(B.slice(ee,ee+4).map(async Se=>{const[Xe,S,z]=await Promise.allSettled([e.listAlarms(Se),e.listWorkOrders(Se),e.getFloorDevices(Se)]);return{fid:Se,aRes:Xe,wRes:S,dRes:z}}));if(G!==Le)return;for(const{fid:Se,aRes:Xe,wRes:S,dRes:z}of Ee){const le=d.floors.find(P=>P.id===Se),w=[(le?d.buildings.find(P=>P.id===le.buildingId):void 0)?.name,le?.name].filter(Boolean).join(" ")||Se,j=bi(Se,a.scope,z.status==="fulfilled"?z.value:[],Xe.status==="fulfilled"?Xe.value:[],S.status==="fulfilled"?S.value:[]);if(a.scope.allowedZoneIds?.length&&z.status==="rejected"){const P=ia(z.reason);P.status==="forbidden"?(xe++,Ke++):(De++,R++),Ze.push(`${w} 无法核实功能区的设备范围：${P.detail}`);continue}if(Xe.status==="fulfilled")H+=1,W.push(...j.alarms);else{const P=ia(Xe.reason);P.status==="forbidden"?xe+=1:De+=1,Ze.push(`${w} 告警：${P.status==="forbidden"?"无权查看（403）":P.detail}`)}if(S.status==="fulfilled")Be+=1,ce.push(...j.orders);else{const P=ia(S.reason);P.status==="forbidden"?Ke+=1:R+=1,Ze.push(`${w} 工单：${P.status==="forbidden"?"无权查看（403）":P.detail}`)}if(z.status==="fulfilled")ve.push(...ns(z.value,Se,a.scope));else{const P=ia(z.reason);Ze.push(`${w} 设备资料：${P.status==="forbidden"?"无权查看（403）":P.detail}`)}}}if(G!==Le)return;k=W,g=ce,A=ve,x=Ze,ae=xe+De===0?"loaded":H>0?"partial":De===0?"forbidden":"error",re=Ke+R===0?"loaded":Be>0?"partial":R===0?"forbidden":"error";const Z=new Set(k.filter(ee=>ee.status==="active"&&!te.has(ee.id)).map(ee=>ee.id));for(const ee of Array.from(L))Z.has(ee)||L.delete(ee);g.forEach(ee=>Ce(ee)),ie()}function Te(G){if(!G)return{name:"楼层通用",zone:"当前范围",dev:null};const B=A.find(ve=>ve.id===G)??null;if(!B)return{name:G,zone:"当前范围",dev:null};const W=B.logicalZoneId?d.zones.find(ve=>ve.id===B.logicalZoneId)?.name??Ol[B.logicalZoneId]:void 0,ce=d.floors.find(ve=>ve.id===B.floorId)?.name??"当前楼层";return{name:B.name,zone:W??ce,dev:B}}async function Y(G){const B=Te(G.deviceId).dev;if(!B){Fe.set(G.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${G.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),N=G.id,ie();return}if(B.connectivity==="offline"){Fe.set(G.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${B.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),N=G.id,ie();return}if(!e.runDeploymentDiagnostic||!a.scope.canEditDeployment){Fe.set(G.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),N=G.id,ie();return}try{const W=await e.runDeploymentDiagnostic({requestId:`ftt-alm-${G.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:B.projectId,floorId:B.floorId,objectId:B.id,deviceIds:[B.id]}),ce=W.results.find(Ze=>Ze.targetId===B.id),ve=ce?.status==="confirmed";Fe.set(G.id,{verdict:ve?"pass":"fail",summary:ve?`自检通过（PASS）：「${B.name}」已收到网关诊断确认回执（${W.requestId}）。`:`自检未通过（FAIL）：「${B.name}」诊断状态 ${ce?.status??"failed"}（${ce?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${W.requestId}（模式：${W.mode}）`,`2. 设备回执状态：${ce?.status??"failed"}${ce?.message?` ｜ ${ce.message}`:""}`]})}catch(W){Fe.set(G.id,{verdict:"fail",summary:`单机自检请求失败：${W instanceof Error?W.message:String(W)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}N=G.id,ie()}function ie(){if(v&&m.deferWhileComposing(ie))return;const G=k.filter(R=>R.status==="active"&&!te.has(R.id)),B=g.filter(R=>!Ce(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),W=k.filter(R=>R.status!=="active").length+pe.size,ce=0,ve=te.size,Ze=O.trim().toLowerCase(),H=k.filter(R=>{const Z=te.has(R.id);if(y==="snoozed"){if(!Z)return!1}else if(y==="active"){if(R.status!=="active"||Z)return!1}else if(y==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(Z)return!1;if(E!=="all"&&R.severity!==E)return!1;if(!Ze)return!0;const ee=Te(R.deviceId);return`${R.title} ${R.message} ${ee.name} ${ee.zone} ${R.deviceId}`.toLowerCase().includes(Ze)}),xe=new Map;for(const R of H){const Z=Te(R.deviceId),ee=Z.dev?.hardwareBinding?.gatewayId,Ee=ee?A.find(z=>z.id===ee&&z.floorId===R.floorId):void 0,Se=q?ee?`gw:${R.projectId}:${R.floorId}:${ee}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,Xe=ee?`根因网关：${Ee?.name??ee}`:`根因设备：${Z.name}`,S=xe.get(Se)??{rootLabel:Xe,items:[]};S.items.push(R),xe.set(Se,S)}const De=Array.from(xe.values());C==="impact"&&De.sort((R,Z)=>Yo(Z.items[0]).costYuan-Yo(R.items[0]).costYuan);const Be=g.filter(R=>{const Z=Ce(R);if(c==="cancelled"){if(!Z.cancelled)return!1}else if(Z.cancelled||c==="open"&&(R.status==="resolved"||R.status==="closed")||c==="resolved"&&R.status!=="resolved"||c==="closed"&&R.status!=="closed")return!1;if(!Ze)return!0;const ee=Te(R.deviceId);return`${R.title} ${R.description} ${R.id} ${Z.cmmsNo} ${ee.name}`.toLowerCase().includes(Ze)});Pn(t,"alarms",{scrollContext:[b,u],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:d,session:a,scope:u,alarmFloorIds:G.map(R=>R.floorId),isOpen:v})}
            <div class="pacom-workspace-actions">
              ${b==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${q}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Ie("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b==="alarms"}" data-main-tab="alarms">实时告警${ae==="loaded"?`（${k.length-ve}）`:ae==="partial"?`（${k.length-ve}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${b==="workorders"}" data-main-tab="workorders">运维工单${re==="loaded"?`（${g.length}）`:re==="partial"?`（${g.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          <div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${b==="alarms"&&y==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${ae==="forbidden"?"无权查看":ae==="error"?"加载失败":`${G.length}<span class="pacom-kpi-unit">条${ae==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${b==="workorders"&&c==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${re==="forbidden"?"无权查看":re==="error"?"加载失败":`${B.length}<span class="pacom-kpi-unit">单${re==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">已同步 CMMS 跟踪闭环</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${b==="alarms"&&y==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已闭环生效</span>
              <div class="pacom-kpi-value">${ae==="loaded"||ae==="partial"?`${W}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">关单后持续 24h 无复发</span>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value" style="color:var(--pacom-status-online);">${ae==="loaded"?`${ce}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
              <span class="pacom-kpi-delta">24h 复发自动回标待查</span>
            </div>
          </div>

          ${M?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(M)}</span></div>`:""}
          ${x.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${ae==="partial"||re==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${i(x.slice(0,3).join("；"))}${x.length>3?` 等 ${x.length} 项`:""}</div>`:""}
          ${X?`<div class="pacom-alert-banner">${i(X)}</div>`:""}

          ${b==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${i(O)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${E==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${E==="critical"?"selected":""}>严重</option>
                      <option value="major" ${E==="major"?"selected":""}>重要</option>
                      <option value="minor" ${E==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      <option value="impact" ${C==="impact"?"selected":""}>按影响优先</option>
                      <option value="time" ${C==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-selected="${y==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-selected="${y==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-selected="${y==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      <button class="pacom-tab" aria-selected="${y==="snoozed"}" data-status-pill="snoozed">已忽略（${ve}）</button>
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${L.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${L.size}）</button>`:""}
                    <span class="pacom-row-sub">${ae==="forbidden"?"无权查看":ae==="error"?"加载失败":`共 ${De.length} 项${ae==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${ae==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':ae==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ue(u).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':De.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${De.map(R=>{const Z=R.items[0],ee=Ml[Z.severity]??{label:Z.severity,cls:"pacom-badge--neutral"},Ee=Te(Z.deviceId),Se=Tl(Z),Xe=Yo(Z),S=N===Z.id,z=te.get(Z.id),le=!!z,F=L.has(Z.id),w=Fe.get(Z.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${i(Z.id)}" data-check-alarm="${i(Z.id)}" ${F?"checked":""} ${!l||Z.status!=="active"||le?"disabled":""} aria-label="选择 ${i(Z.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ee.cls}">${i(ee.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${i(Z.title)}</span>
                                      ${q?`<span class="pacom-badge pacom-badge--accent">${i(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${w?`<span class="pacom-badge ${w.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${i(w.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${i(Z.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${i(Ee.name)}</div>
                                    <div class="pacom-row-sub">${i(Ee.zone)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500; color:var(--pacom-status-warning);">${i(Xe.costLabel)}</div>
                                    <div class="pacom-row-sub">${i(Xe.comfortLabel)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${i(Se.duration)}</div>
                                    <div class="pacom-row-sub" style="color:${Se.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${i(Se.trend)}</div>
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${le?"pacom-badge--neutral":Z.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${le?`忽略 ${i(z?.duration)}`:Z.status==="active"?"待处理":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${le?`<button class="pacom-btn" data-unsnooze="${i(Z.id)}" ${l?"":"disabled"}>恢复监控</button>`:`
                                            ${Z.status==="active"?`<button class="pacom-btn" data-mark-actioned="${i(Z.id)}" ${l?"":"disabled"}>标记已处置</button>`:""}
                                            ${Z.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${i(Z.id)}" ${l?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${i(Z.id)}">${S?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${S?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${i(Rl(Z))}
                                            </div>
                                            ${z?`<div class="pacom-info-banner">忽略周期：${i(z.duration)} ｜ 原因备注：${i(z.reason)}</div>`:""}
                                            ${w?`
                                                <div class="pacom-banner ${w.verdict==="pass"?"pacom-banner--ok":"pacom-banner--critical"}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${i(w.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${w.steps.map(j=>`<span>${i(j)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${i(Z.id)}</code> ｜ 设备编号 <code>${i(Z.deviceId)}</code> ｜ 关联工单 ${i(Z.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:12px; font-weight:500; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${i(Z.id)}">单机自检（FTT）</button>
                                              ${!le&&Z.status==="active"?`<button class="pacom-btn" data-open-snooze="${i(Z.id)}" ${l?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${i(Z.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${i(Z.deviceId)}">定位设备 →</button>
                                            </div>
                                            ${se===Z.id?`
                                                <form data-snooze-form="${i(Z.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const R=K?g.find(Z=>Z.id===K)??null:null;if(R){const Z=Te(R.deviceId),ee=Ce(R),Ee=!!(!l||ee.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${i(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${i(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${i(ee.cmmsNo)}</span>
                        ${ee.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${i(R.id)}" data-wo-status="${i(R.id)}" aria-label="更新工单状态" ${Ee?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(Se=>`<option value="${Se}" ${R.status===Se?"selected":""}>${Ba[Se]}</option>`).join("")}
                          ${e.mode==="demo"?`<option value="cancelled" ${ee.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${V===R.id?`
                        <form data-close-wo-form="${i(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong style="font-size:13px; font-weight:500;">流转至「${Ba[me]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                          <div class="pacom-row-sub">${i(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${ee.tasks.map(Se=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${i(Se.id)}" data-wo-task="${i(R.id)}" data-task-id="${i(Se.id)}" ${Se.done?"checked":""} ${Ee?"disabled":""} />
                                    <span>${i(Se.label)}</span>
                                  </span>
                                  ${Se.unit?`<span class="pacom-row-sub">实测：${i(Se.reading??"--")} ${i(Se.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong style="font-size:14px; font-weight:500;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ee.history.map(Se=>`<span>• <span class="pacom-row-sub">${i(Se.at)}</span> — ${i(Se.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong style="font-size:14px; font-weight:500;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${i(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${i(ee.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${i(Z.name)}（${i(Z.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${i(ee.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${i(ee.estCost)} / 实际 ${i(ee.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${i(ee.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${i(ee.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${i(R.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${i(R.deviceId??"")}">定位设备 →</button>
                        </div>
                      </div>
                    </div>
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${i(O)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-selected="${c==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-selected="${c==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-selected="${c==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-selected="${c==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${e.mode==="demo"?`<button class="pacom-tab" aria-selected="${c==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Be.length} 条工单</span>
                  </div>
                  ${Be.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Be.map(Z=>{const ee=Te(Z.deviceId),Ee=Ce(Z),Se=!!(!l||Ee.cancelled||Z.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${i(Z.title)}</span>
                                        ${Ee.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${i(Z.description)} ｜ <code>${i(Z.id)}</code></div>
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
                                        <select class="pacom-select" name="woStatusList-${i(Z.id)}" data-wo-status="${i(Z.id)}" aria-label="更新工单状态" ${Se?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Xe=>`<option value="${Xe}" ${Z.status===Xe?"selected":""}>${Ba[Xe]}</option>`).join("")}
                                          ${e.mode==="demo"?`<option value="cancelled" ${Ee.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${i(Z.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${V===Z.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${i(Z.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong style="font-size:13px; font-weight:500;">流转至「${Ba[me]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),m.bind(t,{onToggle:()=>{v=!v,ie(),v&&t.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{v=!1},onPick:R=>{u=R,v=!1,L.clear(),N=null,K=null,se=null,V=null,M="",X="",Me()}}),t.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{b=R.dataset.mainTab??"alarms",M="",ie()})}),t.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const Z=R.dataset.kpiFilter;M="",Z==="workorders"?(b="workorders",c=c==="open"?"all":"open"):(Z==="active"||Z==="acknowledged")&&(b="alarms",y=y===Z?"all":Z),ie()})}),t.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{y=R.dataset.statusPill??"all",ie()})}),t.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{c=R.dataset.woPill??"all",ie()})}),t.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{M="",Me()}),t.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{q=!q,ie()}),t.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{E=R.currentTarget.value,ie()}),t.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{C=R.currentTarget.value??"impact",ie()}),t.querySelector("[data-alarm-search]")?.addEventListener("input",R=>{const Z=R.currentTarget,ee=Z.selectionStart??Z.value.length;O=Z.value,ie();const Ee=t.querySelector("[data-alarm-search]");Ee&&(Ee.focus(),Ee.setSelectionRange(ee,ee))}),t.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!l)return;const Z=R.dataset.checkAlarm;Z&&(R.checked?L.add(Z):L.delete(Z),ie())})}),t.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!l)return;X="";const R=new Set(k.filter(ee=>ee.status==="active"&&!te.has(ee.id)).map(ee=>ee.id)),Z=Array.from(L).filter(ee=>R.has(ee));if(Z.length===0){L.clear(),ie();return}try{for(const ee of Z)await e.acknowledgeAlarm(ee,"告警中心批量确认"),pe.set(ee,"批量确认处置");L.clear(),M=`已批量确认 ${Z.length} 条告警，未来 24 小时持续校验无复发。`,await Me()}catch(ee){X=ee instanceof Error?ee.message:String(ee),ie()}}),t.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const Z=R.dataset.expandAlarm??null;N=N===Z?null:Z,se=null,ie(),Z&&t.querySelector(`[data-expand-alarm="${CSS.escape(Z)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const Z=R.dataset.expandWo??null;K=K===Z?null:Z,ie(),Z&&t.querySelector(`[data-expand-wo="${CSS.escape(Z)}"]`)?.focus({preventScroll:!0})})}),t.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const Z=k.find(ee=>ee.id===R.dataset.runFtt);Z&&Y(Z)})}),t.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{l&&(se=R.dataset.openSnooze??null,ie())})}),t.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{se=null,ie()}),t.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",Z=>{if(Z.preventDefault(),!l)return;const ee=R.dataset.snoozeForm;if(!ee)return;const Ee=new FormData(R),Se=String(Ee.get("duration")??"24h"),Xe=String(Ee.get("reason")??"").trim()||"现场核查中";te.set(ee,{duration:Se,reason:Xe}),L.delete(ee),se=null,M=`已限时忽略该告警（${Se} ｜ ${Xe}），可在「已忽略」页签中随时恢复。`,ie()})}),t.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!l)return;const Z=R.dataset.unsnooze;Z&&(te.delete(Z),M="已恢复该告警的实时监控。",ie())})}),t.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const Z=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(Z)}`})}),t.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const Z=R.dataset.locateHome??"";window.location.hash=Z?`#home?device=${encodeURIComponent(Z)}`:"#home"})}),t.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!l)return;X="";const Z=R.dataset.markActioned;try{await e.acknowledgeAlarm(Z,"现场自处理完成（Mark Actioned）"),pe.set(Z,"现场自处理完成"),L.delete(Z),M="已标记处置完成，系统将在未来 24 小时持续校验是否复发。",await Me()}catch(ee){X=ee instanceof Error?ee.message:String(ee),ie()}})}),t.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!l)return;X="";const Z=k.find(ee=>ee.id===R.dataset.toWo);if(Z)try{await e.createWorkOrder({floorId:Z.floorId,deviceId:Z.deviceId,alarmId:Z.id,title:`处置告警：${Z.title}`,description:Z.message}),M=`已将「${Z.title}」转为运维工单并同步 CMMS。`,await Me()}catch(ee){X=ee instanceof Error?ee.message:String(ee),ie()}})}),t.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!l)return;const Z=R.dataset.woStatus,ee=R.value;if(X="",ee==="cancelled"){if(e.mode!=="demo")return;const Ee=g.find(Se=>Se.id===Z);if(Ee){const Se=Ce(Ee);Se.cancelled=!0,Se.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),M="工单已移入「已取消」分类并锁定编辑。",ie()}return}if(ee==="resolved"||ee==="closed"){V=Z,me=ee,ie();return}try{await e.updateWorkOrderStatus(Z,ee);const Ee=g.find(Se=>Se.id===Z);Ee&&Ce(Ee).history.unshift({at:"刚刚",text:`状态变更为「${Ba[ee]}」`}),M="工单状态已更新并写入审计日志。",await Me()}catch(Ee){X=Ee instanceof Error?Ee.message:String(Ee),await Me()}})}),t.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{V=null,ie()}),t.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async Z=>{if(Z.preventDefault(),!l)return;const ee=R.dataset.closeWoForm,Ee=new FormData(R),Se=String(Ee.get("cause")??"").trim(),Xe=String(Ee.get("solution")??"").trim(),S=String(Ee.get("actualCost")??"").trim();try{await e.updateWorkOrderStatus(ee,me);const z=g.find(le=>le.id===ee);if(z){const le=Ce(z);le.cause=Se,le.solution=Xe,S&&(le.actualCost=S),le.history.unshift({at:"刚刚",text:`流转至「${Ba[me]}」｜ 根因：${Se}`})}V=null,K=ee,M=`工单已更新为「${Ba[me]}」，根因与方案已沉淀归档。`,await Me()}catch(z){X=z instanceof Error?z.message:String(z),ie()}})}),t.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!l)return;const Z=g.find(Se=>Se.id===R.dataset.woTask);if(!Z)return;const Ee=Ce(Z).tasks.find(Se=>Se.id===R.dataset.taskId);Ee&&(Ee.done=R.checked),ie()})})}await Me()}function Pl(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Ie("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Ie("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Ie("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Ie("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const Na=t=>Math.log(Math.tan(Math.PI/4+t*Math.PI/360)),zl=t=>(2*Math.atan(Math.exp(t))-Math.PI/2)*180/Math.PI;function Dn(t,e){const a=t.bounds;return{lng:a.west+e.x*(a.east-a.west),lat:zl(Na(a.north)+e.y*(Na(a.south)-Na(a.north))),crs:t.crs}}function Jo(t,e){const a=t.bounds;return{x:(e.lng-a.west)/(a.east-a.west),y:(Na(e.lat)-Na(a.north))/(Na(a.south)-Na(a.north))}}function Fn(t,e){if(!t||!wo(e)||e.crs!==t.crs)return!1;const{west:a,east:n,south:o,north:s}=t.bounds;return e.lng>=a&&e.lng<=n&&e.lat>=o&&e.lat<=s}function wo(t){return!!t&&Number.isFinite(t.lng)&&Math.abs(t.lng)<=180&&Number.isFinite(t.lat)&&Math.abs(t.lat)<85.1&&["GCJ02","WGS84","CGCS2000"].includes(t.crs)}function Nl(t,e,a,n,o,s,l){const d=H=>t.querySelector(H),p=d("[name=pAddr]"),u=d("#reg-places"),m=d("#reg-map"),v=d("[data-map-canvas]"),k=d("[data-map-image]"),g=d(".reg-map-pin"),A=d("[data-map-attribution]"),b=d("[data-map-toggle]"),y=d("[data-map-status]"),c=d("[data-search-status]");let E,C=!1,q=e.needsReview,O,N=!1,K=[],se=-1,V,me,L,te,pe={x:.5,y:.5},Fe=1,Re=0,Le=0,ae=1,re=1;const x=(H,xe,De)=>Math.max(xe,Math.min(De,H)),M=H=>{c.textContent=H,c.hidden=!H};function X(){clearTimeout(V),me?.abort(),K=[],se=-1,u.hidden=!0,p.setAttribute("aria-expanded","false"),p.removeAttribute("aria-activedescendant"),M("")}function ue(){if(!N||!O||!e.open||!v.clientWidth||!k.naturalWidth)return;const H=v.clientWidth,xe=v.clientHeight,De=Math.max(H/k.naturalWidth,xe/k.naturalHeight)*Fe;ae=k.naturalWidth*De,re=k.naturalHeight*De,Re=x(H/2-pe.x*ae,H-ae,0),Le=x(xe/2-pe.y*re,xe-re,0),pe={x:(H/2-Re)/ae,y:(xe/2-Le)/re},Object.assign(k.style,{width:ae+"px",height:re+"px",left:Re+"px",top:Le+"px"});const Be=e.pending??e.location;if(g.hidden=!Fn(O,Be),Be&&!g.hidden){const Ke=Jo(O,Be);g.style.left=Re+Ke.x*ae+"px",g.style.top=Le+Ke.y*re+"px"}}function Ce(){m.hidden=!e.open,b.setAttribute("aria-expanded",String(e.open)),d("[data-map-confirm]").disabled=!N||!Fn(O,e.pending),d("[data-map-use-address]").hidden=!e.nearby||!Fn(O,e.pending),e.open&&N&&e.pending&&!Fn(O,e.pending)&&(y.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),d(".reg-position").hidden=!e.needsReview&&!e.location&&!e.pending,d("[data-position-text]").textContent=e.needsReview?"地址已更改，请重新核对落点":e.pending?"落点待确认":e.location?"已确认项目落点":"",s()}async function Me(H){L?.abort(),te?.abort();const xe=L=new AbortController;O=void 0,N=!1,k.hidden=!0,g.hidden=!0,A.hidden=!0,y.textContent="正在读取底图…",Ce();try{if(!a)throw Error();const De=await a.frame({...n(),center:H,zoom:e.zoom},xe.signal);if(xe.signal.aborted||l.aborted)return;const Be=De.bounds;if(!wo({lng:Be.west,lat:Be.north,crs:De.crs})||!wo({lng:Be.east,lat:Be.south,crs:De.crs})||Be.west>=Be.east||Be.south>=Be.north)throw Error();const Ke=new URL(De.imageUrl,document.baseURI);if(Ke.origin!==location.origin||!/^https?:$/.test(Ke.protocol))throw Error();if(O=De,Fe=1,pe=H?.crs===De.crs?Jo(De,H):{x:.5,y:.5},k.src=Ke.href,await k.decode(),xe.signal.aborted||l.aborted)return;N=!0,k.hidden=!1,A.replaceChildren();const R=document.createElement("a");R.textContent=De.attribution,/^https:\/\//.test(De.attributionUrl)&&(R.href=De.attributionUrl,R.target="_blank",R.rel="noopener noreferrer"),De.extentLabel&&A.append(De.extentLabel+" · "),A.append(R),A.hidden=!1,y.textContent=e.nearby||(e.pending?"请核对落点":"点击地图选择位置"),ue(),Ce()}catch{if(xe.signal.aborted||l.aborted)return;y.textContent="此范围的底图暂不可用，可保留手填地址。",Ce()}}function Te(H){e.open||(q=e.needsReview),X(),e.open=!0,Ce(),Me(H??e.pending??e.location)}function Y(H){L?.abort(),te?.abort(),e.open=!1,H&&(E?.(),e.addressBeforeMap!==void 0&&(p.value=e.addressBeforeMap),e.needsReview=q),E=void 0,e.pending=void 0,e.nearby=void 0,e.addressBeforeMap=void 0,Ce(),b.focus({preventScroll:!0})}async function ie(H,xe){e.pending=H,e.source=xe,e.nearby=void 0,y.textContent="落点待确认",ue(),Ce(),te?.abort();const De=te=new AbortController;try{const Be=await a?.reverse(H,De.signal);if(De.signal.aborted||l.aborted)return;e.nearby=Be?.address??Be?.label,y.textContent=e.nearby?"附近："+e.nearby:"落点待确认",Ce()}catch{!De.signal.aborted&&!l.aborted&&(y.textContent="附近地址暂不可用，仍可确认落点")}}function G(H){const xe=K[H];if(!xe)return;X();const De=p.value,Be=e.needsReview;E=o(xe),e.needsReview=!!e.location,e.nearby=void 0,e.pending=void 0,e.addressBeforeMap=xe.point?De:void 0,wo(xe.point)?(Te(xe.point),q=Be,ie(xe.point,"search"),v.focus({preventScroll:!0})):(E=void 0,e.open&&Y(!1),Ce(),p.focus())}function B(){E=void 0,e.addressBeforeMap=void 0,X(),e.needsReview=!!e.location,e.pending=void 0,e.nearby=void 0,te?.abort(),e.open&&(L?.abort(),e.open=!1),Ce()}p.addEventListener("compositionstart",()=>{C=!0,X()}),p.addEventListener("compositionend",()=>{C=!1,W()}),p.addEventListener("input",W);function W(){B();const H=p.value.trim();if(C||H.length<2||!a)return;const xe=me=new AbortController;V=setTimeout(async()=>{try{const De=await a.search(H,n(),xe.signal);if(xe.signal.aborted||l.aborted)return;K=De.slice(0,8),u.replaceChildren(),se=-1,K.forEach((Be,Ke)=>{const R=document.createElement("div");R.id="reg-place-"+Ke,R.dataset.place=String(Ke),R.setAttribute("role","option"),R.setAttribute("aria-selected","false"),R.textContent=Be.label,u.append(R)}),u.hidden=!K.length,p.setAttribute("aria-expanded",String(!!K.length)),M(K.length?"":"未找到候选，可保留手填地址。")}catch{!xe.signal.aborted&&!l.aborted&&M("地址检索暂不可用，可保留手填地址。")}},250)}u.addEventListener("pointerdown",H=>H.preventDefault()),u.addEventListener("click",H=>{const xe=H.target.closest("[data-place]");xe&&G(Number(xe.dataset.place))}),p.addEventListener("blur",()=>X()),p.addEventListener("keydown",H=>{if(C||H.isComposing||H.keyCode===229||!K.length)return;if(H.key==="Enter"&&se>=0){H.preventDefault(),G(se);return}if(!["ArrowDown","ArrowUp"].includes(H.key))return;H.preventDefault(),se=x(se+(H.key==="ArrowDown"?1:-1),0,K.length-1),Array.from(u.children).forEach((De,Be)=>De.setAttribute("aria-selected",String(Be===se)));const xe=u.children[se];p.setAttribute("aria-activedescendant",xe.id),xe.scrollIntoView({block:"nearest"})}),b.onclick=()=>{e.open?Y(!0):(Te(),v.focus({preventScroll:!0}))},d("[data-map-confirm]").onclick=()=>{if(!N||!e.pending||!Fn(O,e.pending))return;const H=e.pending,xe=e.location;(!xe||xe.crs!==H.crs||xe.lng!==H.lng||xe.lat!==H.lat)&&(e.location={...H,confirmed:!0,source:e.source,confirmedAt:new Date().toISOString()}),e.addressBeforeMap=void 0,e.needsReview=!1,Y(!1)},d("[data-map-cancel]").onclick=()=>Y(!0),d("[data-map-address-only]").onclick=()=>{e.location=void 0,e.addressBeforeMap=void 0,e.needsReview=!1,Y(!1),p.focus()},d("[data-map-use-address]").onclick=()=>{e.nearby&&(e.addressBeforeMap??=p.value,p.value=e.nearby,s())};function ce(H){!O||!N||(O.extentLabel?(Fe=x(Fe*2**H,1,8),ue()):(e.zoom=x(e.zoom+H,3,18),Me(Dn(O,pe))))}t.querySelectorAll("[data-map-zoom]").forEach(H=>H.onclick=()=>ce(Number(H.dataset.mapZoom)));let ve;v.addEventListener("pointerdown",H=>{!N||H.button!==0||H.target.closest("button,a")||(v.setPointerCapture(H.pointerId),ve={id:H.pointerId,x:H.clientX,y:H.clientY,start:{...pe},moved:!1})}),v.addEventListener("pointermove",H=>{if(!ve||H.pointerId!==ve.id)return;const xe=H.clientX-ve.x,De=H.clientY-ve.y;Math.abs(xe)+Math.abs(De)>4&&(ve.moved=!0),ve.moved&&(pe={x:ve.start.x-xe/ae,y:ve.start.y-De/re},ue())}),v.addEventListener("pointercancel",()=>{ve=void 0}),v.addEventListener("pointerup",H=>{if(!ve||H.pointerId!==ve.id||!O||!N)return;const xe=ve;if(ve=void 0,xe.moved){if(!O.extentLabel){const Be={x:xe.start.x-(H.clientX-xe.x)/ae,y:xe.start.y-(H.clientY-xe.y)/re};Me(Dn(O,Be))}return}const De=v.getBoundingClientRect();ie(Dn(O,{x:x((H.clientX-De.left-Re)/ae,0,1),y:x((H.clientY-De.top-Le)/re,0,1)}),"map")}),v.addEventListener("keydown",H=>{if(H.target!==v||!O||!N)return;if(H.key==="Enter"||H.key===" "){H.preventDefault(),e.pending?d("[data-map-confirm]").focus():ie(Dn(O,pe),"map");return}const xe=+(H.key==="ArrowRight")-+(H.key==="ArrowLeft"),De=+(H.key==="ArrowDown")-+(H.key==="ArrowUp");if(xe||De){H.preventDefault();const Be=e.pending??e.location,Ke=Be?.crs===O.crs?Jo(O,Be):pe,R={x:x(Ke.x+xe*12/ae,0,1),y:x(Ke.y+De*12/re,0,1)};pe=R,ie(Dn(O,R),"map")}else(H.key==="+"||H.key==="-")&&(H.preventDefault(),ce(H.key==="+"?1:-1))}),t.addEventListener("keydown",H=>{C||H.isComposing||H.keyCode===229||H.key!=="Escape"||u.hidden&&!e.open||(H.preventDefault(),H.stopPropagation(),u.hidden?Y(!0):X())});const Ze=new ResizeObserver(ue);return Ze.observe(v),l.addEventListener("abort",()=>{X(),L?.abort(),te?.abort(),Ze.disconnect()},{once:!0}),e.open?Te():Ce(),{regionChanged:B}}function Ul(t){return{spatial:!!(t.createProject&&t.upsertBuilding&&t.upsertFloor&&t.upsertZone),createBuilding:!!t.createBuildingWithFloors,createDevice:!!t.createDeploymentDevice,manageDevice:!!(t.updateDeploymentDevice&&t.deleteDeploymentDevice),lightMarkers:!!(t.addLightMarker&&t.deleteLightMarker),meshRoles:!!t.updateMeshRole,edgeSync:!!t.syncEdgeGateway,deviceParams:!!t.saveDeviceParams,deviceGroups:!!(t.upsertDeviceGroup&&t.deleteDeviceGroup),floorDocs:!!t.attachFloorDoc,manageDocs:!!(t.deleteFloorDoc&&t.updateFloorDocCategory),manageConnections:!!(t.upsertConnection&&t.deleteConnection),restartEdge:!!t.restartEdgeService,stageSnapshot:!!t.saveDeliveryStageSnapshot,signOffDelivery:!!t.signOffDeliveryBatch,rejectDelivery:!!t.rejectDeliveryBatch,deferredFloors:!!t.toggleFloorDeferred}}function Ht(t){return(t instanceof Error?t.message:String(t)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const An={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"project"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},$o={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Bn={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},dn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区"},ls=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Ai=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],rs=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Vl=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function Ca(t){return!(t.category==="hvac"||t.category==="meter"||t.category!=="gateway"&&t.hardwareBinding&&Vl.has(t.hardwareBinding.protocol))}function Li(t){return`mesh-${t.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Nn(t,e){return t==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:t==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:t==="unknown"||!e?{label:"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function lo(t){const e=t.trim().toUpperCase();if(e==="RF"||e==="R"||e==="ROOF"||e.includes("屋面")||e.includes("屋顶")||e.includes("天面"))return 999;const a=e.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return e.startsWith("B")||e.includes("地下")||e.includes("负")?-Math.abs(n):n}const Vs={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ds={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Wl=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Hl(t){const e=t.toLowerCase();return e.endsWith(".xlsx")||e.endsWith(".xls")||e.endsWith(".csv")?"点位清单":e.endsWith(".doc")||e.endsWith(".docx")?"设备手册":e.endsWith(".dwg")||e.endsWith(".dxf")||e.endsWith(".png")||e.endsWith(".jpg")||e.endsWith(".jpeg")||e.endsWith(".webp")?"竣工图纸":e.endsWith(".pdf")?e.includes("手册")||e.includes("维保")?"设备手册":e.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function za(t){const a=t.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const o=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(o)return`B${Number(o[1])}`;const s=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(s){const u=/^\d+$/.test(s[1])?Number(s[1]):Vs[s[1]];if(u)return`B${u}`}if(/首层|一层/.test(a))return"1F";const l=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(l)return`${Number(l[1])}F`;const d=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const p=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(p){const u=/^\d+$/.test(p[1])?Number(p[1]):Vs[p[1]];if(u)return`${u}F`}return null}function _i(t){return new Promise((e,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?e(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${t.name}」失败`)),n.readAsDataURL(t)})}async function So(t,e=1600,a=.82){if(!t.size||t.type&&!t.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await _i(t);return typeof document>"u"?n:new Promise((o,s)=>{const l=new Image;l.onload=()=>{if(!l.naturalWidth||!l.naturalHeight){s(new Error("图片无法解码，请重新选择文件"));return}if(t.size<140*1024){o(n);return}try{const d=Math.min(1,e/Math.max(l.naturalWidth||1,l.naturalHeight||1)),p=Math.max(1,Math.round(l.naturalWidth*d)),u=Math.max(1,Math.round(l.naturalHeight*d)),m=document.createElement("canvas");m.width=p,m.height=u;const v=m.getContext("2d");if(!v){o(n);return}v.drawImage(l,0,0,p,u);const k=m.toDataURL("image/webp",a);o(k.length>0&&k.length<n.length?k:n)}catch{o(n)}},l.onerror=()=>s(new Error("图片无法解码，请移除后重新选择文件")),l.src=n})}function Ws(t){const e=t.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(e?.[1])return e[1].toUpperCase();const a=t.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||t.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function qi(t,e,a){return t.status!=="frozen"?!1:!t.deviceCount||t.verifiedCount!==t.deviceCount||!e?!0:e.snapshotSource==="legacy_missing"||!e.configSignature||!e.fttPassedAt||!is(e.devices,t.deviceCount,a)}function Zl(t,e){if(e.status!=="frozen")return!1;if(t.buildingDeliveries.some(s=>s.floorId===e.floorId&&s.id!==e.id&&s.status!=="draft"&&s.frozenAt>e.frozenAt)||t.planChangeAlerts[e.floorId]||t.edgeSyncByFloor[e.floorId]?.dirty)return!0;const n=t.deliverySnapshotMetaMap[e.id],o=t.floorCurrentSignatures[e.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&o&&n.configSignature!==o)}function ms(t,e){const a=t.floorCurrentSignatures[e];if(!a||t.planChangeAlerts[e]||t.edgeSyncByFloor[e]?.dirty)return null;for(const n of t.buildingDeliveries){if(n.floorId!==e||n.status==="draft")continue;const o=t.deliverySnapshotMetaMap[n.id];if(o&&o.snapshotSource!=="legacy_missing"&&o.devices.length>0&&o.configSignature===a&&(n.status==="delivered"||!qi(n,o,t.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function vn(t,e,a){const n=a??t.deliverySnapshotMetaMap[e.id]??null,o=Zl(t,e),s=!o&&qi(e,n,t.isDemoMode?"demo":"live"),l=e.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),d=ms(t,e.floorId),p=d?.batch.versionTag??"—";return e.status==="delivered"?{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:d?.batch.id===e.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:e.status==="draft"?{actionLabel:l?"已退回整改":"阶段留档",badgeLabel:l?"已退回":"阶段留档",badgeCls:l?"pacom-badge--critical":"pacom-badge--warning",validityLabel:l?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:l,canSignOff:!1,latestEffectiveVersion:p}:o?{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:s?{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:p}:{actionLabel:"已冻结",badgeLabel:"待签收",badgeCls:"pacom-badge--accent",validityLabel:"当前有效（待接收方签收）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(n?.configSignature&&t.floorCurrentSignatures[e.floorId]===n.configSignature&&t.session.scope.canReceiveDelivery&&t.session.scope.allowedFloorIds.includes(e.floorId)&&!t.deferredFloorIds.has(e.floorId)),latestEffectiveVersion:p}}function Mi(t,e,a){const n=a??gn(t,e);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const o=t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]),s=n.deferred?null:ms(t,e),l=n.deferred?"本期不纳入":s?.status==="delivered"?"已交付":s?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":o.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===o.length&&n.boundVerifiedCount===o.length&&n.onlineCount===o.length?"待执行自检":"实施中":"待配置",d=n.deferred?"pacom-badge--neutral":s?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":s?.status==="frozen"?"pacom-badge--accent":o.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:l,cls:d,currentVersionTag:s?.batch.versionTag??"",curDelivery:s}}function gn(t,e){const a=t.tree.floors.find(E=>E.id===e),n=t.floorDeviceLoadState?.[e],o=n?.state??"loaded",s=n?.message,l=o==="loaded"?t.buildingDevicesByFloor.get(e)??(e===t.activeFloorId?t.floorDevices:[]):[],d=t.deferredFloorIds.has(e),p=!!a?.plan,u=l.filter(E=>!!E.planPoint).length,m=l.filter(E=>E.physicalInstalled&&!!E.hardwareBinding).length,v=l.filter(E=>E.connectivity==="online").length,k=t.edgeSyncByFloor[e]??(e===t.activeFloorId?t.edgeSync:void 0),g=!k||k.dirty||!k.lastSyncedAt,A=t.planChangeAlerts[e]??null,b=la(a),y=!g&&!A&&!b?t.floorFttRecords[e]??null:null,c=[];return d||(o==="forbidden"?c.push(s||"无权查看本层设备（403）"):o==="error"?c.push(s||"设备列表加载失败"):(p||c.push("待上传平面底图"),l.length===0&&c.push("本层尚无登记设备"),l.length>0&&u<l.length&&c.push(`未标记 ${l.length-u} 台`),l.length>0&&m<l.length&&c.push(`待绑定或复核 ${l.length-m} 台`),l.length>0&&v<l.length&&c.push(`待入网或离线 ${l.length-v} 台`),g&&c.push("待同步边缘配置"),A&&c.push("换图后待核对点位"),b&&c.push("管理边界待复核"),a&&t.tree.zones.some(E=>E.floorId===e&&Wa(E,a))&&c.push("功能区轮廓待复核"),l.length>0&&!y&&c.push("尚未通过全层自检（FTT）"))),{hasPlan:p,deviceLoadState:o,deviceLoadError:s,deviceCount:l.length,placedCount:u,boundVerifiedCount:m,onlineCount:v,syncDirty:g,planAlert:A,fttRecord:y,deferred:d,blockers:c,readyForFormalFreeze:!d&&o==="loaded"&&l.length>0&&c.length===0}}function Gl(t,e){return(t.pointMappings??[]).map(a=>{const n=e.find(l=>l.id===a.deviceId&&l.projectId===t.projectId&&(!t.floorId||l.floorId===t.floorId)),o=n?.telemetry[a.pointKey],s=!!o&&o.value!=null&&Number.isFinite(Date.parse(o.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:o?.label??a.pointKey,value:s?`${o.value}${o.unit?" "+o.unit:""}`:"暂无采样",interval:"",lastSeen:s?o.collectedAt:"",quality:s?o.stale?"delayed":"online":"unknown"}})}function Ao(t,e){if(t.managedFloorMode==="selected")return[];const a=new Set(e.map(o=>za(o.name)??o.name.toUpperCase())),n=[];for(let o=1;o<=t.aboveFloors;o+=1){const s=`${o}F`;a.has(s)||n.push({kind:"above",level:o,name:s})}for(let o=1;o<=t.belowFloors;o+=1){const s=`B${o}`;a.has(s)||n.push({kind:"below",level:-o,name:s})}return t.hasRoof&&!a.has("RF")&&n.push({kind:"roof",level:99,name:"RF"}),n}function Ha(t,e){return`<button type="button" class="dep-info-btn" data-dep-info="${i(e)}" aria-label="${i(t)}" aria-expanded="false">${Ie("info",14)}</button>`}function Hs(){return{requestId:crypto.randomUUID(),name:"",projectType:"",province:"",city:"",address:"",timezone:"Asia/Shanghai",description:"",manualTimezone:!1,position:{needsReview:!1,open:!1,zoom:15},imageRead:0}}function Kl(t){const e=t.name.trim();return!e||t.position.needsReview||t.position.pending?null:{name:e,requestId:t.requestId,projectType:t.projectType||void 0,province:t.province||void 0,city:t.city||void 0,address:t.address.trim()||void 0,timezone:t.timezone,description:t.description.trim()||void 0,imageUrl:t.imageUrl||void 0,location:t.position.location}}function ta(t,e,a,n=o=>o){const o=e&&!t.includes(e)?[e,...t]:t;return(a===void 0?"":`<option value="">${i(a)}</option>`)+o.map(s=>`<option value="${i(s)}"${s===e?" selected":""}>${i(n(s))}</option>`).join("")}function Yl(t,e){return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="创建项目">
    <form class="dep-modal-card dep-object-form reg-form" data-create-project novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">创建项目</h3>
        ${e?`<p class="reg-org">所属机构　${i(e)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ie("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error></div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${i(t.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${ta(hi,t.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${ta(Object.keys(Va),t.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${t.province?"":"disabled"}>${ta(Va[t.province]??[],t.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Pl()}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${ta(yi,t.timezone,void 0,us)}</select></div>
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${i(t.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        <div><span class="reg-label" id="reg-image-label">项目图片</span><div class="reg-drop" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="项目封面预览" ${t.imageUrl?`src="${i(t.imageUrl)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${i(t.filename||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ie("upload",16)}<span data-upload-caption>${t.imageUrl?"更换图片":"上传图片"}</span>
          <input type="file" name="newProjCover" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="project" aria-label="${t.imageUrl?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${t.imageUrl?"":"hidden"}>移除图片</button></div></div>
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" aria-describedby="reg-submit-reason">创建项目</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Jl(t,e,a,n,o){const s=ae=>t.querySelector(ae),l=s("[name=pName]"),d=s("[name=pType]"),p=s("[name=pProvince]"),u=s("[name=pCity]"),m=s("[name=pAddr]"),v=s("[name=pTimezone]"),k=s("[name=pDescription]"),g=s("[type=submit]"),A=s(".dep-modal-body"),b=s("[data-object-error]"),y=s("[data-reg-drop]"),c=s("[data-object-image]"),E=s("[data-object-preview] img");let C=!1,q=!1,O=!1;m.value=e.address;function N(){Object.assign(e,{name:l.value,projectType:d.value,province:p.value,city:u.value,address:m.value,timezone:v.value,description:k.value});const ae=q?"正在创建项目":C?"正在读取图片":e.name.trim()?e.position.pending||e.position.needsReview?"请确认落点，或仅保留地址":"":"请先填写项目名称";g.setAttribute("aria-disabled",String(!!ae)),s("#reg-submit-reason").textContent=ae,g.textContent=q?"正在创建…":"创建项目";const re=O&&!e.name.trim();s("#reg-name-error").hidden=!re,l.setAttribute("aria-invalid",String(re))}function K(ae,re){p.value=ae;const x=Va[ae]??[];u.innerHTML=ta(x,x.includes(re)?re:x.length===1?x[0]:"","城市"),u.disabled=!ae,e.manualTimezone||(v.value=ml(ae))}function se(ae){const re={province:p.value,city:u.value,address:m.value,timezone:v.value},x=e.manualTimezone;return ae.province&&Object.hasOwn(Va,ae.province)&&K(ae.province,ae.city??""),ae.point?m.value=ae.address??ae.label:m.value="",N(),()=>{K(re.province,re.city),m.value=re.address,!x&&!e.manualTimezone&&(v.value=re.timezone)}}const V=Nl(t,e.position,a,()=>({province:p.value,city:u.value}),se,N,o);p.onchange=()=>{K(p.value,""),V.regionChanged(),N()},u.onchange=()=>{V.regionChanged(),N()},v.onchange=()=>{e.manualTimezone=!0,N()},t.addEventListener("input",N),t.addEventListener("change",N),wi(t);function me(){t.classList.toggle("reg-hidden-above",A.scrollTop>1),t.classList.toggle("reg-hidden-below",A.scrollHeight-A.clientHeight-A.scrollTop>1)}const L=new ResizeObserver(me);L.observe(A),L.observe(s(".reg-fields")),A.addEventListener("scroll",me,{passive:!0}),o.addEventListener("abort",()=>L.disconnect(),{once:!0});function te(){e.imageUrl?E.src=e.imageUrl:E.removeAttribute("src"),E.hidden=!e.imageUrl,s("[data-remove-photo]").hidden=!e.imageUrl,y.classList.toggle("reg-has-image",!!e.imageUrl);const ae=e.imageUrl?"更换图片":"上传图片";s("[data-upload-caption]").textContent=ae,c.setAttribute("aria-label",ae),s("[data-image-caption]").textContent=e.filename||"支持 JPG、PNG、WebP"}const pe=s("[data-image-status]");async function Fe(ae){if(!ae||q)return;const re=++e.imageRead;C=!0,N();try{if(!["image/jpeg","image/png","image/webp"].includes(ae.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");pe.textContent="正在读取图片…";const x=await So(ae,1400,.82);if(re!==e.imageRead||o.aborted)return;e.imageUrl=x,e.filename=ae.name,te(),pe.textContent=""}catch(x){re===e.imageRead&&!o.aborted&&(pe.textContent=x instanceof Error?x.message:"无法读取图片，请重新选择。")}finally{re===e.imageRead&&!o.aborted&&(C=!1,N())}}c.oncancel=()=>c.focus({preventScroll:!0}),c.onchange=()=>{const ae=c.files?.[0];c.value="",c.focus({preventScroll:!0}),Fe(ae)},s("[data-remove-photo]").onclick=()=>{++e.imageRead,C=!1,e.imageUrl=e.filename=void 0,te(),pe.textContent="",N(),c.focus({preventScroll:!0})},y.onclick=ae=>{!q&&!ae.target.closest("label,button,input")&&c.click()};let Re=0;const Le=()=>{Re=0,y.classList.remove("reg-drag-over"),pe.textContent=""};y.ondragenter=ae=>{!ae.dataTransfer?.types.includes("Files")||q||(ae.preventDefault(),++Re,y.classList.add("reg-drag-over"),pe.textContent="松开即可添加图片")},y.ondragover=ae=>{ae.dataTransfer?.types.includes("Files")&&(ae.preventDefault(),ae.dataTransfer.dropEffect=q?"none":"copy")},y.ondragleave=()=>{--Re<=0&&Le()},y.ondrop=ae=>{ae.preventDefault(),Le(),q||Fe(ae.dataTransfer?.files[0])},t.onsubmit=async ae=>{if(ae.preventDefault(),q||C)return;O=!0,N();const re=Kl(e);if(!re){e.name.trim()?s("[data-map-toggle]").focus():l.focus();return}q=!0,b.textContent="",N(),t.setAttribute("aria-busy","true");const x=[...t.querySelectorAll("input,select,textarea,button")].filter(M=>!M.disabled);x.forEach(M=>M.disabled=!0);try{await n(re)}catch(M){o.aborted||(b.textContent=M instanceof Error?M.message:"创建失败，请重试。",b.scrollIntoView({block:"nearest"}))}finally{o.aborted||(q=!1,t.removeAttribute("aria-busy"),x.forEach(M=>M.disabled=!1),N())}},te(),N()}function Oi(t){return t.connectivity==="unknown"||!t.hardwareBinding&&t.connectivity!=="offline"}function Ri(t){const e=t.listSearch.trim().toLowerCase();return t.floorDevices.filter(a=>{const n=t.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Oi(a)||n==="unverified"&&a.physicalInstalled||t.listCategoryFilter!=="all"&&a.category!==t.listCategoryFilter)return!1;const o=a.hardwareBinding;return[a.name,t.getZoneLabel(a.logicalZoneId),o?.protocol,o?.networkAddress,o?.portOrChannel].some(s=>s?.toLowerCase().includes(e))})}function Ql(t,e,a){if(e.mode!==a||e.requestId!==t.requestId||e.kind!==t.kind||e.objectId!==t.objectId||!Array.isArray(e.results))throw new Error("回执与请求不匹配");const n=t.kind==="connection_probe"?[t.objectId]:t.deviceIds;if(new Map(e.results.map(d=>[d.targetId,d])).size!==e.results.length||e.results.some(d=>!n.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const s=e.results.filter(d=>d.status==="confirmed").length,l=e.results.filter(d=>d.status==="failed").length;return{confirmed:s,failed:l,waiting:n.length-s-l,total:n.length}}function Ti(t,e){const a=new Set(e.map(l=>l.id)),n=new Map;let o=0;for(const{matchedFloorId:l}of t)!l||!a.has(l)?o++:n.set(l,(n.get(l)??0)+1);const s=new Set([...n].filter(([,l])=>l>1).map(([l])=>l));return{ready:t.length>0&&!o&&!s.size&&t.every(l=>!l.file.type||l.file.type.startsWith("image/")),counts:n,duplicates:s,missing:o}}function cn(t,e,a){return t.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:e.level==="all-projects"?!0:n.projectId!==e.projectId?!1:e.level==="project"?!0:n.buildingId===e.buildingId&&(e.level==="building"||n.floorId===e.floorId))}function jo(t){return t.status==="degraded"||t.status==="disconnected"}function Xl(t,e){if(!e)return t.name;const a=t.name.split(/\s+/),n=e.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):t.name}function ya(t,e,a=""){if(e?.level==="all-projects")return e;const n=e?.projectId??a,o=t.projects.find(s=>s.id===n)??t.projects.find(s=>s.id===a)??t.projects[0];if(!o)return{level:"all-projects"};if(e?.level==="building"||e?.level==="floor"){const s=t.buildings.find(l=>l.id===e.buildingId&&l.projectId===e.projectId&&l.projectId===o.id);if(s)return e.level==="floor"&&t.floors.some(l=>l.id===e.floorId&&l.buildingId===s.id)?e:{level:"building",projectId:o.id,buildingId:s.id}}return{level:"project",projectId:o.id}}function Lo(t,e){return t.buildings.filter(a=>e.level==="all-projects"||a.projectId===e.projectId&&(e.level==="project"||a.id===e.buildingId))}function xa(t,e,a=!1){const n=t.floors.find(l=>l.id===e);if(!n)return"";const o=t.buildings.find(l=>l.id===n.buildingId),s=a&&t.projects.find(l=>l.id===o?.projectId);return[s&&s.name,o?.name,n.name].filter(Boolean).join(" / ")}function Bi(t,e){const a=t.viewScope.level==="all-projects"&&t.tree.projects.find(n=>n.id===e.projectId);return[a&&a.name,e.name].filter(Boolean).join(" / ")}function er(t,e){const a=e==="device"?"新增设备":"新建分组",n=Lo(t.tree,t.viewScope).map(o=>{const s=t.sortedBuildingFloors(o.id).reverse();return s.length?`<optgroup label="${i(Bi(t,o))}">
      ${s.map(l=>`<option value="${i(l.id)}">${i(o.name+" / "+l.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ie("x",16)}</button>
      </div>
      <div class="dep-modal-body">
        <label class="dep-field"><span class="dep-field-label">所属楼层</span>
          <select name="target" class="pacom-select" required autofocus><option value="">选择楼层</option>${n}</select>
        </label>
      </div>
      <div class="dep-modal-foot">
        <button type="button" class="pacom-btn" data-close-modals>取消</button>
        <button type="submit" class="pacom-btn pacom-btn--primary">下一步</button>
      </div>
    </form>
  </dialog>`}function tr(t,e){const a=Lo(t.tree,t.viewScope),n=t.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":t.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function o(s){const l=t.buildingDevicesByFloor.get(s.id)??[];if(t.activeNav==="device_groups"){const d=e.get(s.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(t.activeNav==="device_network"){const d=l.filter(p=>p.category==="gateway").length;return l.length?`${d} 网关 · ${l.length-d} 末端`:"暂无设备"}return s.plan?l.length?`${l.filter(d=>d.planPoint).length} / ${l.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(s=>{const l=t.sortedBuildingFloors(s.id).reverse();return`<section class="dep-directory-building"><header><h4>${i(Bi(t,s))}</h4><span>${l.length} 个楼层</span></header>
        ${l.length?`<div class="dep-directory-floors">${l.map(d=>{const p=o(d);return`<button type="button" data-deploy-floor="${i(d.id)}" aria-label="${i(xa(t.tree,d.id,!0))}，${i(p)}">
            <strong>${i(d.name)}</strong><small>${i(p)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}const ar={};function Pi(t,e,a){const n=(o,s)=>`<button type="button" data-rail-scroll="${o}" aria-label="${s}">${Ie("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层"><span class="dep-rail-slider" aria-hidden="true"></span>${t.map(o=>`<button type="button" data-${a}="${i(o.id)}" data-rail-pick aria-label="${i(o.name)}" aria-pressed="${o.id===e}" tabindex="${o.id===e?0:-1}">${i(o.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function nr(t){const e=t.location;if(!e||!Number.isFinite(e.lng)||!Number.isFinite(e.lat)||Math.abs(e.lng)>180||Math.abs(e.lat)>90)return null;const a=e.crs;return`${e.lng.toFixed(6)}, ${e.lat.toFixed(6)} (${a})`}function or(t,e){const a=t.location;if(!a||!Number.isFinite(a.lng)||!Number.isFinite(a.lat)||Math.abs(a.lng)>180||Math.abs(a.lat)>90)return null;const n=(ar?.VITE_EXTERNAL_MAP_BASE_URL??"").trim();if(!n)return null;const o=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(t.name)).replaceAll("{crs}",encodeURIComponent(o));const s=n.includes("?")?"&":"?",l=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:t.name,crs:o});return`${n}${s}${l}`}function Zs(t,e,a=1){if(!t.naturalWidth||!t.naturalHeight||!e.clientHeight||!e.clientWidth)return;const n=.85*a*Math.min(e.clientWidth/t.naturalWidth,e.clientHeight/t.naturalHeight);t.style.width=`${t.naturalWidth*n}px`,t.style.height="auto",t.dataset.fitReady="true"}function sr(t,e){const a=t.querySelector("[data-spatial-tree]"),n=a?.querySelector(".dep-tree-scene"),o=n?.querySelector("svg.dep-tree-edges"),s=t.querySelector(".dep-floor-workbench"),l=t.querySelector('[data-role="dep-stage"]'),d=t.querySelector(".dep-floor-rail"),p=d?.querySelector(".dep-rail-scroll"),u=Array.from(d?.querySelectorAll("[data-rail-pick]")??[]),m=u.find(C=>C.getAttribute("aria-pressed")==="true"),v=d?.querySelector(".dep-rail-slider");if(!n&&!s&&!l&&!d)return()=>{};v&&e.sliderY!==void 0&&(v.style.transition="none",v.style.transform=`translateY(${e.sliderY}px)`,v.getBoundingClientRect(),v.style.transition="");function k(){if(!n||!o)return;n.style.zoom=String(e.projectZoom);const C=n.querySelector(".dep-tree-root");if(!C)return;const q=n.getBoundingClientRect(),O=C.getBoundingClientRect(),N=e.projectZoom,K=t.querySelector("[data-tree-zoom-label]");K&&(K.textContent=`${Math.round(100*N)}%`);const se=Array.from(n.querySelectorAll(".dep-project-building-card")).map(V=>{const me=V.getBoundingClientRect(),L=O.right<me.left,te=((L?O.right:O.left+O.width/2)-q.left)/N,pe=((L?O.top+O.height/2:O.bottom)-q.top)/N,Fe=((L?me.left:me.left+me.width/2)-q.left)/N,Re=((L?me.top+me.height/2:me.top)-q.top)/N;return`<path d="${L?`M${te} ${pe} H${(te+Fe)/2} V${Re} H${Fe}`:`M${te} ${pe} V${(pe+Re)/2} H${Fe} V${Re}`}" class="${V.querySelector("[data-drill-building]")?.dataset.drillBuilding===e.activeBuilding?"is-active":""}"/>`}).join("");o.innerHTML!==se&&(o.innerHTML=se)}function g(){if(k(),m&&v&&(e.sliderY=m.offsetTop+(m.offsetHeight-32)/2,v.style.transform=`translateY(${e.sliderY}px)`),s){s.classList.toggle("is-detail-closed",!e.detail);const q=s.querySelector(".dep-fit-area");q&&s.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(O=>Zs(O,q,e.floorZoom))}const C=l?.querySelector(".pacom-plan-img");C&&l&&Zs(C,l)}function A(C){if(!p)return;const q=p.getBoundingClientRect(),O=C.getBoundingClientRect();O.top<q.top?p.scrollTop+=O.top-q.top:O.bottom>q.bottom&&(p.scrollTop+=O.bottom-q.bottom)}d?.addEventListener("keydown",C=>{if(!(C.target instanceof HTMLButtonElement))return;const q=u.indexOf(C.target);if(q<0)return;const O={ArrowUp:q-1,ArrowDown:q+1,Home:0,End:u.length-1}[C.key];if(O===void 0)return;C.preventDefault();const N=u[Math.max(0,Math.min(O,u.length-1))];u.forEach(K=>{K.tabIndex=K===N?0:-1}),N.focus({preventScroll:!0}),A(N)}),d?.querySelectorAll("[data-rail-scroll]").forEach(C=>C.onclick=()=>p?.scrollBy({top:(C.dataset.railScroll==="up"?-1:1)*Math.max(44,(p?.clientHeight??88)-44),behavior:"smooth"})),t.querySelectorAll("[data-spatial-zoom]").forEach(C=>C.onclick=()=>{const q=n?"projectZoom":"floorZoom";e[q]=C.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((e[q]+Number(C.dataset.spatialZoom))*10)/10)),C.dataset.spatialZoom==="reset"&&a&&a.scrollTo(0,0),g()});const b=s?.querySelector("[data-floor-inspector]"),y=()=>{b&&(b.textContent=e.detail?"收起详情":"展开详情",b.setAttribute("aria-expanded",String(e.detail)))};b&&(b.onclick=()=>{e.detail=!e.detail,y(),g()},y());const c=new ResizeObserver(g);[n,s,s?.querySelector(".dep-fit-area"),l,p].forEach(C=>{C&&c.observe(C)});const E=new MutationObserver(()=>g());return s&&E.observe(s,{childList:!0,subtree:!0}),t.addEventListener("load",g,!0),a?.addEventListener("focusin",C=>{const q=C.target.closest(".dep-project-building-card");q&&(e.activeBuilding=q.querySelector("[data-drill-building]")?.dataset.drillBuilding),k()}),g(),m&&A(m),a?.scrollTo(e.scrollLeft??0,e.scrollTop??0),()=>{a&&(e.scrollLeft=a.scrollLeft,e.scrollTop=a.scrollTop),c.disconnect(),E.disconnect(),t.removeEventListener("load",g,!0)}}function zi(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ie("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ie("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ie("minus",16)}</button></div>`}function Ni(t,e=t.floorDevices){if(!e.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(t.floorDevices.map(s=>[s.id,s])),n=new Set(e.map(s=>s.category==="gateway"?s.id:s.hardwareBinding?.gatewayId??"")),o=s=>{const l=Nn(s.connectivity,!!s.hardwareBinding),d=s.hardwareBinding,p=[t.tree.projects.find(u=>u.id===s.projectId)?.name,t.tree.buildings.find(u=>u.id===s.buildingId)?.name,t.tree.floors.find(u=>u.id===s.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${i(s.id)}"><strong>${i(s.name)}</strong>${s.category==="gateway"?`<small>${i(p)}</small>`:""}<span>${i(t.getZoneLabel(s.logicalZoneId))} · ${i(l.label)}</span><small>${i(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(s=>{const l=a.get(s),d=e.filter(p=>p.category!=="gateway"&&(p.hardwareBinding?.gatewayId??"")===s);return`<div class="dep-graph-branch"><div class="dep-graph-root">${l?o(l):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(p=>`<li data-binding-to="${i(p.id)}" class="${p.connectivity==="offline"?"is-offline":""}">${o(p)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function _o(t,e,a,n){return`<div class="dep-review-switch" role="group" aria-label="${i(t)}">${a.map(([o,s])=>`<button type="button" data-${e}="${i(o)}" aria-pressed="${o===n}">${i(s)}</button>`).join("")}</div>`}function Gs(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function ir(t){const{tree:e,canEdit:a,caps:n,viewScope:o}=t;if(!e.projects.length)return Za(a,n.spatial,"plug");const s=cn(t.connections,o,t.session.scope),l=o.level==="all-projects"?e.projects.length:1,d=l-t.unreadConnectionProjects,p=t.unreadConnectionProjects>0,u=p?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${l} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",m=V=>[e.projects.find(me=>me.id===V.projectId)?.name,e.buildings.find(me=>me.id===V.buildingId)?.name,e.floors.find(me=>me.id===V.floorId)?.name].filter(Boolean).join(" / "),v=V=>i(Xl(V,o.level==="floor"?e.floors.find(me=>me.id===V.floorId)?.name:void 0)),k=t.connSearch.trim().toLowerCase(),g=s.filter(V=>(t.connStatusFilter==="all"||(t.connStatusFilter==="attention"?jo(V):t.connStatusFilter===V.status))&&[V.name,V.protocol,V.endpoint,m(V)].some(me=>me.toLowerCase().includes(k))),A=s.filter(jo),b=g.find(V=>V.id===t.expandedConnId),y=[...t.buildingDevicesByFloor.values()].flat(),c=Gs(a,n.manageConnections,"接入服务尚未提供编辑能力"),E=Gs(a,t.canDiagnose,"诊断服务尚未接通"),C=V=>{const me=Gl(V,y);return me.length?me.map(L=>`<div class="pacom-setting-row"><div><strong>${i(L.pointName)}</strong><div>${i(L.deviceName)} · ${i(L.value)} · ${i(L.lastSeen||"暂无采样时间")}${L.quality==="delayed"?" · 过期":""}</div></div>${L.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${i(L.deviceId)}" data-conn-jump-floor="${i(y.find(te=>te.id===L.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},q=V=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${i(V.id)}" ${E}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${i(V.id)}" aria-label="更多通道操作" aria-expanded="${t.connMenuOpenId===V.id}">更多</button>${t.connMenuOpenId===V.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${i(V.id)}" data-endpoint-val="${i(V.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${i(V.id)}" ${c}>编辑</button><button class="pacom-btn" data-del-conn="${i(V.id)}" ${c}>删除</button></div>`:""}</div>`,O=V=>`<span class="pacom-badge ${$o[V.status]?.cls}">${$o[V.status]?.label??"未知"}</span>`,N=V=>s.reduce((me,L)=>me+L[V],0),K=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${g.map(V=>`<tr><td><strong>${v(V)}</strong>${o.level!=="floor"?`<small>${i(m(V))}</small>`:""}</td><td>${i(V.protocol.toUpperCase())}</td><td>${i(V.endpoint)}</td><td>${V.collectedPoints} 采集 / ${V.calculatedPoints} 计算</td><td>${O(V)}</td><td><button class="pacom-btn" data-expand-conn="${i(V.id)}" aria-expanded="${b?.id===V.id}">点位</button>${q(V)}</td></tr>${b?.id===V.id?`<tr class="pacom-table-detail-row"><td colspan="6">${C(V)}</td></tr>`:""}`).join("")}</tbody></table></div>`,se=`<div class="dep-review-split"><div class="dep-connection-graph">${g.map(V=>{const me=y.find(L=>L.id===V.gatewayId);return`<div class="dep-channel-path" data-channel="${i(V.id)}" data-state="${i(V.status)}"><span class="dep-graph-node ${me?"":"is-unknown"}">${i(me?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${i(V.id)}" aria-pressed="${b?.id===V.id}"><strong>${v(V)}</strong><small>${i(V.protocol.toUpperCase())} · ${i(V.endpoint)}</small>${O(V)}</button><i></i><span class="dep-graph-node ${V.pointMappings?.length?"":"is-unknown"}">${V.pointMappings?.length?`已映射 ${V.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${b?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${i(b.id)}" aria-label="关闭通道详情">×</button><h3>${v(b)}</h3><p>${i(m(b))}</p><p>端点　${i(b.endpoint)}</p><p>最近心跳　${i(b.lastHeartbeatAt||"暂无记录")}</p>${C(b)}${q(b)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${u}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${s.filter(V=>V.status==="connected").length} / ${s.length}`:"未知"}</b></span><span>登记采集点 <b>${d?N("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?N("calculatedPoints"):"未知"}</b></span></div>
    ${A.length?`<div class="dep-issue-line">${A.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${i(A[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${_o("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],t.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${i(t.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(V=>`<option value="${V}" ${t.connStatusFilter===V?"selected":""}>${V==="attention"?"异常（降级或断开）":$o[V]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${g.length?t.connViewMode==="list"?K:se:`<div class="pacom-empty-state">${d?p?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function pn(t){const e=t.viewScope;return Lo(t.tree,e).flatMap(n=>t.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>t.session.scope.allowedFloorIds.includes(n.id)&&(e.level!=="floor"||n.id===e.floorId))}function Ks(t){const e=t.viewScope;return e.level==="all-projects"?"全部授权项目":[t.tree.projects.find(a=>a.id===e.projectId)?.name,e.level!=="project"&&t.tree.buildings.find(a=>a.id===e.buildingId)?.name,e.level==="floor"&&t.tree.floors.find(a=>a.id===e.floorId)?.name].filter(Boolean).join(" / ")}function lr(t){const{tree:e,canEdit:a,caps:n}=t;if(e.projects.length===0)return Za(a,n.spatial,"clipboard-check");const o=pn(t),s=x=>xa(e,x,t.viewScope.level==="all-projects"),l=t.buildingDeliveries.filter(x=>o.some(M=>M.id===x.floorId)),d=new Map(o.map(x=>[x.id,gn(t,x.id)])),p=o.filter(x=>!d.get(x.id)?.deferred),u=o.length-p.length,m=p.filter(x=>!!x.plan).length,v=p.filter(x=>d.get(x.id)?.deviceLoadState==="loaded"),k=p.length-v.length,g=v.flatMap(x=>t.buildingDevicesByFloor.get(x.id)??[]),A=g.filter(x=>!!x.planPoint).length,b=g.filter(x=>x.connectivity==="online").length,y=g.filter(x=>x.physicalInstalled&&!!x.hardwareBinding).length,c=v.filter(x=>d.get(x.id)?.deviceCount),E=c.filter(x=>t.edgeSyncByFloor[x.id]?.lastSyncedAt&&!t.edgeSyncByFloor[x.id]?.dirty).length,C=c.filter(x=>!!d.get(x.id)?.fttRecord).length,q=v.filter(x=>!d.get(x.id)?.deviceCount),O=`${c.length} 层已有登记设备 · ${q.length} 层待登记`,N=k?[v.length?`已读 ${v.length} 层中，${O}`:"设备登记状态待核实",`${k} 层读取失败/无权`].join(" · "):O,K=new Map(o.map(x=>[x.id,Mi(t,x.id,d.get(x.id))])),se=p.filter(x=>K.get(x.id)?.curDelivery?.status==="delivered").length,V=p.filter(x=>K.get(x.id)?.curDelivery?.status==="frozen").length,me=p.filter(x=>d.get(x.id)?.readyForFormalFreeze&&!K.get(x.id)?.curDelivery).length,L=[];me>0&&L.push(`待冻结 ${me} 层`),V>0&&L.push(`待签收 ${V} 层`),se>0&&L.push(`已交付 ${se} 层`);const te=t.acceptanceFilter,pe=te==="active"?c:te==="pending"?q:o,Fe=[["底图",m,p.length,"层"],["设备标记",A,g.length,"台"],["现场核验",y,g.length,"台"],["设备在线",b,g.length,"台"],["边缘同步",E,c.length,"层"],["全层自检",C,c.length,"层"],["签收交付",se,p.length,"层"]],Re=c.flatMap(x=>(t.buildingDevicesByFloor.get(x.id)??[]).flatMap(M=>{const X=M.planPoint?!M.hardwareBinding||!M.physicalInstalled?"待绑定或复核":M.connectivity!=="online"?"待恢复连接":"":"待标记";return X?[{floor:x,device:M,problem:X}]:[]})),Le=c.find(x=>!K.get(x.id)?.curDelivery)??c.find(x=>K.get(x.id)?.curDelivery?.status==="frozen")??p[0],ae=()=>{if(!Le)return"";const x=i(Le.id),M=(Me,Te)=>`<div class="dep-issue-line"><span>下一步 · ${i(s(Le.id))}</span><button class="pacom-btn pacom-btn--primary" ${Te}>${i(Me)}</button></div>`,X=d.get(Le.id),ue=K.get(Le.id)?.curDelivery;if(X.deviceLoadState!=="loaded")return X.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':M("重新读取设备",'data-refresh-dep="1"');if(ue?.status==="delivered")return"";if(ue)return M("查看交付快照",`data-open-snapshot="${i(ue.batch.id)}"`);if(!a)return"";if(!X.hasPlan||X.blockers.some(Me=>Me.includes("边界")||Me.includes("轮廓")))return M("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${x}"`);if(X.planAlert)return M("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${x}"`);const Ce=Re.find(Me=>Me.floor.id===Le.id);return Ce?M(`处理 ${Ce.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${x}" data-matrix-device="${i(Ce.device.id)}"`):X.deviceCount?X.syncDirty?M("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${x}"`):!X.fttRecord&&t.canDiagnose?M("执行全层自检",`data-floor-ftt="${x}"`):X.readyForFormalFreeze?M("冻结本层基线",`data-open-freeze-floor="${x}"`):"":M("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${x}"`)},re=t.batchFttResult&&o.some(x=>x.id===t.batchFttResult?.floorId)&&!t.planChangeAlerts[t.batchFttResult.floorId]&&!t.edgeSyncByFloor[t.batchFttResult.floorId]?.dirty&&(t.batchFttResult.failed>0||t.floorFttRecords[t.batchFttResult.floorId])?t.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">${new Set(o.map(x=>x.buildingId)).size} 栋楼宇 · ${o.length} 个楼层</span>${_o("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],t.progressView)}</div>
    ${t.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${p.length} 层 · 暂缓 ${u} 层 · ${N}</p>
    <div class="dep-progress-steps">${Fe.map(([x,M,X,ue])=>{const Ce=k>0&&x!=="底图",Me=Ce?v.length&&X&&x!=="签收交付"?`已读 ${M} / ${X} ${ue} · 部分楼层未读取`:"数据未读全":X?`${M} / ${X} ${ue}`:"不适用";return`<div><span>${x}</span><strong>${Me}</strong>${X&&!Ce?`<progress aria-label="${x}" value="${M}" max="${X}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${t.viewScope.level==="floor"?ae():""}
    ${Re.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Re.length} 台</span></h3>${Re.map(({floor:x,device:M,problem:X})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${i(x.id)}" data-matrix-device="${i(M.id)}"><strong>${i(M.name)}</strong><span>${i(s(x.id))} · ${X}</span>${Ie("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${re?`<div class="pacom-banner ${re.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${t.isDemoMode?"演示模拟回读":"FTT"} ｜ ${i(re.floorName)} ｜ ${re.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${re.passed}/${re.total} 台${re.failedNames.length?` ｜ 异常：${i(re.failedNames.join("、"))}`:t.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ie("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${L.length>0?`当前验收进展：${L.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",o.length],["active","已登记设备",c.length],["pending","待登记设备",q.length]].map(([x,M,X])=>{const ue=x==="all"||!k?X:v.length?`已读 ${X}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${te===x}" id="dep-accept-tab-${x}" aria-controls="dep-accept-floor-panel" data-acc-filter="${x}">${M} ${ue}</button>`}).join("")}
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
                  ${pe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${k&&te!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中添加楼宇和楼层。</span>"}</div></td></tr>`:pe.map(x=>{const M=t.buildingDevicesByFloor.get(x.id)??[],X=e.zones.filter(ce=>ce.floorId===x.id),ue=d.get(x.id),Ce=M.some(ce=>ce.connectivity!=="online"&&!Ca(ce)),Me=Ce?"device_list":"device_network",Te=K.get(x.id),Y=Te.curDelivery,ie=t.buildingDeliveries.find(ce=>ce.floorId===x.id&&ce.status!=="draft"),G=Te.label,B=Te.cls,W=n.deferredFloors&&!Y;return`
                              <tr style="${ue.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${i(s(x.id))}</strong>
                                    <span class="pacom-row-sub">${x.areaSqm?`${x.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Te.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${i(Te.currentVersionTag)}</div>`:ie?`<div class="pacom-row-sub dep-nowrap">历史 ${i(ie.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${i(x.id)}">
                                    <span class="pacom-dot ${ue.planAlert?"pacom-dot--warning":ue.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${ue.planAlert?"换图待核对":ue.hasPlan?`已传图 ｜ ${X.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${ue.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${ue.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${i(x.id)}">
                                        <span class="pacom-dot ${M.length>0&&ue.placedCount===M.length&&!ue.planAlert?"pacom-dot--online":M.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${M.length>0?`${ue.placedCount}/${M.length}`:a?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${ue.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${M.length?"":"disabled"} data-matrix-nav="${Me}" data-matrix-floor="${i(x.id)}" ${Ce?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${M.length>0&&ue.onlineCount===M.length?"pacom-dot--online":M.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${M.length>0?`${ue.onlineCount}/${M.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${ue.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${M.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${i(x.id)}">
                                        <span class="pacom-dot ${M.length>0&&ue.boundVerifiedCount===M.length?"pacom-dot--online":M.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${M.length>0?`${ue.boundVerifiedCount}/${M.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${B}" title="${i(ue.blockers.join("；"))}">${G}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${W?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${i(x.id)}" data-defer-next="${ue.deferred?"0":"1"}" ${a?"":'disabled title="当前角色为只读权限"'}>${ue.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!ue.deferred&&M.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${i(x.id)}" ${!a||!t.canDiagnose||ue.blockers.some(ce=>!ce.includes("FTT"))?`disabled title="${i(ue.blockers.filter(ce=>!ce.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${Y?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${i(Y.batch.id)}">查看交付</button>`:Y?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${i(Y.batch.id)}">${vn(t,Y.batch).canSignOff&&n.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${i(x.id)}" ${a?"":'disabled title="当前角色为只读权限"'}>${ue.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Ha("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${l.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':l.map(x=>{const M=s(x.floorId),X=vn(t,x),ue=t.deliverySnapshotMetaMap[x.id];return`
                          <tr style="${X.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${i(x.versionTag)}</div>

                            </td>
                            <td>${i(M)}</td>
                            <td><strong>${x.verifiedCount}</strong> / ${x.deviceCount} 台</td>
                            <td>
                              <div>${i(x.frozenBy)}${X.isRejected&&ue?.rejectedBy?` → ${i(ue.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${i(x.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${X.badgeCls}">${X.badgeLabel}</span><div class="pacom-row-sub">${X.actionLabel} · ${i(X.validityLabel)}</div>${x.status==="frozen"&&(X.missingEvidence||X.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${X.canSignOff&&n.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${i(x.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${i(x.id)}">${x.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ys(t,e){if(!(e instanceof HTMLElement)||!t.contains(e))return;const a=[...e.attributes].find(o=>o.name==="name"||o.name.startsWith("data-"))??[...e.attributes].find(o=>["id","aria-label","type"].includes(o.name));if(!a)return;const n=`${e.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...t.querySelectorAll(n)].indexOf(e)}}function Qo(t,e){const a=e&&t.querySelectorAll(e.selector)[e.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function rr(t){const e=new Map,a=()=>[...t.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=o=>o?.getAttribute("aria-label")??"";return function(){const s=a().filter(g=>g.open),l=s.at(-1),d=document.activeElement,p=Ys(l??t,d),u=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),m=d?.closest("[popover]")?.id,v=m?t.querySelector(`[popovertarget="${CSS.escape(m)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),k=Ys(t,v??null);return function(){if(!t.isConnected)return;const A=a(),b=A.at(-1),y=l&&!A.some(E=>n(E)===n(l)),c=y?e.get(n(l)):void 0;for(const E of s)A.some(C=>n(C)===n(E))||e.delete(n(E));b&&!s.some(E=>n(E)===n(b))&&e.set(n(b),k??p);for(const E of A)s.some(C=>n(C)===n(E))&&E.setAttribute("data-redrawn",""),E.showModal();if(b){if(y&&Qo(b,c)||n(b)===n(l)&&Qo(b,p))return;(b.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??b.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else y?Qo(t,c)||(t.querySelector("[data-open-new-proj]:not(:disabled)")??t.querySelector("[data-project-config-heading]")??t.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):u&&t.querySelector(`[role="tablist"][aria-label="${CSS.escape(u)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function dr(t,e){const a=[...e.querySelectorAll("dialog:modal")].at(-1);if(!a||t.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(l=>l.tabIndex>=0&&!l.matches(":disabled")&&l.getClientRects().length&&getComputedStyle(l).visibility==="visible"),o=n[0],s=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(t.shiftKey?o:s))&&(t.preventDefault(),(t.shiftKey?s:o)?.focus())}function un(t,e){return t==="roof"?{kind:t,level:kt.roofLevel,name:"RF"}:t==="below"?{kind:t,level:-e,name:`B${e}`}:{kind:t,level:e,name:`${e}F`}}function Js(t){if(t==="RF")return un("roof",kt.roofLevel);const e=/^(\d+)F$/.exec(t),a=/^B(\d+)$/.exec(t),n=e??a;if(!n)return null;const o=Number(n[1]),s=e?"above":"below";return!Number.isSafeInteger(o)||o<1||o>kt[s]?null:un(s,o)}function xo(t){if(t.floorMode!=="whole"&&t.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const e=[];if(t.floorMode==="whole"){const a=t.above.trim(),n=t.below.trim();if(!/^\d+$/.test(a)||Number(a)>kt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${kt.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>kt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${kt.below} 的整数，未填写表示无地下楼层。`};for(let o=1;o<=Number(a);o+=1)e.push(un("above",o));for(let o=1;o<=Number(n);o+=1)e.push(un("below",o));if(t.hasRoof&&e.push(un("roof",kt.roofLevel)),!e.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=t.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const o=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(o.length>kt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${kt.total} 个楼层。`};const s=new Set;for(const l of o){const d=l.split("-"),p=Js(d[0]??""),u=d.length===2?Js(d[1]??""):null;if(!p||d.length>2||d.length===2&&(!u||p.kind!==u.kind||p.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${l}”不是有效楼层。支持 1F–${kt.above}F、B1–B${kt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const m=[];if(u){const v=Math.min(Math.abs(p.level),Math.abs(u.level)),k=Math.max(Math.abs(p.level),Math.abs(u.level));for(let g=v;g<=k;g+=1)m.push(un(p.kind,g))}else m.push(p);for(const v of m){if(s.has(v.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${v.name} 重复，请删除重复项或重叠范围。`};s.add(v.name),e.push(v)}if(e.length>kt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${kt.total} 个楼层。`}}if(!e.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return e.sort((a,n)=>a.level-n.level),{ok:!0,floors:e,aboveFloors:Math.max(0,...e.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...e.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:e.some(a=>a.kind==="roof")}}function wa(t){return t?`<div class="dep-modal-error" role="alert">${i(t)}</div>`:""}function Xo(t,e,a,n){const o=t==="project",s=o?"项目封面图":"楼宇外观 / 白模图",l=o?"项目封面预览":"楼宇外观预览",d=o?e?"projCoverUpload":"newProjCover":e?"bldImgUpload":"newBldImg",p=e?o?"更换封面":"替换图片":a?"更换":"上传";return`<div class="dep-object-image">
    <div class="dep-object-image-preview dep-object-image-preview--${t}" data-object-preview>
      ${a?`<img src="${i(a)}" alt="${l}" />`:Ie(o?"building-2":"layers",20)}
    </div>
    <div class="dep-object-image-copy"><strong>${s}${e?"":"（选填）"}</strong><div class="pacom-row-sub">支持 JPG / PNG / WebP</div></div>
    <label class="pacom-btn pacom-btn--sm"><span data-image-caption>${p}</span>
      <input name="${d}" type="file" accept="image/jpeg,image/png,image/webp" class="dep-file-input" data-object-image="${t}" aria-label="${p}，${s}" ${n?"":"disabled"} />
    </label>
  </div>`}function cr(t=!1){return`<p class="pacom-row-sub" data-coordinate-error hidden>请成对填写有效的经度和纬度，或将两项同时清空。</p>
    <label class="dep-coordinate-check" hidden><input type="checkbox" name="pConfirmLocation" ${t?"checked":""} /><span></span></label>`}function Qs(t,e){const a=t==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${t}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${t}="${i(e)}" aria-describedby="dep-delete-reason-${t}" disabled>删除${a}</button></div>
  </section>`}function Ui(t){if(!t.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const e=xo(t);return e.ok?`<span class="dep-field-label">将创建 ${e.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${i(e.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${i(e.error)}</span>`}const Xs=new WeakSet;function pr(t){if(!t.matches("[data-create-bld]")||Xs.has(t))return;Xs.add(t);const e=o=>t.querySelector(`[name="${o}"]`)?.value??"",a=()=>{const o=t.querySelector('[name="bFloorMode"]:checked')?.value,s=o==="whole"||o==="selected"?o:"",l=t.dataset.floorPlanReadonly==="true",d={floorMode:s,above:e("bAbove"),below:e("bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:e("bSelectedFloors")};t.querySelectorAll("[data-project-floor-panel]").forEach(v=>{const k=v.dataset.projectFloorPanel===s;v.hidden=!k,v.querySelectorAll("input").forEach(g=>{g.disabled=l||!k,g.required=k&&(g.name==="bAbove"||g.name==="bSelectedFloors"),g.removeAttribute("aria-invalid")})});const p=xo(d);if(!p.ok&&s){const v={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[p.field];t.querySelector(`[name="${v}"]`)?.setAttribute("aria-invalid","true")}const u=t.querySelector("[data-project-floor-preview]"),m=Ui(d);u&&u.innerHTML!==m&&(u.innerHTML=m)},n=o=>{o.target instanceof HTMLInputElement&&o.target.matches("[data-project-floor-input]")&&a()};t.addEventListener("input",n),t.addEventListener("change",n),a()}function ur(t){const{tree:e,canEdit:a,caps:n}=t,o=[];let s="";const l=e.projects.find(u=>u.id===t.activeProjectId)??e.projects[0]??null,d=e.buildings.find(u=>u.id===t.activeBuildingId)??(l?e.buildings.find(u=>u.projectId===l.id):null)??null;if(t.showNewProjectModal&&t.registration&&o.push(Yl(t.registration,t.organizationName??t.session.orgName??"")),t.showEditProjectModal&&l){const u=t.projFormDraft;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑项目">
        <form class="dep-modal-card dep-object-form" data-save-project="${i(l.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑项目：${i(l.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Xo("project",!0,u?.imageUrl??l.imageUrl,a&&n.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">项目名称</span><input class="pacom-input" name="pName" value="${i(u?.name??l.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">项目类型</span><select class="pacom-select" name="pType">${ta(hi,u?.projectType??l.projectType??"","选择主要用途")}</select></label>
              <label class="dep-field"><span class="dep-field-label">省级地区</span><select class="pacom-select" name="pProvince">${ta(Object.keys(Va),u?.province??l.province??"","省级地区")}</select></label>
              <label class="dep-field"><span class="dep-field-label">所在城市</span><select class="pacom-select" name="pCity" ${!a||!(u?.province??l.province)?"disabled":""}>${ta(Va[u?.province??l.province??""]??[],u?.city??l.city??"","城市")}</select></label>
              <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">详细地址</span><input class="pacom-input" name="pAddr" value="${i(u?.address??l.address??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">经度 (Lng)</span><input class="pacom-input" name="pLng" type="number" step="any" min="-180" max="180" value="${i(u?u.lng:l.location?.lng??"")}" ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">纬度 (Lat)</span><input class="pacom-input" name="pLat" type="number" step="any" min="-90" max="90" value="${i(u?u.lat:l.location?.lat??"")}" ${a?"":"disabled"} /></label>
            </div>
            ${l.location?"":`<label class="dep-field" data-manual-crs hidden><span class="dep-field-label">手工坐标来源</span><select class="pacom-select" name="pCrs">${ta(["CGCS2000","WGS84","GCJ02"],u?.crs??"","选择原始坐标系")}</select></label>`}
            ${cr(u?.confirmed)}
            <label class="dep-field"><span class="dep-field-label">项目时区</span><select name="pTimezone" class="pacom-select">${ta(yi,u?.timezone??l.timezone,void 0,us)}</select></label>
            <label class="dep-field"><span class="dep-field-label">项目说明</span><textarea class="pacom-input dep-edit-description" name="pDescription" rows="3">${i(u?.description??l.description??"")}</textarea></label>
            ${Qs("proj",l.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewBuildingModal&&l){const u=t.bldFormDraft,m={floorMode:u?.floorMode??"",above:u?.above??"",below:u?.below??"",hasRoof:u?.hasRoof??!1,selectedFloors:u?.selectedFloors??""},v=a&&n.createBuilding,k=v?"":"disabled",g=v&&m.floorMode==="whole"?"":"disabled",A=v&&m.floorMode==="selected"?"":"disabled";o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新建楼宇">
        <form class="dep-modal-card dep-object-form" data-create-bld="${i(l.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新建楼宇（${i(l.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Xo("building",!1,u?.imageUrl,v)}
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
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${kt.above}" step="1" placeholder="填写实际层数" value="${i(m.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${m.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数（选填）</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${kt.below}" step="1" placeholder="留空表示无地下楼层" value="${i(m.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${m.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${m.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${i(m.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${m.floorMode==="selected"?"required":""} ${A} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">可只填一层；多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Ui(m)}</div>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²，选填）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${i(u?.stdFloorArea??"")}" ${k} /></label>
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const p=t.editingBuildingId?e.buildings.find(u=>u.id===t.editingBuildingId)??null:null;if(p){const u=t.bldFormDraft,m=t.sortedBuildingFloors(p.id),v=p.managedFloorMode==="selected",k=Ao(p,m);o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form" data-save-building="${i(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">编辑楼宇：${i(p.name)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <div class="dep-modal-error" data-object-error role="alert">${i(t.modalError)}</div>
            ${Xo("building",!0,u?.imageUrl??p.imageUrl,a&&n.spatial)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${i(u?.name??p.name)}" required ${a?"":"disabled"} /></label>
              <label class="dep-field"><span class="dep-field-label">总建筑面积 (m²)</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${i(u?.area??p.areaSqm??"")}" placeholder="选填" ${a?"":"disabled"} /></label>
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${kt.above}" value="${i(u?.above??p.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${kt.below}" value="${i(u?.below??p.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${u?.hasRoof??p.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${k.length>0?`<span class="pacom-row-sub">已建 ${m.length} 个楼层，待补齐 ${k.length} 层。</span>`:`<span class="pacom-row-sub">已建 ${m.length} 个楼层</span>`}
            </div>
            ${Qs("building",p.id)}
          </div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showNewFloorModal&&d){const u=t.floorFormDraft;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${i(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${i(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${i(u?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${i(u?.area??"")}" /></label>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.spatial?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showBatchModal&&d){const u=t.sortedBuildingFloors(d.id),{counts:m,duplicates:v,missing:k,ready:g}=Ti(t.pendingBatchUploads,u),A=m.size,b=v.size>0,y=Array.from(m.keys()).filter(c=>!!u.find(E=>E.id===c)?.plan).length;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${i(t.tree.projects.find(c=>c.id===d.projectId)?.name??"")} / ${i(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${i(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${t.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${i(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${t.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${b?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:y>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${y} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${t.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${A} 层 · 待选 ${k} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${t.pendingBatchUploads.map(c=>{const E=!!(c.matchedFloorId&&v.has(c.matchedFloorId)),C=c.matchedFloorId?!!u.find(q=>q.id===c.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${E?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${i(c.file.name)}">${i(c.file.name)}</div>
                              ${E?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':C?'<span class="pacom-row-sub">将覆盖已有底图</span>':c.matchedFloorId?"新底图":"待选目标楼层"}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||t.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${A} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(t.copyZoneSourceFloorId&&d){const u=e.floors.find(v=>v.id===t.copyZoneSourceFloorId),m=t.sortedBuildingFloors(d.id).filter(v=>v.id!==t.copyZoneSourceFloorId);u&&m.length>0&&o.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${i(u.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${wa(t.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${t.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(v=>{const k=t.copyTargetFloorIds.has(v.id),g=e.zones.filter(A=>A.floorId===v.id).length;return`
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
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${i(u.id)}" ${t.copyTargetFloorIds.size===0||!a||!n.spatial?"disabled":""}>确认复制（${t.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(t.showNewDevModal){const u=e.zones.filter(m=>m.floorId===t.activeFloorId);o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${ls.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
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
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.createDevice?"disabled":""}>确认新增</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.groupModal){const u=t.groupModal.mode==="edit"&&t.groupModal.groupId?t.groups.find(E=>E.id===t.groupModal.groupId)??null:null,m=t.groupModal.track,v=ds[m],k=v.includes(t.groupModal.draftType)?t.groupModal.draftType:v[0],g=new Set(t.groupModal.draftMemberIds),A=m==="mesh_auto"?t.floorDevices.filter(E=>E.category==="gateway"):[],b=new Set(A.map(E=>E.id));m==="mesh_auto"&&b.forEach(E=>g.add(E));const y=m==="mesh_auto"?t.floorDevices.filter(E=>Ca(E)&&E.category!=="gateway"):t.floorDevices,c=m==="mesh_auto"&&k.includes("灯")&&!y.some(E=>E.category==="lighting"&&g.has(E.id));o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${i(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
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
                  ${v.map(E=>`<option value="${E}" ${k===E?"selected":""}>${E}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${A.length>0?i(A.map(E=>E.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${A.map(E=>`<input type="hidden" name="gMemberIds" value="${i(E.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${y.length} 台）</span>
                  ${Ha("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&y.some(E=>E.category==="lighting"||E.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${y.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':y.map(E=>{const C=g.has(E.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${i(E.id)}" ${C?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${i(E.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Bn[E.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.deviceGroups?"disabled":""}>${u?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.connModal){const u=t.connModal.mode==="edit"&&t.connModal.connectionId?t.connections.find(c=>c.id===t.connModal.connectionId)??null:null,m=t.connFormDraft,v=u?.projectId??m?.projectId??"",k=e.buildings.filter(c=>c.projectId===v),g=m?.buildingId??u?.buildingId??"",A=g?t.sortedBuildingFloors(g):[],b=m?.floorId??u?.floorId??"",y=m?.protocol??u?.protocol??"bacnet_ip";o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${u?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${i(u?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${u?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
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
                  ${A.map(c=>`<option value="${i(c.id)}" ${b===c.id?"selected":""}>${i(c.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([c,E])=>`<option value="${c}" ${y===c?"selected":""}>${E}</option>`).join("")}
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
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.manageConnections?"disabled":""}>${u?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(t.showFreezeModal){const m=e.floors.find(E=>E.id===t.freezeTargetFloorId&&t.session.scope.allowedFloorIds.includes(E.id))?.id??"",v=e.floors.find(E=>E.id===m),k=m?gn(t,m):null,g=m&&!k?.deferred?ms(t,m):null,A=!k||k.deviceCount===0,b=!!k?.deferred,y=!!g,c=!!k?.readyForFormalFreeze&&!y;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${i(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${c?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Ha("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${i(xa(e,m,!0))}</strong></div>
            ${b?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${i(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:A?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:y&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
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
            ${A||b||y?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${c?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${y&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${i(g.batch.id)}">${g.status==="delivered"?"查看交付":a?"去签收":"查看快照"}</button>`:`
                    ${!A&&!b&&!c&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${i(m)}" ${a?"":"disabled"}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${c?"pacom-btn--primary":""}" ${!a||!c?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(t.snapshotDetailModal){const{batch:u,meta:m}=t.snapshotDetailModal,v=vn(t,u,m),k=m.snapshotSource==="legacy_missing";s=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${i(u.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${wa(t.modalError)}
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(g=>{const A=Nn(g.connectivity,g.bound),b=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${i(g.name)}</strong>
                                          <div class="pacom-row-sub">${i(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${b}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${i((g.protocol??"").toUpperCase())} ${i(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${i(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${i(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${i(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${i(g.diagnostic.recordedAt)} · ${i(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${A.cls}" style="margin-left:4px;">${A.label}</span>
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
                         </div>`:v.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                               ${n.rejectDelivery&&a?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-open-reject-form="1">${t.snapshotRejectOpen?"收起退回整改":"退回整改…"}</button>`:"<span></span>"}
                               <button type="submit" class="pacom-btn pacom-btn--primary">确认签收交付</button>
                             </div>
                           </form>
                           ${t.snapshotRejectOpen&&n.rejectDelivery&&a?`<form data-confirm-reject-delivery="${i(u.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
      </aside>`}if(t.planSwapReviewFloorId){const u=e.floors.find(A=>A.id===t.planSwapReviewFloorId),m=t.planChangeAlerts[t.planSwapReviewFloorId],k=(t.planSwapReviewFloorId===t.activeFloorId?t.floorDevices:t.buildingDevicesByFloor.get(t.planSwapReviewFloorId)??[]).filter(A=>!!A.planPoint),g=t.lightMarkers.filter(A=>A.floorId===t.planSwapReviewFloorId);if(u&&m){const A=la(u),b=a&&t.session.scope.allowedFloorIds.includes(u.id)&&!t.session.scope.allowedZoneIds?.length,y=A?"先回到该层配置，复核管理边界后再确认点位。":b?"":"确认全层点位需要该楼层的完整部署权限。",c=[...k.map(E=>({name:E.name,point:E.planPoint})),...g.map(E=>({name:E.label,point:E}))];o.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${i(u.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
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
                ${c.length?c.map(({name:E,point:C})=>`<div class="dep-check-item">
                  <span>${i(E)}</span>
                  <span class="pacom-row-sub">${Math.round(C.x*100)}%, ${Math.round(C.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${y?`<p class="pacom-row-sub">${i(y)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${i(u.id)}" ${y?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(t.confirmDialog){const u=t.confirmDialog;o.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${i(u.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${i(u.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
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
      </dialog>`)}return t.lightboxPlan&&o.push(`
      <dialog class="dep-lightbox-scrim" data-lightbox-scrim="1" role="dialog" aria-modal="true" aria-label="${i(t.lightboxPlan.title)}">
        <div class="dep-lightbox-card">
          <div class="dep-lightbox-head">
            <strong style="font-size:16px; font-weight:500;">${i(t.lightboxPlan.title)}</strong>
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ie("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${i(t.lightboxPlan.imageUrl)}" alt="${i(t.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:o.join(""),evidenceDock:s}}function ei(t,e,a,n,o,s,l){const d=a.buildings.filter(c=>t==="project"?c.projectId===e:c.id===e),p=new Set(d.map(c=>c.id)),u=t==="project"?e:d[0]?.projectId,m=a.floors.filter(c=>p.has(c.buildingId)),v=o&&n.canEditDeployment&&u!==void 0&&a.projects.some(c=>c.id===u)&&n.allowedProjectIds.includes(u)&&d.every(c=>n.allowedBuildingIds.includes(c.id))&&m.every(c=>n.allowedFloorIds.includes(c.id))&&!n.allowedZoneIds?.length,k=new Map;for(const c of m){const E=s.get(c.id);v&&E&&l[c.id]?.state==="loaded"&&E.every(C=>C.floorId===c.id)&&k.set(c.id,E)}const g=new Map;let A=!1;function b(){if(!v)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!A&&g.size)return{state:"retry",reason:[...g.values()].some(C=>C==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(k.size!==m.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const c=gi([...k.values()].flat());return{state:c?"blocked":"ready",reason:c}}async function y(c,E){if(A||!v)return;const C=m.filter(q=>!k.has(q.id));A=!0;try{for(let q=0;q<C.length&&E();q+=4)await Promise.all(C.slice(q,q+4).map(async O=>{try{const N=await c(O.id);if(N.some(K=>K.floorId!==O.id))throw new Error("设备清单与楼层不符");k.set(O.id,N),g.delete(O.id)}catch(N){g.set(O.id,ia(N).status)}}))}finally{A=!1}}return{kind:t,id:e,status:b,readMissing:y}}function mr(){let t=null,e=null;function a(){t&&(t.hasAttribute("data-dep-info")&&t.setAttribute("aria-expanded","false"),t.removeAttribute("aria-describedby"),t=null),e&&(e.remove(),e=null)}function n(p,u){const m=p.getBoundingClientRect(),v=u.getBoundingClientRect(),k=16,g=8;let A=m.left+m.width/2-v.width/2;A=Math.max(k,Math.min(window.innerWidth-v.width-k,A));let b=m.bottom+g;b+v.height+k>window.innerHeight&&(b=m.top-v.height-g),b=Math.max(k,Math.min(window.innerHeight-v.height-k,b)),p.hasAttribute("data-dep-hint")&&window.matchMedia("(min-width: 961px)").matches&&m.right+g+v.width<=window.innerWidth-k&&(A=m.right+g,b=Math.max(k,Math.min(window.innerHeight-v.height-k,m.top+(m.height-v.height)/2))),u.style.left=`${Math.round(A)}px`,u.style.top=`${Math.round(b)}px`}function o(p){const u=p.hasAttribute("data-dep-hint"),m=(p.dataset.depHint??p.dataset.depInfo)?.trim();if(!m)return;if(t===p){u||a();return}a(),t=p,u||p.setAttribute("aria-expanded","true");const v=document.createElement("div");v.className="pacom-info-popover",u&&(v.dataset.passive=""),v.setAttribute("role","tooltip"),v.textContent=m,v.id="dep-active-info",p.setAttribute("aria-describedby",v.id),(p.closest("dialog:modal")??document.body).appendChild(v),e=v,n(p,v)}const s=p=>{const u=p.target;e&&(e.contains(u)||t?.contains(u))||a()},l=p=>{p.key==="Escape"&&e&&(p.preventDefault(),p.stopImmediatePropagation(),t?.hasAttribute("data-dep-info")&&t.focus({preventScroll:!0}),a())},d=()=>{t&&e&&(document.body.contains(t)?n(t,e):a())};return document.addEventListener("click",s),document.addEventListener("keydown",l),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),{bind(p){t&&!document.body.contains(t)&&a(),p.querySelectorAll("[data-dep-hint]").forEach(u=>{u.addEventListener("pointerenter",m=>{m.pointerType!=="touch"&&o(u)}),u.addEventListener("focus",()=>{u.matches(":focus-visible")&&o(u)}),u.addEventListener("pointerleave",()=>{t===u&&!u.matches(":focus-visible")&&a()}),u.addEventListener("blur",()=>{t===u&&a()})}),p.querySelectorAll("[data-dep-info]").forEach(u=>{u.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),o(u)})})},close:a,destroy(){a(),document.removeEventListener("click",s),document.removeEventListener("keydown",l),window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0)}}}function mn(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function Vi(t,e,a){const n=i(t);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${i(e)}的更多操作">${Ie("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${i(e)}的操作">${a}</div>`}function Wi(t,e=!1){if(!t.drawerOpen||t.activeNav!=="device_marking"&&t.activeNav!=="device_list")return"";const a=t.floorDevices.find(y=>y.id===t.selectedId)??null;if(!a)return"";const{canEdit:n,caps:o}=t,s=t.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Li(t.activeFloorId)},l=t.lightMarkers.filter(y=>y.deviceId===a.id),d=t.deviceParams.get(a.id)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},p=Nn(a.connectivity,!!a.hardwareBinding),u=mn(n,o.lightMarkers,"待后端回路灯点接口对接"),m=mn(n,o.meshRoles,"待后端蓝牙 Mesh 接口对接"),v=mn(n,o.deviceParams,"待后端自治参数下发接口对接"),k=mn(n,o.manageDevice,"待后端设备管理接口对接"),g=t.tree.zones.filter(y=>y.floorId===t.activeFloorId),A=t.floorDevices.filter(y=>y.category==="gateway"),b=t.bindingDraft&&t.bindingDraft.deviceId===a.id?t.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:A[0]?.id??""),protocol:a.hardwareBinding?.protocol??rs[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${e?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${i(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${i(t.getZoneLabel(a.logicalZoneId))} ｜ ${i(Bn[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${k}>${t.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Ie("x",16)}</button>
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
                ${g.map(y=>`<option value="${i(y.id)}" ${a.logicalZoneId===y.id?"selected":""}>${i(y.name)}</option>`).join("")}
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
        <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-place="1" ${n?"":'disabled title="当前角色为只读权限"'}>${t.placingMode?"点击图纸落点中…":a.planPoint?"点图更新坐标":"点图标记坐标"}</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${i(a.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
        <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-test="1" ${n?"":'disabled title="当前角色为只读权限"'}>单机自检</button>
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
                ${l.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':l.map(y=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${i(y.channel)}</strong> ｜ ${i(y.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${i(y.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${Ca(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Ha("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${A.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${A.map(y=>`<option value="${i(y.id)}" ${b.gatewayId===y.id?"selected":""}>${i(y.name)}${y.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${i(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${rs.map(y=>`<option value="${y}" ${b.protocol===y?"selected":""}>${y.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${i(b.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${i(b.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${b.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${i(b.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${b.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${t.bindingDraftVersion??a.version}）</button>
            ${t.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:`
          <form data-save-dev-params="${i(a.id)}" data-dev-cat="${i(a.category)}" class="dep-drawer-section">
            ${a.category==="hvac"?`
                <div>
                  <div class="dep-drawer-section-title">暖通温控与保护参数</div>
                  <div class="pacom-row-sub">设定温度安全边界与无人节能回退，保存后需重同步并复检</div>
                </div>
                <div class="dep-param-grid">
                  <label class="dep-field"><span class="dep-field-label">制冷下限 (°C)</span><input class="pacom-input" name="coolMinC" type="number" step="0.5" min="16" max="30" value="${d.coolMinC??22}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">制热上限 (°C)</span><input class="pacom-input" name="heatMaxC" type="number" step="0.5" min="16" max="32" value="${d.heatMaxC??26}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">无人节能延时 (分)</span><input class="pacom-input" name="unoccupiedDelayMin" type="number" min="1" max="240" value="${d.unoccupiedDelayMin??20}" ${v} /></label>
                  <label class="dep-field"><span class="dep-field-label">防频繁启停 (分)</span><input class="pacom-input" name="minCycleMin" type="number" min="1" max="30" value="${d.minCycleMin??5}" ${v} /></label>
                </div>`:a.category==="gateway"?`
                  <div>
                    <div class="dep-drawer-section-title">网关离线自治与心跳策略</div>
                    <div class="pacom-row-sub">断网时维持本地联动与边缘缓存上报，保存后需重同步并复检</div>
                  </div>
                  <div class="dep-param-grid">
                    <label class="dep-field"><span class="dep-field-label">心跳周期 (秒)</span><input class="pacom-input" name="heartbeatSec" type="number" min="5" max="300" value="${d.heartbeatSec??30}" ${v} /></label>
                    <label class="dep-field"><span class="dep-field-label">断网自治保持 (分)</span><input class="pacom-input" name="offlineHoldMin" type="number" min="5" max="1440" value="${d.offlineHoldMin??120}" ${v} /></label>
                    <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">边缘缓存刷新间隔 (秒)</span><input class="pacom-input" name="cacheFlushSec" type="number" min="10" max="600" value="${d.cacheFlushSec??60}" ${v} /></label>
                  </div>`:a.category==="meter"?`
                    <div>
                      <div class="dep-drawer-section-title">智能电表计量采集参数</div>
                      <div class="pacom-row-sub">配置轮询周期、互感器变比倍率与需量统计滑窗</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">采集轮询周期 (秒)</span><input class="pacom-input" name="pollSec" type="number" min="5" max="300" value="${d.pollSec??15}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">CT 变比倍率</span><input class="pacom-input" name="ctRatio" type="number" min="1" max="1000" value="${d.ctRatio??1}" ${v} /></label>
                      <label class="dep-field" style="grid-column:span 2;"><span class="dep-field-label">需量滑窗周期 (分)</span><input class="pacom-input" name="demandWindowMin" type="number" min="5" max="60" value="${d.demandWindowMin??15}" ${v} /></label>
                    </div>`:`
                    <div>
                      <div class="dep-drawer-section-title">人感与光感自治参数</div>
                      <div class="pacom-row-sub">保存后需在「设备网络」重新同步边缘并复执行自检</div>
                    </div>
                    <div class="dep-param-grid">
                      <label class="dep-field"><span class="dep-field-label">自动关灯延时 (分)</span><input class="pacom-input" name="offDelayMin" type="number" min="1" max="180" value="${d.offDelayMin}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">恢复自动延时 (分)</span><input class="pacom-input" name="restoreMin" type="number" min="1" max="180" value="${d.restoreMin}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">开灯光感门限 (lx)</span><input class="pacom-input" name="luxOn" type="number" min="10" max="2000" value="${d.luxOn}" ${v} /></label>
                      <label class="dep-field"><span class="dep-field-label">关灯光感门限 (lx)</span><input class="pacom-input" name="luxOff" type="number" min="10" max="2000" value="${d.luxOff}" ${v} /></label>
                    </div>`}
            <button class="pacom-btn pacom-btn--primary" type="submit" ${v}>保存设备参数</button>
          </form>`}
      </div>
    </aside>
  `}function fr(t){const{tree:e,canEdit:a,caps:n}=t;if(e.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Za(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const o=t.activeBuildingId?t.sortedBuildingFloors(t.activeBuildingId):[],s=o.find(c=>c.id===t.activeFloorId)??o[0],l=t.floorDevices,d=e.zones.filter(c=>c.floorId===t.activeFloorId),p=t.drawerOpen?l.find(c=>c.id===t.selectedId)??null:null,u=t.canvasSearch.trim().toLowerCase(),m=l.filter(c=>!(t.deviceFilter==="unverified"&&c.physicalInstalled||t.deviceFilter==="unplaced"&&c.planPoint||u&&!`${c.name} ${t.getZoneLabel(c.logicalZoneId)}`.toLowerCase().includes(u))),v=l.filter(c=>!c.planPoint).length,k=t.planChangeAlerts[t.activeFloorId]??null,g=l.find(c=>c.category==="lighting")??null,A=t.canvasBrush==="light_marker"&&p?.category==="lighting"&&a&&n.lightMarkers,b=!!s?.plan,y=mn(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${b?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${t.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ie("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ie("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${i(t.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${t.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${l.length}${v>0?` ｜ 未标记 ${v}`:""}</button>
              </div>

              ${t.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong style="font-size:14px; font-weight:500;">${i(s?.name??"当前楼层")} 设备池（${m.length}）</strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Ie("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="all"}" data-dev-filter="all">全部 ${l.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${l.filter(c=>!c.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${t.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${l.filter(c=>!c.planPoint).length}</button>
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ie("x",12)}</button>
               </div>`:""}

        ${t.placingMode&&p?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${i(p.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:A?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${i(p.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:t.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${g?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${i(g.id)}">选中 ${i(Ws(g))}</button>`:""}
                   </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${k.currentVersion}，请核对本层 ${l.filter(c=>c.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${i(t.activeFloorId)}">核对受影响点位</button>
                     </div>`:t.canvasBrush==="zone"&&s?.plan&&!d.some(c=>c.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${i(s.id)}">前往楼层配置</button></div>`:s?.plan&&l.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${t.placingMode||A?"crosshair":"grab"};">
          ${s?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${t.panX}px, ${t.panY}px) scale(${t.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${i(s.plan.imageUrl)}" alt="${i(s.name)} 平面底图" />
                  ${$i(s,d,{labels:t.canvasBrush==="zone"})}
                  ${l.filter(c=>c.planPoint).map(c=>{const E=a&&t.canvasBrush==="device"&&!t.placingMode,C=c.connectivity==="offline"?"pacom-dot--critical":c.connectivity==="unknown"||!c.hardwareBinding?"pacom-dot--offline":c.physicalInstalled?"pacom-dot--online":"pacom-dot--warning";return`
                        <button type="button" class="pacom-pin ${c.id===t.selectedId&&t.drawerOpen?"is-selected":""} ${c.connectivity==="offline"?"pacom-pin--offline":""} ${E?"is-draggable":""}"
                          style="left:${(c.planPoint.x*100).toFixed(2)}%; top:${(c.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${i(c.id)}" ${E?`data-drag-pin="${i(c.id)}"`:""}
                          title="${i(c.name)}${c.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${E?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${C}"></span>
                          <span>${i(Ws(c))}</span>
                        </button>`}).join("")}
                  ${t.canvasBrush==="light_marker"?t.lightMarkers.filter(c=>l.some(E=>E.id===c.deviceId)).map(c=>`
                            <span class="dep-light-dot" style="left:${(c.x*100).toFixed(1)}%; top:${(c.y*100).toFixed(1)}%;" title="${i(c.label)}（${i(c.channel)}）">
                              ${Ie("sparkles",12)}<span>${i(c.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${i(t.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ie("upload",20)}</div>
                    <strong class="dep-empty-title">${i(s?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&n.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&n.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${i(s?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${i(t.activeFloorId)}" accept="image/*" data-upload-floor="${i(t.activeFloorId)}" style="display:none;" ${y} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${i(t.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Pi(o,t.activeFloorId,"scrubber-floor")}

        ${b?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="device"}" data-brush="device">设备标记</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
              <button type="button" class="pacom-dock-btn" aria-pressed="${t.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ie("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(t.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ie("plus",16)}</button>
            </div>`:""}
      </main>
      ${Wi(t,!1)}
    </div>
  `}function vr(t){if(t.tree.projects.length===0)return Za(t.canEdit,t.caps.spatial,"list");const e=t.viewScope.level!=="floor",a=t.floorDevices,n=Ri(t),o=a.filter(b=>b.connectivity==="online").length,s=a.filter(b=>b.connectivity==="offline").length,l=a.filter(Oi).length,d=!!(t.listSearch.trim()||t.listStatusFilter!=="all"||t.listCategoryFilter!=="all"),p=t.floorDeviceLoadState??{},u=e?Object.entries(p).filter(([,b])=>b.state!=="loaded"):t.activeFloorId&&p[t.activeFloorId]&&p[t.activeFloorId].state!=="loaded"?[[t.activeFloorId,p[t.activeFloorId]]]:[],m=u.length>0,v=b=>m?"":`（${b}）`,k=e?Object.values(p).filter(b=>b.state==="loaded").length:m?0:1,g=m&&u.every(([,b])=>b.state==="forbidden"),A=m?k===0?g?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${k} 层，另有 ${u.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${o} 在线、${s} 离线${l?`、${l} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${t.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${_o("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],t.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${i(t.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${t.listStatusFilter==="all"?"selected":""}>全部状态${v(a.length)}</option>
              <option value="online" ${t.listStatusFilter==="online"?"selected":""}>仅看在线${v(o)}</option>
              <option value="offline" ${t.listStatusFilter==="offline"?"selected":""}>仅看离线${v(s)}</option>
              ${l>0||t.listStatusFilter==="waiting"?`<option value="waiting" ${t.listStatusFilter==="waiting"?"selected":""}>待入网${v(l)}</option>`:""}
              <option value="unverified" ${t.listStatusFilter==="unverified"?"selected":""}>待物理复核${v(a.filter(b=>!b.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${t.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Bn).map(b=>`<option value="${b}" ${t.listCategoryFilter===b?"selected":""}>${Bn[b]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ie("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${i(A)}</span>
        </div>

        ${t.inventoryView==="topology"?Ni(t,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?m?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${g?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${i(u.map(([,b])=>b.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${e?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!e&&t.canEdit&&t.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(b=>`
                          <tr style="${e?"":"cursor:pointer;"} ${b.id===t.selectedId&&t.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${e?"":`data-open-dev-drawer="${i(b.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${i(b.name)}</div>
                              <div class="pacom-row-sub">${e?i(xa(t.tree,b.floorId,t.viewScope.level==="all-projects"))+" · ":""}${i(t.getZoneLabel(b.logicalZoneId))} ｜ ${i(Bn[b.category])} ｜ v${b.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${b.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${b.hardwareBinding?b.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${b.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${b.physicalInstalled?"已复核":"待复核"}</span>
                                ${b.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${b.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${b.planPoint?`${Math.round(b.planPoint.x*100)}%, ${Math.round(b.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${b.hardwareBinding?`<strong>${i(b.hardwareBinding.protocol.toUpperCase())} · ${i(b.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${i(b.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${b.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${b.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const y=Nn(b.connectivity,!!b.hardwareBinding);return`<span class="pacom-badge ${y.cls}">${y.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${e?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${i(b.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${i(b.id)}">查看绑定</button>
                                ${Vi("dep-device-"+b.id,b.name,`
                                ${b.hardwareBinding&&!b.physicalInstalled&&t.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${i(b.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${i(b.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${i(b.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${i(b.id)}" ${t.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Wi(t,!0)}
    </div>
  `}function gr(t){if(t.tree.projects.length===0)return Za(t.canEdit,t.caps.spatial,"folder-kanban");const e=mn(t.canEdit,t.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(t.floorDevices.map(m=>[m.id,m])),n=t.groupSearch.trim().toLowerCase(),o=t.groups.filter(m=>[m.name,...m.deviceIds.map(v=>a.get(v)?.name??"")].some(v=>v.toLowerCase().includes(n))),s=o.filter(m=>m.track==="mesh_auto"),l=o.filter(m=>m.track==="cloud_biz"),d=o.find(m=>m.id===t.selectedGroupId)??o[0],p=m=>{const v=m.map(k=>a.get(k)?.name??k).slice(0,3);return v.length===0?"暂未编排成员设备":`${v.join("、")}${m.length>3?` 等 ${m.length} 台`:""}`},u=m=>{const v=m.deviceIds.map(g=>a.get(g)),k=m.track==="mesh_auto"&&m.groupType.includes("灯")&&!v.some(g=>g?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${m.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${i(m.id)}" aria-expanded="${m.id===d?.id}">${i(m.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${i(m.groupType)}</span>
          ${k?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${m.deviceIds.length} 台成员 · ${v.filter(g=>!g||g.connectivity!=="online").length} 台待检查 ｜ ${i(p(m.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${i(m.id)}" ${t.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Vi("dep-group-"+m.id,m.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${i(m.id)}" ${e}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${i(m.id)}" ${e}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${i(t.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${s.length}）</span>
            ${Ha("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${s.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:s.map(u).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${l.length}）</span>
            ${Ha("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:l.map(u).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${i(d.name)} · 成员</h3>${d.deviceIds.map(m=>{const v=a.get(m);return v?`<div class="pacom-setting-row"><span>${i(v.name)} <small>${i(Nn(v.connectivity,!!v.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${i(m)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function br(t){if(t.tree.projects.length===0)return Za(t.canEdit,t.caps.spatial,"waypoints");const e=t.floorDevices,a=e.filter(o=>o.category==="gateway"),n=e.filter(o=>o.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${e.filter(o=>o.category!=="gateway"&&o.hardwareBinding).length}</b></span><span>无线末端 <b>${e.filter(o=>o.category!=="gateway"&&o.hardwareBinding&&Ca(o)).length}</b> · 有线末端 <b>${e.filter(o=>o.category!=="gateway"&&o.hardwareBinding&&!Ca(o)).length}</b></span><span>在线 <b>${n.length} / ${e.length}</b></span><span>基线 ${t.edgeSync.version>0?`v${t.edgeSync.version}`:"待建立"} · ${t.edgeSync.dirty||!t.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${i(t.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${_o("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],t.topoMode)}
    ${t.meshFindings.length?`<div class="dep-section-card">${t.meshFindings.map(o=>`<p>${i(o.title)} ${o.deviceId?`<button class="pacom-btn" data-topo-jump="${i(o.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${t.topoMode==="mesh"?Ni(t):`<div class="dep-binding-graph">${t.groups.map(o=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${i(o.name)}<small>${i(o.groupType)}</small></strong><ul class="dep-graph-targets">${o.deviceIds.map(s=>{const l=e.find(d=>d.id===s);return l?`<li><button class="dep-graph-node" data-topo-jump="${i(s)}">${i(l.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Hi(t){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${t.projects.length}</span></h3>
    ${t.projects.map(e=>{const a=t.buildings.filter(n=>n.projectId===e.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${i(e.id)}">
        <span><strong>${i(e.name)}</strong><small>${i([...new Set([e.province,e.city].filter(Boolean))].join(""))}</small></span>
        <span>${a.length} 栋可见楼宇 ${Ie("chevron-right",16)}</span></button>`}).join("")}
  </section>`}function Ua(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function hr(t,e,a){const{tree:n,canEdit:o,caps:s}=t;if(n.projects.length===0)return Za(o,s.spatial,"layers");const l=n.projects.find(p=>p.id===t.activeProjectId);if(t.viewScope.level==="all-projects"||!l)return Hi(n);const d=n.buildings.filter(p=>p.projectId===l.id);if(t.projectDrill==="building"||t.projectDrill==="floor"){const p=d.find(u=>u.id===t.activeBuildingId)??d[0]??null;if(!p)return ti(t,l,d);if(t.projectDrill==="floor"){const u=t.sortedBuildingFloors(p.id),m=u.find(v=>v.id===t.activeFloorId)??u[0]??null;if(m)return wr(t,l,p,u,m,e,a)}return yr(t,l,d,p)}return ti(t,l,d)}function Zi(t,e){return t.managedFloorMode==="selected"?e.length?`指定楼层 · ${e.length>6?`${e.length} 个已建楼层`:e.map(a=>a.name).join("、")}`:"指定楼层 · 尚未添加":t.managedFloorMode?`整栋 · 地上 ${t.aboveFloors} 层${t.belowFloors>0?` · 地下 ${t.belowFloors} 层`:""}${t.hasRoof?" · 含 RF":""}`:`已建 ${e.length} 个楼层 · 管理范围待确认`}function Gi(t,e,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${i(t)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${i(e)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${i(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${i(e)}</span>`}
  </nav>`}function ti(t,e,a){const{canEdit:n,caps:o}=t,s=Ua(n,o.spatial,"待后端空间建档接口对接"),l=Ua(n,o.createBuilding,"暂不支持创建楼宇与楼层"),d=a.flatMap(b=>t.sortedBuildingFloors(b.id)),p=or(e),u=nr(e),m=d.filter(b=>!!b.plan).length,k=[[...new Set([e.province,e.city].filter(Boolean))].join(""),e.address].filter(Boolean).join(" · "),g=!n||!o.createBuilding,A=e.description?.trim();return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目空间结构">
      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          <div class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${i(e.imageUrl)}" alt="" />`:Ie("building-2",20)}</div>
          <div class="dep-project-root-copy">
            <strong class="dep-project-root-name">${i(e.name)}</strong>
            ${k||e.projectType?`<span class="pacom-row-sub">${i([e.projectType,k].filter(Boolean).join(" · "))}</span>`:""}
            <span class="pacom-row-sub">${a.length} 栋${n?"":"可见"}楼宇${d.length?` · ${d.length} 个已建楼层`:""}${e.location?.confirmed?" · 已确认项目落点":""}${d.length?` · 底图 ${m}/${d.length}`:""}</span>
          </div>
        </div>
        ${n?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${s}>编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Ie("chevron-down",16)}</summary>
          <dl>${A?`<dt>项目说明</dt><dd class="dep-project-description">${i(A)}</dd>`:""}
            <dt>项目时区</dt><dd>${i(us(e.timezone||"Asia/Shanghai"))}</dd>
            <dt>项目位置</dt><dd>${p?`<a href="${i(p)}" target="_blank" rel="noopener noreferrer">查看项目地图</a>`:u?`<span data-project-coords="${i(u)}">${i(u)}</span>`:"尚未设置"}</dd>
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Ie("building-2",20)}</span>
            <h3>${g?"暂无可访问的楼宇":"尚无楼宇"}</h3>
            <p>${g?"请联系机构管理员核对楼宇访问范围。":"添加项目中的第一栋楼宇。"}</p>
            ${g?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Ie("plus",16)} 添加楼宇</button>`}
          </section>`:`<section class="dep-project-topology"><header><h2 class="pacom-section-title">空间拓扑</h2><div class="dep-topology-actions">${n?`<button type="button" class="pacom-btn" data-open-new-bld="1" ${l}>${Ie("plus",16)} 添加楼宇</button>`:""}<div class="dep-tree-zoom"><output aria-label="当前缩放" data-tree-zoom-label>100%</output>${zi()}</div></div></header><div class="dep-tree-frame"><div data-spatial-tree class="dep-spatial-children-scroll" tabindex="0" aria-label="${i(e.name)}的楼宇">
            <div class="dep-tree-scene"><svg class="dep-tree-edges" aria-hidden="true"></svg><div class="dep-tree-root" aria-current="true">${Ie("building-2",16)} ${i(e.name)}</div><ul class="dep-spatial-children">
              ${a.map(b=>{const y=t.sortedBuildingFloors(b.id),c=y.filter(C=>!!C.plan).length,E=b.managedFloorMode==="whole"?Ao(b,y):[];return`<li class="dep-spatial-branch">
                  <article class="dep-building-card dep-project-building-card">
                    <button type="button" class="dep-project-building-open" data-drill-building="${i(b.id)}" aria-label="进入 ${i(b.name)} 楼层配置">
                      <span class="dep-building-stage">
                        ${b.imageUrl?`<img src="${i(b.imageUrl)}" alt="" />`:`<span class="dep-project-building-no-image">${Ie("building-2",20)}<span>未上传楼宇图片</span></span>`}
                      </span>
                      <span class="dep-building-body">
                        <span class="dep-building-name"><span>${i(b.name)}</span></span>
                        <span class="pacom-row-sub dep-project-managed-description">${i(Zi(b,y))}</span>
                        <span class="pacom-row-sub">${y.length?`底图 ${c}/${y.length}${c===y.length?" · 已齐全":` · 待上传 ${y.length-c} 层`}`:"尚未添加楼层"}</span>
                      </span>
                      <span class="dep-building-arrow" aria-hidden="true">查看楼层 ${Ie("chevron-right",14)}</span>
                    </button>
                    <div class="dep-project-building-actions">
                      ${E.length?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-fill-missing-floors="${i(b.id)}" ${s}>补齐 ${E.length} 个规划楼层</button>`:"<span></span>"}
                      <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-building="${i(b.id)}" ${s}>编辑</button>
                    </div>
                  </article>
                </li>`}).join("")}
            </ul></div>
          </div></div></section>`}
    </section>
  `}function yr(t,e,a,n){const{canEdit:o,caps:s}=t,l=Ua(o,s.spatial,"待后端空间建档接口对接"),d=t.sortedBuildingFloors(n.id),p=d.filter(c=>!c.plan),u=p.length,m=u===1?p[0]:null,v=d.filter(c=>t.tree.zones.filter(E=>E.floorId===c.id).length===0).length,k=n.managedFloorMode==="whole"?Ao(n,d):[],g=d.filter(c=>!c.areaSqm),A=g.filter(c=>c.kind==="above"?!0:c.kind==="below"?t.batchAreaIncludeBelow:c.kind==="roof"?t.batchAreaIncludeRoof:!1),b=t.floorListSearch.trim().toLowerCase(),y=d.filter(c=>{if(t.floorListFilter==="missing_plan"&&c.plan||t.floorListFilter==="missing_zone"&&t.tree.zones.filter(E=>E.floorId===c.id).length>0)return!1;if(b){const E=t.tree.zones.filter(C=>C.floorId===c.id).map(C=>C.name).join(" ");if(!`${c.name} ${E}`.toLowerCase().includes(b))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Gi(e.name,n.name)}
        <div class="dep-project-heading-meta">
        ${a.length>1?`<select class="pacom-select" name="drillBuildingSelect" data-switch-drill-building aria-label="切换当前楼宇">
                 ${a.map(c=>`<option value="${i(c.id)}" ${c.id===n.id?"selected":""}>${i(c.name)}</option>`).join("")}
               </select>`:""}
        <span class="pacom-row-sub dep-project-managed-description">${i(Zi(n,d))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${t.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ie("more-horizontal",16)}
          </button>
          ${t.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${i(n.id)}" ${l}>楼宇参数</button>
                   ${g.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${i(n.id)}" ${l}>批量填面积</button>`:""}
                   ${d.length>0&&k.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${i(n.id)}" ${l}>补齐缺失 ${k.length} 层</button>`:""}
                   ${d.length>0&&u===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${d.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                 <span>上传 ${i(m.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${i(m.id)}" accept="image/*" data-upload-floor="${i(m.id)}" ${l} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${d.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ie("layers",20)}</div>
          <strong class="dep-empty-title">${i(n.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${d.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${u}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${v}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${i(t.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${t.batchAreaOpen?`<form data-apply-batch-area="${i(n.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${A.length===0||!o||!s.spatial?"disabled":""}>应用至 ${A.length} 个空缺层</button>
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
                ${y.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':y.map(c=>{const E=t.tree.zones.filter(C=>C.floorId===c.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${i(c.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${c.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${i(c.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${c.areaSqm?`${c.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${c.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${i(c.managementBoundary.areaName)}</span>${la(c)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${c.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${i(n.name)} ${i(c.name)} 平面底图" data-lb-src="${i(c.plan.imageUrl)}" title="查看大图"><img src="${i(c.plan.imageUrl)}" alt="${i(c.name)}" /></button>
                                         <span class="pacom-badge ${t.planChangeAlerts[c.id]?"pacom-badge--warning":"pacom-badge--online"}">${t.planChangeAlerts[c.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!o||!s.spatial?"0.45":"1"};">
                                    <span>${c.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${i(c.id)}" accept="image/*" data-upload-floor="${i(c.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${E.length>0?`<span>${E.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${i(E.slice(0,2).map(C=>C.name.replace(new RegExp(`^${c.name}\\s*`,"i"),"")).join("、"))}${E.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${i(c.id)}">${o?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${y.length} / ${d.length} 层 ｜ 已传底图 ${d.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function wr(t,e,a,n,o,s,l){const{canEdit:d,caps:p}=t,u=Ua(d,p.spatial,"待后端空间建档接口对接"),m=Ua(d,p.floorDocs,"待后端工程资料接口对接"),v=t.tree.zones.filter(y=>y.floorId===o.id),k=t.floorDocs.filter(y=>y.floorId===o.id),g=t.floorDevices.filter(y=>y.floorId===o.id),A=n.filter(y=>y.id!==o.id),b=d&&p.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Gi(e.name,a.name,o.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${o.plan?`底图 v${o.plan.planVersion}`:"待上传底图"} · ${v.length} 个功能区</span>
        </div>
      </div>
      ${o.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${i(o.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area">${Pi(n,o.id,"drill-floor-btn")}${o.plan?zi():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${o.plan?s(o):""}
    <div class="dep-plan-preview-box" ${b?`data-single-floor-drop="${i(o.id)}"`:""}>
      ${o.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${i(a.name)} ${i(o.name)} 平面底图" data-lb-src="${i(o.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${b?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${i(o.id)}" accept="image/*" data-upload-floor="${i(o.id)}" ${u} />
        </label>
        ${o.managementBoundary?.mode==="partial"||v.some(y=>y.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${i(o.id)}" ${u}>移除底图</button>`}
      </div>`:""}
      ${o.plan?l(o):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ie("upload",20)}</div>
               <strong style="font-size:14px; font-weight:450; color:var(--pacom-text-primary);">${i(o.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${b?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${b?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${i(o.id)}" accept="image/*" data-upload-floor="${i(o.id)}" ${u} />
               </label>`:""}
             </div>`}
    </div>

    ${o.plan?"":s(o)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">已关联 ${g.length} 台设备 ｜ ${v.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${i(o.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${i(o.name)}" required ${u} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${i(o.areaSqm??"")}" placeholder="选填" ${u} />
            </label>
            <button type="submit" class="pacom-btn" ${u}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${i(o.id)}" ${!d||!p.spatial||g.length>0?`disabled title="${g.length>0?`已关联 ${g.length} 台设备，请先解绑后再删除`:d?"待后端空间建档接口对接":"当前角色为只读权限"}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${v.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${t.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${k.length}）</button>
            </div>
            ${Ha("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${t.floorDetailTab==="zones"?v.length>0&&A.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${i(o.id)}" ${u}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!p.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!p.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${i(o.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${i(o.id)}" style="display:none;" ${m} />
                 </label>`}
        </div>

        ${t.floorDetailTab==="zones"?`
              ${v.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Ai.map(y=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${i(y.key)}" data-tpl-floor="${i(o.id)}" ${u}>+ ${i(y.label)}</button>`).join("")}
                    </div>
                  </div>`:v.map(y=>t.editingZoneId===y.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${i(y.id)}" data-zone-floor="${i(o.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${i(y.name)}" required ${u} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${u}>
                                  ${Object.keys(dn).map(c=>`<option value="${c}" ${y.category===c?"selected":""}>${dn[c]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${u}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${i(y.name)} <span class="pacom-badge pacom-badge--neutral">${i(dn[y.category]??y.category)}</span></span><span class="pacom-row-sub">${y.outline?Wa(y,o)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${o.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${i(y.id)}" ${la(o)?'disabled title="请先复核管理边界"':u}>${y.outline?Wa(y,o)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${i(y.id)}" ${u}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${i(y.id)}" ${u}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${i(o.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${i(o.name)} 东侧实验区" required ${u} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${u}>
                    ${Object.keys(dn).map(y=>`<option value="${y}">${dn[y]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${u}>+ 添加功能区</button>
              </form>`:k.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':k.map(y=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${i(y.name)}</span>
                        <span class="pacom-row-sub">${i(y.boundScope)} · ${y.planVersion?`关联底图 v${y.planVersion}`:"未记录底图版本"} ｜ ${i(y.size)} ｜ ${i(y.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${i(y.id)}" data-doc-category="${i(y.id)}" aria-label="资料分类" style="width:108px;" ${Ua(d,p.manageDocs,"待后端资料分类接口对接")}>
                          ${Wl.map(c=>`<option value="${c}" ${y.category===c?"selected":""}>${c}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${i(y.id)}">${y.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${i(y.id)}" ${Ua(d,p.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function ro(t,e,a){const n=t.projects.find(l=>l.id===e?.projectId);if(!n)return{level:"overview",projectId:(t.projects.find(d=>d.id===a)??t.projects[0])?.id??""};const o=t.buildings.find(l=>l.id===e?.buildingId&&l.projectId===n.id);if(!o||e?.level==="overview")return{level:"overview",projectId:n.id};const s=t.floors.find(l=>l.id===e?.floorId&&l.buildingId===o.id);return!s||e?.level!=="floor"?{level:"building",projectId:n.id,buildingId:o.id}:{level:"floor",projectId:n.id,buildingId:o.id,floorId:s.id}}function Bt(t,e){return t.querySelector(`[name="${e}"]`)?.value??""}function $r(t,e){return{projectType:Bt(t,"pType"),province:Bt(t,"pProvince"),description:Bt(t,"pDescription"),timezone:Bt(t,"pTimezone"),crs:Bt(t,"pCrs")||void 0,name:Bt(t,"pName"),city:Bt(t,"pCity"),address:Bt(t,"pAddr"),lng:Bt(t,"pLng"),lat:Bt(t,"pLat"),imageUrl:e,confirmed:t.querySelector('[name="pConfirmLocation"]')?.checked??!1}}function Sr(t,e){const a=t.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Bt(t,"bName"),area:Bt(t,"bArea"),stdFloorArea:Bt(t,"bStdFloorArea"),above:Bt(t,"bAbove"),below:Bt(t,"bBelow"),hasRoof:t.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Bt(t,"bSelectedFloors"),imageUrl:e}}function Ki(t,e){const a=t.lng.trim(),n=t.lat.trim();if(!a&&!n)return{valid:!0,changed:!!e,point:null};const o={lng:Number(a),lat:Number(n)};return{valid:!!a&&!!n&&Number.isFinite(o.lng)&&Number.isFinite(o.lat)&&Math.abs(o.lng)<=180&&Math.abs(o.lat)<=90,changed:!e||o.lng!==e.lng||o.lat!==e.lat,point:o}}function ai(t,e,a){const n=t.name.trim(),o=Ki(t,e?.location);if(!n||!o.valid||o.changed&&!t.confirmed)return null;const s={};n!==e?.name.trim()&&(s.name=n);for(const l of["city","address"]){const d=t[l].trim();d!==(e?.[l]??"").trim()&&(s[l]=d)}for(const l of["projectType","province","description","timezone"]){if(t[l]===void 0)continue;const d=t[l].trim();d!==(e?.[l]??"").trim()&&(s[l]=d)}return o.changed&&o.point&&!t.crs&&!e?.location?.crs?null:(t.imageUrl&&t.imageUrl!==e?.imageUrl&&(s.imageUrl=t.imageUrl),o.changed&&(s.location=o.point?{...o.point,crs:t.crs??e.location.crs,confirmed:!0,confirmedAt:a}:null),s)}function ni(t,e){const a=t.name.trim(),n=t.area.trim()?Number(t.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const o={};if(a!==e.name.trim()&&(o.name=a),n!==(e.areaSqm??null)&&(o.areaSqm=n),t.imageUrl&&t.imageUrl!==e.imageUrl&&(o.imageUrl=t.imageUrl),e.managedFloorMode!=="selected"&&(t.above!==String(e.aboveFloors)||t.below!==String(e.belowFloors)||t.hasRoof!==e.hasRoof)){const s=Number(t.above),l=Number(t.below);if(!t.above.trim()||!t.below.trim()||!Number.isInteger(s)||s<0||s>kt.above||!Number.isInteger(l)||l<0||l>kt.below||!(s||l||t.hasRoof))return null;s!==e.aboveFloors&&(o.aboveFloors=s),l!==e.belowFloors&&(o.belowFloors=l),t.hasRoof!==e.hasRoof&&(o.hasRoof=t.hasRoof)}return o}function Ln(t,e){t.selected=e,t.insertAfter=void 0;const a=t.vertices[e];a&&(t.cursor={...a})}function Ir(t,{floor:e,zones:a}){const n=a.find(o=>o.id===t.id);return(!t.id||!!n)&&t.revision===(n?.revision??0)&&t.planVersion===e.plan?.planVersion&&t.boundaryRevision===(e.managementBoundary?.revision??0)}const on=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4,Er={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},co=t=>`left:${t.x*100}%;top:${t.y*100}%`;function kr(){const t=new Map,e=new Map;function a(s,l){if(!s.plan)return;const d=structuredClone(l?.outline?.vertices??[]);t.set(s.id,{id:l?.id,name:l?.name??"",category:l?.category??"office",revision:l?.revision??0,planVersion:s.plan.planVersion,boundaryRevision:s.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),l&&e.set(s.id,l.id)}function n(s){const{floor:l,zones:d,devices:p,canWrite:u}=s;if(!l.plan)return"";const m=t.get(l.id),v=m&&u(m.id)?m:void 0,k=d.find(E=>E.id===e.get(l.id)),g=la(l),A=!!(v&&(v.conflict||!Ir(v,s))),b=!!v&&!A,y=d.filter(E=>E.outline).length,c=v?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${i(l.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${v?`<strong>${v.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(E=>`<option value="${i(E.id)}"${E.id===k?.id?" selected":""}>${i(E.name)}${E.outline?Wa(E,l)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${k&&u(k.id)?`<button type="button" class="pacom-btn" data-zone-edit${g?" disabled":""}>${k.outline?Wa(k,l)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${u()?`<button type="button" class="pacom-btn" data-zone-new${g?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${b?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${i(v.name)}"${c}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${c}>${Object.entries(dn).map(([E,C])=>`<option value="${E}"${v.category===E?" selected":""}>${C}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${i(l.plan.imageUrl)}" alt="${i(l.name)} 平面底图" draggable="false">
        ${$i(l,d,{selectedId:k?.id,omitId:b?v.id:void 0,action:v?void 0:"pick-zone",labels:!v})}
        ${p.filter(E=>E.floorId===l.id&&E.planPoint).map(E=>`<span class="dep-zone-device" data-zone-device="${i(E.id)}" style="${co(E.planPoint)}" title="${i(E.name)}"></span>`).join("")}
        ${b?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${A?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${b?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${c}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${c}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${c}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${c}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${c}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${v.saving?"保存中…":"保存功能区"}</button></div>`:!A&&(g||y<d.length)?`<p class="pacom-row-sub">${g?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-y} 个功能区待绘制。`}</p>`:""}
    </section>`}function o(s,l,d){const{floor:p,zones:u}=l,m=s.querySelector("[data-zone-workspace]");if(!m||m.dataset.zoneWorkspace!==p.id)return;const v=M=>m.querySelector(M),k=M=>{m.isConnected&&(m.outerHTML=n(l),o(s,l,d),s.querySelector(M)?.focus())},g=M=>{e.set(p.id,M),k("[data-zone-choice]")};v("[data-zone-search]")?.addEventListener("input",M=>{const X=M.currentTarget.value.trim().toLowerCase();m.querySelectorAll("[data-zone-choice] option").forEach(ue=>{ue.hidden=!!ue.value&&!ue.text.toLowerCase().includes(X)})}),v("[data-zone-choice]")?.addEventListener("change",M=>g(M.currentTarget.value)),m.querySelectorAll("[data-pick-zone]").forEach(M=>M.addEventListener("click",()=>g(M.dataset.pickZone)));const A=u.find(M=>M.id===e.get(p.id));v("[data-zone-new]")?.addEventListener("click",()=>{a(p),k("[data-zone-name]")}),v("[data-zone-edit]")?.addEventListener("click",()=>{a(p,A),k("[data-zone-name]")}),v("[data-zone-remove]")?.addEventListener("click",()=>{A&&d.remove(A)}),v("[data-zone-cancel]")?.addEventListener("click",()=>{t.delete(p.id),k("[data-zone-choice]")}),v("[data-zone-reload]")?.addEventListener("click",async()=>{t.delete(p.id),await d.reload()});const b=t.get(p.id),y=v("[data-zone-canvas]");if(!b||!y)return;const c=b,E=v("[data-zone-vertex]"),C=v("[data-zone-save]"),q=v("[data-zone-name]"),O=v("[data-zone-type]"),N=v("[data-zone-drop-vertex]"),K=v("[data-zone-insert]"),se=v("[data-zone-undo]"),V=v("[data-zone-handles]"),me=v("[data-zone-line]"),L=v("[data-zone-cursor]"),te=v("[data-zone-error]"),pe=v("[data-zone-count]");function Fe(M){me.setAttribute("points",fl(M)),V.innerHTML=M.map((X,ue)=>`<i class="dep-zone-handle${ue===c.selected?" is-selected":""}" style="${co(X)}"></i>`).join(""),L.style.cssText=co(c.cursor)}function Re(){Fe(c.vertices);const M=c.insertAfter===void 0?"新增顶点":`在顶点 ${c.insertAfter+1} 后新增`;E.innerHTML=`<option value="-1">${M}</option>`+c.vertices.map((ue,Ce)=>`<option value="${Ce}">顶点 ${Ce+1}</option>`).join(""),E.value=String(c.selected),N.disabled=c.saving||c.selected<0,K.disabled=N.disabled||c.vertices.length>=Tn,se.disabled=c.saving||!c.history.length,pe.textContent=`${c.vertices.length} 个顶点`;const X=Di(p,u,c.vertices,c.id);te.textContent=c.error||(c.vertices.length>=3?X:""),te.hidden=!te.textContent,C.disabled=c.saving||!c.name.trim()||!!X}function Le(M,X){c.history.push(c.vertices),c.vertices=M,Ln(c,X),c.error="",Re()}function ae(M){if(!c.saving)if(c.cursor=M,c.selected>=0){const X=c.vertices[c.selected];(X.x!==M.x||X.y!==M.y)&&Le(c.vertices.map((ue,Ce)=>Ce===c.selected?M:ue),c.selected)}else if(c.vertices.length<Tn){const X=[...c.vertices];X.splice(c.insertAfter===void 0?X.length:c.insertAfter+1,0,M),Le(X,-1)}else c.error=`最多可绘制 ${Tn} 个顶点。`,Re()}const re=M=>{const X=y.getBoundingClientRect();return{x:on((M.clientX-X.left)/X.width),y:on((M.clientY-X.top)/X.height)}};let x;y.addEventListener("pointerdown",M=>{if(M.button!==0||c.saving||x)return;M.preventDefault(),y.focus({preventScroll:!0});const X=re(M),ue=y.getBoundingClientRect();let Ce=-1,Me=M.pointerType==="touch"?13:8;c.vertices.forEach((Te,Y)=>{const ie=Math.hypot((X.x-Te.x)*ue.width,(X.y-Te.y)*ue.height);ie<Me&&(Ce=Y,Me=ie)}),Ce>=0&&Ln(c,Ce),x={id:M.pointerId,vertex:Ce,x:M.clientX,y:M.clientY},y.setPointerCapture(M.pointerId),Re()}),y.addEventListener("pointermove",M=>{if(x?.id!==M.pointerId||x.vertex<0)return;const X=re(M);Fe(c.vertices.map((ue,Ce)=>Ce===x.vertex?X:ue))}),y.addEventListener("pointerup",M=>{if(x?.id!==M.pointerId)return;const X=Math.hypot(M.clientX-x.x,M.clientY-x.y)>2;x.vertex<0||X?ae(re(M)):Re(),x=void 0}),y.addEventListener("pointercancel",()=>{x=void 0,Re()}),y.addEventListener("keydown",M=>{if(c.saving)return;const X=Er[M.key];if(X){M.preventDefault();const ue=M.shiftKey?.05:.01;c.cursor={x:on(c.cursor.x+X[0]*ue),y:on(c.cursor.y+X[1]*ue)},L.style.cssText=co(c.cursor)}else(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),ae({...c.cursor}))}),E.addEventListener("change",()=>{Ln(c,Number(E.value)),Re(),y.focus()}),q.addEventListener("input",()=>{c.name=q.value,Re()}),O.addEventListener("change",()=>{c.category=O.value}),K.addEventListener("click",()=>{const M=c.selected,X=c.vertices[M],ue=c.vertices[(M+1)%c.vertices.length];Ln(c,-1),c.insertAfter=M,c.cursor={x:on((X.x+ue.x)/2),y:on((X.y+ue.y)/2)},Re(),y.focus()}),N.addEventListener("click",()=>{Le(c.vertices.filter((M,X)=>X!==c.selected),-1),y.focus()}),se.addEventListener("click",()=>{c.vertices=c.history.pop(),Ln(c,-1),c.error="",Re(),y.focus()}),C.addEventListener("click",async()=>{if(!(C.disabled||c.saving)){c.saving=!0;for(const M of m.querySelectorAll("input,select,button"))M.disabled=!0;C.textContent="保存中…";try{const M=await d.save({id:c.id,name:c.name.trim(),category:c.category,floorId:p.id,expectedRevision:c.revision,drawing:{vertices:structuredClone(c.vertices),expectedPlanVersion:c.planVersion,expectedBoundaryRevision:c.boundaryRevision}});t.get(p.id)===c&&t.delete(p.id),e.set(p.id,M.id),d.saved(M)}catch(M){c.saving=!1,c.conflict=[404,409,412].includes(Number(M?.status))||/^(404|409|412) /.test(String(M instanceof Error?M.message:M)),c.error=(M instanceof Error?M.message:String(M)).replace(/^\d{3} [A-Z_]+: /,""),m.isConnected?k(c.conflict?"[data-zone-reload]":"[data-zone-name]"):s.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===p.id&&await d.reload()}}}),Re()}return{render:n,bind:o,open(s,l){t.has(s.id)||a(s,l)},removed(s,l){t.get(s)?.id===l&&t.delete(s),e.get(s)===l&&e.delete(s)}}}const po=t=>Math.round(Math.max(0,Math.min(1,t))*1e4)/1e4;function Yi(t,e){const a=t.map(({x:l,y:d})=>`${l*1e3},${d*1e3}`).join(" "),n=t.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,o=t.map(({x:l,y:d})=>`<circle class="dep-boundary-vertex" cx="${l*1e3}" cy="${d*1e3}" r="7" />`).join(""),s=e?`<circle class="dep-boundary-cursor" cx="${e.x*1e3}" cy="${e.y*1e3}" r="12" />`:"";return n+o+s}function Io(t){return!t.saving&&(t.mode==="whole"||t.areaName.trim().length>0&&t.areaName.trim().length<=80&&ko(t.vertices))}function oi(t){const e=t.managementBoundary,a=e?.mode==="partial"?structuredClone(e.vertices):[];return{expectedPlanVersion:t.plan?.planVersion??0,expectedBoundaryRevision:e?.revision??0,mode:t.plan?"partial":"whole",areaName:e?.mode==="partial"?e.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Ji(t,e){return e.expectedPlanVersion===(t.plan?.planVersion??0)&&e.expectedBoundaryRevision===(t.managementBoundary?.revision??0)}function jr(t,e){if(!Ji(t,e))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const n=e.mode==="partial",o=e.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${o}>
        <option value="whole"${n?"":" selected"}>整层</option>
        <option value="partial"${n?" selected":""}${t.plan?"":" disabled"}>部分区域</option>
      </select>
    </label>
    ${n&&t.plan?`
      <label class="dep-boundary-field">
        <span>区域名称</span>
        <input class="pacom-input" data-boundary-name maxlength="80" value="${i(e.areaName)}"${o} />
      </label>
      <p class="pacom-row-sub" data-boundary-instructions>在图纸上依次点选至少三个顶点。键盘聚焦图纸后，用方向键移动，回车添加。</p>
      <div class="dep-boundary-viewport">
        <div class="dep-boundary-map">
          <img src="${i(t.plan.imageUrl)}" alt="${i(t.name)} 楼层图" />
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Yi(e.vertices)}</svg>
        </div>
      </div>
      <div class="dep-boundary-editor-tools">
        <span class="pacom-row-sub" data-boundary-count aria-live="polite">${e.vertices.length} 个顶点</span>
        <div>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-undo${e.vertices.length&&!e.saving?"":" disabled"}>撤销上一步</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-redraw${o}>重新绘制</button>
        </div>
      </div>
    `:""}
    <p class="dep-boundary-error" data-boundary-error role="alert"${e.error?"":" hidden"}>${i(e.error)}</p>
    <div class="dep-boundary-actions">
      <button type="button" class="pacom-btn" data-boundary-cancel${o}>取消</button>
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Io(e)?"":" disabled"}>${e.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function xr(){const t=new Map;function e(n,o){const s=n.managementBoundary,l=o?t.get(n.id):void 0,d=la(n),p=s?.mode==="partial"?`${s.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${i(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${s?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${i(p)}</p>
        </div>
        ${!l&&o&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!l?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${l?jr(n,l):""}
    </section>`}function a(n,o,s,l){const d=n.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==o.id||!s)return;function p(q){d?.isConnected&&(d.outerHTML=e(o,s),a(n,o,s,l),q&&n.querySelector(q)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{t.set(o.id,oi(o)),p("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{t.set(o.id,oi(o)),p("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{t.delete(o.id),p("[data-boundary-open]")});const u=t.get(o.id);if(!u||!Ji(o,u))return;const m=u,v=d.querySelector("[data-boundary-canvas]"),k=d.querySelector("[data-boundary-save]"),g=d.querySelector("[data-boundary-undo]"),A=d.querySelector("[data-boundary-count]"),b=d.querySelector("[data-boundary-error]");let y=m.vertices.at(-1)??{x:.5,y:.5},c=!1;function E(){v&&(v.innerHTML=Yi(m.vertices,c?y:void 0)),k&&(k.disabled=!Io(m)),g&&(g.disabled=!m.vertices.length||m.saving),A&&(A.textContent=`${m.vertices.length} 个顶点`),b&&(b.textContent=m.error,b.hidden=!m.error)}function C(q){m.saving||(m.vertices.length>=Tn?m.error=`边界最多可添加 ${Tn} 个顶点。`:(m.vertices.push(q),m.error=m.vertices.length>=3&&!ko(m.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),E())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",q=>{m.mode=q.currentTarget.value==="whole"?"whole":"partial",m.error="",p("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",q=>{m.areaName=q.currentTarget.value,k&&(k.disabled=!Io(m))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{m.vertices=[],m.error="",E(),v?.focus()}),g?.addEventListener("click",()=>{m.vertices.pop(),m.error=m.vertices.length>=3&&!ko(m.vertices)?"请继续调整边界顶点。":"",E(),g.disabled&&v?.focus()}),v?.addEventListener("click",q=>{const O=v.getBoundingClientRect();!O.width||!O.height||(y={x:po((q.clientX-O.left)/O.width),y:po((q.clientY-O.top)/O.height)},C(y))}),v?.addEventListener("focus",()=>{c=!0,E()}),v?.addEventListener("blur",()=>{c=!1,E()}),v?.addEventListener("keydown",q=>{if(m.saving)return;if(q.key==="Enter"||q.key===" "){q.preventDefault(),C({...y});return}const N={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[q.key];if(!N)return;q.preventDefault();const K=q.shiftKey?.05:.01;y={x:po(y.x+N[0]*K),y:po(y.y+N[1]*K)},E()}),k?.addEventListener("click",async()=>{if(!Io(m))return;m.saving=!0,p();let q;try{q=await l({floorId:o.id,expectedPlanVersion:m.expectedPlanVersion,expectedBoundaryRevision:m.expectedBoundaryRevision,boundary:m.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:m.areaName.trim(),vertices:structuredClone(m.vertices)}}),t.get(o.id)===m&&t.delete(o.id)}catch(V){m.error=(V instanceof Error?V.message:String(V)).replace(/^\d{3} [A-Z_]+: /,""),m.saving=!1}const O=n.querySelector("[data-floor-management-boundary]");if(!O||O.dataset.floorManagementBoundary!==o.id)return;const N=Number(O.dataset.boundaryPlanVersion),K=Number(O.dataset.boundaryRevision);if(N!==m.expectedPlanVersion||K!==m.expectedBoundaryRevision&&K!==q?.managementBoundary?.revision)return;const se=q??o;O.outerHTML=e(se,s),a(n,se,s,l),n.querySelector(q?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:e,bind:a}}function si(t,e){const a=e?`${e}：`:"",{status:n,detail:o}=ia(t);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${o}`}}function $a(t,e,a){return t?e?"":`disabled title="${i(a)}"`:'disabled title="当前角色为只读权限"'}function es(){return{imageSequence:0,readingImage:!1,saving:!1}}const Cr="pacom.web.deployState.v2";function Dr(t){try{if(nt.tab){const e=nt.tab.getItem(t);if(e)return JSON.parse(e)}}catch{}return{}}async function Fr(t,e,a,n,o){let s=a;const l=Ul(e),d=mr(),p=xr(),u=kr(),m=[Cr,e.mode,e.getActiveOrganizationId?.()??"",s.userId].map(encodeURIComponent).join(":"),v=Dr(m),k=new URLSearchParams(window.location.hash.split("?")[1]??""),g=k.get("sec"),A=k.get("floor");let b=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":v.activeNav??"project_config",y=g==="floors"?"floor":g==="buildings"?"building":!g&&v.projectDrill?v.projectDrill:"overview",c=zn();const E=Fo();let C=!1,q=!0,O=b;const N=[m,s.orgId??"","created-project"].map(encodeURIComponent).join(":");let K,se=!1,V="";try{const I=JSON.parse(nt.tab.getItem(N)??"null");typeof I?.id=="string"&&typeof I.name=="string"&&(K=I)}catch{}let me=K?{projects:[],buildings:[],floors:[],zones:[]}:await e.getSpatialTree(),L=Da(me,s.scope),te=[];const pe=new Map;let Fe={};const Re=new Map;let Le=[],ae={};const re=()=>({version:0,dirty:!0,lastSyncedAt:null});let x=re(),M={};const X=new Map;let ue=[],Ce=[],Me=[],Te=new Set,Y=[],ie={},G={},B={},W={},ce=new Set;const ve=new Map;let Ze=0,H=!1;const xe=k.get("scope"),De=vl()?c.level==="all-projects"?c:{level:"project",projectId:c.projectId}:void 0,Be=xe?gl(xe):De??v.workScope,Ke=Be&&Be.level!=="all-projects"&&!L.projects.some(I=>I.id===Be.projectId)?{level:"all-projects"}:Be;c=ya(L,Ke,v.activeProjectId);const R=v.reviewScope,Z=c.level!=="all-projects"&&R&&R.level!=="all-projects"&&R.projectId===c.projectId;let ee=!xe&&Z?ya(L,R):c;(b==="connections"||b==="acceptance")&&(c=ee),!xe&&!A&&b==="project_config"&&!g&&v.projectLocation?.projectId!==(c.level==="all-projects"?"":c.projectId)&&(y="overview");const Ee=c.level!=="all-projects"?c.projectId:"",Se=c.level==="building"||c.level==="floor"?c.buildingId:"",Xe=c.level==="floor"?c.floorId:"",S=A?L.floors.find(I=>I.id===A):null,z=S?L.buildings.find(I=>I.id===S.buildingId):null,le=!!(A&&(!z||!L.projects.some(I=>I.id===z.projectId)));le&&(b="project_config",y="overview");let F=le?"":z?.projectId??Ee,w=(le?void 0:z?.id)??(Se&&L.buildings.some(I=>I.id===Se&&I.projectId===F)?Se:v.activeBuildingId&&L.buildings.some(I=>I.id===v.activeBuildingId&&I.projectId===F)?v.activeBuildingId:L.buildings.find(I=>I.projectId===F)?.id??""),j=(le?void 0:S?.id)??(Xe&&L.floors.some(I=>I.id===Xe&&I.buildingId===w)?Xe:v.activeFloorId&&L.floors.some(I=>I.id===v.activeFloorId&&I.buildingId===w)&&y==="floor"&&b==="project_config"?v.activeFloorId:"");S&&z&&!le&&(c={level:"floor",projectId:z.projectId,buildingId:z.id,floorId:S.id},(b==="connections"||b==="acceptance")&&(ee=c)),!le&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&fn(c);let P="all",J="",be=v.projectLocation;const $e=new Map;let Pe,at=!1,ft=!1,_e=!1,dt=!1,ke=k.get("tab")==="docs"?"docs":"zones",ut=null,Ut="device",aa="",Yt="",Ga="all",Rt=!1,bt=!1,Lt="binding",He=null,st=null;const Tt=new Map;let Pt=!1,jt=!1,Vt=1,ra=0,na=0,Jt=k.get("tab")==="topology"?"topology":"list",Un="",bn=null,da="",Fa="all",hn="all",yn="mesh",wn=[],Ka=k.get("tab")==="topology"?"topology":"list",_t="",T="all",oe=null,we=null,je=null,Oe=!1,vt=k.get("tab")==="history"?"history":"checks",ht="all",mt=null,Ge="",Ne=null,Ue=!K&&k.get("new")==="project"&&s.scope.canEditDeployment&&l.spatial;if(k.has("new")){const I=new URL(window.location.href);k.delete("new");const D=k.toString();I.hash="deployment"+(D?"?"+D:""),history.replaceState(history.state,"",I)}let ot=Ue?Hs():void 0,Ye;Ue&&(b="project_config",y="overview");let rt=null,Je=es(),Aa=!1,Vn=!1,La=null,ga=null,Wn=!1,qo=null,_a=!1,$n=!1,Zt=[],qa=!1,Sn=[];const In=v.markingOrigin;if(b==="device_marking"&&(!g||A===v.activeFloorId)&&In?.userId===s.userId&&In.orgId===e.getActiveOrganizationId?.()&&In.level==="floor"&&In.projectId===F){const I=ro(L,In,F),D=L.floors.find(fe=>fe.id===I.floorId&&s.scope.allowedFloorIds.includes(fe.id));D&&(Ne={nav:"project_config",label:`${D.name} 配置`,projectOrigin:I})}let En=null,ca=new Set,Ya=null,Hn=!1,xt=null,kn=null,Ja=null,Zn=!1,Gn="",At=null,Qa=!1,jn="",Kn=null,Mt=null,pa=null,it="",Ot="",Ma,ba=null;function Ct(I){Ot="",ba=null,b==="device_marking"?(Yt=I,it=""):(it=I,Yt="")}function ct(I,D=null){it="",Yt="",Ot=Ht(I),ba=D}let vs=!1,Mo;function al(){if(b==="project_config"&&(be=F?ro(L,{level:y,projectId:F,buildingId:w,floorId:j},F):void 0),t.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const I={project_config:y==="building"?"buildings":y==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},D=new URLSearchParams({sec:I[b]});c.level==="floor"?D.set("floor",c.floorId):D.set("scope",bl(c)),y==="floor"&&b==="project_config"&&ke==="docs"&&D.set("tab","docs"),(b==="device_list"&&Jt==="topology"||b==="connections"&&Ka==="topology")&&D.set("tab","topology"),b==="acceptance"&&vt==="history"&&D.set("tab","history");const fe="#deployment?"+D;fe!==Mo&&fe!==window.location.hash&&(Mo?history.pushState({...history.state,deploymentScopeRoute:fe},"",fe):history.replaceState(history.state,"",fe)),Mo=fe}try{nt.tab&&nt.tab.setItem(m,JSON.stringify({activeNav:b,projectDrill:y,activeProjectId:F,activeBuildingId:w,activeFloorId:j,projectLocation:be,workScope:c,reviewScope:ee,markingOrigin:b==="device_marking"&&Ne?.projectOrigin?{...Ne.projectOrigin,userId:s.userId,orgId:e.getActiveOrganizationId?.()}:void 0}))}catch{}}function Wt(I){if(!I){st=null;return}const D=Tt.get(I.id);if(D){st={...D.draft};return}const fe=te.filter(Q=>Q.category==="gateway");st={deviceId:I.id,gatewayId:I.hardwareBinding?.gatewayId??(I.category==="gateway"?I.id:fe[0]?.id??""),protocol:I.hardwareBinding?.protocol??rs[0],networkAddress:I.hardwareBinding?.networkAddress??"",portOrChannel:I.hardwareBinding?.portOrChannel??"",modbusUnitId:String(I.hardwareBinding?.modbusUnitId??""),physicalInstalled:I.physicalInstalled}}function Qt(I){return[...L.floors.filter(D=>D.buildingId===I)].sort((D,fe)=>lo(fe.name)-lo(D.name))}function Oo(I){if(!I)return"未分配功能区";const D=L.zones.find(Q=>Q.id===I);if(!D)return I;const fe=L.floors.find(Q=>Q.id===D.floorId);return fe?D.name.replace(new RegExp(`^${fe.name}\\s*`,"i"),""):D.name}function gs(){(t.querySelector("[data-open-batch-modal]")??t.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Yn(){Mt&&(Aa||ga)?Mt=null:et()}function et(){if(!(qa||Je.saving)){if(At){const I=At.batch.id;queueMicrotask(()=>t.querySelector(`[data-open-snapshot="${CSS.escape(I)}"]`)?.focus({preventScroll:!0}))}_a&&(Zt=[],Sn=[],queueMicrotask(gs)),Ge="",Ue=!1,ot=void 0,rt=null,Je=es(),Aa=!1,Vn=!1,La=null,ga=null,Wn=!1,qo=null,_a=!1,En=null,Ya=null,Hn=!1,xt=null,kn=null,Ja=null,Zn=!1,At=null,Qa=!1,jn="",Kn=null,Mt=null}}function nl(){return!!(Ue||Aa||Vn||ga||Wn||_a||En||Ya||Hn||xt||kn||Zn||At||Kn||Mt)}function xn(){if(b==="connections"||b==="acceptance"){c=ee=ya(L,ee,F);return}if(b==="project_config"){if(!F){c={level:"all-projects"},y="overview";return}const I=ro(L,{level:y,projectId:F,buildingId:w,floorId:j},F);I.level==="floor"?c={level:"floor",projectId:I.projectId,buildingId:I.buildingId,floorId:I.floorId}:I.level==="building"?c={level:"building",projectId:I.projectId,buildingId:I.buildingId}:c=ya(L,void 0,I.projectId)}else c=ya(L,c,F)}function Xt(I){const D=L.floors.find(he=>he.id===I);if(!D)return;j&&j!==D.id&&(He?ve.set(j,{selectedId:He,drawerOpen:bt,drawerTab:Lt}):ve.delete(j)),j=D.id,w=D.buildingId;const fe=L.buildings.find(he=>he.id===D.buildingId);fe&&(F=fe.projectId,c={level:"floor",projectId:fe.projectId,buildingId:fe.id,floorId:D.id});const Q=ve.get(D.id);Q?(He=Q.selectedId,bt=Q.drawerOpen,Lt=Q.drawerTab):(He=null,bt=!1),jt=!1,ut=null,Vt=1,ra=0,na=0}function Xa(){if(b!=="project_config")return;const I=y==="building"?w:y==="overview"?F:"",D=t.querySelector("#deployment-content");I&&D&&$e.set(I,D.scrollTop)}function bs(I){if(!I&&c.level==="all-projects"){F=w=j="",y="overview";return}const D=ro(L,I,F);F=D.projectId,w=D.buildingId??"",j=D.floorId??"",y=D.level,Pe=D.level==="floor"?{selector:"[data-jump-floor-marking]"}:D.level==="building"?{selector:"[data-switch-drill-building], [data-project-location-current]",scrollTop:$e.get(w)}:{selector:"[data-project-config-heading]",scrollTop:$e.get(F)}}async function pt(){const I=++Ze,D=j;if(!D){te=[],Le=[],ae={},x=re(),ue=[],Ce=[];return}let fe=null;const Q=[],he=(r,f)=>{const{status:h,detail:$}=ia(f);Q.push(h==="forbidden"?`无权查看${r}（403）`:`${r}加载失败：${$}`)},[tt,lt,Qe,ze,Ae,qe,ye,Ve]=await Promise.all([e.getFloorDevices(D).catch(r=>(fe=r,null)),e.listLightMarkers?e.listLightMarkers(D).catch(r=>(he("照明灯点",r),[])):Promise.resolve([]),e.listMeshRoles?e.listMeshRoles(D).catch(r=>(he("Mesh 角色",r),{})):Promise.resolve({}),e.getEdgeSyncState?e.getEdgeSyncState(D).catch(re):Promise.resolve(re()),e.listDeviceGroups?e.listDeviceGroups(D).catch(r=>(he("设备分组",r),[])):Promise.resolve([]),e.listFloorDocs?e.listFloorDocs(D).catch(r=>(he("工程资料",r),[])):Promise.resolve([]),e.getFloorFttRecord?e.getFloorFttRecord(D).catch(()=>null):Promise.resolve(null),e.getFloorCurrentSignature?e.getFloorCurrentSignature(D).catch(()=>""):Promise.resolve("")]);if(I!==Ze||D!==j)return;if(fe!==null){const r=si(fe,xa(L,D,!0));te=[],pe.delete(D),Fe[D]=r,ct(r.message??"设备列表加载失败")}else te=tt??[],pe.set(D,te),Fe[D]={state:"loaded"},Q.length>0&&ct(Q.join("；"));if(Le=lt,ae=Qe,x=ze,M[D]=ze,ue=Ae,Ce=qe,Ve?G[D]=Ve:delete G[D],ye?W[D]=ye:delete W[D],e.getDeviceParams&&te.length>0&&await Promise.all(te.map(async r=>{const f=await e.getDeviceParams(r.id).catch(()=>null);f&&I===Ze&&X.set(r.id,f)})),I!==Ze||D!==j)return;He&&!te.some(r=>r.id===He)&&(He=null,bt=!1,Pt=!1,st=null);const yt=te.find(r=>r.id===He);(!st||st.deviceId!==yt?.id)&&Wt(yt)}let Jn=0,Ro=0;async function Oa(){const I=++Ro,D=c.level==="all-projects"?L.projects.map(Q=>Q.id):[c.projectId].filter(Boolean),fe=await Promise.allSettled(D.map(Q=>e.listConnections(Q)));I===Ro&&(Me=[],Te=new Set,fe.forEach((Q,he)=>{const tt=D[he];Q.status==="fulfilled"?Me.push(...Q.value.filter(lt=>lt.projectId===tt)):Te.add(tt)}))}async function ea(){const I=++Jn,D=c,fe=Lo(L,D),Q=fe.flatMap(ye=>Qt(ye.id)).filter(ye=>D.level!=="floor"||ye.id===D.floorId),he=b==="acceptance"||D.level==="floor",tt=b==="device_groups"&&D.level!=="floor",lt=await Promise.all(fe.map(async ye=>{const[Ve,yt,r]=await Promise.all([e.listPlanChangeAlerts?.(ye.id),he?e.listDeferredFloorIds?.(ye.id):void 0,he?e.listDeliverySnapshotMeta?.(ye.id):void 0]);return{alerts:Ve,deferred:yt??[],evidence:r}})),Qe=async ye=>{let Ve=null;const[yt,r,f,h,$,U]=await Promise.all([e.getFloorDevices(ye.id).catch(ne=>(Ve=ne,null)),he?e.getEdgeSyncState?.(ye.id):void 0,he?e.getFloorFttRecord?.(ye.id):void 0,he?e.listDeliveryBatches(ye.id):void 0,he?e.getFloorCurrentSignature?.(ye.id):void 0,tt?e.listDeviceGroups?.(ye.id):void 0]);return{id:ye.id,devices:yt,deviceError:Ve,sync:r,ftt:f,deliveries:h??[],signature:$,floorGroups:U}},ze=[];for(let ye=0;ye<Q.length;ye+=4){if(I!==Jn)return;ze.push(...await Promise.all(Q.slice(ye,ye+4).map(Qe)))}if(I!==Jn)return;Re.clear(),pe.clear(),Fe={},M={},W={},B={},ce=new Set,ie={},G={};const Ae=new Map;for(const ye of lt){Object.assign(B,ye.alerts),Object.assign(ie,ye.evidence);for(const Ve of ye.deferred)ce.add(Ve)}const qe=[];for(const ye of ze){if(ye.deviceError!==null||ye.devices===null){const Ve=si(ye.deviceError,xa(L,ye.id,!0));Fe[ye.id]=Ve,qe.push(Ve.message??"设备列表加载失败")}else pe.set(ye.id,ye.devices),Fe[ye.id]={state:"loaded"};ye.floorGroups&&Re.set(ye.id,ye.floorGroups.length),ye.sync&&(M[ye.id]=ye.sync),ye.ftt&&(W[ye.id]=ye.ftt),ye.signature&&(G[ye.id]=ye.signature);for(const Ve of ye.deliveries)Ve.floorId===ye.id&&Ae.set(Ve.id,Ve)}qe.length>0&&ct(qe.join("；")),Y=[...Ae.values()].sort((ye,Ve)=>Ve.frozenAt.localeCompare(ye.frozenAt))}async function Dt(I,D,fe=!1,Q=!1){Ot="",ba=null;const he=D||Q?await e.getSession():await e.getSession().catch(()=>null);if((D||Q)&&!he)throw Error("当前机构授权尚未同步");if(he&&(he.userId!==s.userId||he.orgId!==s.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const tt=await e.getSpatialTree(),lt=Da(tt,(he??s).scope);if(D&&!lt.projects.some(Qe=>Qe.id===D.id))throw Error("当前授权空间尚未返回新项目");if(he&&(s=he,(D||I||fe||Q)&&o?.(he)),me=tt,L=lt,D?(b="project_config",y="overview",F=D.id,w=j="",c=ee=fn({level:"project",projectId:D.id}),it=`已创建项目「${D.name}」。`,Pe={selector:"[data-open-new-bld]"}):Q&&(F=w=j="",c=fn({level:"all-projects"}),b="project_config",y="overview",it="",Pe={selector:L.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),I?.kind==="project")F=L.projects[Math.min(I.index,L.projects.length-1)]?.id??"",Pe={selector:F?".pacom-path-trigger":"[data-open-new-proj]"};else if(I?.kind==="building"){const Qe=L.buildings.filter(Ae=>Ae.projectId===F),ze=Qe[Math.min(I.index,Qe.length-1)];Pe={selector:ze?`[data-drill-building="${CSS.escape(ze.id)}"]`:"[data-open-new-bld]"}}if(L.projects.length===0)F="",w="",j="",y="overview";else{F&&!L.projects.some(Ae=>Ae.id===F)&&(F="",y="overview");const Qe=L.buildings.filter(Ae=>Ae.projectId===F);Qe.some(Ae=>Ae.id===w)||(w=Qe[0]?.id??"",y!=="overview"&&(y="overview"),j=""),(w?Qt(w):[]).some(Ae=>Ae.id===j)||(j="",y==="floor"&&(y=w?"building":"overview"))}if(xn(),await Promise.all([Oa(),ea()]),await pt(),I&&(Ma=void 0),D||Q){K=void 0;try{nt.tab.removeItem(N)}catch{}}_()}async function Qn(I,D=!1){if(!se){se=!0,K={id:I.id,name:I.name},V="正在读取当前机构的授权项目…";try{nt.tab.setItem(N,JSON.stringify(K))}catch{}_();try{await Dt(void 0,D?void 0:I,!1,D)}catch{if(!t.isConnected)return;V=D?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{se=!1,t.isConnected&&K&&(it="",Pe={selector:"[data-reload-created]"},_())}}}async function To(I){try{await Dt(I)}catch{if(!t.isConnected)return;Ma=I,Pe={selector:"[data-reload-after-deletion]"},_()}}const Bo=I=>{if(!document.body.contains(t)){document.removeEventListener("keydown",Bo),document.removeEventListener("click",Xn),ao?.(),d.destroy();return}if(!(I.isComposing||I.keyCode===229)){if(I.key==="Escape"){const D=t.querySelector(".dep-action-popover:popover-open");if(D){I.preventDefault(),D.hidePopover(),t.querySelector(`[popovertarget="${CSS.escape(D.id)}"]`)?.focus();return}if(t.querySelector("dialog:modal")&&I.preventDefault(),Je.saving)return;pa?(pa=null,_()):nl()?(Yn(),_()):Oe||we||at?(Oe=!1,we=null,at=!1,_()):C?(C=!1,_(),t.querySelector(".pacom-path-trigger")?.focus()):jt?(jt=!1,_()):bt&&xs();return}dr(I,t)}},Xn=I=>{if(!document.body.contains(t)){document.removeEventListener("click",Xn);return}const D=I.target;Oe&&!D?.closest(".dep-more-wrap")&&(Oe=!1,_()),we&&!D?.closest(".dep-conn-ops")&&(we=null,_()),at&&!D?.closest(".dep-l2-more-wrap")&&(at=!1,_()),C&&!D?.closest('[data-role="global-space-wrap"]')&&(C=!1,_())};document.addEventListener("keydown",Bo),document.addEventListener("click",Xn);function eo(){const I=t.querySelector('[data-role="dep-viewport"]');I&&(I.style.transform=`translate(${ra}px, ${na}px) scale(${Vt})`);const D=t.querySelector('[data-role="dep-zoom-label"]');D&&(D.textContent=`${Math.round(Vt*100)}%`)}let Ra,Po=!1;function to(I){return I.kind==="connection_probe"?b==="connections"&&cn(Me,c,s.scope).some(D=>D.id===I.objectId&&D.projectId===I.projectId):I.kind==="floor_test"&&b==="acceptance"?pn(oa()).some(D=>D.id===I.floorId):F===I.projectId&&j===I.floorId}async function en(I,D,fe,Q,he=!1){if(Po||!s.scope.canEditDeployment||!e.runDeploymentDiagnostic)return;const tt=I==="connection_probe"?cn(Me,c,s.scope).find(ze=>ze.id===D):void 0;if(I==="connection_probe"&&!tt)return;const lt=tt?.projectId??L.buildings.find(ze=>ze.id===L.floors.find(Ae=>Ae.id===Q)?.buildingId)?.projectId;if(!lt||!s.scope.allowedProjectIds.includes(lt)||Q&&!s.scope.allowedFloorIds.includes(Q))return;const Qe=he?Ra?.request:{requestId:crypto.randomUUID(),kind:I,objectId:D,projectId:lt,floorId:Q,deviceIds:fe};if(!(!Qe||!to(Qe))){Po=!0,he||(Ra=void 0),Ot="",it="",_();try{const ze=I==="floor_test"&&Q?G[Q]:void 0,Ae=he&&e.getDeploymentDiagnostic?await e.getDeploymentDiagnostic(Qe.requestId,Qe):await e.runDeploymentDiagnostic(Qe),qe=Ql(Qe,Ae,e.mode);if(to(Qe)){Ra={request:Qe,receipt:Ae};const Ve=`${e.mode==="demo"?"演示回执":"设备回执"}：${qe.confirmed} 已确认、${qe.waiting} 待回读、${qe.failed} 失败。`;qe.failed?ct(Ve):Ct(Ve)}if(I==="floor_test"&&Q&&qe.total&&qe.confirmed===qe.total&&e.recordFloorFttPass){if(!ze||!e.getFloorCurrentSignature||await e.getFloorCurrentSignature(Q)!==ze)throw new Error("楼层配置已变化，请重新发起全层自检");const ye=await e.recordFloorFttPass(Q,qe.total,{requestId:Qe.requestId,configSignature:ze});(pn(oa()).some(Ve=>Ve.id===Q)||j===Q)&&(W[Q]=ye)}}catch(ze){to(Qe)&&ct(`未取得有效设备回执。${Ht(ze)}`)}finally{Po=!1,_()}}}function hs(I){en("device_test",I.id,[I.id],I.floorId)}async function ys(I){const D=pe.get(I)??[],fe=gn(oa(),I);if(fe.deferred||fe.blockers.some(Q=>!Q.includes("FTT"))||!D.length||M[I]?.dirty||D.some(Q=>!Q.planPoint||!Q.physicalInstalled||!Q.hardwareBinding||Q.connectivity!=="online")){ct("请先完成本层标记、绑定、现场复核、入网与配置同步。"),_();return}await en("floor_test",I,D.map(Q=>Q.id),I)}function ol(){const I=te.filter(Ca),D=[],fe=I.filter(qe=>qe.connectivity==="offline"),Q=I.filter(qe=>qe.connectivity==="unknown"||!qe.hardwareBinding&&qe.connectivity!=="offline"),he=I.filter(qe=>qe.connectivity==="online"),tt=I.filter(qe=>!qe.planPoint),lt=I.filter(qe=>ae[qe.id]?.proxy).length,Qe=I.filter(qe=>ae[qe.id]?.relay).length,ze=I.length?Qe/I.length:0;I.length===0?D.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(fe.length>0&&fe.forEach(qe=>D.push({level:"fail",title:`无线节点不可达：${qe.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:qe.id})),Q.length>0&&D.push({level:"warn",title:`尚有 ${Q.length} 台无线节点待绑定入网`,detail:`${Q.map(qe=>qe.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Q[0]?.id}),fe.length===0&&Q.length===0&&he.length>0&&D.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${he.length} 台已绑定无线节点均正常响应心跳。`})),I.length>0&&lt<1?D.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):lt>0&&D.push({level:"ok",title:`代理节点配置合理（${lt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),ze>.25&&I.length>=4&&D.push({level:"warn",title:`中继比例偏高（${Math.round(ze*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),tt.length>0&&D.push({level:"warn",title:`尚有 ${tt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),wn=D;const Ae=D.filter(qe=>qe.level!=="ok").length;Ct(`已完成无线蓝牙 Mesh 网络体检（检测 ${I.length} 台节点，在线 ${he.length} 台，待处理 ${Ae} 项）。`),_()}function sl(){const I=Ae=>`"${String(Ae).replaceAll('"','""')}"`,D=oa(),fe=Ae=>xa(L,Ae,!0);if(b==="acceptance"){const Ae=pn(D).filter(f=>!D.deferredFloorIds.has(f.id)),qe=Ae.filter(f=>Fe[f.id]&&Fe[f.id].state!=="loaded");if(qe.length>0){const f=qe.map(h=>Fe[h.id]?.message??`${fe(h.id)}：设备读取失败`).join("；");ct(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${f}）。`),_();return}const ye=[`[楼层部署汇总 - ${Ks(D)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ae.map(f=>{const h=gn(D,f.id),$=Mi(D,f.id,h);return[fe(f.id),h.deferred?"本期不纳入（暂缓）":"纳入本期",h.planAlert?"换图待核对":h.hasPlan?`已就绪(v${f.plan?.planVersion??1})`:"待传底图",`${h.placedCount}/${h.deviceCount}`,`${h.boundVerifiedCount}/${h.deviceCount}`,`${h.onlineCount}/${h.deviceCount}`,h.deferred?"本期不纳入":h.deviceCount===0?"未部署":h.syncDirty?"待同步":"已同步",h.deferred?"不适用":h.deviceCount===0?"未部署":h.fttRecord?"已通过":"未自检",$.label,$.currentVersionTag||"—",h.blockers.join(" / ")||"无"].map(I).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ae.flatMap(f=>(pe.get(f.id)??[]).map(h=>[fe(f.id),h.name,h.category,Oo(h.logicalZoneId),h.planPoint?`${Math.round(h.planPoint.x*100)}%/${Math.round(h.planPoint.y*100)}%`:"未标记",h.hardwareBinding?`${h.hardwareBinding.protocol} ${h.hardwareBinding.networkAddress}`:"未绑定",h.physicalInstalled?"已复核":"待复核",h.connectivity==="online"?"在线":h.connectivity==="unknown"?"待入网":"离线"].map(I).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Y.filter(f=>Ae.some(h=>h.id===f.floorId)).map(f=>{const h=vn(D,f),$=ie[f.id],U=$?.signedOffBy?`签收:${$.signedOffBy}`:$?.rejectedBy?`退回:${$.rejectedBy}`:"—";return[f.versionTag,fe(f.floorId),`${f.verifiedCount}/${f.deviceCount}`,h.actionLabel,h.validityLabel,h.latestEffectiveVersion,f.frozenBy,U,f.frozenAt,f.note??""].map(I).join(",")})],Ve=new Blob([`\uFEFF${ye.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),yt=URL.createObjectURL(Ve),r=document.createElement("a");r.href=yt,r.download=`pacom-deployment-checklist-${Ks(D).replaceAll(" / ","-")}.csv`,r.click(),URL.revokeObjectURL(yt);return}const Q=b==="device_list"?Ri(D):te,he=(b==="device_list"&&c.level!=="floor"?Object.entries(Fe):j&&Fe[j]?[[j,Fe[j]]]:[]).filter(([,Ae])=>Ae.state!=="loaded");if(he.length>0&&Q.length===0){ct(`当前范围设备列表读取失败或无权查看，无法导出：${he.map(([,Ae])=>Ae.message).filter(Boolean).join("；")}`),_();return}const tt=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Q.map(Ae=>[xa(L,Ae.floorId,!0),Ae.name,Ae.category,Oo(Ae.logicalZoneId),Ae.planPoint?`${Math.round(Ae.planPoint.x*100)}%/${Math.round(Ae.planPoint.y*100)}%`:"未标记",Ae.hardwareBinding?`${Ae.hardwareBinding.protocol} ${Ae.hardwareBinding.networkAddress}`:"未绑定",Ae.physicalInstalled?"已复核":"待复核",Ae.connectivity==="online"?"在线":Ae.connectivity==="unknown"?"待入网":"离线"].map(I).join(",")),...he.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...he.map(([Ae,qe])=>[fe(Ae),qe.state==="forbidden"?"无权查看（403）":"读取失败",qe.message??""].map(I).join(","))]:[]],lt=new Blob([`\uFEFF${tt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Qe=URL.createObjectURL(lt),ze=document.createElement("a");ze.href=Qe,ze.download="pacom-device-list.csv",ze.click(),URL.revokeObjectURL(Qe),he.length>0&&(ct(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${he.map(([Ae])=>fe(Ae)).join("、")}`),_())}async function il(I){const D=L.buildings.find(Q=>Q.id===I);if(!D||!e.upsertFloor)return 0;const fe=Ao(D,Qt(D.id));for(const Q of fe)await e.upsertFloor({buildingId:D.id,kind:Q.kind,level:Q.level,name:Q.name});return fe.length}function ll(I,D){const fe=ze=>`"${String(ze).replaceAll('"','""')}"`,Q=vn(oa(),I,D),he=[`[PACOM Station 单批交付快照 - ${I.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[I.versionTag,Q.actionLabel,Q.validityLabel,Q.latestEffectiveVersion,D.floorName,D.planVersion>0?`v${D.planVersion}`:"无底图",`v${D.edgeSyncVersion}`,`${I.verifiedCount}/${I.deviceCount}`,I.frozenBy,I.frozenAt,D.signedOffBy??"—",D.signedOffAt??"—",D.rejectedBy??"—",D.rejectReason??"—",D.signOffNote??I.note??""].map(fe).join(","),"","[逐设备核验快照]",...D.snapshotSource==="legacy_missing"?[fe("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...D.devices.map(ze=>[ze.name,ze.category,ze.zoneLabel,ze.placed&&ze.planX!==void 0&&ze.planY!==void 0?`${Math.round(ze.planX*100)}%/${Math.round(ze.planY*100)}%`:ze.placed?"已标记":"未标记",ze.gatewayName??"—",ze.bound?`${(ze.protocol??"").toUpperCase()} ${ze.address??""}`:"未绑定",ze.portOrChannel??"—",ze.paramsSummary??"默认参数",ze.physicalInstalled?"已复核":"待复核",ze.connectivity==="online"?"在线":ze.connectivity==="unknown"?"待入网":"离线"].map(fe).join(","))]],tt=new Blob([`\uFEFF${he.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),lt=URL.createObjectURL(tt),Qe=document.createElement("a");Qe.href=lt,Qe.download=`pacom-snapshot-${I.versionTag}.csv`,Qe.click(),URL.revokeObjectURL(lt)}function ws(){return c.level==="all-projects"?Te.size:Number(Te.has(c.projectId))}function rl(){const I=cn(Me,c,s.scope).filter(jo).length,D=ws(),Q=(I?`当前范围有 ${I} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(D?`${D} 个项目的通道未能读取。`:""),he=(tt,lt,Qe,ze)=>`
      <button type="button" class="pacom-unified-item" aria-current="${b===tt}" data-dep-nav="${tt}" ${ze&&Qe?`data-dep-hint="${i(ze)}"`:""}>
        ${lt?Ie(lt,16):""}
        <span>${An[tt].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${Ma||K?'inert aria-disabled="true"':""}>
        ${he("project_config","layers")}
        <div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${b.startsWith("device_")&&!q}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${q}" aria-controls="dep-device-children" aria-label="${q?"收起":"展开"}设备部署子菜单">${Ie("network",16)}${Ie("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${q?"":"hidden"}>
            ${he("device_marking")}
            ${he("device_list")}
            ${he("device_groups")}
            ${he("device_network",void 0,j&&c.level==="floor"&&x.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${he("connections","plug",I?"crit":D?"warn":void 0,Q)}
        ${he("acceptance","clipboard-check")}
      </nav>
    `}function $s(I){if(L.projects.length===0)return"";if(b==="project_config"){if(y!=="overview")return"";const D=$a(I,l.spatial,"待后端空间建档接口对接");return I?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${D}>${Ie("plus",16)} 创建项目</button>`:""}if(b.startsWith("device_")&&c.level!=="floor"){const D=b==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(b==="device_network")return"";const fe=b==="device_groups",Q=pn(oa()).length?$a(I,fe?l.deviceGroups:l.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return D+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(fe?"group":"device")+'" '+Q+">"+(fe?"+ 新建分组":"+ 新增设备")+"</button>"}if(b==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${$a(I,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!I||te.length===0?`disabled title="${I?Fe[j]?.state!=="loaded"?i(Fe[j]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${$a(I,l.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${$a(I,l.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(b==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${$a(I,l.edgeSync,"待后端边缘同步接口对接")}>${x.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(b==="connections"){const D=$a(I,l.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Oe}" aria-label="更多操作" title="更多操作">${Ie("more-horizontal",16)}</button>
          ${Oe?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${D}>
                     ${Ie("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${$a(I,l.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function zo(I){return{floor:I,zones:L.zones.filter(D=>D.floorId===I.id),devices:te.filter(D=>D.floorId===I.id),canWrite:D=>!!e.upsertZone&&s.scope.canEditDeployment&&s.scope.allowedFloorIds.includes(I.id)&&(!s.scope.allowedZoneIds?.length||!!(D&&s.scope.allowedZoneIds.includes(D)))}}function Ss(I){et(),Mt={title:`删除功能区「${I.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:I.id,revision:I.revision??0}},_()}function Is(I){return!!e.saveFloorManagementBoundary&&s.scope.canEditDeployment&&!s.scope.allowedZoneIds?.length&&s.scope.allowedFloorIds.includes(I)}function oa(){return{session:s,canDiagnose:!!e.runDeploymentDiagnostic,canEdit:s.scope.canEditDeployment,isDemoMode:e.mode==="demo",caps:l,tree:L,activeNav:b,projectDrill:y,activeProjectId:F,activeBuildingId:w,activeFloorId:j,floorDevices:b==="device_list"&&c.level!=="floor"?[...pe.values()].flat():te,buildingDevicesByFloor:pe,floorDeviceLoadState:Fe,lightMarkers:Le,meshRoles:ae,edgeSync:x,edgeSyncByFloor:M,deviceParams:X,groups:ue,floorDocs:Ce,connections:Me,unreadConnectionProjects:ws(),buildingDeliveries:Y,deliverySnapshotMetaMap:ie,floorCurrentSignatures:G,planChangeAlerts:B,floorFttRecords:W,deferredFloorIds:ce,floorListFilter:P,floorListSearch:J,l2MoreOpen:at,batchAreaOpen:ft,batchAreaIncludeBelow:_e,batchAreaIncludeRoof:dt,floorDetailTab:ke,editingZoneId:ut,canvasBrush:Ut,canvasSearch:aa,canvasNotice:Yt,deviceFilter:Ga,hudPoolOpen:Rt,drawerOpen:bt,drawerTab:Lt,selectedId:He,bindingDraft:st,bindingDraftVersion:He?Tt.get(He)?.version:void 0,editingDeviceMeta:Pt,placingMode:jt,zoom:Vt,panX:ra,panY:na,listSearch:da,inventoryView:Jt,groupSearch:Un,selectedGroupId:bn,listStatusFilter:Fa,listCategoryFilter:hn,topoMode:yn,meshFindings:wn,connViewMode:Ka,connSearch:_t,connStatusFilter:T,expandedConnId:oe,selectedTopoConnId:oe,viewScope:c,connMenuOpenId:we,copiedEndpointId:je,connMoreOpen:Oe,acceptanceFilter:ht,progressView:vt,batchFttResult:mt,modalError:Ge,returnTrail:Ne,showNewProjectModal:Ue,registration:ot,organizationName:n,projFormDraft:rt,showEditProjectModal:Aa,showNewBuildingModal:Vn,bldFormDraft:La,editingBuildingId:ga,showNewFloorModal:Wn,floorFormDraft:qo,showBatchModal:_a,batchDropActive:$n,pendingBatchUploads:Zt,batchBusy:qa,batchCompleted:Sn,copyZoneSourceFloorId:En,copyTargetFloorIds:ca,showNewDevModal:Hn,groupModal:xt,connModal:kn,connFormDraft:Ja,showFreezeModal:Zn,freezeTargetFloorId:Gn,snapshotDetailModal:At,snapshotRejectOpen:Qa,snapshotRejectReason:jn,planSwapReviewFloorId:Kn,confirmDialog:Mt,lightboxPlan:pa,sortedBuildingFloors:Qt,getZoneLabel:Oo}}const Es=new Map;let ao;const dl=rr(t);function cl(I){const D=Je;if(I.matches("[data-create-project]")&&ot){Ye=new AbortController,Jl(I,ot,e.projectMap,async qe=>{if(D!==Je||!t.isConnected||D.saving||!s.scope.canEditDeployment||!e.createProject)throw Error("当前账号无法创建项目。");D.saving=!0;let ye;try{ye=await e.createProject(qe)}finally{D.saving=!1}D!==Je||!t.isConnected||(et(),await Qn(ye))},Ye.signal);return}const fe=I.matches("[data-save-project]"),Q=I.matches("[data-create-bld]"),he=D.project,tt=D.building,lt=()=>s.scope.canEditDeployment&&(fe?!!e.updateProject&&!!he&&s.scope.allowedProjectIds.includes(he.id):Q?!!e.createBuildingWithFloors&&s.scope.allowedProjectIds.includes(I.dataset.createBld??""):!!e.updateBuilding&&!!tt&&s.scope.allowedBuildingIds.includes(tt.id));if(!fe&&Q&&pr(I),fe){const qe=I.querySelector("[name=pProvince]"),ye=I.querySelector("[name=pCity]");qe.addEventListener("change",()=>{const Ve=Va[qe.value]??[];ye.innerHTML=ta(Ve,Ve.length===1?Ve[0]:"","城市"),ye.disabled=!qe.value})}D.deletion&&(Cn(),I.querySelector("[data-retry-object-inventory]").onclick=()=>{No()});const Qe=qe=>{const ye=I.querySelector('button[type="submit"]');let Ve=!1;if(fe){const yt=I.querySelector('[name="pConfirmLocation"]'),r=$r(I,rt?.imageUrl);qe instanceof HTMLInputElement&&["pLng","pLat"].includes(qe.name)&&(r.lng!==rt?.lng||r.lat!==rt?.lat)&&(yt.checked=r.confirmed=!1),qe instanceof HTMLSelectElement&&qe.name==="pCrs"&&(yt.checked=r.confirmed=!1);const f=Ki(r,he?.location),h=I.querySelector("[data-manual-crs]");h&&(h.hidden=!(f.changed&&f.point&&f.valid));const $=yt.closest("label");$.hidden=!(f.changed&&f.valid),$.hidden&&(yt.checked=r.confirmed=!1),$.querySelector("span").textContent=f.point?"确认更新以上坐标"+(r.crs||he?.location?.crs?`（${r.crs??he?.location?.crs}）`:""):"确认清除项目坐标",I.querySelector("[data-coordinate-error]").hidden=f.valid,rt=r;const U=ai(r,he);Ve=!!U&&Object.keys(U).length>0}else{const yt=Sr(I,La?.imageUrl);if(La=yt,Q)Ve=!!yt.name.trim()&&xo(yt).ok;else if(tt){const r=ni(yt,tt);Ve=!!r&&Object.keys(r).length>0}}ye.disabled=!lt()||D.saving||D.readingImage||!Ve||I.matches(":invalid")};I.addEventListener("input",qe=>Qe(qe.target)),I.addEventListener("change",qe=>Qe(qe.target)),Qe(),D.saving&&ze();function ze(){I.setAttribute("aria-busy","true"),I.querySelectorAll("input,button,select,textarea").forEach(qe=>{qe.disabled=!0})}const Ae=I.querySelector("[data-object-image]");Ae.addEventListener("cancel",()=>Ae.focus({preventScroll:!0})),Ae.addEventListener("change",async()=>{const qe=Ae.files?.[0];if(!qe||!lt()||D.saving)return;const ye=++D.imageSequence;D.readingImage=!0,Ae.value="",Ae.focus({preventScroll:!0}),Ge="",I.querySelector("[data-object-error]").textContent="",Qe();try{const Ve=await So(qe,fe?1400:1200,fe?.82:.84);if(D!==Je||ye!==D.imageSequence||!t.isConnected)return;fe&&rt&&(rt.imageUrl=Ve),!fe&&La&&(La.imageUrl=Ve)}catch(Ve){if(D!==Je||ye!==D.imageSequence)return;Ge=Ht(Ve)}finally{D===Je&&ye===D.imageSequence&&t.isConnected&&(D.readingImage=!1,_())}}),I.addEventListener("submit",async qe=>{if(qe.preventDefault(),D!==Je||D.saving||D.readingImage||!lt()||(Qe(),I.querySelector('button[type="submit"]').disabled||!I.reportValidity()))return;const ye=rt,Ve=La;D.saving=!0,ze();let yt,r;try{if(fe&&ye){const f=ai(ye,he,new Date().toISOString());await e.updateProject(he.id,f),r=`已保存项目「${ye.name.trim()}」信息。`}else if(Ve&&Q){const f=xo(Ve);if(!f.ok||!Ve.floorMode)throw new Error("请检查楼层范围。");const h={projectId:I.dataset.createBld,name:Ve.name.trim(),managedFloorMode:Ve.floorMode,aboveFloors:f.aboveFloors,belowFloors:f.belowFloors,hasRoof:f.hasRoof,areaSqm:Ve.area?Number(Ve.area):null,imageUrl:Ve.imageUrl,floors:f.floors.map(ge=>({...ge,areaSqm:ge.kind==="above"&&Ve.stdFloorArea?Number(Ve.stdFloorArea):null}))},$=JSON.stringify(h);D.createRequest?.key!==$&&(D.createRequest={key:$,id:crypto.randomUUID()});const U=await e.createBuildingWithFloors({...h,requestId:D.createRequest.id});if(D!==Je||!t.isConnected)return;Xa(),w=U.building.id;const ne=U.floors.length===1?U.floors[0]:void 0;j=ne?.id??"",y=ne?"floor":"building",ke="zones",P="all",J="",yt={selector:"[data-project-location-current]"},r=ne?`已创建「${U.building.name}」，请上传 ${ne.name} 底图。`:`已创建「${U.building.name}」及 ${U.floors.length} 个楼层。`}else{const f=ni(Ve,tt);await e.updateBuilding(tt.id,f),r=`已保存楼宇「${Ve.name.trim()}」参数。`}}catch(f){D===Je&&t.isConnected&&(D.saving=!1,Ge=Ht(f),_());return}if(!(D!==Je||!t.isConnected)){D.saving=!1,et(),it=r,yt&&(Pe=yt);try{await Dt(void 0,void 0,!0)}catch{Ot="已保存。页面加载失败，请刷新后继续。",_()}}})}function _(){if(C&&E.deferWhileComposing(_)||vs)return;Ye?.abort();const I=dl();ao?.(),b!==O&&b.startsWith("device_")&&(q=!0),O=b,al(),d.close();const D=oa(),{canEdit:fe}=D,Q=s.scope.activeOverrides.find(h=>h.module==="deployment"&&h.status==="active"),he=Q?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Q.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${i(Q.approvedBy)} ｜ 到期自动收回：${i(Q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${i(Q.reason)}</span>
          </div>
        </div>`:"",tt=An[b],lt=!!L.projects.length&&c.level!=="floor"&&["device_marking","device_groups","device_network"].includes(b),Qe=b==="device_marking"&&!lt,ze=b==="project_config"&&y!=="overview",Ae=L.projects.length&&!ze?E.render({tree:L,session:s,scope:c,maxGranularity:tt.granularity,isOpen:C,placement:"content"}):"",qe=Ra?.request,ye=qe&&to(qe)?Ra:void 0,Ve=ye?.request.kind==="connection_probe"?[ye.request.objectId]:ye?.request.deviceIds??[],yt=ye?`<details class="dep-receipts"><summary>逐对象回执（${ye.receipt.results.length} / ${Ve.length}）</summary>
      ${Ve.map(h=>{const $=ye.receipt.results.find(ne=>ne.targetId===h),U=te.find(ne=>ne.id===h)?.name??Me.find(ne=>ne.id===h)?.name??h;return`<p>${i(U)} · ${$?{queued:"已排队",confirmed:"已确认",failed:"失败"}[$.status]:"待回读"} ${$?`<time>${i($.recordedAt)}</time> ${i($.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",r=(Ot?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${i(Ot)}</span>
           ${ba?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ba.nav}">${i(ba.label)}</button>`:""}
         </div>`:"")+yt,f=Ya?{dialogs:er(D,Ya),evidenceDock:""}:ur(D);if(Pn(t,"deployment",{scrollContext:[b,c,y,F,w,j,Jt,Ka,vt],menu:rl(),status:fe?Q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',dock:f.evidenceDock,dialogs:f.dialogs,body:`
          ${K?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title">项目配置</h2>
                <p role="status">已创建「${i(K.name)}」，${i(V)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${se?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${se?"disabled":""}>返回可访问项目</button></div></section>`:Ma?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title">项目配置</h2>
                  <p role="status">${Ma.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${tt.title}</h2>
                        ${Ne?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ie("arrow-left",14)}<span>返回${i(Ne.label)}</span></button>`:""}
                      </div>
                      ${b==="project_config"&&!L.projects.length?"":`<p class="pacom-unified-subtitle">${tt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${$s(fe)}
                    </div>
                  </div>
                  ${Ae}
                  ${he}
                  ${r}
                  ${fr(D)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  ${ze?"":`<div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title" ${b==="project_config"?'tabindex="-1" data-project-config-heading':""}>${tt.title}</h2>
                              ${Ne?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ie("arrow-left",14)}<span>返回${i(Ne.label)}</span></button>`:""}
                            </div>
                            ${b==="project_config"&&!L.projects.length?"":`<p class="pacom-unified-subtitle">${tt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${$s(fe)}
                          </div>
                        </div>`}
                  ${ze&&Ne?`<button type="button" class="dep-return-pill" data-return-trail>${Ie("arrow-left",14)} 返回${i(Ne.label)}</button>`:""}
                  ${Ae}
                  ${he}
                  ${it?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(it)}</span></div>`:""}
                  ${r}
                  ${lt?tr(D,Re):b==="project_config"?hr(D,h=>p.render(h,Is(h.id)),h=>u.render(zo(h))):b==="device_list"?vr(D):b==="device_groups"?gr(D):b==="device_network"?br(D):b==="connections"?ir(D):lr(D)}
                </div>
              </div>`}
      `}),ul(),d.bind(t),I(),Pe){const{selector:h,scrollTop:$}=Pe;Pe=void 0;const U=t.querySelector("#deployment-content");U&&$!==void 0&&(U.scrollTop=$),(t.querySelector(h)??t.querySelector("[data-project-location-current]"))?.focus({preventScroll:$!==void 0})}}function ks(I,D){const fe=I==="project"?!!e.deleteProject:!!e.deleteBuilding;Je.deletion=ei(I,D,me,s.scope,fe,pe,Fe)}function Cn(){const I=t.querySelector(".dep-object-danger"),D=Je.deleteIssue??Je.deletion?.status();if(!I||!D)return;const fe=I.querySelector("[data-delete-reason]"),Q=I.querySelector("[data-retry-object-inventory]"),he=I.querySelector("[data-delete-proj], [data-delete-building]");Q===document.activeElement&&D.state!=="retry"&&fe.focus({preventScroll:!0}),Q.hidden=D.state!=="retry",Q.disabled=Je.saving,he.disabled=Je.saving||D.state!=="ready",fe.textContent=D.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function No(){const I=Je;if(!I.deletion||I.saving||I.deleteIssue&&I.deleteIssue.state!=="retry")return;const D=()=>Je===I&&t.isConnected;if(I.deleteIssue){const{kind:Q,id:he}=I.deletion;I.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Cn();try{const[tt,lt]=await Promise.all([e.getSession(),e.getSpatialTree()]);if(!D())return;if(!tt)throw new Error("无权继续删除，请重新登录。");I.deletion=ei(Q,he,lt,tt.scope,!0,new Map,{}),I.deleteIssue=void 0}catch(tt){D()&&js(I,tt);return}}const fe=I.deletion.readMissing(Q=>e.getFloorDevices(Q),D);Cn(),await fe,D()&&Cn()}function js(I,D){const{status:fe,detail:Q}=ia(D);I.deleteIssue={state:fe==="forbidden"?"blocked":"retry",reason:Q||"删除未获确认，请重新核查。"},Cn()}function no(I,D){const fe=Je.deletion;if(!s.scope.canEditDeployment||!fe||fe.id!==D||fe.kind!==I)return"无法核实该对象的删除权限。";const Q=Je.deleteIssue??fe.status();return Q.state==="ready"?"":Q.reason}async function pl(I){if(Je.saving)return;const D=Je,fe=I.kind==="delete_project"||I.kind==="delete_building";if(fe){D.saving=!0;const Q=t.querySelector("[data-confirm-dialog-ok]");Q&&(Q.disabled=!0)}try{if(I.kind==="delete_project"){const Q=L.projects.find(lt=>lt.id===I.projectId);if(!Q||!e.deleteProject)throw new Error("当前对象不可删除。");const he=no("project",Q.id);if(he)throw new Error(he);const tt=L.projects.indexOf(Q);if(await e.deleteProject(Q.id),D!==Je||!t.isConnected)return;D.saving=!1,et(),y="overview",it=`已删除项目「${Q?.name??I.projectId}」。`,await To({kind:"project",index:tt})}else if(I.kind==="delete_building"){const Q=L.buildings.find(lt=>lt.id===I.buildingId);if(!Q||!e.deleteBuilding)throw new Error("当前对象不可删除。");const he=no("building",Q.id);if(he)throw new Error(he);const tt=L.buildings.filter(lt=>lt.projectId===Q.projectId).indexOf(Q);if(await e.deleteBuilding(Q.id),D!==Je||!t.isConnected)return;D.saving=!1,et(),y="overview",it=`已删除楼宇「${Q?.name??I.buildingId}」。`,await To({kind:"building",index:tt})}else if(I.kind==="delete_floor"){const Q=L.floors.find(he=>he.id===I.floorId);await e.deleteFloor?.(I.floorId),et(),y="building",it=`已删除楼层「${Q?.name??I.floorId}」。`,await Dt()}else if(I.kind==="clear_floor_plan"){const Q=L.floors.find(he=>he.id===I.floorId);Q&&await e.upsertFloor?.({id:Q.id,buildingId:Q.buildingId,kind:Q.kind,level:Q.level,name:Q.name,areaSqm:Q.areaSqm,expectedPlanVersion:Q.plan?.planVersion??0,planImageUrl:null}),et(),it=`已清空「${Q?.name??""}」平面底图。`,await Dt()}else if(I.kind==="delete_zone"){const Q=L.zones.find(he=>he.id===I.zoneId);await e.deleteZone?.(I.zoneId,I.revision),Q&&u.removed(Q.floorId,Q.id),ut===I.zoneId&&(ut=null),Pe={selector:"[data-zone-choice]"},et(),it=`已删除功能区「${Q?.name??""}」。`,await Dt()}else if(I.kind==="delete_doc"){const Q=Ce.find(he=>he.id===I.docId);await e.deleteFloorDoc?.(I.docId),et(),it=`已移除工程资料「${Q?.name??""}」。`,await pt(),_()}else if(I.kind==="delete_device"){const Q=te.find(he=>he.id===I.deviceId);await e.deleteDeploymentDevice?.(I.deviceId),He===I.deviceId&&(He=null,bt=!1,Pt=!1,st=null),et(),it=`已删除设备「${Q?.name??""}」（关联分组与灯点已同步清理）。`,await ea(),await pt(),_()}else if(I.kind==="delete_group"){const Q=ue.find(he=>he.id===I.groupId);await e.deleteDeviceGroup?.(I.groupId),et(),it=`已删除设备分组「${Q?.name??""}」。`,await pt(),_()}else if(I.kind==="delete_connection"){const Q=Me.find(he=>he.id===I.connectionId);await e.deleteConnection?.(I.connectionId),et(),it=`已删除接入通道「${Q?.name??""}」。`,await Oa(),_()}else I.kind==="restart_edge"&&(await e.restartEdgeService?.(I.projectId),et(),it="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",_())}catch(Q){if(fe&&D===Je&&t.isConnected){D.saving=!1,Mt=null,js(D,Q),_(),(t.querySelector("[data-retry-object-inventory]:not([hidden])")??t.querySelector("[data-delete-reason]"))?.focus();return}if(fe)return;et(),ct(Q),_()}}let Uo="binding";function xs(){if(bt=!1,jt=!1,Pt=!1,_(),!He)return;const I=CSS.escape(He);(b==="device_list"?t.querySelector(Uo==="binding"?`[data-view-binding="${I}"]`:`[data-object-actions="dep-device-${I}"]`):t.querySelector(`button.pacom-pin[data-pick-dev="${I}"]`)??t.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ul(){t.querySelector("[data-reload-created]")?.addEventListener("click",()=>{K&&Qn(K)}),t.querySelector("[data-return-projects]")?.addEventListener("click",()=>{K&&Qn(K,!0)}),t.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{Ma&&(r.currentTarget.disabled=!0,To(Ma))}),t.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const f=t.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(f){if(!CSS.supports("position-area","bottom span-left")){const h=f.getBoundingClientRect();r.style.left=Math.max(8,Math.min(h.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(h.bottom+r.offsetHeight+8<innerHeight?h.bottom+4:Math.max(8,h.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const I=y==="overview"&&b==="project_config"?F:w,D=Es.get(I)??{projectZoom:1,floorZoom:1,detail:!0};if(Es.set(I,D),ao=sr(t,D),t.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Ra){const r=Ra.request;en(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),b==="project_config"&&y==="floor"){const r=L.floors.find(f=>f.id===j&&f.buildingId===w);r&&p.bind(t,r,Is(r.id),async f=>{if(!e.saveFloorManagementBoundary||f.floorId!==j||b!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const h=await e.saveFloorManagementBoundary(f);return L={...L,floors:L.floors.map($=>$.id===h.id?h:$)},b==="project_config"&&y==="floor"&&j===h.id&&_(),h}),r&&u.bind(t,zo(r),{save:f=>{if(!e.upsertZone||b!=="project_config"||y!=="floor"||j!==f.floorId)throw new Error("请返回原楼层后保存功能区。");return e.upsertZone(f)},saved:f=>{L={...L,zones:L.zones.some(h=>h.id===f.id)?L.zones.map(h=>h.id===f.id?f:h):[...L.zones,f]},b==="project_config"&&y==="floor"&&j===f.floorId&&(Ct(`已保存「${f.name}」的功能区轮廓。`),_(),t.querySelector("[data-zone-choice]")?.focus())},remove:Ss,reload:Dt})}E.bind(t,{onToggle:()=>{C=!C,_(),t.querySelector(C?"[data-global-space-search]":".pacom-path-trigger")?.focus()},onDismiss:()=>{C=!1},onPick:async r=>{const f=ya(L,r,F);C=!1,it="",Ot="",b==="project_config"&&Xa(),(b==="connections"||b==="acceptance"||f.level==="project"||f.level==="all-projects")&&(ee=f),b==="connections"&&(T="all",_t="",oe=null,we=null),c=f,F=f.level==="all-projects"?"":f.projectId,f.level==="floor"?Xt(f.floorId):(w=f.level==="building"?f.buildingId:"",j="",He=null,bt=!1,jt=!1),b==="project_config"&&(y="overview",Pe={selector:"[data-project-config-heading]",scrollTop:$e.get(F)}),Ne=null,await Promise.all([ea(),Oa(),pt()]),_(),t.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}});const fe=t.querySelector("[data-device-disclosure]");function Q(r){q=r,t.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(b.startsWith("device_")&&!r));const f=t.querySelector("#dep-device-children");f&&(f.hidden=!r),fe?.setAttribute("aria-expanded",String(r)),fe?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}fe?.addEventListener("click",()=>Q(!q)),t.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Q(!0);const r=b.startsWith("device_")?b:"device_marking",f=t.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===b?f?.focus():f?.click()}),t.querySelector("[data-pick-target]")?.addEventListener("click",r=>{et(),Ya=r.currentTarget.dataset.pickTarget==="group"?"group":"device",_()}),t.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const f=Ya,h=String(new FormData(r.currentTarget).get("target")??"");if(!f||!s.scope.canEditDeployment||!pn(oa()).some(U=>U.id===h))return;const $=c;et(),Xt(h),Ne={nav:b,label:An[b].title,scope:$,floorId:h},await pt(),_(),t.querySelector(f==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),t.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const f=r.dataset.deployFloor,h=c;L.floors.some($=>$.id===f)&&(Xt(f),Ne={nav:b,label:"楼层列表",scope:h,floorId:f},await pt(),_(),t.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),t.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.depNav??"project_config",h=!!r.closest(".pacom-unified-rail"),$=f==="connections"&&h;if(!(b===f&&h&&!$)){if($&&(ee=c,T=cn(Me,c,s.scope).some(jo)?"attention":"all",_t="",oe=null),f.startsWith("device_")&&(q=!0),Xa(),b=f,bt=!1,jt=!1,Oe=!1,we=null,at=!1,Ne=null,it="",Yt="",Ot="",ba=null,f==="project_config"){bs(be),await Dt();return}if((f==="acceptance"||f==="connections")&&(c.level==="all-projects"?ee=c:(ee.level==="all-projects"||ee.projectId!==F)&&(ee=ya(L,void 0,F)),c=ee),c.level==="floor"?Xt(c.floorId):(j="",w=c.level==="building"?c.buildingId:"",He=null),xn(),await Promise.all([ea(),Oa()]),await pt(),_(),h){const U=$&&T==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${f}"]`;t.querySelector(U)?.focus({preventScroll:!0})}}})}),t.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Ne)return;const{nav:r,projectOrigin:f,scope:h,deviceId:$,floorId:U}=Ne;if(h&&(c=ya(L,h,F),(r==="connections"||r==="acceptance")&&(ee=c),j=c.level==="floor"?c.floorId:"",w=c.level==="floor"||c.level==="building"?c.buildingId:"",c.level!=="all-projects"&&(F=c.projectId),bt=!1,He=null),Ne=null,b=r,it="",Yt="",Ot="",r==="project_config"){bs(f),await Dt();return}await ea(),r==="connections"&&await Oa(),await pt(),_(),U&&t.querySelector(`[data-deploy-floor="${CSS.escape(U)}"], [data-matrix-floor="${CSS.escape(U)}"]`)?.focus(),$&&t.querySelector(`[data-open-scoped-device="${CSS.escape($)}"], [data-topo-jump="${CSS.escape($)}"], [data-matrix-device="${CSS.escape($)}"]`)?.focus(),He&&t.querySelector(`[data-topo-jump="${CSS.escape(He)}"]`)?.focus({preventScroll:!0})}),t.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Yt="",_()}),t.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),at=!at,_()}),t.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{at=!1,ft=!ft,_()}),t.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(_e=r.checked),r.dataset.batchAreaOpt==="roof"&&(dt=r.checked),_()})}),t.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{ft=!1,_()}),t.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const f=r.currentTarget,h=f.dataset.applyBatchArea,$=Number(new FormData(f).get("batchStdArea")??0);if(!Number.isFinite($)||$<=0)return;const U=Qt(h).filter(ne=>ne.areaSqm?!1:ne.kind==="above"?!0:ne.kind==="below"?_e:ne.kind==="roof"?dt:!1);if(U.length===0){ct("当前勾选范围内没有空缺面积的楼层。"),_();return}try{for(const ne of U)await e.upsertFloor?.({id:ne.id,buildingId:ne.buildingId,kind:ne.kind,level:ne.level,name:ne.name,areaSqm:$});ft=!1,Ct(`已为 ${U.length} 个楼层（${U.map(ne=>ne.name).slice(0,4).join("、")}${U.length>4?" 等":""}）批量填入面积 ${$} m²。`),await Dt()}catch(ne){ct(ne),_()}}),t.querySelectorAll("[data-drill-building]").forEach(r=>{const f=async()=>{const h=r.dataset.drillBuilding;if(!h)return;const $=L.buildings.find(U=>U.id===h);$&&(Xa(),F=$.projectId,w=$.id,j="",He=null,bt=!1,jt=!1,at=!1,P="all",J="",y="building",Pe={selector:"[data-project-location-current]",scrollTop:$e.get($.id)},xn(),await ea(),await pt(),_())};r.addEventListener("click",h=>{const $=h.target?.closest("button, label, input");$&&$!==r||f()}),r.addEventListener("keydown",h=>{!(r instanceof HTMLButtonElement)&&(h.key==="Enter"||h.key===" ")&&h.target===r&&(h.preventDefault(),f())})}),t.querySelectorAll("[data-proj-drill]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.projDrill??"overview";Pe=f==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(j)}"]`,scrollTop:$e.get(w)}:{selector:`[data-drill-building="${CSS.escape(w)}"]`,scrollTop:$e.get(F)},y=f,xn(),ut=null,at=!1,it="",Ot="",ba=null,_()})}),t.querySelector("[data-switch-drill-building]")?.addEventListener("change",async r=>{const f=r.currentTarget.value,h=L.buildings.find($=>$.id===f);!f||!h||(Xa(),F=h.projectId,w=h.id,j="",He=null,bt=!1,jt=!1,at=!1,P="all",J="",Pe={selector:"[data-switch-drill-building]",scrollTop:$e.get(h.id)},xn(),await ea(),await pt(),_())});const he=async r=>{L.floors.some(f=>f.id===r&&f.buildingId===w)&&(Xa(),Xt(r),y="floor",Pe={selector:"[data-rail-pick][aria-pressed=true]"},await pt(),_())};t.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",f=>{if(f.target?.closest("button, label, input, [data-stop-row]"))return;const h=r.dataset.drillFloor;h&&he(h)})}),t.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation();const h=r.dataset.drillFloorBtn;h&&he(h).then(()=>{r.hasAttribute("data-rail-pick")&&t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),t.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{P=r.dataset.floorListFilter??"all",_()})}),t.querySelector("[data-floor-list-search]")?.addEventListener("input",r=>{J=r.currentTarget.value,_();const f=t.querySelector("[data-floor-list-search]");f&&(f.focus(),f.setSelectionRange(J.length,J.length))}),t.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{ke=r.dataset.floorDetailTab??"zones",_()})}),t.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async f=>{f.stopPropagation();const h=r.dataset.jumpFloorMarking,$=L.floors.find(U=>U.id===h&&U.buildingId===w);$&&(Ne={nav:"project_config",label:`${$.name} 配置`,projectOrigin:{level:"floor",projectId:F,buildingId:w,floorId:$.id}},Xt($.id),b="device_marking",await pt(),_())})}),t.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const f=r.currentTarget.dataset.jumpFloorConfig;f&&Xt(f),b="project_config",y=f?"floor":"overview",Ne=null,await pt(),_()}),t.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",f=>{f.target===r&&(f.preventDefault(),!Je.saving&&(pa?pa=null:Yn(),_()))})}),t.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{Je.saving||(Yn(),_())})}),t.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",f=>{f.target===r&&!Je.saving&&(Yn(),_())})}),t.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Mt&&pl(Mt.action)}),t.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{et(),Ue=!0,ot=Hs(),r.focus({preventScroll:!0}),_()})}),t.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{et(),Je.project=L.projects.find(r=>r.id===F),Aa=!0,ks("project",F),_(),No()}),t.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{!s.scope.canEditDeployment||!l.createBuilding||!L.projects.some(f=>f.id===F)||(et(),Vn=!0,_())})}),t.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation(),at=!1,et(),ga=r.dataset.editBuilding??null,Je.building=L.buildings.find(h=>h.id===ga),ga&&ks("building",ga),r.focus({preventScroll:!0}),_(),No()})}),t.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{et(),Wn=!0,_()}),t.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{et(),at=!1,_a=!0,_()}),t.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{et(),Hn=!0,_()})}),t.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{et(),xt={mode:"create",track:"mesh_auto",draftName:"",draftType:ds.mesh_auto[0],draftMemberIds:[]},_()}),t.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const f=ue.find(h=>h.id===r.dataset.editGroup);f&&(et(),xt={mode:"edit",groupId:f.id,track:f.track,draftName:f.name,draftType:f.groupType,draftMemberIds:[...f.deviceIds]},_())})}),t.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{xt&&(xt.draftName=r.currentTarget.value)}),t.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{xt&&(xt.draftType=r.currentTarget.value)}),t.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!xt)return;const f=new Set(xt.draftMemberIds);r.checked?f.add(r.value):f.delete(r.value),xt.draftMemberIds=Array.from(f),Ge="",_()})}),t.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!xt)return;const f=r.currentTarget.value??"mesh_auto",h=ds[f],$=h.includes(xt.draftType)?xt.draftType:h[0],U=new Set((f==="mesh_auto"?te.filter(Ca):te).map(ne=>ne.id));xt={...xt,track:f,draftType:$,draftMemberIds:xt.draftMemberIds.filter(ne=>U.has(ne))},_()}),t.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{et(),Oe=!1,we=null,kn={mode:"create"};const r=c;Ja={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},_()}),t.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.editConn;f&&(et(),we=null,kn={mode:"edit",connectionId:f},_())})}),t.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.openFreezeFloor??"";et(),Gn=f||j,Zn=!0,_()})});const tt=t.querySelector("form.dep-object-form");tt&&cl(tt),t.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const f=r.currentTarget.dataset.deleteProj,h=L.projects.find($=>$.id===f);!f||!h||no("project",f)||(Mt={title:`删除项目「${h.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:f}},_())}),t.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const f=r.currentTarget.dataset.deleteBuilding,h=L.buildings.find($=>$.id===f);!f||!h||no("building",f)||(Mt={title:`删除楼宇「${h.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:f}},_())}),t.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async f=>{f.stopPropagation(),at=!1;const h=r.dataset.fillMissingFloors;if(h)try{const $=await il(h);Ct($>0?`已自动补齐 ${$} 个楼层。`:"当前楼宇楼层已完整。"),await Dt()}catch($){ct($),_()}})}),t.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const f=r.currentTarget,h=f.dataset.createFloor,$=new FormData(f),U=String($.get("fName")??"").trim().toUpperCase(),ne=String($.get("fArea")??"").trim();if(qo={name:U,area:ne},!U)return;const ge=za(U)??U;if(Qt(h).some(zt=>(za(zt.name)??zt.name.toUpperCase())===ge)){Ge=`楼层「${U}」已存在，请使用其他名称。`,_(),t.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Et=lo(U),wt=Et>=999?"roof":Et<0?"below":"above",gt=Et>=999?99:Et||1;try{const zt=await e.upsertFloor?.({buildingId:h,kind:wt,level:gt,name:U,areaSqm:ne?Number(ne):null});et(),zt&&(j=zt.id),it=`已新增楼层「${U}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Dt()}catch(zt){Ge=Ht(zt),_()}}),t.querySelector("[data-save-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const f=r.currentTarget,h=f.dataset.saveFloor,$=L.floors.find(Gt=>Gt.id===h);if(!$)return;const U=new FormData(f),ne=String(U.get("fName")??"").trim()||$.name,ge=String(U.get("fArea")??"").trim(),It=za(ne)??ne.toUpperCase();if(Qt($.buildingId).some(Gt=>Gt.id!==$.id&&(za(Gt.name)??Gt.name.toUpperCase())===It)){Ot=`楼层「${ne}」已存在，请避免重复命名。`,_();return}const wt=lo(ne),gt=wt>=999?"roof":wt<0?"below":"above",zt=wt>=999?99:wt||$.level;try{await e.upsertFloor?.({id:$.id,buildingId:$.buildingId,kind:gt,level:zt,name:ne,areaSqm:ge?Number(ge):null}),it=`已保存楼层「${ne}」属性。`,await Dt()}catch(Gt){ct(Gt),_()}}),t.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const f=r.currentTarget.dataset.deleteFloor,h=L.floors.find($=>$.id===f);!f||!h||(et(),Mt={title:`删除楼层「${h.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:f}},_())});async function lt(r,f){const h=L.floors.find($=>$.id===r);if(h)try{const $=await So(f,1800,.84);await e.upsertFloor?.({id:h.id,buildingId:h.buildingId,kind:h.kind,level:h.level,name:h.name,areaSqm:h.areaSqm,expectedPlanVersion:h.plan?.planVersion??0,planImageUrl:$}),mt?.floorId===h.id&&(mt=null),Ct(`已更新「${h.name}」平面底图（${f.name}）。`),await Dt()}catch($){ct($),_()}}t.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const f=r.dataset.uploadFloor,h=r.files?.[0];f&&h&&lt(f,h)})});const Qe=t.querySelector("[data-single-floor-drop]");Qe&&s.scope.canEditDeployment&&l.spatial&&(Qe.addEventListener("dragover",r=>{r.preventDefault(),Qe.classList.add("is-drop-active")}),Qe.addEventListener("dragleave",()=>{Qe.classList.remove("is-drop-active")}),Qe.addEventListener("drop",r=>{r.preventDefault(),Qe.classList.remove("is-drop-active");const f=Qe.dataset.singleFloorDrop,h=Array.from(r.dataTransfer?.files??[]).find($=>$.type.startsWith("image/"));f&&h&&lt(f,h)})),t.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const f=r.currentTarget.dataset.clearFloorPlan,h=L.floors.find($=>$.id===f);!f||!h||(et(),Mt={title:`清空「${h.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:f}},_())}),t.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation();const h=r.dataset.lbTitle??"平面底图预览",$=r.dataset.lbSrc??"";$&&(pa={title:h,imageUrl:$},_())})}),t.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{pa=null,_()}),t.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(pa=null,_())});function ze(r,f){if(!r||f.length===0)return;const h=Qt(r),$=new Map;h.forEach(U=>{const ne=za(U.name)??U.name.toUpperCase();$.set(ne,$.has(ne)?null:U)}),!qa&&(Zt.push(...f.map(U=>{const ne=za(U.name),ge=ne?$.get(ne):void 0;return{id:crypto.randomUUID(),file:U,matchedFloorId:ge?.id??null,error:U.type&&!U.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ge="",_a=!0,_())}t.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const f=r.currentTarget;ze(f.dataset.batchUploadFloors??"",Array.from(f.files??[]))});const Ae=t.querySelector("[data-batch-dropzone]");Ae&&s.scope.canEditDeployment&&l.spatial&&(Ae.addEventListener("dragover",r=>{r.preventDefault(),$n||($n=!0,Ae.style.borderColor="var(--pacom-accent-solid)",Ae.style.background="var(--pacom-accent-soft)")}),Ae.addEventListener("dragleave",()=>{$n=!1,Ae.style.borderColor="",Ae.style.background=""}),Ae.addEventListener("drop",r=>{r.preventDefault(),$n=!1;const f=Array.from(r.dataTransfer?.files??[]);ze(Ae.dataset.batchDropzone??"",f)})),t.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const f=Zt.find(h=>h.id===r.dataset.batchOverrideFloor);f&&(f.matchedFloorId=r.value||null,_())})}),t.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Zt=[],_()}),t.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{qa||(Zt=Zt.filter(f=>f.id!==r.dataset.removeBatchFile),_())}}),t.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(qa||!s.scope.canEditDeployment||!e.upsertFloor)return;const r=Qt(w);if(!Ti(Zt,r).ready){Ge="请逐张选择不同的目标楼层，或移除不需要的文件。",_();return}const f=[...Zt];qa=!0,Ge="",_();for(const h of f){const $=r.find(U=>U.id===h.matchedFloorId);try{if(!s.scope.allowedFloorIds.includes($.id))throw new Error("当前账号无法更换该楼层图纸");const U=await So(h.file,1800,.84);await e.upsertFloor({id:$.id,buildingId:$.buildingId,kind:$.kind,level:$.level,name:$.name,areaSqm:$.areaSqm,expectedPlanVersion:$.plan?.planVersion??0,planImageUrl:U}),Zt=Zt.filter(ne=>ne.id!==h.id),Sn.push(`${h.file.name} → ${$.name}`),mt?.floorId===$.id&&(mt=null)}catch(U){h.error=Ht(U)}}qa=!1,Zt.length?Ge="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(it=`已导入 ${Sn.length} 张底图：${Sn.join("、")}。`,et()),await Dt(),_a||gs()}),t.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const f=Ai.find($=>$.key===r.dataset.applyZoneTpl),h=L.floors.find($=>$.id===r.dataset.tplFloor);if(!(!f||!h))try{for(const $ of f.items)await e.upsertZone?.({floorId:h.id,name:`${h.name} ${$.suffix}`,category:$.category});it=`已按「${f.label}」模板为 ${h.name} 创建 ${f.items.length} 个功能区。`,await Dt()}catch($){ct($),_()}})}),t.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const f=r.currentTarget,h=f.dataset.attachDoc,$=f.files?.[0],U=L.floors.find(ge=>ge.id===h);if(!h||!$||!U||!e.attachFloorDoc)return;const ne=$.size>=1024*1024?`${($.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round($.size/1024))} KB`;try{if(!$.size||$.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");const ge=await _i($);await e.attachFloorDoc({floorId:h,name:$.name,category:Hl($.name),boundScope:`${U.name} ｜ 工程资料`,planVersion:U.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:ne,fileUrl:ge,mimeType:$.type||void 0}),it=`已为 ${U.name} 关联文档「${$.name}」。`,await pt(),_()}catch(ge){ct(ge),_()}}),t.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const f=r.dataset.docCategory;if(!(!f||!e.updateFloorDocCategory))try{await e.updateFloorDocCategory(f,r.value),it=`已更新资料分类为「${r.value}」。`,await pt(),_()}catch(h){ct(h),_()}})}),t.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.delDoc,h=Ce.find($=>$.id===f);!f||!h||(et(),Mt={title:`移除工程资料「${h.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:f}},_())})}),t.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const f=Ce.find($=>$.id===r.dataset.previewDoc);if(!f)return;let h=f.fileUrl;if(e.getFloorDocContent)try{if(h=(await e.getFloorDocContent(f.id)).fileUrl,!h||!/^data:[\w.+/-]*;base64,/i.test(h))throw new Error("附件内容不可用，请重新打开资料。");if(j!==f.floorId||!Ce.some($=>$.id===f.id))return}catch($){ct($),_();return}if(h&&(f.mimeType?.startsWith("image/")||/\.(png|jpe?g|webp|gif)$/i.test(f.name))){pa={title:f.name,imageUrl:h},_();return}if(h){const $=document.createElement("a");$.href=h,$.download=f.name,$.target="_blank",$.rel="noopener noreferrer",$.click(),it=`已打开 / 下载工程附件「${f.name}」。`,_();return}it=`「${f.name}」（${f.category} ｜ ${f.size} ｜ 更新于 ${f.updatedAt}）为演示示例目录项，上传本地文件后可直接预览或下载。`,_()})}),t.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const f=r.currentTarget.dataset.addZone,h=new FormData(r.currentTarget),$=String(h.get("zoneName")??"").trim(),U=String(h.get("zoneCat")??"office");if($)try{await e.upsertZone?.({floorId:f,name:$,category:U}),it=`已添加功能区「${$}」。`,await Dt()}catch(ne){ct(ne),_()}}),t.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const f=L.floors.find($=>$.id===j),h=L.zones.find($=>$.id===r.dataset.zoneListDraw&&$.floorId===j);!f||!h||!zo(f).canWrite(h.id)||(u.open(f,h),_(),t.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),t.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{ut=r.dataset.editZone??null,_()})}),t.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ut=null,_()}),t.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const f=r.currentTarget,h=new FormData(f),$=String(h.get("zName")??"").trim(),U=String(h.get("zCat")??"office");if($)try{await e.upsertZone?.({id:f.dataset.saveEditZone,floorId:f.dataset.zoneFloor,name:$,category:U,expectedRevision:L.zones.find(ne=>ne.id===f.dataset.saveEditZone)?.revision??0}),ut=null,it=`已更新功能区「${$}」。`,await Dt()}catch(ne){ct(ne),_()}}),t.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.delZone,h=L.zones.find($=>$.id===f);h&&Ss(h)})}),t.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.openCopyZones??null;et(),En=f,ca=new Set,_()})}),t.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.copyPreset,h=Qt(w).filter($=>$.id!==En);f==="empty"?ca=new Set(h.filter($=>$.kind==="above"&&L.zones.filter(U=>U.floorId===$.id).length===0).map($=>$.id)):f==="above"?ca=new Set(h.filter($=>$.kind==="above").map($=>$.id)):ca.clear(),_()})}),t.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const f=r.dataset.copyTargetFloor;f&&(r.checked?ca.add(f):ca.delete(f),_())})}),t.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const f=r.currentTarget.dataset.confirmCopyZones,h=Array.from(ca);if(!(!f||h.length===0))try{const $=await e.copyZonesToFloors?.(f,h)??0;et(),ca.clear(),it=`已将当前层功能区复用至 ${h.length} 个目标楼层（共新增 ${$} 个功能区）。`,await Dt()}catch($){ct($),_()}}),t.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.scrubberFloor;f&&(Xt(f),await pt(),_(),t.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),t.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Rt=!0,_(),t.querySelector("[data-dep-canvas-search]")?.focus()});const qe=t.querySelector("[data-dep-canvas-search]");qe?.addEventListener("focus",()=>{Rt||(Rt=!0,_(),t.querySelector("[data-dep-canvas-search]")?.focus())}),qe?.addEventListener("input",r=>{aa=r.currentTarget.value,Rt=!0,_();const f=t.querySelector("[data-dep-canvas-search]");f&&(f.focus(),f.setSelectionRange(aa.length,aa.length))}),t.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Rt=!Rt,_()}),t.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Rt=!1,_();const r=t.querySelector("[data-compact-search]");(r?.getClientRects().length?r:t.querySelector("[data-toggle-hud-pool]"))?.focus()}),t.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{Ga=r.dataset.devFilter??"all",_()})}),t.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{Ut=r.dataset.brush??"device",_()})}),t.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.depZoom;f==="in"?Vt=Math.min(2.6,Number((Vt+.2).toFixed(2))):f==="out"?Vt=Math.max(.6,Number((Vt-.2).toFixed(2))):(Vt=1,ra=0,na=0),eo()})});const ye=t.querySelector('[data-role="dep-stage"]');if(ye&&!jt){let r=!1,f=0,h=0,$=0,U=0;ye.addEventListener("pointerdown",ge=>{ge.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,f=ge.clientX,h=ge.clientY,$=ra,U=na,ye.classList.add("is-panning"),ye.setPointerCapture?.(ge.pointerId))}),ye.addEventListener("pointermove",ge=>{r&&(ra=$+(ge.clientX-f),na=U+(ge.clientY-h),eo())});const ne=()=>{r&&(r=!1,ye.classList.remove("is-panning"))};ye.addEventListener("pointerup",ne),ye.addEventListener("pointercancel",ne),ye.addEventListener("wheel",ge=>{ge.preventDefault();const It=ge.deltaY<0?.12:-.12;Vt=Math.max(.6,Math.min(2.6,Number((Vt+It).toFixed(2)))),eo()},{passive:!1}),ye.addEventListener("dblclick",ge=>{ge.target?.closest("button")||(Vt=1,ra=0,na=0,eo())})}t.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",f=>{if(f.button!==0||jt||Ut!=="device"||!s.scope.canEditDeployment)return;const h=t.querySelector('[data-role="deploy-plan"]');if(!h)return;const $=r.dataset.dragPin,U=r.style.left,ne=r.style.top,ge=f.clientX,It=f.clientY;let Et=!1,wt=.5,gt=.5;const zt=Kt=>{const Ta=Math.hypot(Kt.clientX-ge,Kt.clientY-It);if(!Et&&Ta<5)return;Et=!0,r.classList.add("is-dragging");const tn=h.getBoundingClientRect();wt=Math.max(.02,Math.min(.98,(Kt.clientX-tn.left)/tn.width)),gt=Math.max(.02,Math.min(.98,(Kt.clientY-tn.top)/tn.height)),r.style.left=`${(wt*100).toFixed(2)}%`,r.style.top=`${(gt*100).toFixed(2)}%`},Gt=()=>{window.removeEventListener("pointermove",zt),window.removeEventListener("pointerup",Cs),window.removeEventListener("pointercancel",ha),r.classList.remove("is-dragging")},ha=()=>{Gt(),r.style.left=U,r.style.top=ne},Cs=async()=>{if(Gt(),!Et)return;H=!0,window.setTimeout(()=>{H=!1},120);const Kt=te.find(Ta=>Ta.id===$);if(Kt){if(Kt.planPoint&&Math.abs(Kt.planPoint.x-wt)<.001&&Math.abs(Kt.planPoint.y-gt)<.001){r.style.left=U,r.style.top=ne;return}try{const Ta=L.floors.find(tn=>tn.id===j)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:Kt.id,floorId:j,planVersion:Ta,x:wt,y:gt,expectedVersion:Kt.version}),Ct(`已拖拽微调「${Kt.name}」坐标（硬件绑定与物理复核保持不变）。`),await pt(),_()}catch(Ta){r.style.left=U,r.style.top=ne,ct(Ta),_()}}};window.addEventListener("pointermove",zt),window.addEventListener("pointerup",Cs),window.addEventListener("pointercancel",ha)})}),t.querySelector("[data-list-search]")?.addEventListener("input",r=>{da=r.currentTarget.value,_();const f=t.querySelector("[data-list-search]");f&&(f.focus(),f.setSelectionRange(da.length,da.length))}),t.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Fa=r.currentTarget.value??"all",_()}),t.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{hn=r.currentTarget.value??"all",_()}),t.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{da="",Fa="all",hn="all",_()}),t.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Dt(),t.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),t.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.createDeploymentDevice)return;const f=new FormData(r.currentTarget),h=String(f.get("devName")??"").trim(),$=String(f.get("devPreset")??"sensor"),U=String(f.get("devZone")??"")||null,ne=ls.find(ge=>ge.key===$)??ls[0];if(!(!h||!j))try{const ge=await e.createDeploymentDevice({projectId:F,buildingId:w,floorId:j,logicalZoneId:U,name:h,category:ne.category,defaultProxy:ne.defaultProxy,defaultRelay:ne.defaultRelay});et(),He=ge.id,bt=!0,Lt="binding",Pt=!1;const It=!!L.floors.find(Et=>Et.id===j)?.plan;jt=b==="device_marking"&&It,!It&&b==="device_marking"&&(Rt=!0),Ct(jt?`已新增「${h}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${h}」（待入网 ｜ 未标记，${ne.hint}）。`),await pt(),Wt(te.find(Et=>Et.id===ge.id)),_()}catch(ge){Ge=Ht(ge),_()}}),t.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",f=>{if(f.stopPropagation(),H)return;He=r.dataset.pickDev??null,bt=!0,Lt="binding",Pt=!1;const h=te.find($=>$.id===He);Wt(h),_()})}),t.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",f=>{if(f.target?.closest("button"))return;He=r.dataset.openDevDrawer??null,bt=!0,Lt="binding",Pt=!1;const h=te.find($=>$.id===He);Wt(h),_()})}),t.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation(),Uo="more",He=r.dataset.openDevParams??null,bt=!0,Lt="params",Pt=!1;const h=te.find($=>$.id===He);Wt(h),_()})}),t.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async f=>{f.stopPropagation();const h=te.find($=>$.id===r.dataset.quickVerifyDev);if(!(!h||!h.hardwareBinding))try{await e.updateDeviceHardwareBinding({deviceId:h.id,gatewayId:h.hardwareBinding.gatewayId,protocol:h.hardwareBinding.protocol,networkAddress:h.hardwareBinding.networkAddress,portOrChannel:h.hardwareBinding.portOrChannel,modbusUnitId:h.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:h.version}),it=`已完成「${h.name}」现场物理安装一键复核。`,await pt(),He===h.id&&Wt(te.find($=>$.id===h.id)),_()}catch($){ct($),_()}})}),t.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{Pt=!Pt,_()})}),t.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.updateDeploymentDevice)return;const f=r.currentTarget,h=f.dataset.saveDevMeta,$=new FormData(f),U=String($.get("editDevName")??"").trim(),ne=String($.get("editDevZone")??"")||null;if(U)try{await e.updateDeploymentDevice(h,{name:U,logicalZoneId:ne}),Pt=!1,it=`已更新设备基础信息「${U}」。`,await pt(),_()}catch(ge){ct(ge),_()}}),t.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const f=r.currentTarget.dataset.delDev,h=te.find($=>$.id===f);!f||!h||(et(),Mt={title:`删除设备「${h.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:f}},_())}),t.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const f=r.currentTarget.dataset.openPlanSwapReview??j;et(),Kn=f,_()}),t.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const f=r.currentTarget.dataset.clearPlanAlert;if(!(!f||!e.clearPlanChangeAlert))try{const h=B[f];if(!h||f!==j)return;await e.clearPlanChangeAlert(f,{expectedPlanVersion:h.currentVersion,devices:te.filter($=>$.floorId===f&&$.planPoint).map($=>({deviceId:$.id,version:$.version})),lightMarkers:Le.filter($=>$.floorId===f).map(({id:$,x:U,y:ne})=>({id:$,x:U,y:ne}))}),await pt(),delete B[f],et(),Ct("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),_()}catch(h){ct(h),_()}}),t.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{Lt=r.dataset.drawerTab??"binding",_()})}),t.querySelector("[data-close-sel]")?.addEventListener("click",xs),t.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{b!=="device_marking"?(b="device_marking",jt=!0):jt=!jt,_()})}),t.querySelectorAll("[data-binding-field]").forEach(r=>{const f=()=>{const h=te.find(U=>U.id===He);if(!h||((!st||st.deviceId!==h.id)&&Wt(h),!st))return;const $=r.dataset.bindingField;if($==="protocol"?st.protocol=r.value:$==="gatewayId"?st.gatewayId=r.value:$==="networkAddress"?st.networkAddress=r.value:$==="portOrChannel"?st.portOrChannel=r.value:$==="modbusUnitId"&&(st.modbusUnitId=r.value),$==="protocol"){const U=t.querySelector("[data-modbus-unit]");U&&(U.hidden=!r.value.startsWith("modbus_"))}Tt.set(h.id,{draft:{...st},version:Tt.get(h.id)?.version??h.version})};r.addEventListener("input",f),r.addEventListener("change",f)}),t.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=te.find(f=>f.id===He);r&&((!st||st.deviceId!==r.id)&&Wt(r),st&&(st.physicalInstalled=!st.physicalInstalled,Tt.set(r.id,{draft:{...st},version:Tt.get(r.id)?.version??r.version})),_())}),t.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation();const h=te.find($=>$.id===r.dataset.pingDev);h&&en("identify",h.id,[h.id],h.floorId)})}),t.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!e.addLightMarker)return;const f=r.currentTarget.dataset.addLightMarker,h=Le.filter($=>$.deviceId===f).length+1;try{await e.addLightMarker({deviceId:f,floorId:j,channel:`回路 ${h}`,label:`照明点位 ${h}`,x:Math.min(.86,.35+h*.1),y:.42}),Ut="light_marker",Ct(`已新增「回路 ${h}」可视化灯点。`),await pt(),_()}catch($){ct($),_()}}),t.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.deleteLightMarker)return;const f=r.dataset.delLightMarker;if(f)try{await e.deleteLightMarker(f),await pt(),_()}catch(h){ct(h),_()}})}),t.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!e.updateMeshRole)return;const f=r.dataset.meshDev,h=r.dataset.toggleMeshRole,$=ae[f]??{proxy:!1,relay:!1,meshUuid:Li(j)};try{await e.updateMeshRole(f,j,{[h]:!$[h]}),mt?.floorId===j&&(mt=null),Ct(`已更新节点 ${h.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await pt(),_()}catch(U){ct(U),_()}})}),t.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(H)return;const f=te.find(ne=>ne.id===He),h=r.currentTarget.getBoundingClientRect(),$=Math.max(.02,Math.min(.98,(r.clientX-h.left)/h.width)),U=Math.max(.02,Math.min(.98,(r.clientY-h.top)/h.height));if(jt&&f){try{const ne=L.floors.find(ge=>ge.id===j)?.plan?.planVersion??1;await e.updateDevicePlanPoint({deviceId:f.id,floorId:j,planVersion:ne,x:$,y:U,expectedVersion:f.version}),jt=!1,Ct(`已更新「${f.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await pt(),_()}catch(ne){ct(ne),_()}return}if(Ut==="light_marker"&&f?.category==="lighting"&&s.scope.canEditDeployment&&e.addLightMarker){const ne=Le.filter(ge=>ge.deviceId===f.id).length+1;try{await e.addLightMarker({deviceId:f.id,floorId:j,channel:`回路 ${ne}`,label:`灯点 ${ne}`,x:Number($.toFixed(4)),y:Number(U.toFixed(4))}),Ct(`已为「${f.name}」布置「回路 ${ne}」可视化灯点。`),await pt(),_()}catch(ge){ct(ge),_()}}}),t.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=He;r&&(Tt.delete(r),await pt(),Wt(te.find(f=>f.id===r)),_(),t.querySelector('[data-binding-field="networkAddress"]')?.focus())}),t.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const f=te.find(ge=>ge.id===He);if(!f)return;const h=new FormData(r.currentTarget),$=String(h.get("gatewayId")??"").trim(),U=String(h.get("networkAddress")??"").trim(),ne=String(h.get("portOrChannel")??"").trim();if(f.category!=="gateway"&&!$){Ot="请先为本层登记并选择所属上游网关，再保存硬件绑定。",_();return}if(!U){Ot="请填写设备网络地址或通信主题后再保存硬件绑定。",_();return}try{await e.updateDeviceHardwareBinding({deviceId:f.id,gatewayId:f.category==="gateway"?f.id:$,protocol:String(h.get("protocol")),networkAddress:U,portOrChannel:ne,modbusUnitId:String(h.get("protocol")).startsWith("modbus_")&&h.get("modbusUnitId")?Number(h.get("modbusUnitId")):void 0,physicalInstalled:st?.deviceId===f.id?st.physicalInstalled:f.physicalInstalled,expectedVersion:Tt.get(f.id)?.version??f.version}),Tt.delete(f.id),Ot="",mt?.floorId===j&&(mt=null),Ct(`已保存「${f.name}」硬件绑定与物理复核状态。`),await pt(),He===f.id&&Wt(te.find(ge=>ge.id===f.id)),_()}catch(ge){ct(ge),_()}}),t.querySelector("[data-save-dev-params]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.saveDeviceParams)return;const f=r.currentTarget,h=f.dataset.saveDevParams,$=f.dataset.devCat??"sensor",U=new FormData(f),ne=X.get(h)??{offDelayMin:15,restoreMin:30,luxOn:280,luxOff:450,coolMinC:22,heatMaxC:26,unoccupiedDelayMin:20,minCycleMin:5,heartbeatSec:30,offlineHoldMin:120,cacheFlushSec:60,pollSec:15,ctRatio:1,demandWindowMin:15},ge={...ne};$==="hvac"?(ge.coolMinC=Number(U.get("coolMinC")??ne.coolMinC??22),ge.heatMaxC=Number(U.get("heatMaxC")??ne.heatMaxC??26),ge.unoccupiedDelayMin=Number(U.get("unoccupiedDelayMin")??ne.unoccupiedDelayMin??20),ge.minCycleMin=Number(U.get("minCycleMin")??ne.minCycleMin??5)):$==="gateway"?(ge.heartbeatSec=Number(U.get("heartbeatSec")??ne.heartbeatSec??30),ge.offlineHoldMin=Number(U.get("offlineHoldMin")??ne.offlineHoldMin??120),ge.cacheFlushSec=Number(U.get("cacheFlushSec")??ne.cacheFlushSec??60)):$==="meter"?(ge.pollSec=Number(U.get("pollSec")??ne.pollSec??15),ge.ctRatio=Number(U.get("ctRatio")??ne.ctRatio??1),ge.demandWindowMin=Number(U.get("demandWindowMin")??ne.demandWindowMin??15)):(ge.offDelayMin=Number(U.get("offDelayMin")??ne.offDelayMin),ge.restoreMin=Number(U.get("restoreMin")??ne.restoreMin),ge.luxOn=Number(U.get("luxOn")??ne.luxOn),ge.luxOff=Number(U.get("luxOff")??ne.luxOff));try{await e.saveDeviceParams(h,j,ge),mt?.floorId===j&&(mt=null),Ct("已保存设备自治参数；原自检凭证已自动失效，请前往「设备网络」重新同步并复检后方可冻结。"),await pt(),_()}catch(It){ct(It),_()}}),t.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=te.find(f=>f.id===He);r&&hs(r)}),t.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation();const h=te.find($=>$.id===r.dataset.fttDev);h&&hs(h)})}),t.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void ys(j))}),t.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.floorFtt;f&&ys(f)})}),t.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{mt=null,_()}),t.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>sl())}),t.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!xt)return;const r=te.filter(h=>Ca(h)&&(h.category==="lighting"||h.category==="sensor")).map(h=>h.id),f=new Set([...xt.draftMemberIds,...r]);xt.draftMemberIds=Array.from(f),Ge="",_()}),t.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertDeviceGroup)return;const f=r.currentTarget,h=f.dataset.saveGroup||void 0,$=new FormData(f),U=String($.get("gName")??"").trim(),ne=$.get("gTrack")??"mesh_auto",ge=String($.get("gType")??"灯光联动组"),It=Array.from(new Set($.getAll("gMemberIds").map(wt=>String(wt)).filter(Boolean)));if(!U)return;const Et=It.map(wt=>te.find(gt=>gt.id===wt)).filter(wt=>!!(wt&&wt.category!=="gateway"));if(ne==="mesh_auto"&&ge.includes("灯")&&!Et.some(wt=>wt.category==="lighting")){Ge="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",_();return}if(Et.length===0){Ge="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",_();return}try{await e.upsertDeviceGroup({id:h,track:ne,groupType:ge,name:U,floorId:j,includesAdapter:ne==="mesh_auto",deviceIds:It}),et(),Ct(`${h?"已更新":"已新建"}${ne==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${U}」（${It.length} 台成员）。`),await pt(),_()}catch(wt){Ge=Ht(wt),_()}}),t.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.delGroup,h=ue.find($=>$.id===f);!f||!h||(et(),Mt={title:`删除设备分组「${h.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:f}},_())})}),t.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const f=ue.find($=>$.id===r.dataset.testGroup);if(!f)return;const h=te.filter($=>f.deviceIds.includes($.id)&&$.category!=="gateway");h.length&&en("group_test",f.id,h.map($=>$.id),j)})}),t.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>ol()),t.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{wn=[],_()}),t.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!e.syncEdgeGateway||!j){ct("当前未选中可同步的楼层或后端同步接口未就绪。"),_();return}const r=x.version,f=x.dirty;try{const h=await e.syncEdgeGateway(j);x=h,M[j]=h,!f&&h.version===r?Ct(`本层已是最新边缘基线 v${h.version}（无新增配置变更），已重新校验网关连通。`):(delete W[j],mt?.floorId===j&&(mt=null),Ct(`已将本层配置下发至边缘网关（基线 v${h.version}）；请前往「交付验收」执行新版本全层自检后方可冻结。`)),_()}catch(h){ct(h,{label:"前往设备标记绑定网关 →",nav:"device_marking"}),_()}}),t.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{yn=r.dataset.topoMode??"mesh",_()})}),t.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{Jt=r.dataset.inventoryView==="topology"?"topology":"list",_(),t.querySelector(`[data-inventory-view="${Jt}"]`)?.focus()}});const Ve=t.querySelector("[data-group-search]");Ve?.addEventListener("input",()=>{Un=Ve.value,_(),t.querySelector("[data-group-search]")?.focus()}),t.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{bn=r.dataset.selectGroup??null,_(),t.querySelector(`[data-select-group="${CSS.escape(bn??"")}"]`)?.focus()}}),t.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{Uo="binding",He=r.dataset.viewBinding??null,bt=!0,Lt="binding",Wt(te.find(f=>f.id===He)),_()}});async function yt(r,f){const h=[...pe.values()].flat().find(ne=>ne.id===r);if(!h||!s.scope.allowedFloorIds.includes(h.floorId))return;const $=c,U=b;b=f,Xt(h.floorId),await pt(),!(j!==h.floorId||!te.some(ne=>ne.id===r))&&(He=r,bt=!0,Lt="binding",Ne={nav:U,label:An[U].title,scope:$,deviceId:r},Wt(h),_(),t.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}t.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{yt(r.dataset.openScopedDevice,"device_list")}}),t.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(c.level!=="floor"){yt(r.dataset.topoJump,"device_marking");return}He=r.dataset.topoJump??null,bt=!0,Lt="binding",Pt=!1,Ne={nav:b,label:An[b].title},b="device_marking";const f=te.find(h=>h.id===He);Wt(f),_()})}),t.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await Oa(),_(),(t.querySelector("[data-retry-connections]")??t.querySelector("[data-conn-status-filter]"))?.focus()}),t.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{oe=r.currentTarget.dataset.inspectConnection??null,T="attention",_t="",_(),oe&&t.querySelector(`[data-select-topo-conn="${CSS.escape(oe)}"],[data-expand-conn="${CSS.escape(oe)}"]`)?.focus()}),t.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),Oe=!Oe,we=null,_()}),t.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",f=>{f.stopPropagation();const h=r.dataset.toggleConnRowMenu??null;we=we===h?null:h,Oe=!1,_()})}),t.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{oe=r.dataset.selectTopoConn??null,_()})}),t.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.connJumpDev??null,h=r.dataset.connJumpFloor??"",$=c;h&&Xt(h),He=f,bt=!0,Lt="binding",Ne={nav:"connections",label:"系统接入",scope:$},b="device_list",await pt(),Wt(te.find(U=>U.id===f)),_()})}),t.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Oe=!1,et(),Mt={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:F}},_()}),t.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{Ka=r.dataset.connView??"list",_()})}),t.querySelector("[data-conn-search]")?.addEventListener("input",r=>{_t=r.currentTarget.value,_();const f=t.querySelector("[data-conn-search]");f&&(f.focus(),f.setSelectionRange(_t.length,_t.length))}),t.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{T=r.currentTarget.value??"all",_()}),t.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const f=r.currentTarget.value,h=t.querySelector("[data-save-conn]"),$=new FormData(h);Ja={projectId:f,buildingId:"",floorId:"",name:String($.get("cName")??""),protocol:String($.get("cProto")??"bacnet_ip"),endpoint:String($.get("cEndpoint")??"")},_(),t.querySelector("[data-conn-project]")?.focus()}),t.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const f=r.currentTarget.value,h=t.querySelector('[data-save-conn] select[name="cFloor"]');if(!h)return;if(!f){h.disabled=!0,h.innerHTML='<option value="">全项目不限楼层</option>';return}h.disabled=!1;const $=Qt(f);h.innerHTML=`<option value="">整栋 / 不限楼层</option>${$.map(U=>`<option value="${i(U.id)}">${i(U.name)}</option>`).join("")}`}),t.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.upsertConnection)return;const f=r.currentTarget,h=f.dataset.saveConn||void 0,$=new FormData(f),U=String($.get("cName")??"").trim(),ne=String($.get("cProto")??"bacnet_ip"),ge=String($.get("cEndpoint")??"").trim(),It=String($.get("cBuilding")??"").trim(),Et=String($.get("cFloor")??"").trim(),wt=Me.find(gt=>gt.id===h)?.projectId??String($.get("cProject")??Ja?.projectId??"");if(Ja={projectId:wt,name:U,buildingId:It,floorId:Et,protocol:ne,endpoint:ge},!U||!ge||!L.projects.some(gt=>gt.id===wt)||It&&!L.buildings.some(gt=>gt.id===It&&gt.projectId===wt)||Et&&!L.floors.some(gt=>gt.id===Et&&gt.buildingId===It)){Ge="请选择有效的项目和服务范围。",_();return}try{const gt=await e.upsertConnection({id:h,projectId:wt,buildingId:It,floorId:Et,name:U,protocol:ne,endpoint:ge});et(),Ot="";const zt=cn([gt],c,s.scope).length>0;if(it=`已保存通道「${U}」。${$o[gt.status]?.label??""}`,zt)_t="",T="all",oe=gt.id;else{const Gt=[L.projects.find(ha=>ha.id===gt.projectId)?.name,L.buildings.find(ha=>ha.id===gt.buildingId)?.name,L.floors.find(ha=>ha.id===gt.floorId)?.name].filter(Boolean).join(" / ");it+=` · 归属 ${Gt}，超出当前查看范围。`}await Oa(),_(),zt&&t.querySelector(`[data-expand-conn="${CSS.escape(gt.id)}"],[data-select-topo-conn="${CSS.escape(gt.id)}"]`)?.focus()}catch(gt){Ge=Ht(gt),_(),t.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),t.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.delConn,h=Me.find($=>$.id===f);!f||!h||(et(),we=null,Mt={title:`删除接入通道「${h.name}」`,body:`删除后将停止对端点 ${h.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:f}},_())})}),t.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.expandConn??null;oe=oe===f?null:f,_()})}),t.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const f=Me.find(h=>h.id===r.dataset.pingConn);f&&en("connection_probe",f.id,[],f.floorId||void 0)})}),t.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.endpointVal??"",h=r.dataset.copyEndpoint??null;we=null;try{await navigator.clipboard.writeText(f),je=h,it=`已复制接入端点：${f}`,_(),window.setTimeout(()=>{je=null,_()},1600)}catch{}})}),t.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{ht=r.dataset.accFilter??"all",_()})}),t.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.toggleDeferFloor,h=r.dataset.deferNext==="1";if(!(!f||!e.toggleFloorDeferred))try{const $=await e.toggleFloorDeferred(f,h);ce=new Set($);const U=L.floors.find(ne=>ne.id===f)?.name??f;it=h?`已将「${U}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${U}」恢复纳入本期交付范围。`,_()}catch($){ct($),_()}})}),t.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.openSnapshot,h=Y.find(U=>U.id===f);if(!f||!h)return;et();const $=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(f).catch(()=>null):null;if($)At={batch:h,meta:$};else{const U=L.floors.find(ne=>ne.id===h.floorId)?.name??h.floorId;At={batch:h,meta:{batchId:h.id,floorId:h.floorId,floorName:U,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}}_()})}),t.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.signOffDeliveryBatch||!s.scope.canReceiveDelivery)return;const f=r.currentTarget,h=f.dataset.signOffDelivery,$=new FormData(f),U=String($.get("signRecipient")??"").trim(),ne=String($.get("signNote")??"").trim();if(!U){Ge="请填写接收方签收人姓名与部门后再确认签收。",_();return}try{const ge=At?.meta;if(!ge||ge.batchId!==h||!ge.configSignature||!At||!vn(oa(),At.batch,ge).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const It=await e.signOffDeliveryBatch(h,U,ne,ge.configSignature);await ea();const Et=e.getDeliverySnapshotMeta?await e.getDeliverySnapshotMeta(h).catch(()=>null):null;Et&&(At={batch:It,meta:Et}),Ge="",Ct(`交付基线 ${It.versionTag} 已由「${U}」正式签收交付（状态：已交付）。`),_()}catch(ge){Ge=Ht(ge),_()}}),t.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Qa=!Qa,Ge="",_(),Qa&&t.querySelector("[data-reject-reason-input]")?.focus()}),t.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Qa=!1,jn="",Ge="",_()}),t.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{jn=r.currentTarget.value}),t.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!e.rejectDeliveryBatch||!s.scope.canReceiveDelivery)return;const f=r.currentTarget,h=f.dataset.confirmRejectDelivery,$=String(new FormData(f).get("rejectReason")??"").trim();if(jn=$,!$){Ge="请填写具体退回整改原因后再确认退回。",_(),t.querySelector("[data-reject-reason-input]")?.focus();return}try{if(!At||At.batch.id!==h||At.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(f.inert)return;f.inert=!0;const U=At.batch,ne=At.meta?.configSignature;if(!ne)throw new Error("缺少冻结版本，请刷新交付记录。");const ge=await e.rejectDeliveryBatch(h,$,ne);if(ge.id!==U.id||ge.floorId!==U.floorId||ge.projectId!==U.projectId||ge.versionTag!==U.versionTag||ge.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(At?.batch.id!==h||!f.isConnected)return;await ea(),et(),Ct(`基线 ${ge.versionTag} 已退回整改（原因：${$}）。`),_()}catch(U){Ge=Ht(U),_()}}),t.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{At&&ll(At.batch,At.meta)}),t.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{vt=r.dataset.progressView==="history"?"history":"checks",_(),t.querySelector(`[data-progress-view="${vt}"]`)?.focus({preventScroll:!0})}),t.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.matrixFloor,h=r.dataset.matrixNav??"device_marking",$=r.dataset.matrixOffline==="1",U=c;b=h,f&&Xt(f),Ne={nav:"acceptance",label:"配置进度",scope:U,deviceId:r.dataset.matrixDevice,floorId:f},He=r.dataset.matrixDevice||null,bt=!!He,He&&(Lt="binding"),h==="project_config"&&(y=f?"floor":"overview"),h==="device_list"&&$&&(Fa="offline"),await pt(),_()})}),t.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",async r=>{if(!e.saveDeliveryStageSnapshot)return;const f=r.currentTarget.dataset.submitStageSnapshot||Gn;if(!f)return;const h=t.querySelector("[data-confirm-freeze]"),$=h?String(new FormData(h).get("freezeNote")??"").trim():"";try{const U=await e.saveDeliveryStageSnapshot(f,$||"阶段性施工留档");et(),Ot="",it=`已保存阶段留档 ${U.versionTag}（已核验 ${U.verifiedCount}/${U.deviceCount} 台，状态：阶段留档）。`,await ea(),await pt(),_()}catch(U){Ge=Ht(U),_()}}),t.querySelector("[data-confirm-freeze]")?.addEventListener("submit",async r=>{r.preventDefault();const f=r.currentTarget,h=f.dataset.confirmFreeze||Gn||j;if(!h)return;const $=new FormData(f),U=String($.get("freezeNote")??"").trim();try{const ne=G[h];if(!ne||!gn(oa(),h).readyForFormalFreeze)throw new Error("当前范围或门控已变化，请重新核对");const ge=await e.freezeDeliveryBatch(h,U||"全层自检通过，正式交付冻结",ne);et(),Ct(`已生成正式交付冻结基线 ${ge.versionTag}（核验 ${ge.verifiedCount}/${ge.deviceCount}），可在下方记录中执行「去签收」。`),await ea(),await pt(),_()}catch(ne){Ge=Ht(ne),_()}})}return K?await Qn(K):await Dt(),le&&(Ot="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",_()),()=>{vs=!0,Ze+=1,Jn+=1,Ro+=1,document.removeEventListener("keydown",Bo),document.removeEventListener("click",Xn),Je=es(),Ye?.abort(),ao?.(),d.destroy()}}const Ar=new Set(["lighting","hvac","alarm_rules"]),ii={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},uo=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Lr(t){const e=new Set;for(const a of t.actions)a.command.startsWith("lighting")?e.add("照明"):a.command.startsWith("hvac")?e.add("暖通"):e.add("综合");return Array.from(e)}function _r(t,e,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
    <div style="width:150px; display:flex; flex-direction:column; gap:3px;">
      <div style="position:relative; height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
        ${t<e?`<div style="position:absolute; left:${t/24*100}%; width:${(e-t)/24*100}%; top:0; bottom:0; border-radius:999px; background:${n};"></div>`:`
        <div style="position:absolute; left:${t/24*100}%; width:${(24-t)/24*100}%; top:0; bottom:0; border-radius:999px; background:${n};"></div>
        <div style="position:absolute; left:0; width:${e/24*100}%; top:0; bottom:0; border-radius:999px; background:${n};"></div>`}
      </div>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--pacom-text-muted);">
        <span>00</span><span>12</span><span>24</span>
      </div>
    </div>
  `}function li(t,e){return t?e.startsWith("lighting.")&&t.category!=="lighting"?{ok:!1,error:`设备「${t.name}」不支持照明指令（${e}）。`}:e.startsWith("hvac.")&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」不支持暖通空调指令（${e}）。`}:t.category!=="lighting"&&t.category!=="hvac"?{ok:!1,error:`设备「${t.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Qi(t){return t?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:t?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function mo(t){const a=Qi(t)[0];return{deviceId:t?.id??"",command:a.value,targetValue:a.defaultVal}}function qr(t){return t.receipts.length?t.receipts.some(e=>e.status==="timeout"||e.status==="failed"||e.status==="rejected")?"timeout":t.receipts.every(e=>e.status==="verified_success")?"verified":"pending":"pending"}function Mr(t,e){const a=e.trim();if(t==="lighting.power"){const o=a.toLowerCase();return o==="true"?{ok:!0,value:!0}:o==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(t==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const o=Number(a);return Number.isFinite(o)?o<0||o>100?{ok:!1,error:`照明调光目标值 ${o} 超出允许范围（0–100%）。`}:{ok:!0,value:o}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(t==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const o=Number(a);return Number.isFinite(o)?o<16||o>32?{ok:!1,error:`空调设定温度 ${o}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:o}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${t} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${t} 的目标值「${a}」无效。`}}function Or(t,e){const a=t.floors.find(s=>s.id===e);if(!a)return e;const n=t.buildings.find(s=>s.id===a.buildingId);return[(n?t.projects.find(s=>s.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function Rr(t,e){const a=t.floors.find(o=>o.id===e);return a?t.buildings.find(o=>o.id===a.buildingId)?.projectId??"":""}function ri(t,e){if(e.level==="floor"&&t.floors.some(n=>n.id===e.floorId)){const n=t.floors.find(l=>l.id===e.floorId),o=t.buildings.find(l=>l.id===n.buildingId);return{projectId:o?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[o?.name,n.name].filter(Boolean).join(" ")||n.name}}if(e.level==="building"&&t.buildings.some(n=>n.id===e.buildingId)){const n=t.buildings.find(s=>s.id===e.buildingId),o=t.floors.filter(s=>s.buildingId===n.id).map(s=>s.id);return{projectId:n.projectId,scopeFloorIds:o,defaultCreateFloorId:o[0]??"",scopeLabel:n.name}}if(e.level==="project"&&t.projects.some(n=>n.id===e.projectId)){const n=t.projects.find(l=>l.id===e.projectId),o=new Set(t.buildings.filter(l=>l.projectId===n.id).map(l=>l.id)),s=t.floors.filter(l=>o.has(l.buildingId)).map(l=>l.id);return{projectId:n.id,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:t.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const fo={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Tr(t,e,a){let n=zn();const o=Fo();let s=!1;const l=await e.getSpatialTree(),d=Da(l,a.scope);let p=ri(d,n),u=p.projectId,m=p.scopeFloorIds,v=p.defaultCreateFloorId,k=p.scopeLabel,g=[],A=fo,b=[];const y=new Map;let c=[],E=0,C=!1,q=!1,O="",N="manual",K="balanced",se="all",V=null,me="",L=!1,te="",pe="",Fe=!1,Re=!1,Le="all",ae=null,re="",x="";const M=e.mode==="demo",X=new Set,ue=new Map;let Ce=0,Me="",Te=M?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Y=M?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ie=M?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let G=[];function B(){return v?y.get(v)??[]:[]}function W(){return M?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${A.calendar.workdayStart} – ${A.calendar.workdayEnd}（节假日跳过）`,scope:`${k} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${k} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${A.calendar.nightGuardStart} – 次日 ${A.calendar.nightGuardEnd}`,scope:`${k} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let ce=[];function ve(De,Be){if(!De.batchId||De.floorId!==Be.floorId)throw new Error("场景回执范围不一致。");const Ke=[...Be.actions];for(const Z of De.receipts){const ee=Ke.findIndex(Ee=>Ee.deviceId===Z.deviceId&&Ee.command===Z.command&&Ee.targetValue===Z.targetValue);if(ee<0)throw new Error("场景回执的设备、指令或目标值不一致。");Ke.splice(ee,1)}const R=qr(De);return Ke.length&&R==="verified"?"pending":R}async function Ze(){const De=++E,Be=[...m],Ke=u;q=!0,c.forEach(le=>le()),c=[];let R=!1;const[Z,ee,Ee]=await Promise.all([Promise.allSettled(Be.map(le=>e.listScenes(le))),Ke?e.getRuntimeSettings(Ke).catch(()=>(R=!0,fo)):Promise.resolve(fo),Promise.allSettled(Be.map(le=>e.getFloorDevices(le)))]);if(C||De!==E)return;X.clear();const Se=[];Ke&&(ee.projectId!==Ke||ee.rules.some(le=>le.projectId!==Ke))&&(R=!0),Ce=Z.filter(le=>le.status==="rejected").length,R&&Se.push("项目策略读取失败");const Xe=new Map;Z.forEach((le,F)=>{const w=Be[F];le.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&Ee[F]?.status==="rejected"&&Ce++,le.status==="rejected"&&Se.push(`${d.floors.find(J=>J.id===w)?.name??w} 场景读取失败`);const j=Ee[F],P=new Set(ns(j?.status==="fulfilled"?j.value:[],w,a.scope).map(J=>J.id));if(le.status==="fulfilled")for(const J of le.value)J.floorId!==w||a.scope.allowedZoneIds?.length&&!J.actions.every(be=>P.has(be.deviceId))||Xe.has(J.id)||Xe.set(J.id,J)}),g=Array.from(Xe.values()),A=R?fo:ee,O=R?"":Ke,y.clear();const S=[];Be.forEach((le,F)=>{const w=Ee[F];w?.status!=="fulfilled"&&(X.add(le),Se.push(`${d.floors.find(P=>P.id===le)?.name??le} 设备读取失败`));const j=w?.status==="fulfilled"?ns(w.value,le,a.scope):[];y.set(le,j),S.push(...j)}),b=S,Me=Se.join("；"),(!v||!Be.includes(v))&&(v=p.defaultCreateFloorId);const z=B();G=[mo(z[0])],ce=W(),q=!1;for(const le of Be){const F=e.subscribeFloorEvents(le,async w=>{if(C||De!==E||w.type!=="control.receipt.updated")return;const j=ue.get(w.batchId);if(!j||j.scene.floorId!==le)return;const P=++j.revision;try{const J=await e.getControlBatch(w.batchId);if(C||De!==E||P!==j.revision)return;if(J.batchId!==w.batchId)throw new Error("返回的回执批次不一致。");const be=ve(J,j.scene),$e=Y.find(Pe=>Pe.batchId===w.batchId);$e&&($e.status=be),V?.batchId===w.batchId&&(V=J)}catch(J){if(C||De!==E||P!==j.revision)return;x=J instanceof Error?J.message:"回执读取失败。"}H()});c.push(F)}}await Ze();function H(){if(s&&o.deferWhileComposing(H))return;const De=me.trim().toLowerCase(),Be=De?g.filter(w=>`${w.name} ${w.description}`.toLowerCase().includes(De)):g,Ke=A.rules.filter(w=>Ar.has(w.category)),R=se==="all"?Ke:se==="cbm"?[]:Ke.filter(w=>w.category===se),Z=se==="all"||se==="cbm",ee=Le==="issues"?Y.filter(w=>w.status!=="verified"):Y,Ee=uo.find(w=>w.id===K)??uo[1],Se=a.scope.canControlDevices,Xe=a.scope.canEditScenes,S=a.scope.canEditSettings,z=a.scope.activeOverrides.find(w=>w.module==="settings"&&w.status==="active");Pn(t,"scenes",{scrollContext:[N,n],body:`
          <div class="pacom-workspace-tools">
            ${o.render({placement:"content",tree:d,session:a,scope:n,isOpen:s})}
            <div class="pacom-workspace-actions">
              ${N==="rules"?S?z?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${M?`<button type="button" class="pacom-badge ${Te.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${Te.length>0?`人工覆盖中：${Te.length} 台 ${Ie("chevron-down",12)}`:`全部自动托管 ${Ie("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Y.length}）</button>
              ${N==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${Xe?"":"disabled"}>${L?"收起表单":"+ 新建场景"}</button>`:N==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Fe?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong style="font-size:14px; font-weight:500;">人工覆盖中设备（${Te.length}）</strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ie("x",16)}</button>
              </div>
              ${Te.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':Te.map(w=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${i(w.name)}</div>
                            <div class="pacom-row-sub">${i(w.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${i(w.id)}" ${Se?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${Te.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${Se?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${N==="manual"}" data-scene-tab="manual">快捷场景${Ce===0?`（${g.length}）`:Ce<m.length?`（已读 ${g.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${N==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${N==="rules"}" data-scene-tab="rules">条件联动（${Ke.length+ie.length}）</button>
          </nav>

        ${Re?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong style="font-size:15px; font-weight:500;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ie("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs">
                  <button class="pacom-tab" aria-selected="${Le==="all"}" data-log-filter="all">全部（${Y.length}）</button>
                  <button class="pacom-tab" aria-selected="${Le==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${ee.length} 条</span>
              </div>
              ${!M&&!ee.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${ee.map(w=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${i(w.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${i(w.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${i(w.action)} ｜ ${i(w.at)}</span>
                      </div>
                      <span class="pacom-badge ${w.status==="verified"?"pacom-badge--online":w.status==="pending"?"pacom-badge--accent":w.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${w.status==="verified"?"回读确认":w.status==="pending"?"等待回读":w.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${re?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(re)}</span></div>`:""}
          ${Me?`<div class="pacom-alert-banner" role="status">${i(Me)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${x?`<div class="pacom-alert-banner">${i(x)}</div>`:""}

          ${N==="manual"?`
              ${V?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${i(V.batchId)}</span>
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
                            ${V.receipts.map(w=>`
                                <tr>
                                  <td><code style="font-size:12px;">${i(w.deviceId)}</code></td>
                                  <td>${i(w.command)}</td>
                                  <td>${i(String(w.targetValue))}${w.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${i(w.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${w.status==="verified_success"?"pacom-badge--online":w.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${i(w.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${L?(()=>{const w=B();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${m.length>1||n.level==="all-projects"&&m.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${q?"disabled":""}>
                                <option value="" disabled ${v?"":"selected"}>选择目标楼层</option>
                                ${m.map(j=>`<option value="${i(j)}" ${j===v?"selected":""}>${i(Or(d,j))}</option>`).join("")}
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
                          <input class="pacom-input" name="description" value="${i(pe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${G.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${q||w.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${w.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':G.map((j,P)=>{const J=w.find($e=>$e.id===j.deviceId)??w[0],be=Qi(J);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${P}" data-draft-dev="${P}" aria-label="目标设备" ${q?"disabled":""}>
                                ${w.map($e=>`<option value="${i($e.id)}" ${$e.id===j.deviceId?"selected":""}>${i($e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${P}" data-draft-cmd="${P}" aria-label="执行指令" ${q?"disabled":""}>
                                ${be.map($e=>`<option value="${$e.value}" ${j.command===$e.value?"selected":""}>${i($e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${P}" data-draft-val="${P}" value="${i(j.targetValue)}" placeholder="目标值" aria-label="目标值" ${q?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${P}" ${G.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!Xe||q||!v||w.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${i(me)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Ce?"已读取的场景":`共 ${Be.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Be.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Ce?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Be.map(w=>{const j=Lr(w),P=w.actions.slice(0,3).map(J=>{const be=b.find(Pe=>Pe.id===J.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??J.deviceId,$e=J.command==="lighting.dimming"?`亮度 ${J.targetValue}%`:J.command==="hvac.setpoint"?`设温 ${J.targetValue}°C`:J.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${i(be)} → ${i($e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="font-size:15px; font-weight:500;">${i(w.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${j.map(J=>`<span class="pacom-badge pacom-badge--accent">${i(J)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${w.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${i(w.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${P}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${i(w.lastExecutedAt?w.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${i(w.id)}" ${Se?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:N==="schedule_oss"?M?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${Te.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${uo.map(w=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${K===w.id}" data-oss-mode="${w.id}" ${Se?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong style="font-size:15px; font-weight:500;">${w.title}</strong>
                          <span class="pacom-badge ${K===w.id?"pacom-badge--online":"pacom-badge--neutral"}">${K===w.id?"当前生效":w.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${w.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${w.estSaving}</span>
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
                          ${ce.map(w=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${i(w.name)}</span>
                                    ${w.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${i(w.windowLabel)}</div>
                                </td>
                                <td>${_r(w.startHour,w.endHour,w.enabled)}</td>
                                <td><span class="pacom-row-sub">${i(w.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${w.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${w.enabled}"
                                      aria-label="切换排程 ${i(w.name)}"
                                      data-toggle-schedule="${i(w.id)}"
                                      ${Se?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(w=>{const j=w==="all"?"全部":ii[w]??w,P=w==="all"?Ke.length+ie.length:w==="cbm"?ie.length:Ke.filter(J=>J.category===w).length;return`
                            <button type="button" class="pacom-count-pill" aria-pressed="${se===w}" data-rule-cat="${w}">
                              <span>${j}</span><span class="pacom-count-num">${P}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${R.map(w=>{const j=ae===w.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${i(ii[w.category]??w.category)}</span>
                                  <span>${i(w.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${w.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${i(w.summary)} ｜ 范围：${i(w.scopeLabel)} ｜ 回执：${i(w.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${i(w.id)}">${j?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${w.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${w.enabled?"true":"false"}"
                                  aria-label="切换 ${i(w.name)}"
                                  data-toggle-strategy-rule="${i(w.id)}"
                                  data-rule-ver="${w.version}"
                                  data-rule-next="${!w.enabled}"
                                  ${S?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${j?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${M?`<div><strong>IF 触发条件：</strong>${w.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":w.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${i(w.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${i(w.scopeLabel)} ｜ 当前版本：v${w.version} ｜ 最近同步：${i(w.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${Z?ie.map(w=>{const j=Math.min(100,Math.round(w.runtimeHours/w.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${i(w.name)}</span>
                                      <span class="pacom-badge ${j>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${w.runtimeHours} / ${w.thresholdHours} h（${j}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${j}%; background:${j>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${i(w.equipment)} ｜ 上次重置：${i(w.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${w.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${w.enabled}" data-toggle-cbm="${i(w.id)}" aria-label="切换 ${i(w.name)}" ${S?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),o.bind(t,{onToggle:()=>{s=!s,H(),s&&t.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{s=!1},onPick:w=>{n=w,s=!1,p=ri(d,w),u=p.projectId,m=p.scopeFloorIds,v=p.defaultCreateFloorId,k=p.scopeLabel,V=null,M||(Y.length=0),ue.clear(),Me="",re="",x="",q=!0,H(),Ze().then(()=>H())}}),t.querySelectorAll("[data-scene-tab]").forEach(w=>{w.addEventListener("click",()=>{N=w.dataset.sceneTab??"manual",re="",H()})}),t.querySelectorAll("[data-toggle-overrides]").forEach(w=>{w.addEventListener("click",()=>{Fe=!Fe,H()})}),t.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{Se&&(Te=[],re="已释放全部人工覆盖设备，自动节能策略已恢复托管。",H())}),t.querySelectorAll("[data-release-one]").forEach(w=>{w.addEventListener("click",()=>{if(!Se)return;const j=w.dataset.releaseOne;Te=Te.filter(P=>P.id!==j),re="已恢复该设备的自动策略托管。",H()})}),t.querySelectorAll("[data-toggle-cmdlog]").forEach(w=>{w.addEventListener("click",()=>{Re=!Re,H()})}),t.querySelectorAll("[data-log-filter]").forEach(w=>{w.addEventListener("click",()=>{Le=w.dataset.logFilter??"all",H()})}),t.querySelector("[data-close-batch]")?.addEventListener("click",()=>{V=null,H()}),t.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),t.querySelectorAll("[data-oss-mode]").forEach(w=>{w.addEventListener("click",()=>{if(!Se)return;const j=w.dataset.ossMode;if(!j)return;K=j;const P=uo.find(J=>J.id===j);re=`已切换至「${P?.title??j}」模式（明日预测启动 ${P?.predictedStart??""}）。`,H()})}),t.querySelectorAll("[data-toggle-schedule]").forEach(w=>{w.addEventListener("click",()=>{if(!Se)return;const j=w.dataset.toggleSchedule,P=ce.find(J=>J.id===j);P&&(P.enabled=!P.enabled,re=`排程「${P.name}」已${P.enabled?"恢复启用":"临时暂停"}。`,H())})}),t.querySelectorAll("[data-rule-cat]").forEach(w=>{w.addEventListener("click",()=>{se=w.dataset.ruleCat??"all",H()})}),t.querySelectorAll("[data-expand-rule]").forEach(w=>{w.addEventListener("click",()=>{const j=w.dataset.expandRule??null;ae=ae===j?null:j,H()})}),t.querySelectorAll("[data-toggle-cbm]").forEach(w=>{w.addEventListener("click",()=>{if(!S)return;const j=ie.find(P=>P.id===w.dataset.toggleCbm);j&&(j.enabled=!j.enabled,re=`工时维保规则「${j.name}」已${j.enabled?"启用":"停用"}。`,H())})}),t.querySelectorAll("[data-toggle-strategy-rule]").forEach(w=>{w.addEventListener("click",async()=>{const j=u,P=E,J=w.dataset.toggleStrategyRule,be=A.rules.find($e=>$e.id===J&&$e.projectId===j);if(!(!S||!be||q||O!==j||n.level==="all-projects")){x="";try{if(await e.toggleRuntimeRule(be.id,w.dataset.ruleNext==="true",be.version),C||P!==E)return;const $e=await e.getRuntimeSettings(j);if(C||P!==E)return;if($e.projectId!==j||$e.rules.some(Pe=>Pe.projectId!==j))throw new Error("返回的规则范围与当前项目不一致。");A=$e,re="条件联动规则已更新。"}catch($e){if(C||P!==E)return;x=$e instanceof Error?$e.message:String($e)}H()}})}),t.querySelectorAll("[data-toggle-create]").forEach(w=>{w.addEventListener("click",()=>{!Xe&&!L||(L=!L,H())})}),t.querySelector("[data-create-floor]")?.addEventListener("change",w=>{const j=w.currentTarget.value;if(m.includes(j)){v=j;const P=B();G=[mo(P[0])],x="",H()}});const le=t.querySelector('[data-role="new-scene-form"]');le?.querySelector('input[name="name"]')?.addEventListener("input",w=>{te=w.currentTarget.value}),le?.querySelector('input[name="description"]')?.addEventListener("input",w=>{pe=w.currentTarget.value}),t.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!Xe||q)return;const w=B();G.push(mo(w[0])),H()}),t.querySelectorAll("[data-del-draft-action]").forEach(w=>{w.addEventListener("click",()=>{if(!Xe)return;const j=Number(w.dataset.delDraftAction);G.length>1&&(G.splice(j,1),H())})}),t.querySelectorAll("[data-draft-dev]").forEach(w=>{w.addEventListener("change",()=>{if(!Xe)return;const j=G[Number(w.dataset.draftDev)];if(!j)return;j.deviceId=w.value;const P=B().find(J=>J.id===w.value);if(P&&!li(P,j.command).ok){const J=mo(P);j.command=J.command,j.targetValue=J.targetValue}H()})}),t.querySelectorAll("[data-draft-cmd]").forEach(w=>{w.addEventListener("change",()=>{if(!Xe)return;const j=G[Number(w.dataset.draftCmd)];j&&(j.command=w.value)})}),t.querySelectorAll("[data-draft-val]").forEach(w=>{w.addEventListener("change",()=>{if(!Xe)return;const j=G[Number(w.dataset.draftVal)];j&&(j.targetValue=w.value)})}),t.querySelector("[data-scene-search]")?.addEventListener("input",w=>{const j=w.currentTarget,P=j.selectionStart??j.value.length;me=j.value,H();const J=t.querySelector("[data-scene-search]");J&&(J.focus(),J.setSelectionRange(P,P))}),t.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ze().then(H)),t.querySelectorAll("[data-exec-scene]").forEach(w=>{w.addEventListener("click",async()=>{if(!Se)return;x="";const j=g.find(J=>J.id===w.dataset.execScene),P=E;try{if(!j||q||X.has(j.floorId)||w.disabled)return;w.disabled=!0;const J=await e.executeScene(j.id);if(C||P!==E)return;const be=ve(J,j);ue.set(J.batchId,{scene:j,revision:0}),V=J,j.lastExecutedAt=J.createdAt,Y.unshift({id:`cmd-${Date.now()}`,batchId:V.batchId,at:"刚刚",source:"快捷场景",device:j?.name??"快捷场景",action:`${V.receipts.length} 台设备联动下发`,status:be}),H()}catch(J){if(C||P!==E)return;x=J instanceof Error?J.message:String(J),H()}})}),t.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async w=>{if(w.preventDefault(),!Xe||q)return;const j=new FormData(w.currentTarget);te=String(j.get("name")??te),pe=String(j.get("description")??pe),x="";const P=v,J=P?Rr(d,P):"";if(!J||!P||!m.includes(P)){x="当前无可用的已授权项目或楼层，无法创建场景。",H();return}const be=B(),$e=[];for(let Pe=0;Pe<G.length;Pe++){const at=G[Pe];if(!at.deviceId){x=`第 ${Pe+1} 条动作未选择有效目标设备。`,H();return}const ft=be.find(ke=>ke.id===at.deviceId);if(!ft||ft.floorId&&ft.floorId!==P){x=`第 ${Pe+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,H();return}const _e=li(ft,at.command);if(!_e.ok){x=`第 ${Pe+1} 条动作指令与设备能力不匹配：${_e.error}`,H();return}const dt=Mr(at.command,at.targetValue);if(!dt.ok){x=`第 ${Pe+1} 条动作参数无效：${dt.error}`,H();return}$e.push({deviceId:at.deviceId,command:at.command,targetValue:dt.value})}try{await e.createScene({projectId:J,floorId:P,name:te,description:pe,actions:$e}),te="",pe="",await Ze(),L=!1,re=`快捷场景已保存（共绑定 ${$e.length} 条联动动作）。`,H()}catch(Pe){x=Pe instanceof Error?Pe.message:String(Pe),H()}})}H();const xe=()=>{C||(C=!0,E+=1,c.forEach(De=>De()),c=[])};return window.addEventListener("hashchange",xe,{once:!0}),xe}const di={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function _n(t,e){return t.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':t.map(a=>`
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
      </div>`).join("")}async function Br(t,e,a){let n="calendar",o=zn();const s=Fo();let l=!1;const d=Da(await e.getSpatialTree(),a.scope);function p(re){return re.level!=="all-projects"&&d.projects.some(x=>x.id===re.projectId)?re.projectId:""}function u(re=""){return{projectId:re,calendar:{projectId:re,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function m(re){const x=d.projects.find(Te=>Te.id===re)?.name??"当前项目",X=d.buildings.filter(Te=>Te.projectId===re)[0],ue=X?d.floors.find(Te=>Te.buildingId===X.id):void 0,Ce=X?`${x} / ${X.name}`:x,Me=X&&ue?`${X.name} ${ue.name}`:Ce;return[{id:"nr-1",groupName:"暖通运维组",scope:Ce,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Me,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${x}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let v=p(o),k="",g=0,A=!1,b="",y=u(""),c=y.calendar.workdayStart,E=y.calendar.workdayEnd,C=!0,q=[];const O=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let N="flat";const K=e.mode!=="demo",se={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},V={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},me={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},L={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let te=m(v),pe="",Fe="";async function Re(re,x=!0){const M=++g;if(v=re,k="",A=!!re,b="",q=[],pe="",Fe="",te=m(re),!re){y=u(""),c=y.calendar.workdayStart,E=y.calendar.workdayEnd,A=!1,ae();return}x&&ae();try{const X=await e.getRuntimeSettings(re);if(M!==g||v!==re)return;y={...X,projectId:re,calendar:{...X.calendar,projectId:re}},k=re,c=y.calendar.workdayStart,E=y.calendar.workdayEnd,A=!1,ae()}catch(X){if(M!==g||v!==re)return;const ue=ia(X);k="",y=u(""),A=!1,b=ue.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${ue.detail}`,ae()}}function Le(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(x=>{const M=di[x];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===x}" data-stab="${x}">
                  ${Ie(M.icon,16)}
                  <span>${M.label}</span>
                </button>`}).join("")}
      </nav>
    `}function ae(){if(l&&s.deferWhileComposing(ae))return;const re=!!v&&!A&&!b&&k===v&&y.projectId===v,x=a.scope.canEditSettings&&re,M=a.scope.activeOverrides.find(Y=>Y.module==="settings"&&Y.status==="active"),X=d.projects.find(Y=>Y.id===v)?.name??"当前项目",ue=re?y.rules.filter(Y=>Y.category==="weather_area"):[],Ce=re?y.rules.filter(Y=>Y.category==="metering_carbon"):[],Me=re?y.rules.filter(Y=>Y.category==="templates"):[],Te=di[n];Pn(t,"settings",{scrollContext:[n,v,o],menu:Le(),status:A?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?M?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Te.label}</h2>
                <p class="pacom-unified-subtitle">${Te.subtitle}</p>
              </div>
              ${s.render({placement:"content",tree:d,session:a,scope:o,maxGranularity:"project",isOpen:l})}
              ${M?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${M.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${i(M.approvedBy)} ｜ 到期自动收回：${i(M.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${i(M.reason)}</span>
                      </div>
                    </div>`:""}
              ${pe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${i(pe)}</span></div>`:""}
              ${b?`<div class="pacom-alert-banner">${i(b)}</div>`:""}
              ${Fe?`<div class="pacom-alert-banner">${i(Fe)}</div>`:""}

              ${v?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${re?`版本 v${y.calendar.version}`:A?"加载中…":"未就绪"}</span>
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
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${i(E)}" aria-label="工作日下班时间" ${x?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${i(y.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${i(y.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${K?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${C?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${C}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${x?"":"disabled"}>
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

${K?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${O.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${O.map(Y=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${i(Y.date)}</span><span class="pacom-badge pacom-badge--accent">${i(Y.mode)}</span></span>
                              <span class="pacom-setting-desc">${i(Y.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${i(Y.id)}" ${x?"":"disabled"}>移除</button>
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
                                ${q.map(Y=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${i(Y.ruleName)}</div>
                                        ${Y.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${i(Y.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${i(Y.beforeWindow)}</td>
                                      <td><strong>${i(Y.afterWindow)}</strong></td>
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
                      </section>`:""}`:K?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?_n([...ue,...Ce],x):n==="guardrails"?_n(Me,x):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!x||K?"disabled":""}>
                              <option value="regional_station" ${se.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${se.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${i(X)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${i(se.billingArea)}" aria-label="计费面积" ${x?"":"disabled"} />
                          </div>
                        </div>
                        ${_n(ue,x)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs">
                          <button class="pacom-tab" aria-selected="${N==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-selected="${N==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${N==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${i(se.tariffYuan)}" aria-label="综合电价" ${x?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${i(se.tariffPeak)}" aria-label="峰段电价" ${x?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${i(se.tariffFlat)}" aria-label="平段电价" ${x?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${i(se.tariffValley)}" aria-label="谷段电价" ${x?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${x?"":"disabled"}>
                              <option value="0.5271" ${se.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${se.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${_n(Ce,x)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${K?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!x||K?"disabled":""}>保存口径参数</button>
                        </div>
                      </div>
                    </section>`:n==="guardrails"?`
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${i(V.minTemp)}" aria-label="最低设定温度" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${i(V.maxTemp)}" aria-label="最高设定温度" ${x?"":"disabled"} />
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
                                <option value="2h" ${V.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${V.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${V.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${V.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${i(V.readbackTimeoutSec)}" aria-label="回读超时阈值" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${K?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!x||K?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${_n(Me,x)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${i(L.dailyDigestTime)}" aria-label="每日简报发送时间" ${x?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${L.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${x?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${L.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${x?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${i(me.delayMin)}" aria-label="自动派单延迟分钟数" ${x?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${me.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${x?"":"disabled"}>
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
                                <option value="暖通运维组" ${me.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${me.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${me.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${me.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${x?"":"disabled"}>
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
                                ${te.map(Y=>`
                                    <tr>
                                      <td><strong>${i(Y.groupName)}</strong></td>
                                      <td>${i(Y.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${i(Y.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${i(Y.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${Y.enabled}" data-toggle-nr="${i(Y.id)}" aria-label="切换 ${i(Y.groupName)} 通知规则" ${x?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?Hi(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),s.bind(t,{onToggle:()=>{l=!l,ae(),l&&t.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:Y=>{o=Y,l=!1;const ie=p(Y);if(ie!==v||!re){Re(ie,!0);return}ae()}}),t.querySelectorAll("[data-stab]").forEach(Y=>{Y.addEventListener("click",()=>{n=Y.dataset.stab??"calendar",pe="",Fe="",ae()})}),t.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!x||K||(C=!C,pe=`法定节假日自动跳过已${C?"开启":"关闭"}。`,ae())}),t.querySelector("[data-add-sd-form]")?.addEventListener("submit",Y=>{if(Y.preventDefault(),!x||K)return;const ie=new FormData(Y.currentTarget);O.push({id:`sd-${Date.now()}`,date:String(ie.get("date")??""),label:String(ie.get("label")??""),mode:String(ie.get("mode")??"保持工作日工况")}),pe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",ae()}),t.querySelectorAll("[data-del-sd]").forEach(Y=>{Y.addEventListener("click",()=>{if(!x||K)return;const ie=O.findIndex(G=>G.id===Y.dataset.delSd);ie>=0&&O.splice(ie,1),ae()})}),t.querySelectorAll("[data-tariff-mode]").forEach(Y=>{Y.addEventListener("click",()=>{N=Y.dataset.tariffMode??"flat",ae()})}),t.querySelectorAll("[data-energy-field]").forEach(Y=>{Y.addEventListener("change",()=>{if(!x||K)return;const ie=Y.dataset.energyField;ie&&(se[ie]=Y.value)})}),t.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!x||K||(pe=N==="flat"?`能耗计费与气象口径已保存（面积 ${se.billingArea} m² ｜ 综合电价 ¥${se.tariffYuan}/kWh ｜ 因子 ${se.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${se.tariffPeak} / 平 ¥${se.tariffFlat} / 谷 ¥${se.tariffValley}）。`,ae())}),t.querySelectorAll("[data-guard-field]").forEach(Y=>{Y.addEventListener("change",()=>{if(!x||K)return;const ie=Y.dataset.guardField;ie&&(V[ie]=Y.value)})}),t.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!x||K||(pe=`控制保护参数已保存（温区 ${V.minTemp}–${V.maxTemp}°C ｜ 超时 ${V.readbackTimeoutSec}s）。`,ae())}),t.querySelectorAll("[data-auto-wo]").forEach(Y=>{Y.addEventListener("change",()=>{if(!x)return;const ie=Y.dataset.autoWo;ie&&(me[ie]=Y.value),pe="超时自动派单配置已更新。",ae()})}),t.querySelectorAll("[data-toggle-autowo]").forEach(Y=>{Y.addEventListener("click",()=>{if(!x)return;const ie=Y.dataset.toggleAutowo;ie&&(me[ie]=!me[ie],pe="自动派单保护策略已更新。",ae())})}),t.querySelector("[data-digest-time]")?.addEventListener("change",Y=>{x&&(L.dailyDigestTime=Y.currentTarget.value,pe=`每日晨间简报发送时刻已更新为 ${L.dailyDigestTime}。`,ae())}),t.querySelectorAll("[data-notify-key]").forEach(Y=>{Y.addEventListener("click",()=>{if(!x)return;const ie=Y.dataset.notifyKey;ie&&(L[ie]=!L[ie],pe="消息通知偏好已更新。",ae())})}),t.querySelectorAll("[data-toggle-nr]").forEach(Y=>{Y.addEventListener("click",()=>{if(!x)return;const ie=te.find(G=>G.id===Y.dataset.toggleNr);ie&&(ie.enabled=!ie.enabled,pe=`工作组「${ie.groupName}」的分流推送规则已${ie.enabled?"启用":"停用"}。`,ae())})}),t.querySelector("[data-cal-start]")?.addEventListener("change",Y=>{x&&(c=Y.currentTarget.value)}),t.querySelector("[data-cal-end]")?.addEventListener("change",Y=>{x&&(E=Y.currentTarget.value)}),t.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!re||!v)return;const Y=g,ie=v;Fe="";try{const G=await e.previewCalendarImpact(ie,c,E);if(Y!==g||v!==ie)return;q=G,ae()}catch(G){if(Y!==g||v!==ie)return;Fe=G instanceof Error?G.message:String(G),ae()}}),t.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!x||!v||k!==v||y.projectId!==v)return;const Y=g,ie=v,G=y.calendar.version;Fe="";try{const B=await e.saveWorkCalendar(ie,c,E,G);if(Y!==g||v!==ie)return;y={...y,calendar:{...B,projectId:ie}},c=B.workdayStart,E=B.workdayEnd,pe=`工作时间配置已保存至 v${B.version}（工作日 ${B.workdayStart}–${B.workdayEnd}）`,q=[],ae()}catch(B){if(Y!==g||v!==ie)return;Fe=B instanceof Error?B.message:String(B),ae()}}),t.querySelectorAll("[data-toggle-rule]").forEach(Y=>{Y.addEventListener("click",async()=>{if(!x||!v||k!==v||y.projectId!==v)return;const ie=Y.dataset.toggleRule,G=y.rules.find(ce=>ce.id===ie);if(!G)return;const B=g,W=v;Fe="";try{if(await e.toggleRuntimeRule(ie,Y.dataset.ruleNext==="true",G.version),B!==g||v!==W)return;const ce=await e.getRuntimeSettings(W);if(B!==g||v!==W)return;y={...ce,projectId:W,calendar:{...ce.calendar,projectId:W}},k=W,pe="策略状态与版本回执已更新。",ae()}catch(ce){if(B!==g||v!==W)return;Fe=ce instanceof Error?ce.message:String(ce),ae()}})})}await Re(v,!1)}const ci="pacom.web.sidebar.collapsed",Pr=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="#202a44" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="#202a44" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="#202a44" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="#202a44" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="#202a44" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,pi=[{id:"home",label:sa.home,icon:"building-2"},{id:"analysis",label:sa.analysis,icon:"chart-column"},{id:"alarms",label:sa.alarms,icon:"triangle-alert"},{id:"scenes",label:sa.scenes,icon:"sparkles"},{id:"settings",label:sa.settings,icon:"settings-2"},{id:"deployment",label:sa.deployment,icon:"network"}];function ts(){const t=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(sa,t)?t:"home"}function St(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Mn=new WeakMap;function zr(t){Mn.get(t)?.()}async function Nr(t,e,a,n,o,s){Mn.get(t)?.(),t.classList.remove("bare-login");const{adapter:l,clear:d}=Ll(e);let p=a,u=ts(),m=nt.persistent.getItem(ci)==="1";const v=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",k=window.matchMedia("(max-width: 850px)");let g=!1,A=!1,b=!1,y="",c=!1,E=!1,C=!1;function q(F){return p.orgId||p.orgName?[{id:p.orgId??"org-current",name:p.orgName??"当前机构",projectCount:F}]:F===0&&p.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:F}]}let O=l.listOrganizations?await l.listOrganizations().catch(()=>q(p.scope.allowedProjectIds.length)):q(p.scope.allowedProjectIds.length),N=l.getActiveOrganizationId?.()||O[0]?.id||"",K="",se=!1,V=null,me=0,L={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function te(F){return p.scope.visibleModules.includes(F)}te(u)||(u="home",window.location.hash="#home");function pe(){return O.find(F=>F.id===N)??O[0]??{id:p.orgId??"",name:p.orgName??"暂无机构信息",projectCount:0}}function Fe(F){if(l.mode==="demo"&&F.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const w=F.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${St(w)}</span>`}async function Re(F,w=Le){if(l.listOrganizations){const j=await l.listOrganizations().catch(()=>q(F??p.scope.allowedProjectIds.length));if(w!==Le||E||C)return;O=j,N=l.getActiveOrganizationId?.()||O[0]?.id||""}else O=q(F??p.scope.allowedProjectIds.length),N=O[0]?.id??""}let Le=0,ae="loading",re=[],x=[],M=new Map;async function X(){if(E||C)return;const F=++Le;ae="loading";let w=!1;const j=P=>P.catch(()=>(w=!0,[]));re=[],x=[],M=new Map,L={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const P=Da(await l.getSpatialTree(),p.scope);if(F!==Le)return;const J=new Map(P.projects.map(ke=>[ke.id,ke.name])),be=new Map(P.buildings.map(ke=>[ke.id,[J.get(ke.projectId),ke.name].join(" / ")]));x=[...P.projects.map(ke=>({id:ke.id,title:ke.name,category:"项目",hash:"#home?project="+encodeURIComponent(ke.id)})),...P.buildings.map(ke=>({id:ke.id,title:be.get(ke.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(ke.id)})),...P.floors.map(ke=>({id:ke.id,title:[be.get(ke.buildingId),ke.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(ke.id)}))],Me(),await Re(P.projects.length,F);const $e=[],Pe=[],at=[],ft=[],_e=new Map,dt=[];for(let ke=0;ke<P.floors.length;ke+=6){if(F!==Le)return;await Promise.all(P.floors.slice(ke,ke+6).map(async ut=>{const[Ut,aa,Yt,Ga]=await Promise.all([j(l.getFloorDevices(ut.id)),te("alarms")?j(l.listAlarms(ut.id)):[],te("alarms")?j(l.listWorkOrders(ut.id)):[],te("scenes")?j(l.listScenes(ut.id)):[]]),Rt=P.buildings.find(st=>st.id===ut.buildingId),bt=[P.projects.find(st=>st.id===Rt?.projectId)?.name,Rt?.name,ut.name].filter(Boolean).join(" / ");if(te("deployment")){const st="#deployment?sec=floors&floor="+encodeURIComponent(ut.id);ut.plan&&dt.push({id:ut.id,title:bt+" · 楼层图",category:"图纸",hash:st});for(const Tt of l.listFloorDocs?await j(l.listFloorDocs(ut.id)):[])dt.push({id:Tt.id,title:bt+" · "+Tt.name,category:Tt.category,hash:st+"&tab=docs"})}for(const st of Ut)st.floorId===ut.id&&(!p.scope.allowedZoneIds?.length||p.scope.allowedZoneIds.includes(st.logicalZoneId??""))&&($e.push(st),_e.set(st.id,bt));const Lt=bi(ut.id,p.scope,Ut,aa,Yt);Pe.push(...Lt.alarms),at.push(...Lt.orders);const He=new Set($e.map(st=>st.id));ft.push(...Ga.filter(st=>st.floorId===ut.id&&(!p.scope.allowedZoneIds?.length||st.actions.every(Tt=>He.has(Tt.deviceId)))))}))}if(F!==Le)return;re=dt.sort((ke,ut)=>ke.title.localeCompare(ut.title,"zh-CN",{numeric:!0})),M=_e,L={devices:$e,zones:P.zones,alarms:Pe,workOrders:at,scenes:ft},me=Pe.filter(ke=>ke.status==="active").length,Ke()}catch{w=!0}finally{F===Le&&(ae=w?"partial":"ready",Me())}}function ue(){const F=pi.filter(j=>te(j.id));let w=!1;return F.map(j=>`
        ${(j.id==="settings"||j.id==="deployment")&&!w?(w=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${j.id}" data-route="${j.id}" aria-current="${u===j.id?"page":"false"}" aria-label="${j.label}" title="${j.label}">
          ${Ie(j.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${j.label}</span>
          ${j.id==="alarms"&&me>0?`<span class="pacom-nav-count" title="待处理告警 ${me} 条">${me}</span>`:""}
        </a>`).join("")}function Ce(){const F=K.trim().toLowerCase(),w=pi.filter(_e=>te(_e.id)),j=F?w.filter(_e=>_e.label.toLowerCase().includes(F)).slice(0,4):w,P=F?L.devices.filter(_e=>`${_e.name} ${_e.id} ${_e.category} ${M.get(_e.id)??""}`.toLowerCase().includes(F)).slice(0,5):L.devices.slice(0,3),J=F?L.zones.filter(_e=>_e.name.toLowerCase().includes(F)).slice(0,3):[],be=te("alarms")?F?L.alarms.filter(_e=>`${_e.title} ${_e.message} ${_e.id}`.toLowerCase().includes(F)).slice(0,4):L.alarms.filter(_e=>_e.status==="active").slice(0,2):[],$e=te("alarms")?F?L.workOrders.filter(_e=>`${_e.title} ${_e.id}`.toLowerCase().includes(F)).slice(0,3):[]:[],Pe=te("scenes")?F?L.scenes.filter(_e=>`${_e.name} ${_e.description}`.toLowerCase().includes(F)).slice(0,3):[]:[],at=te("deployment")?F?re.filter(_e=>`${_e.title} ${_e.category}`.toLowerCase().includes(F)).slice(0,4):re.slice(0,2):[],ft=[];if(F){const _e=F.split(/\s+/),dt=x.filter(ke=>_e.every(ut=>ke.title.toLowerCase().includes(ut))).slice(0,6);dt.length&&ft.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+dt.map(ke=>`<button type="button" class="pacom-search-hit" data-search-hash="${St(ke.hash)}"><span>${St(ke.title)}</span><span class="pacom-badge pacom-badge--neutral">${ke.category}</span></button>`).join(""))}return P.length&&ft.push(`<div class="pacom-search-group">${F?"设备（首页）":"常用设备直达"}</div>`+P.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(_e.floorId)}&amp;device=${encodeURIComponent(_e.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(_e.name)}<small class="pacom-row-sub" style="display:block">${St(M.get(_e.id)??"")}</small></span><span class="pacom-badge ${_e.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${_e.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),J.length&&ft.push('<div class="pacom-search-group">功能区</div>'+J.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(_e.floorId)}&amp;zone=${encodeURIComponent(_e.id)}"><span>${St(_e.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),be.length&&ft.push(`<div class="pacom-search-group">${F?"告警":"待处理告警"}</div>`+be.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(_e.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(_e.title)}</span><span class="pacom-badge pacom-badge--warning">${_e.status==="active"?"待处理":"已确认"}</span></button>`).join("")),$e.length&&ft.push('<div class="pacom-search-group">运维工单</div>'+$e.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(_e.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(_e.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),Pe.length&&ft.push('<div class="pacom-search-group">场景</div>'+Pe.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${St(_e.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),at.length&&ft.push('<div class="pacom-search-group">图纸与工程文档</div>'+at.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="${_e.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${St(_e.title)}</span><span class="pacom-badge pacom-badge--neutral">${St(_e.category)}</span></button>`).join("")),j.length&&ft.push('<div class="pacom-search-group">工作区</div>'+j.map(_e=>`<button type="button" class="pacom-search-hit" data-search-hash="#${_e.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ie(_e.icon,14)}${St(_e.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),ae!=="ready"&&ft.push(`<div class="pacom-nav-empty" role="status">${ae==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ft.length?ft.join(""):`<div class="pacom-nav-empty">未找到与「${St(K)}」匹配的设备、区域、告警、工单或图纸</div>`}function Me(){const F=t.querySelector('[data-role="cmd-body"]');if(!se||!F)return;const w=document.activeElement,j=w&&F.contains(w)?w.dataset.searchHash:void 0;F.innerHTML=Ce(),Te(F),j&&(F.querySelector(`[data-search-hash="${CSS.escape(j)}"]`)??t.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Te(F){F.querySelectorAll("[data-search-hash]").forEach(w=>{w.addEventListener("click",()=>{const j=w.dataset.searchHash||"#home";se=!1,K="",G(),g=!1,window.location.hash===j?(u=ts(),Ee(!0)):window.location.hash=j})})}function Y(){se=!1,G();const F=k.matches&&!g?"mobile-menu-btn":"open-cmd";(V?.isConnected?V:t.querySelector(`[data-role="${F}"]`))?.focus(),V=null}function ie(){const F=document.activeElement;V=F instanceof HTMLElement&&F!==document.body?F:null,A=!1,R(),se=!0,G()}function G(){if(t.querySelector('[data-role="cmd-scrim"]')?.remove(),!se)return;const F=document.createElement("div");F.className="pacom-cmd-scrim",F.dataset.role="cmd-scrim",F.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ie("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${St(K)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${Ce()}
        </div>
      </div>
    `,t.appendChild(F),F.addEventListener("click",P=>{P.target===F&&Y()});const w=F.querySelector('[data-role="cmd-input"]'),j=F.querySelector('[data-role="cmd-body"]');j&&Te(j),F.addEventListener("keydown",P=>{const J=Array.from(F.querySelectorAll("[data-search-hash]")),be=J.indexOf(document.activeElement);if(J.length&&(P.key==="ArrowDown"||P.key==="ArrowUp"))P.preventDefault(),J[P.key==="ArrowDown"?(be+1)%J.length:be<=0?J.length-1:be-1]?.focus();else if(P.key==="Tab"){const $e=J.at(-1)??w;P.shiftKey&&document.activeElement===w?(P.preventDefault(),$e?.focus()):!P.shiftKey&&document.activeElement===$e&&(P.preventDefault(),w?.focus())}}),w?.focus(),w?.addEventListener("input",P=>{K=P.currentTarget.value,Me()})}function B(){if(!A)return"";const F=p.displayName.slice(0,1)||"U",w=!!(l.createOrganization&&p.role==="org_admin");return`
      <div class="pacom-org-popover ${m?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${y?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${St(y)}</div>`:""}
        ${O.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':O.map(j=>{const P=j.id===N;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${P}" data-pop-org="${St(j.id)}" ${c?"disabled":""}>
                    ${Fe(j)}
                    <span class="pacom-pop-text">
                      <b>${St(j.name)}</b>
                      <small>${j.projectCount>0?`${j.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${P?Ie("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${w?b?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Ie("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Ie("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${St(F)}</span>
          <span class="pacom-pop-text">
            <b>${St(p.displayName)}</b>
            <small>${St(p.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ie("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let W=null,ce=0,ve=null;function Ze(){const F=t.querySelector(".pacom-skip-to-content");F&&(F.hidden=!ve);const w=k.matches&&ve?t.querySelector(".pacom-mobile-bar"):ve;s?.(w)}function H(F){F.target instanceof HTMLElement&&(ve=F.target,Ze())}function xe(){ce++,ve=null,Ze(),W?.(),W=null}async function De(F){xe();const w=ce,j=new Proxy(l,{get(J,be){const $e=Reflect.get(J,be);if(typeof $e!="function")return $e;const Pe=()=>{if(w!==ce)throw new DOMException("工作区已关闭","AbortError")};return(...at)=>{Pe();const ft=$e.apply(J,at);return ft instanceof Promise?ft.then(_e=>(Pe(),_e)):ft}}}),P=J=>{w===ce?W=J??null:J?.()};te(u)||(u="home",window.location.hash="#home"),document.title=`${sa[u]} ｜ PACOM Station`;try{switch(u){case"home":P(await yl(F,j,p));return;case"analysis":await hl(F,j,p);return;case"alarms":await Bl(F,j,p);return;case"scenes":P(await Tr(F,j,p));return;case"settings":await Br(F,j,p);return;case"deployment":P(await Fr(F,j,p,pe().name,J=>{w!==ce||C||E||(p=J,o?.(J),Ke(),X())}));return;case"account":await ql(F,j,p,J=>{w===ce&&(p=J,o?.(J),Ke(),R())},Be);return}}catch(J){if(w===ce)throw J}}async function Be(){A=!1,g=!1,se=!1,Ds(),le();try{await l.logout()}finally{window.location.hash="#login",n()}}function Ke(){const F=t.querySelector('[data-role="nav-list"]');if(!F)return;const w=document.activeElement,j=w instanceof HTMLElement&&F.contains(w)?w.dataset.route:void 0;F.innerHTML=ue(),j&&F.querySelector(`[data-route="${CSS.escape(j)}"]`)?.focus({preventScroll:!0})}function R(){t.querySelector('[data-role="org-popover"]')?.remove();const F=t.querySelector('[data-role="org-menu-btn"]');if(F&&F.setAttribute("aria-expanded",String(A)),!A)return;const w=document.createElement("div");w.innerHTML=B().trim();const j=w.firstElementChild;j&&(t.appendChild(j),ee())}async function Z(F){if(!l.switchOrganization||c)return;c=!0,y="";const w=zn();let j=!1;E=!0,Le++,xe(),d(),A=!1,se=!1,me=0,re=[],x=[],M.clear(),L={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Ds();const P=(be,$e=!1)=>{C||(t.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${St(be)}</p>${$e?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,t.querySelector("[data-retry-session]")?.addEventListener("click",()=>void J()),t.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Be()))},J=async()=>{P("正在确认机构和访问范围…");try{const be=await l.getSession();if(C)return;if(!be){le(),window.location.hash="#login",n();return}if(j&&(be.orgId??(l.mode==="demo"?l.getActiveOrganizationId?.():""))!==F)throw new Error("会话尚未确认目标机构，请重新读取。");const[$e,Pe]=await Promise.all([l.getSpatialTree(),l.listOrganizations?.()]);if(C)return;p=be,o?.(be),O=Pe??q($e.projects.length),N=be.orgId??l.getActiveOrganizationId?.()??"";const at=Da($e,be.scope).projects;fn(at.length===1?{level:"project",projectId:at[0].id}:{level:"all-projects"}),E=!1,c=!1,g=!1,b=!1,u="home",history.replaceState(null,"","#home"),await Ee(!0),X()}catch(be){P(be instanceof Error?be.message:"机构权限加载失败。",!0)}};P("正在切换机构…");try{await l.switchOrganization(F),j=!0,C||await J()}catch(be){if(C)return;typeof be=="object"&&be!==null&&"status"in be&&be.status===403?(E=!1,c=!1,A=!0,y=be instanceof Error?be.message:"无权切换机构",fn(w),await Ee(!0),X()):P(be instanceof Error?be.message:"未能确认机构切换结果。",!0)}}function ee(){t.querySelectorAll("[data-pop-org]").forEach(F=>{F.addEventListener("click",()=>{const w=F.dataset.popOrg;if(w){if(w===N){A=!1,y="",R();return}Z(w)}})}),t.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",F=>{F.stopPropagation(),y="",b=!b,R(),b&&t.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),t.querySelector("[data-create-org-form]")?.addEventListener("submit",async F=>{if(F.preventDefault(),!l.createOrganization||c)return;const w=new FormData(F.currentTarget),j=String(w.get("orgName")??"").trim();if(!j)return;c=!0,y="",R();let P;try{P=await l.createOrganization(j)}catch(J){c=!1,y=J instanceof Error&&J.message.trim()?J.message.trim():"新建机构失败，请稍后重试。",R();return}c=!1,await Z(P.id)}),t.querySelectorAll('[data-pop-act="go-account"]').forEach(F=>{F.addEventListener("click",()=>{A=!1,b=!1,g=!1,u="account",window.location.hash==="#account"?Ee(!0):window.location.hash="#account"})}),t.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Be()})}async function Ee(F){if(E||C)return;const w=t.querySelector('[data-role="main-stage"]');if(!F&&w){const P=t.querySelector(".pacom-nav-rail");P&&(P.classList.toggle("is-collapsed",m&&!k.matches),P.classList.toggle("is-mobile-open",g),P.inert=k.matches&&!g);const J=t.querySelector('[data-role="mobile-scrim"]');J&&J.classList.toggle("is-open",g),t.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),R();return}t.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${u}-content" hidden>跳至${u==="deployment"?"部署":sa[u]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${Ie("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${sa[u]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${St(p.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${m&&!k.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${k.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Pr}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${m?"展开侧栏":"收起侧栏"}" aria-label="${m?"展开侧栏":"收起侧栏"}">
              ${Ie("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${v}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ie("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${v}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${ue()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${u==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${A}" aria-label="${St(pe().name)}，机构与账户" title="${St(pe().name)} ｜ ${St(p.displayName)}">
              ${Fe(pe())}
              <span class="pacom-org-name">${St(pe().name)}</span>
              ${Ie("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,t.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{m=!m,A=!1,nt.persistent.setItem(ci,m?"1":"0");const P=t.querySelector(".pacom-nav-rail"),J=t.querySelector('[data-role="toggle-sidebar"]');P&&P.classList.toggle("is-collapsed",m),J&&(J.title=m?"展开侧栏":"收起侧栏",J.setAttribute("aria-label",J.title),J.innerHTML=Ie("panel-left",16)),R()}),t.querySelector('[data-role="open-cmd"]')?.addEventListener("click",ie),t.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,Ee(!1)}),t.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,A=!1,Ee(!1)}),t.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",P=>{P.stopPropagation(),A=!A,A||(y=""),R()}),t.querySelector('[data-role="nav-list"]')?.addEventListener("click",P=>{if(P.button!==0||P.ctrlKey||P.metaKey||P.shiftKey||P.altKey)return;const J=P.target instanceof Element?P.target.closest("a[data-route]"):null;J?.dataset.route===u&&(g&&J.hash!==window.location.hash||(P.preventDefault(),g&&(g=!1,Ee(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),t.querySelector(".pacom-skip-to-content")?.addEventListener("click",P=>{P.preventDefault(),g&&(g=!1,Ee(!1));const J=t.querySelector(".pacom-workspace-content");J&&(J.scrollTop=0,J.focus())}),R(),G();const j=t.querySelector('[data-role="main-stage"]');j&&await De(j)}const Se=F=>{const w=F.target;A&&!w?.closest('[data-role="org-popover"]')&&!w?.closest('[data-role="org-menu-btn"]')&&(A=!1,y="",R())},Xe=F=>{if(F.isComposing||F.keyCode===229||E||C)return;const w=(F.metaKey||F.ctrlKey)&&F.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){w&&F.preventDefault();return}if(w){F.preventDefault(),se?Y():ie();return}F.key==="Escape"&&(se?(F.preventDefault(),F.stopImmediatePropagation(),Y()):A?(F.preventDefault(),F.stopImmediatePropagation(),A=!1,y="",R(),t.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(F.preventDefault(),F.stopImmediatePropagation(),g=!1,Ee(!1),t.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},S=()=>{if(E||C)return;d(),u=ts(),A=!1,g=!1,se=!1,Ee(!0),X()},z=()=>{g=!1,Ze(),Ee(!1)};function le(){C=!0,Le++,xe(),d(),t.removeEventListener("pacom-workspace-header",H),document.removeEventListener("click",Se),document.removeEventListener("keydown",Xe,!0),k.removeEventListener("change",z),window.removeEventListener("hashchange",S),Mn.get(t)===le&&Mn.delete(t)}Mn.set(t,le),t.addEventListener("pacom-workspace-header",H),document.addEventListener("click",Se),document.addEventListener("keydown",Xe,!0),k.addEventListener("change",z),window.addEventListener("hashchange",S),await Ee(!0),X()}const fa=["password","sms"];function as(t){const e=wl(t);return e==="cn"||e==="phone"}const On=new WeakMap;function ui(t){On.get(t)?.()}function Ur(t,e,a,n){On.get(t)?.(),t.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";let o=!1,s=!1,l=(n?.prefillAccount??"").trim(),d="",p=as(l)?l:"",u="",m=!1,v=(n?.notice??"").trim(),k={},g="",A=!1,b="",y=0,c=null,E=0,C=null,q=1,O="",N="",K="",se="",V=!1,me=!1,L={},te="",pe=0,Fe=null,Re=0,Le=null,ae=null,re=null,x=null,M=!1;const X=Si();function ue(S){if(S.key==="Escape"){if(X.isOpen()){S.preventDefault(),X.close(!0);return}C&&(S.preventDefault(),Ke())}}function Ce(S){const z=t.querySelector('[data-role="mode-seg"]'),le=z?.querySelector(".au-mode-indicator"),F=z?.querySelector('.au-mode-tab[aria-selected="true"]');!le||!F||(le.style.transition=S?"":"none",le.style.transform=`translateX(${F.offsetLeft}px)`,le.style.width=`${F.offsetWidth}px`,S||(le.offsetWidth,le.style.transition=""))}function Me(){Ce(!1)}function Te(){y=0,c!==null&&(window.clearInterval(c),c=null)}function Y(){pe=0,Fe!==null&&(window.clearInterval(Fe),Fe=null)}function ie(){ae?.(),ae=null,re?.(),re=null}function G(){M=!0,x?.(),x=null,ie(),X.destroy(),Te(),Y(),document.removeEventListener("keydown",ue),window.removeEventListener("resize",Me),t.classList.remove("bare-login"),On.get(t)===G&&On.delete(t)}document.addEventListener("keydown",ue),window.addEventListener("resize",Me),On.set(t,G);function B(S=60){Te(),y=S,c=window.setInterval(()=>{y-=1,y<=0&&Te();const z=t.querySelector('[data-act="send-sms"]');z&&(z.disabled=y>0,z.textContent=y>0?`${y} 秒后重发`:b?"重新获取":"获取验证码")},1e3)}function W(S=60){Y(),pe=S,Fe=window.setInterval(()=>{pe-=1,pe<=0&&Y();const z=t.querySelector('[data-act="reset-resend"]');z&&(z.disabled=pe>0||me,z.textContent=pe>0?`${pe} 秒后重发`:"重新获取")},1e3)}function ce(S){v=S.trim();const z=t.querySelector('[data-role="login-notice"]');if(!v){z?.remove();return}if(z){const F=z.querySelector("span");F&&(F.textContent=v);return}const le=t.querySelector(".au-h1");le&&le.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${ho}<span>${i(v)}</span></div>`)}function ve(){const S=t.querySelector("#au-login-ferr");if(S)if(g){S.hidden=!1;const z=S.querySelector('[data-role="ferr-text"]');z&&(z.textContent=g)}else S.hidden=!0}function Ze(S){const z=t.querySelector(`.au-field[data-f="${S}"]`),le=t.querySelector(`#au-${S}`),F=t.querySelector(`#au-${S}-err`),w=k[S]??"";z?.classList.toggle("bad",!!w),le?.setAttribute("aria-invalid",w?"true":"false"),F&&(F.textContent=w)}function H(S,z){const le=S.querySelector(`.au-field[data-f="${z}"]`),F=S.querySelector(`#au-${z}`),w=S.querySelector(`#au-${z}-err`),j=L[z]??"";le?.classList.toggle("bad",!!j),F?.setAttribute("aria-invalid",j?"true":"false"),w&&(w.textContent=j)}function xe(S){const z=S.querySelector("#au-rs-ferr");if(z)if(te){z.hidden=!1;const le=z.querySelector('[data-role="rs-ferr-text"]');le&&(le.textContent=te)}else z.hidden=!0}function De(){const S=t.querySelector('form[data-form="login"] fieldset'),z=t.querySelector('form[data-form="login"] button[type="submit"]');S&&(S.disabled=A),z&&(z.disabled=A,z.innerHTML=A?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function Be(S,z){X.close(!1),Le=z??(document.activeElement instanceof HTMLElement?document.activeElement:null),C=S,ee(),S==="reset"?t.querySelector(q===1?"#au-rs_id":"#au-rs_code")?.focus():t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ke(S=!0){if(!C)return;X.close(!1),C=null,Re+=1,me=!1,Y(),ie(),ee();const z=Le;Le=null,S&&z&&document.contains(z)&&z.focus({preventScroll:!0})}function R(S){const z=S?"au-account-scrim is-no-anim":"au-account-scrim";if(q===1){const F=O.trim().length>0&&!me;return`
        <div class="${z}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${me?"disabled":""}>
                  <div class="au-field ${L.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(O)}" aria-invalid="${L.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${i(L.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                    ${Ia}
                    <span data-role="rs-ferr-text">${i(te)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${F?"":"disabled"}>
                ${me?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${z}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${ho}<span>如该账户已注册，验证码已发送至 ${i(N)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${me?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${me?"disabled":""}>
                <div class="au-field ${L.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(K)}" aria-invalid="${L.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${pe>0||me?"disabled":""}>
                      ${pe>0?`${pe} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${i(L.rs_code??"")}</p>
                </div>

                <div class="au-field ${L.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${ln("au-rs-pwd-info","设置新密码说明",ss)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${V?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(se)}" aria-invalid="${L.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${V?"隐藏密码":"显示密码"}">
                      ${V?ja:ka}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${i(L.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${te?"":"hidden"}>
                  ${Ia}
                  <span data-role="rs-ferr-text">${i(te)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${me?"disabled":""}>
              ${me?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function Z(S){return C?C==="reset"?R(S):C==="contact"?Ci():"":""}function ee(){const S=t.querySelector('[data-role="modal-host"]');if(!S)return;const z=S.childElementCount>0;if(ie(),X.close(!1),S.innerHTML=Z(z),!C)return;X.bind(S),ae=ji(S.querySelector(".au-account-dlg")),re=xi(S),S.querySelectorAll('[data-act="close-modal"]').forEach(P=>{P.addEventListener("click",()=>Ke())}),S.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",P=>{P.target===P.currentTarget&&Ke()});const le=S.querySelector("#au-rs_id"),F=S.querySelector('[data-role="reset-submit"]');le?.addEventListener("input",()=>{O=le.value,F&&(F.disabled=O.trim().length===0||me),(L.rs_id||te)&&(delete L.rs_id,te="",H(S,"rs_id"),xe(S))}),S.querySelector("#au-reset-form")?.addEventListener("submit",async P=>{if(P.preventDefault(),me)return;L={},te="";const J=Ft(le?.value??O);O=J;const be=yo(J);if(be){L.rs_id=be,H(S,"rs_id"),le?.focus({preventScroll:!0});return}const $e=++Re;me=!0,ee();try{const Pe=await e.sendVerificationCode({target:J,purpose:"reset"});if(M||C!=="reset"||$e!==Re)return;me=!1,N=Pe.maskedTarget||Ea(J),K="",se="",L={},te="",q=2,W(Pe.cooldownSeconds||60),ee(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Pe){if(M||C!=="reset"||$e!==Re)return;me=!1,te=Pe instanceof Error?Pe.message:"暂时无法发送验证码，请稍后再试。",ee(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),S.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{me||(Re+=1,Y(),q=1,K="",se="",L={},te="",ee(),t.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const w=S.querySelector("#au-rs_code"),j=S.querySelector("#au-rs_pwd");w?.addEventListener("input",()=>{K=w.value.replace(/\D/g,"").slice(0,6),w.value=K,(L.rs_code||te)&&(delete L.rs_code,te="",H(S,"rs_code"),xe(S))}),j?.addEventListener("input",()=>{se=j.value,(L.rs_pwd||te)&&(delete L.rs_pwd,te="",H(S,"rs_pwd"),xe(S))}),S.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",P=>{V=!V;const J=P.currentTarget;if(j){const be=j.selectionStart,$e=j.selectionEnd;j.type=V?"text":"password",j.focus({preventScroll:!0}),be!==null&&$e!==null&&j.setSelectionRange(be,$e)}J.setAttribute("aria-label",V?"隐藏密码":"显示密码"),J.innerHTML=V?ja:ka}),S.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(pe>0||me)return;const P=Ft(O),J=++Re,be=S.querySelector('[data-act="reset-resend"]');be&&(be.disabled=!0,be.textContent="发送中…"),te="",xe(S);try{const $e=await e.sendVerificationCode({target:P,purpose:"reset"});if(M||C!=="reset"||q!==2||J!==Re)return;N=$e.maskedTarget||Ea(P),W($e.cooldownSeconds||60),be&&(be.disabled=!0,be.textContent=`${pe} 秒后重发`),w?.focus({preventScroll:!0})}catch($e){if(M||C!=="reset"||q!==2||J!==Re)return;be&&(be.disabled=!1,be.textContent="重新获取"),te=$e instanceof Error?$e.message:"暂时无法发送验证码，请稍后再试。",xe(S)}}),S.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async P=>{if(P.preventDefault(),me)return;L={},te="",/^\d{6}$/.test(K.trim())||(L.rs_code="请输入 6 位验证码");const J=os(se);if(J&&(L.rs_pwd=J),H(S,"rs_code"),H(S,"rs_pwd"),xe(S),Object.keys(L).length>0){const $e=Object.keys(L)[0];S.querySelector(`#au-${$e}`)?.focus({preventScroll:!0});return}const be=Ft(O);me=!0,ee();try{if(await e.confirmPasswordReset({account:be,verificationCode:K.trim(),newPassword:se}),M)return;Ke(!1),l=be,d="",as(be)&&(p=be),g="",k={},o?Se("password",!1):(Ee(),ve()),ce("密码已重置，请使用新密码登录"),t.querySelector("#au-pwd")?.focus({preventScroll:!0})}catch($e){if(M||C!=="reset")return;me=!1,te=$e instanceof Error?$e.message:"验证码不正确或已过期，请检查后重试。",ee(),t.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function Ee(){X.close(!1);const S=`
      <span data-role="login-novcode-wrap" ${b?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,z=o?`
        <div class="au-field ${k.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(p)}" aria-invalid="${k.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${y>0?"disabled":""}>
              ${y>0?`${y} 秒后重发`:b?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${i(k.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${b?`验证码已发送至 ${i(b)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${k.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">电子邮箱或手机号码</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(l)}" aria-invalid="${k.id?"true":"false"}" />
          </div>
          <p class="au-err" id="au-id-err" aria-live="polite">${i(k.id??"")}</p>
        </div>
      `,le=o?`
        <div class="au-field ${k.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${S}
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
              ${s?ja:ka}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${i(k.pwd??"")}</p>
        </div>
      `,F=t.querySelector('[data-role="fields-host"]');F&&(F.innerHTML=`${z}${le}`,Xe(F))}function Se(S,z=!1){const le=S==="sms";o===le||A||(le&&!p.trim()&&as(l)?p=l.trim():!le&&!l.trim()&&p.trim()&&(l=p.trim()),o=le,k={},g="",t.querySelectorAll('[data-act="switch-mode"]').forEach(F=>{const w=F.dataset.mode===S;F.setAttribute("aria-selected",String(w)),F.tabIndex=w?0:-1,w&&z&&F.focus({preventScroll:!0})}),Ce(!0),Ee(),ve(),z||(o?b?t.querySelector("#au-scode")?.focus({preventScroll:!0}):p.trim()?t.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):t.querySelector("#au-sphone")?.focus({preventScroll:!0}):t.querySelector(l.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function Xe(S){X.bind(S);const z=S.querySelector("#au-id"),le=S.querySelector("#au-pwd"),F=S.querySelector("#au-sphone"),w=S.querySelector("#au-scode");z?.addEventListener("input",()=>{l=z.value,(k.id||g)&&(delete k.id,g="",Ze("id"),ve())}),le?.addEventListener("input",()=>{d=le.value,(k.pwd||g)&&(delete k.pwd,g="",Ze("pwd"),ve())}),F?.addEventListener("input",()=>{if(p=F.value,E+=1,b||y>0){b="",Te();const j=S.querySelector("#au-sphone-hint");j&&(j.textContent="");const P=S.querySelector('[data-role="login-novcode-wrap"]');P&&(P.hidden=!0),X.close(!1);const J=S.querySelector('[data-act="send-sms"]');J&&(J.disabled=!1,J.textContent="获取验证码")}(k.sphone||g)&&(delete k.sphone,g="",Ze("sphone"),ve())}),w?.addEventListener("input",()=>{u=w.value.replace(/\D/g,"").slice(0,6),w.value=u,(k.scode||g)&&(delete k.scode,g="",Ze("scode"),ve())}),S.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",j=>{s=!s;const P=j.currentTarget,J=S.querySelector("#au-pwd");if(J){const be=J.selectionStart,$e=J.selectionEnd;J.type=s?"text":"password",J.focus({preventScroll:!0}),be!==null&&$e!==null&&J.setSelectionRange(be,$e)}P.setAttribute("aria-label",s?"隐藏密码":"显示密码"),P.innerHTML=s?ja:ka}),S.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const j=Sa(p);if(j){k={...k,sphone:j},Ze("sphone"),S.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete k.sphone,Ze("sphone");const P=Ft(p),J=++E,be=S.querySelector('[data-act="send-sms"]');be&&(be.disabled=!0,be.textContent="发送中…");try{const $e=await e.sendVerificationCode({target:P,purpose:"login"});if(M||J!==E||Ft(p)!==P)return;b=$e.maskedTarget||Ea(P);const Pe=S.querySelector("#au-sphone-hint");Pe&&(Pe.textContent=`验证码已发送至 ${b}`);const at=S.querySelector('[data-role="login-novcode-wrap"]');at&&(at.hidden=!1),B($e.cooldownSeconds||60),be&&(be.disabled=!0,be.textContent=`${y} 秒后重发`),S.querySelector("#au-scode")?.focus({preventScroll:!0})}catch($e){if(M||J!==E||Ft(p)!==P)return;be&&(be.disabled=!1,be.textContent=b?"重新获取":"获取验证码"),g=$e instanceof Error?$e.message:"暂时无法发送验证码，请稍后再试。",ve()}}),S.querySelector('[data-act="open-reset"]')?.addEventListener("click",j=>{q=1,O=(o?p:l).trim(),N="",K="",se="",V=!1,me=!1,L={},te="",Y(),Be("reset",j.currentTarget)})}t.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Ii}</div>
            <h1 class="au-h1">登录</h1>
            ${v?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${ho}<span>${i(v)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <span class="au-mode-indicator" aria-hidden="true"></span>
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${Ia}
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
        ${Ei()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,t.querySelector('input[name="keep"]')?.addEventListener("change",S=>{m=S.currentTarget.checked}),t.querySelector('form[data-form="login"]')?.addEventListener("submit",async S=>{if(S.preventDefault(),!A){if(k={},g="",o){const z=Sa(p);z&&(k.sphone=z),/^\d{6}$/.test(u.trim())||(k.scode="请输入 6 位验证码"),Ze("sphone"),Ze("scode")}else l.trim()||(k.id="请输入电子邮箱或手机号码"),d||(k.pwd="请输入密码"),Ze("id"),Ze("pwd");if(ve(),Object.keys(k).length>0){const z=Object.keys(k)[0];t.querySelector(`#au-${z}`)?.focus({preventScroll:!0});return}A=!0,De();try{const z=await e.login({method:o?"sms":"password",account:Ft(o?p:l),...o?{smsCode:u.trim()}:{password:d},rememberMe:m});if(M)return;G(),a(z)}catch(z){if(M)return;A=!1,g=z instanceof Error?z.message:o?"验证码不正确或已过期":"账户或密码不正确",De(),ve()}}}),t.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{n?.onOpenRegister?(G(),n.onOpenRegister()):window.location.hash="#register"}),t.querySelectorAll('[data-act="switch-mode"]').forEach(S=>{S.addEventListener("click",()=>{const z=S.dataset.mode;z&&Se(z,!1)}),S.addEventListener("keydown",z=>{const le=o?"sms":"password",F=fa.indexOf(le);z.key==="ArrowRight"?(z.preventDefault(),Se(fa[(F+1)%fa.length],!0)):z.key==="ArrowLeft"?(z.preventDefault(),Se(fa[(F-1+fa.length)%fa.length],!0)):z.key==="Home"?(z.preventDefault(),Se(fa[0],!0)):z.key==="End"&&(z.preventDefault(),Se(fa[fa.length-1],!0))})}),t.querySelector('[data-act="open-contact"]')?.addEventListener("click",S=>{Be("contact",S.currentTarget)}),Ee(),Ce(!1),x=ki(t),l.trim()&&t.querySelector("#au-pwd")?.focus({preventScroll:!0}),document.fonts?.ready.then(()=>{M||Ce(!1)})}const va=["join","apply"],Pa=1e3,sn=50,vo=60,mi=110,Rn=new WeakMap;function fi(t){Rn.get(t)?.()}function Vr(t,e,a){Rn.get(t)?.(),t.classList.add("bare-login");let n=!1,o=a.initialMode??"join",s=null,l=null,d=null,p=null,u=null,m=a.initialJoinReceipt??null,v=a.initialApplyReceipt??null,k="",g=!1,A=null;const b=(a.inviteToken??"").trim(),y=!!(a.isInviteRoute||b),c=a.currentSession??null;let E=!!(y&&b),C=null,q="",O="",N="",K="",se="",V=0,me=null,L=0,te="",pe=!1,Fe=!1,Re=Fs(a.prefillCode??""),Le="",ae=!1,re=0,x="",M="",X="",ue="",Ce="",Me=!1,Te=!1,Y="",ie=0,G=null,B=0,W="",ce="",ve="",Ze="",H="",xe="",De="",Be="",Ke="",R=!1,Z="",ee=0,Ee=null,Se=0,Xe=null,S={},z="",le=!1;const F=Si();function w(T){if(T.key==="Escape"){if(F.isOpen()){T.preventDefault(),F.close(!0);return}s&&(T.preventDefault(),aa())}}function j(T){const oe=t.querySelector('[data-role="reg-seg"]'),we=oe?.querySelector(".au-mode-indicator"),je=oe?.querySelector('.au-mode-tab[aria-selected="true"]');!we||!je||(we.style.transition=T?"":"none",we.style.transform=`translateX(${je.offsetLeft}px)`,we.style.width=`${je.offsetWidth}px`,T||(we.offsetWidth,we.style.transition=""))}function P(){j(!1)}function J(){ie=0,G!==null&&(window.clearInterval(G),G=null)}function be(){ee=0,Ee!==null&&(window.clearInterval(Ee),Ee=null)}function $e(){V=0,me!==null&&(window.clearInterval(me),me=null)}function Pe(){p?.(),p=null,u?.(),u=null}function at(){n=!0,A?.(),A=null,Pe(),F.destroy(),J(),be(),$e(),Xe!==null&&(window.clearTimeout(Xe),Xe=null),document.removeEventListener("keydown",w),window.removeEventListener("resize",P),t.classList.remove("bare-login"),Rn.get(t)===at&&Rn.delete(t)}document.addEventListener("keydown",w),window.addEventListener("resize",P),Rn.set(t,at);function ft(T){J(),ie=T,G=window.setInterval(()=>{ie-=1,ie<=0&&J();const oe=t.querySelector('[data-act="jn-send-code"]');oe&&(oe.disabled=ie>0,oe.textContent=ie>0?`${ie} 秒后重发`:Y?"重新获取":"获取验证码")},1e3)}function _e(T){be(),ee=T,Ee=window.setInterval(()=>{ee-=1,ee<=0&&be();const oe=t.querySelector('[data-act="ap-send-code"]');oe&&(oe.disabled=ee>0,oe.textContent=ee>0?`${ee} 秒后重发`:Z?"重新获取":"获取验证码")},1e3)}function dt(){const T=t.querySelector("#au-reg-ferr");if(T)if(z){T.hidden=!1;const oe=T.querySelector('[data-role="ferr-text"]');oe&&(oe.textContent=z)}else T.hidden=!0}function ke(T){const oe=t.querySelector(`.au-field[data-f="${T}"]`),we=t.querySelector(`#au-${T}`),je=t.querySelector(`#au-${T}-err`),Oe=S[T]??"";oe?.classList.toggle("bad",!!Oe),we?.setAttribute("aria-invalid",Oe?"true":"false"),je&&(je.textContent=Oe)}function ut(T,oe){const we=t.querySelector("form[data-reg-form] fieldset"),je=t.querySelector('form[data-reg-form] button[type="submit"]');we&&(we.disabled=le),je&&(je.disabled=le,je.innerHTML=le?`<span class="au-spinner" aria-hidden="true"></span><span>${i(T)}</span>`:`<span>${i(oe)}</span>`)}function Ut(T,oe){F.close(!1),l=oe??(document.activeElement instanceof HTMLElement?document.activeElement:null),s=T,Rt(),t.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function aa(){if(!s)return;s=null,d=null,Pe(),Rt();const T=l;l=null,T&&document.contains(T)&&T.focus({preventScroll:!0})}function Yt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${an?`<a class="au-consent-link" href="${i(an)}" target="_blank" rel="noopener noreferrer">隐私政策</a>和<a class="au-consent-link" href="${i(an)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:"《隐私政策》和《使用条款》"}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Ga(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Eo}</button>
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
    `}function Rt(){const T=t.querySelector('[data-role="modal-host"]');if(T){if(Pe(),!s){T.innerHTML="";return}T.innerHTML=s==="contact"?Ci():s==="withdraw_confirm"?Ga():Yt(),p=ji(T.querySelector(".au-account-dlg")),u=xi(T),T.querySelectorAll('[data-act="close-modal"]').forEach(oe=>{oe.addEventListener("click",()=>aa())}),T.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",oe=>{oe.target===oe.currentTarget&&aa()}),T.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const oe=d;d=null,s=null,Pe(),Rt(),oe?.()}),T.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!m||!e.withdrawJoinApplication||g)){s=null,Pe(),Rt(),g=!0,z="",_t();try{if(await e.withdrawJoinApplication(m.requestId,m.withdrawToken),n)return;g=!1,m=null,ue="",Y="",B+=1,J(),k="申请已撤回，修改信息并重新验证后即可再次提交。",_t()}catch(oe){if(n)return;g=!1,z=oe instanceof Error?oe.message:"暂时无法撤回申请，请稍后再试。",_t()}}})}}function bt(T,oe,we,je){return`
      <div class="au-field au-consent-field ${S[je]?"bad":""}" data-f="${je}">
        <div class="au-check au-consent-row">
          <input id="${T}" type="checkbox" name="${oe}" ${we?"checked":""} aria-invalid="${S[je]?"true":"false"}" />
          <span class="au-consent-text">
            <label class="au-consent-label" for="${T}">我已阅读并同意 PACOM </label>${an?`<a class="au-consent-link" href="${i(an)}" target="_blank" rel="noopener noreferrer">隐私政策</a><label class="au-consent-label" for="${T}">和</label><a class="au-consent-link" href="${i(an)}" target="_blank" rel="noopener noreferrer">使用条款</a>`:`<label class="au-consent-label" for="${T}">《隐私政策》和《使用条款》</label>`}
          </span>
        </div>
        <p class="au-err" id="au-${je}-err" aria-live="polite">${i(S[je]??"")}</p>
      </div>
    `}async function Lt(T){const oe=T.replace(/\D/g,"");if(oe.length!==9){Le="",ae=!1,He();return}const we=++re;ae=!0,Le="",He();try{const je=await e.resolveInviteCode(oe);if(n||we!==re)return;ae=!1,je.valid&&je.organizationName?(Le=je.organizationName,delete S.jn_code):(Le="",S.jn_code=je.message??"邀请码不正确或已失效，请向机构管理员确认。"),ke("jn_code"),He()}catch(je){if(n||we!==re)return;ae=!1,Le="",S.jn_code=je instanceof Error?je.message:"暂时无法核验邀请码，请稍后再试。",ke("jn_code"),He()}}function He(){const T=t.querySelector('[data-role="jn-code-match"]'),oe=t.querySelector('[data-role="jn-nocode-wrap"]');T&&(Le?(T.hidden=!1,T.innerHTML=`${_s}<span>目标机构：${i(Le)}</span>`):(T.hidden=!0,T.innerHTML="")),oe&&(oe.hidden=!!Le)}function st(){const T=`
      <span data-role="jn-nocode-wrap" ${Le?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,oe=`
      <span data-role="jn-novcode-wrap" ${Y?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${k?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${ho}<span>${i(k)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${le?"disabled":""}>
          <div class="au-field ${S.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${T}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Re)}" aria-invalid="${S.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Le?"":"hidden"}>
              ${Le?`${_s}<span>目标机构：${i(Le)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${i(S.jn_code??"")}</p>
          </div>

          <div class="au-field ${S.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${i(x)}" aria-invalid="${S.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${i(S.jn_name??"")}</p>
          </div>

          <div class="au-field ${S.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${i(M)}" aria-invalid="${S.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${i(S.jn_dept??"")}</p>
          </div>

          <div class="au-field ${S.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(X)}" aria-invalid="${S.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ie>0?"disabled":""}>
                ${ie>0?`${ie} 秒后重发`:Y?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${i(S.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${Y?`验证码已发送至 ${i(Y)}`:""}</p>
          </div>

          <div class="au-field ${S.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${oe}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(ue)}" aria-invalid="${S.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${i(S.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${S.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${ln("au-jn-pwd-info","设置密码说明",ss)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Me?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Ce)}" aria-invalid="${S.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Me?"隐藏密码":"显示密码"}">
                ${Me?ja:ka}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${i(S.jn_pwd??"")}</p>
          </div>

          ${bt("au-jn_consent","jn_consent",Te,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${z?"":"hidden"}>
            ${Ia}
            <span data-role="ferr-text">${i(z)}</span>
          </div>

          <button type="submit" class="au-primary" ${le?"disabled":""}>
            ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Tt(){const T=qs(ce),oe=ua(Ke),we=oe>=Pa*.8?`${oe} / ${Pa}`:"",je=`
      <span data-role="ap-novcode-wrap" ${Z?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${le?"disabled":""}>
          <div class="au-field ${S.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${ln("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${i(W)}" aria-invalid="${S.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${i(S.ap_org??"")}</p>
          </div>

          <div class="au-field ${S.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${ce?"":"is-placeholder"}" aria-label="省份" aria-invalid="${S.ap_region?"true":"false"}">
                  <option value="" ${ce?"":"selected"}>省份</option>
                  ${Sl.map(([Oe])=>`<option value="${i(Oe)}" ${ce===Oe?"selected":""}>${i(Oe)}</option>`).join("")}
                </select>
                ${Ms}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ve?"":"is-placeholder"}" aria-label="城市" ${ce?"":"disabled"} aria-invalid="${S.ap_region?"true":"false"}">
                  <option value="" ${ve?"":"selected"}>城市</option>
                  ${T.map(Oe=>`<option value="${i(Oe)}" ${ve===Oe?"selected":""}>${i(Oe)}</option>`).join("")}
                </select>
                ${Ms}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${i(S.ap_region??"")}</p>
          </div>

          <div class="au-field ${S.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${i(Ze)}" aria-invalid="${S.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${i(S.ap_name??"")}</p>
          </div>

          <div class="au-field ${S.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${i(H)}" aria-invalid="${S.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${i(S.ap_dept??"")}</p>
          </div>

          <div class="au-field ${S.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${ln("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(xe)}" aria-invalid="${S.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${i(S.ap_email??"")}</p>
          </div>

          <div class="au-field ${S.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(De)}" aria-invalid="${S.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${ee>0?"disabled":""}>
                ${ee>0?`${ee} 秒后重发`:Z?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${i(S.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Z?`验证码已发送至 ${i(Z)}`:""}</p>
          </div>

          <div class="au-field ${S.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${je}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(Be)}" aria-invalid="${S.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${i(S.ap_sms??"")}</p>
          </div>

          <div class="au-field ${S.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${S.ap_overview?"true":"false"}">${i(Ke)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${i(S.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${we?"":"hidden"}>${i(we)}</p>
          </div>

          ${bt("au-ap_consent","ap_consent",R,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${z?"":"hidden"}>
            ${Ia}
            <span data-role="ferr-text">${i(z)}</span>
          </div>

          <button type="submit" class="au-primary" ${le?"disabled":""}>
            ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Pt(){const T=yo(X);if(T){S.jn_account=T,ke("jn_account"),t.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete S.jn_account,ke("jn_account");const oe=Ft(X),we=++B,je=t.querySelector('[data-act="jn-send-code"]');je&&(je.disabled=!0,je.textContent="发送中…");try{const Oe=await e.sendVerificationCode({target:oe,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||we!==B||Ft(X)!==oe)return;Y=Oe.maskedTarget||Ea(oe);const vt=t.querySelector("#au-jn_account-hint");vt&&(vt.textContent=`验证码已发送至 ${Y}`);const ht=t.querySelector('[data-role="jn-novcode-wrap"]');ht&&(ht.hidden=!1),ft(Oe.cooldownSeconds||60),je&&(je.disabled=!0,je.textContent=`${ie} 秒后重发`),t.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(Oe){if(n||we!==B||Ft(X)!==oe)return;je&&(je.disabled=!1,je.textContent=Y?"重新获取":"获取验证码"),z=Oe instanceof Error?Oe.message:"暂时无法发送验证码，请稍后再试。",dt()}}async function jt(){const T=Sa(De);if(T){S.ap_phone=T,ke("ap_phone"),t.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete S.ap_phone,ke("ap_phone");const oe=Ft(De),we=++Se,je=t.querySelector('[data-act="ap-send-code"]');je&&(je.disabled=!0,je.textContent="发送中…");try{const Oe=await e.sendVerificationCode({target:oe,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||we!==Se||Ft(De)!==oe)return;Z=Oe.maskedTarget||Ea(oe);const vt=t.querySelector("#au-ap_phone-hint");vt&&(vt.textContent=`验证码已发送至 ${Z}`);const ht=t.querySelector('[data-role="ap-novcode-wrap"]');ht&&(ht.hidden=!1),_e(Oe.cooldownSeconds||60),je&&(je.disabled=!0,je.textContent=`${ee} 秒后重发`),t.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(Oe){if(n||we!==Se||Ft(De)!==oe)return;je&&(je.disabled=!1,je.textContent=Z?"重新获取":"获取验证码"),z=Oe instanceof Error?Oe.message:"暂时无法发送验证码，请稍后再试。",dt()}}function Vt(T){F.bind(T);const oe=T.querySelector("#au-jn_code"),we=T.querySelector("#au-jn_name"),je=T.querySelector("#au-jn_dept"),Oe=T.querySelector("#au-jn_account"),vt=T.querySelector("#au-jn_vcode"),ht=T.querySelector("#au-jn_pwd"),mt=T.querySelector("#au-jn_consent");oe?.addEventListener("input",()=>{Re=Fs(oe.value),oe.value=Re,(S.jn_code||z)&&(delete S.jn_code,z="",ke("jn_code"),dt()),Lt(Re)}),we?.addEventListener("input",()=>{x=we.value,(S.jn_name||z)&&(delete S.jn_name,z="",ke("jn_name"),dt())}),je?.addEventListener("input",()=>{M=je.value,S.jn_dept&&(delete S.jn_dept,ke("jn_dept"))}),Oe?.addEventListener("input",()=>{if(X=Oe.value,B+=1,Y||ie>0){Y="",J();const Ge=T.querySelector("#au-jn_account-hint");Ge&&(Ge.textContent="");const Ne=T.querySelector('[data-role="jn-novcode-wrap"]');Ne&&(Ne.hidden=!0),F.close(!1);const Ue=T.querySelector('[data-act="jn-send-code"]');Ue&&(Ue.disabled=!1,Ue.textContent="获取验证码")}(S.jn_account||z)&&(delete S.jn_account,z="",ke("jn_account"),dt())}),vt?.addEventListener("input",()=>{ue=vt.value.replace(/\D/g,"").slice(0,6),vt.value=ue,(S.jn_vcode||z)&&(delete S.jn_vcode,z="",ke("jn_vcode"),dt())}),ht?.addEventListener("input",()=>{Ce=ht.value,(S.jn_pwd||z)&&(delete S.jn_pwd,z="",ke("jn_pwd"),dt())}),mt?.addEventListener("change",()=>{Te=mt.checked,Te&&S.jn_consent&&(delete S.jn_consent,ke("jn_consent"))}),T.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",Ge=>{Me=!Me;const Ne=Ge.currentTarget;if(ht){const Ue=ht.selectionStart,ot=ht.selectionEnd;ht.type=Me?"text":"password",ht.focus({preventScroll:!0}),Ue!==null&&ot!==null&&ht.setSelectionRange(Ue,ot)}Ne.setAttribute("aria-label",Me?"隐藏密码":"显示密码"),Ne.innerHTML=Me?ja:ka}),T.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",Ge=>{const Ne=yo(X);if(Ne){S.jn_account=Ne,ke("jn_account"),Oe?.focus({preventScroll:!0});return}if(!Te){d=()=>{Te=!0,mt&&(mt.checked=!0),delete S.jn_consent,ke("jn_consent"),Pt()},Ut("consent_ask",Ge.currentTarget);return}Pt()}),T.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async Ge=>{if(Ge.preventDefault(),le)return;S={},z="",k&&(k="",T.querySelector('[data-role="jn-form-notice"]')?.remove());const Ne=Re.replace(/\D/g,"");if(Ne.length!==9)S.jn_code="请输入 9 位机构邀请码";else if(!Le){const Ye=++re;ae=!0;try{const rt=await e.resolveInviteCode(Ne);if(n||Ye!==re)return;ae=!1,rt.valid&&rt.organizationName?(Le=rt.organizationName,He()):S.jn_code=rt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(rt){if(n||Ye!==re)return;ae=!1,S.jn_code=rt instanceof Error?rt.message:"暂时无法核验邀请码，请稍后再试。"}}x.trim()?ua(x.trim())>sn&&(S.jn_name=`姓名不超过 ${sn} 个字`):S.jn_name="请输入姓名",ua(M.trim())>vo&&(S.jn_dept=`部门 / 职务不超过 ${vo} 个字`);const Ue=yo(X);Ue&&(S.jn_account=Ue),/^\d{6}$/.test(ue.trim())||(S.jn_vcode="请输入 6 位验证码");const ot=os(Ce);ot&&(S.jn_pwd=ot),Te||(S.jn_consent="请阅读并同意隐私政策和使用条款");for(const Ye of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])ke(Ye);if(dt(),Object.keys(S).length>0){const Ye=Object.keys(S)[0];T.querySelector(`#au-${Ye}`)?.focus({preventScroll:!0});return}le=!0,ut("正在提交…","注册并申请加入");try{if(m=await e.registerAndJoin({inviteCode:Ne,displayName:x.trim(),departmentTitle:M.trim()||void 0,account:Ft(X),verificationCode:ue.trim(),password:Ce,consentAcceptedAt:new Date().toISOString()}),n)return;le=!1,_t()}catch(Ye){if(n)return;le=!1,z=Ye instanceof Error?Ye.message:"暂时无法提交申请，请稍后再试。",ut("正在提交…","注册并申请加入"),dt()}})}function ra(T){F.bind(T),wi(T);const oe=T.querySelector("#au-ap_org"),we=T.querySelector("#au-ap_prov"),je=T.querySelector("#au-ap_city"),Oe=T.querySelector("#au-ap_name"),vt=T.querySelector("#au-ap_dept"),ht=T.querySelector("#au-ap_email"),mt=T.querySelector("#au-ap_phone"),Ge=T.querySelector("#au-ap_sms"),Ne=T.querySelector("#au-ap_overview"),Ue=T.querySelector("#au-ap_overview-count"),ot=T.querySelector("#au-ap_consent");oe?.addEventListener("input",()=>{W=oe.value,(S.ap_org||z)&&(delete S.ap_org,z="",ke("ap_org"),dt())}),we?.addEventListener("change",()=>{ce=we.value,we.classList.toggle("is-placeholder",!ce);const Ye=qs(ce);ve=Ye.length===1?Ye[0]:"",je&&(je.disabled=!ce,je.innerHTML=`<option value="" ${ve?"":"selected"}>城市</option>`+Ye.map(rt=>`<option value="${i(rt)}" ${ve===rt?"selected":""}>${i(rt)}</option>`).join(""),je.classList.toggle("is-placeholder",!ve)),ce&&ve&&S.ap_region&&(delete S.ap_region,ke("ap_region"))}),je?.addEventListener("change",()=>{ve=je.value,je.classList.toggle("is-placeholder",!ve),ce&&ve&&S.ap_region&&(delete S.ap_region,ke("ap_region"))}),Oe?.addEventListener("input",()=>{Ze=Oe.value,(S.ap_name||z)&&(delete S.ap_name,z="",ke("ap_name"),dt())}),vt?.addEventListener("input",()=>{H=vt.value,S.ap_dept&&(delete S.ap_dept,ke("ap_dept"))}),ht?.addEventListener("input",()=>{xe=ht.value,(S.ap_email||z)&&(delete S.ap_email,z="",ke("ap_email"),dt())}),mt?.addEventListener("input",()=>{if(De=mt.value,Se+=1,Z||ee>0){Z="",be();const Ye=T.querySelector("#au-ap_phone-hint");Ye&&(Ye.textContent="");const rt=T.querySelector('[data-role="ap-novcode-wrap"]');rt&&(rt.hidden=!0),F.close(!1);const Je=T.querySelector('[data-act="ap-send-code"]');Je&&(Je.disabled=!1,Je.textContent="获取验证码")}(S.ap_phone||z)&&(delete S.ap_phone,z="",ke("ap_phone"),dt())}),Ge?.addEventListener("input",()=>{Be=Ge.value.replace(/\D/g,"").slice(0,6),Ge.value=Be,(S.ap_sms||z)&&(delete S.ap_sms,z="",ke("ap_sms"),dt())}),Ne?.addEventListener("input",()=>{Ke=Ne.value;const Ye=ua(Ke);Ue&&(Ye>=Pa*.8?(Ue.textContent=`${Ye} / ${Pa}`,Ue.hidden=!1):Ue.hidden=!0),S.ap_overview&&Ye<=Pa&&(delete S.ap_overview,ke("ap_overview"))}),ot?.addEventListener("change",()=>{R=ot.checked,R&&S.ap_consent&&(delete S.ap_consent,ke("ap_consent"))}),T.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Ye=>{const rt=Sa(De);if(rt){S.ap_phone=rt,ke("ap_phone"),mt?.focus({preventScroll:!0});return}if(!R){d=()=>{R=!0,ot&&(ot.checked=!0),delete S.ap_consent,ke("ap_consent"),jt()},Ut("consent_ask",Ye.currentTarget);return}jt()}),T.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Ye=>{if(Ye.preventDefault(),le)return;S={},z="",W.trim()?ua(W.trim())>mi&&(S.ap_org=`机构名称不超过 ${mi} 个字`):S.ap_org="请输入机构名称",(!ce||!ve)&&(S.ap_region="请选择所在地区"),Ze.trim()?ua(Ze.trim())>sn&&(S.ap_name=`姓名不超过 ${sn} 个字`):S.ap_name="请输入姓名",ua(H.trim())>vo&&(S.ap_dept=`部门 / 职务不超过 ${vo} 个字`),oo(xe)||(S.ap_email="请输入有效的电子邮箱");const rt=Sa(De);rt&&(S.ap_phone=rt),/^\d{6}$/.test(Be.trim())||(S.ap_sms="请输入 6 位短信验证码"),ua(Ke)>Pa&&(S.ap_overview=`项目概况不超过 ${Pa} 个字`),R||(S.ap_consent="请阅读并同意隐私政策和使用条款");for(const Je of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])ke(Je);if(dt(),Object.keys(S).length>0){const Je=Object.keys(S)[0],Aa=Je==="ap_region"?ce?"au-ap_city":"au-ap_prov":`au-${Je}`;T.querySelector(`#${Aa}`)?.focus({preventScroll:!0});return}le=!0,ut("正在提交…","提交开通申请");try{if(v=await e.submitOrgApplication({organizationName:W.trim(),province:ce,city:ve,contactName:Ze.trim(),departmentTitle:H.trim()||void 0,email:Ft(xe),phone:Ft(De),smsCode:Be.trim(),projectOverview:Ke.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;le=!1,_t()}catch(Je){if(n)return;le=!1,z=Je instanceof Error?Je.message:"暂时无法提交开通申请，请稍后再试。",ut("正在提交…","提交开通申请"),dt()}})}function na(){F.close(!1);const T=t.querySelector('[data-role="reg-body-host"]');T&&(o==="join"?(T.innerHTML=st(),Vt(T)):(T.innerHTML=Tt(),ra(T)))}function Jt(T,oe=!1){o===T||le||(o=T,S={},z="",k="",t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(we=>{const je=we.dataset.tab===T;we.setAttribute("aria-selected",String(je)),we.tabIndex=je?0:-1,je&&oe&&we.focus({preventScroll:!0})}),j(!0),na(),t.querySelector(".au-left")?.scrollTo({top:0}))}function Un(){if(v)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计 1–2 个工作日完成审核，审核通过后将发送开通链接至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${i(v.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${i(v.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Vo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${i(v.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${i(v.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const T=m;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${i(T.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${i(T.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${i(T.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Vo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(T.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${i(T.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${z?"":"hidden"}>
          ${Ia}
          <span data-role="ferr-text">${i(z)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${e.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${g?"disabled":""}>${g?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function bn(T){$e(),V=T,me=window.setInterval(()=>{V-=1,V<=0&&$e();const oe=t.querySelector('[data-act="iv-send-sec"]');oe&&(oe.disabled=V>0,oe.textContent=V>0?`${V} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function da(T){return T.requiredSecondaryChannel!==void 0?T.requiredSecondaryChannel:rn(T.kind,T.role,T.targetChannel)}function Fa(T){return Ft(T).toLowerCase().replace(/[\s\-()]/g,"")}function hn(T,oe){if(!T)return!1;const we=Fa(oe.targetValue);if(!we)return!1;const je=oe.targetChannel==="email"?T.email:T.phone;return!!je&&Fa(je)===we}async function yn(T){const oe=T==="phone"?Sa(N):oo(N)?"":"请输入有效的电子邮箱";if(oe){S.iv_sec=oe,ke("iv_sec"),t.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete S.iv_sec,ke("iv_sec");const we=Ft(N),je=++L,Oe=t.querySelector('[data-act="iv-send-sec"]');Oe&&(Oe.disabled=!0,Oe.textContent="发送中…");try{const vt=await e.sendVerificationCode({target:we,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||je!==L||Ft(N)!==we)return;se=vt.maskedTarget||Ea(we);const ht=t.querySelector("#au-iv_sec-hint");ht&&(ht.textContent=`验证码已发送至 ${se}`);const mt=t.querySelector('[data-role="iv-novcode-wrap"]');mt&&(mt.hidden=!1),bn(vt.cooldownSeconds||60),Oe&&(Oe.disabled=!0,Oe.textContent=`${V} 秒后重发`),t.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(vt){if(n||je!==L||Ft(N)!==we)return;Oe&&(Oe.disabled=!1,Oe.textContent=se?"重新获取":"获取验证码"),z=vt instanceof Error?vt.message:"暂时无法发送验证码，请稍后再试。",dt()}}function wn(){if(E)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(C&&C.status==="accepted"){const Ue=C.kind==="owner",ot=Ue?"机构已完成开通":"邀请已被接受",Ye=c?`该${Ue?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${i(C.organizationName)}</b>。`:`该${Ue?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${i(C.organizationName)}</b>。`;return{title:`${ot} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${ot}</h1>
          <p class="au-lead">${Ye}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"进入工作区":"前往登录"}</span></button>
        `}}if(q||!C||C.status!=="pending"){const Ue=C?.kind==="owner",ot=C?.organizationName?i(C.organizationName):"",Ye=C?.inviterName?i(C.inviterName):"机构管理员";let rt="邀请链接已失效",Je="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return q?Je=i(q):C?.status==="expired"?(rt=Ue?"开通链接已过期":"邀请链接已过期",Je=Ue?`开通${ot?`<b>${ot}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${ot?`<b>${ot}</b>的`:""}邀请链接已过期，请联系${Ye}重新发送。`):C?.status==="revoked"&&(rt=Ue?"开通链接已撤销":"邀请已撤销",Je=Ue?`开通${ot?`<b>${ot}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${ot?`<b>${ot}</b>的`:""}邀请已被撤销，如需加入请联系${Ye}重新发送。`),{title:`${rt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${rt}</h1>
          <p class="au-lead">${Je}</p>
          <button type="button" class="au-secondary" data-act="${c?"iv-back-ws":"back-login"}"><span>${c?"返回工作区":"返回登录"}</span></button>
        `}}const T=C,oe=T.kind==="owner",we=oe?"开通机构":"加入机构",je=T.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",Oe=T.targetChannel==="phone"?As(T.targetValue):T.targetValue;if(c){if(hn(c,T)){const rt=oe?`<b>${i(T.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${i(T.expiresAt)}</span>`:`${i(T.inviterName||"机构管理员")}邀请你以${i(T.roleLabel||"成员")}身份加入<b>${i(T.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${i(T.expiresAt)}</span>`;return{title:`${we} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${we}</h1>
            <p class="au-lead">${rt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(T.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${i(T.roleLabel||(oe?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${i(c.displayName)} ｜ ${i(Oe)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${z?"":"hidden"}>
              ${Ia}
              <span data-role="ferr-text">${i(z)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${le?"disabled":""}>
              ${le?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${oe?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Ue=Ea(T.targetValue),ot=c.email||(c.phone?As(c.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${oe?`该开通链接面向 <b>${i(Ue)}</b> 开通${i(T.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${i(Ue)}</b> 加入${i(T.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${i(c.displayName)}${ot?` ｜ ${i(ot)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${i(Ue)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(T.accountExists){const Ue=oe?`<b>${i(T.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${i(T.expiresAt)}</span>`:`${i(T.inviterName||"机构管理员")}邀请你以${i(T.roleLabel||"成员")}身份加入<b>${i(T.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${i(T.expiresAt)}</span>`;return{title:`${we} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${we}</h1>
          <p class="au-lead">${Ue}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${i(T.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${i(T.roleLabel||(oe?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${i(Oe)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${oe?"登录并开通":"登录并加入"}</span></button>
        `}}const vt=oe?`<b>${i(T.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${i(T.expiresAt)}</span>`:`${i(T.inviterName||"机构管理员")}邀请你以${i(T.roleLabel||"成员")}身份加入<b>${i(T.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${i(T.expiresAt)}</span>`,ht=oe?"完成开通":"注册并加入",mt=da(T),Ge=oe?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Ls}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${T.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${i(Oe)}</span>
            </div>
            ${T.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${T.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${i(T.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${je}</span>
            <span class="au-lab-status">${Ls}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${i(Oe)}</span>
          </div>
        </div>`,Ne=mt?(()=>{const Ue=mt==="phone",ot=Ue?"手机号码":"电子邮箱",Ye=Ue?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",rt=Ue?"短信验证码":"邮件验证码",Je=Ue?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${S.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${ot}</label>
                  ${ln("au-iv-sec-info",`${ot}说明`,[Ye])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Ue?"tel":"email"}" inputmode="${Ue?"tel":"email"}" autocomplete="${Ue?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(N)}" aria-invalid="${S.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${V>0?"disabled":""}>
                  ${V>0?`${V} 秒后重发`:se?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${i(S.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${i(se)}`:""}</p>
            </div>

            <div class="au-field ${S.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${rt}</label>
                <span data-role="iv-novcode-wrap" ${se?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${Je}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(K)}" aria-invalid="${S.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${i(S.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${we} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${we}</h1>
        <p class="au-lead">${vt}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${le?"disabled":""}>
            ${Ge}

            <div class="au-field ${S.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${i(O)}" aria-invalid="${S.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${i(S.iv_name??"")}</p>
            </div>

            ${Ne}

            <div class="au-field ${S.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${ln("au-iv-pwd-info","设置密码说明",ss)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${pe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${i(te)}" aria-invalid="${S.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${pe?"隐藏密码":"显示密码"}">
                  ${pe?ja:ka}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${i(S.iv_pwd??"")}</p>
            </div>

            ${bt("au-iv_consent","iv_consent",Fe,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${z?"":"hidden"}>
              ${Ia}
              <span data-role="ferr-text">${i(z)}</span>
            </div>

            <button type="submit" class="au-primary" ${le?"disabled":""}>
              ${le?`<span class="au-spinner" aria-hidden="true"></span><span>${oe?"正在开通…":"正在提交…"}</span>`:`<span>${ht}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Ka(){F.bind(t),t.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{at(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),t.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!C)return;const Ne=`#invite?token=${encodeURIComponent(C.token)}`,Ue=C.kind==="owner"?`登录后即可开通${C.organizationName}`:`登录后即可加入${C.organizationName}`;at(),a.onGoLoginForInvite?a.onGoLoginForInvite(C.targetValue,Ue,Ne):a.onBackToLogin()}),t.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!C)return;const Ne=`#invite?token=${encodeURIComponent(C.token)}`,ot=`请使用 ${Ea(C.targetValue)} 登录以${C.kind==="owner"?"开通机构":"接受邀请"}`;at(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(Ne,ot):a.onBackToLogin()}),t.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(le||!C)){le=!0,z="",_t();try{const Ne=await e.acceptInvitation({token:C.token});if(n)return;at(),a.onAuthenticated(Ne)}catch(Ne){if(n)return;le=!1,z=Ne instanceof Error?Ne.message:"暂时无法确认加入，请稍后再试。",_t()}}});const T=t.querySelector('form[data-reg-form="invite"]');if(!T||!C)return;const oe=t.querySelector("#au-iv_name"),we=t.querySelector("#au-iv_sec"),je=t.querySelector("#au-iv_seccode"),Oe=t.querySelector("#au-iv_pwd"),vt=t.querySelector("#au-iv_consent"),ht=C.kind==="owner",mt=ht?"完成开通":"注册并加入",Ge=da(C);oe?.addEventListener("input",()=>{O=oe.value,(S.iv_name||z)&&(delete S.iv_name,z="",ke("iv_name"),dt())}),we?.addEventListener("input",()=>{if(N=we.value,L+=1,se||V>0){se="",$e();const Ne=t.querySelector("#au-iv_sec-hint");Ne&&(Ne.textContent="");const Ue=t.querySelector('[data-role="iv-novcode-wrap"]');Ue&&(Ue.hidden=!0),F.close(!1);const ot=t.querySelector('[data-act="iv-send-sec"]');ot&&(ot.disabled=!1,ot.textContent="获取验证码")}(S.iv_sec||z)&&(delete S.iv_sec,z="",ke("iv_sec"),dt())}),je?.addEventListener("input",()=>{K=je.value.replace(/\D/g,"").slice(0,6),je.value=K,(S.iv_seccode||z)&&(delete S.iv_seccode,z="",ke("iv_seccode"),dt())}),Oe?.addEventListener("input",()=>{te=Oe.value,(S.iv_pwd||z)&&(delete S.iv_pwd,z="",ke("iv_pwd"),dt())}),vt?.addEventListener("change",()=>{Fe=vt.checked,Fe&&S.iv_consent&&(delete S.iv_consent,ke("iv_consent"))}),t.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",Ne=>{if(!Ge)return;const Ue=Ge==="phone"?Sa(N):oo(N)?"":"请输入有效的电子邮箱";if(Ue){S.iv_sec=Ue,ke("iv_sec"),we?.focus({preventScroll:!0});return}if(!Fe){d=()=>{Fe=!0,vt&&(vt.checked=!0),delete S.iv_consent,ke("iv_consent"),yn(Ge)},Ut("consent_ask",Ne.currentTarget);return}yn(Ge)}),t.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",Ne=>{pe=!pe;const Ue=Ne.currentTarget;if(Oe){const ot=Oe.selectionStart,Ye=Oe.selectionEnd;Oe.type=pe?"text":"password",Oe.focus({preventScroll:!0}),ot!==null&&Ye!==null&&Oe.setSelectionRange(ot,Ye)}Ue.setAttribute("aria-label",pe?"隐藏密码":"显示密码"),Ue.innerHTML=pe?ja:ka}),T.addEventListener("submit",async Ne=>{if(Ne.preventDefault(),le||!C)return;if(S={},z="",O.trim()?ua(O.trim())>sn&&(S.iv_name=`姓名不超过 ${sn} 个字`):S.iv_name="请输入姓名",Ge){const Ye=Ge==="phone"?Sa(N):oo(N)?"":"请输入有效的电子邮箱";Ye&&(S.iv_sec=Ye),/^\d{6}$/.test(K.trim())||(S.iv_seccode=Ge==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Ue=os(te);Ue&&(S.iv_pwd=Ue),Fe||(S.iv_consent="请阅读并同意隐私政策和使用条款");const ot=Ge?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Ye of ot)ke(Ye);if(dt(),Object.keys(S).length>0){const Ye=Object.keys(S)[0];t.querySelector(`#au-${Ye}`)?.focus({preventScroll:!0});return}le=!0,ut(ht?"正在开通…":"正在提交…",mt);try{const Ye=await e.acceptInvitation({token:C.token,displayName:O.trim(),password:te,consentAcceptedAt:new Date().toISOString(),...Ge?{secondaryContact:Ft(N),secondaryVerificationCode:K.trim()}:{}});if(n)return;at(),a.onAuthenticated(Ye)}catch(Ye){if(n)return;le=!1,z=Ye instanceof Error?Ye.message:"暂时无法完成激活，请稍后再试。",ut(ht?"正在开通…":"正在提交…",mt),dt()}})}function _t(){A?.(),A=null,F.close(!1);let T="";if(m||v){const oe=Un();document.title=oe.title,T=oe.bodyHtml}else if(y){const oe=wn();document.title=oe.title,T=oe.bodyHtml}else document.title="注册 ｜ PACOM Station",T=`
        <h1 class="au-h1">注册</h1>
        <div class="au-mode-seg" role="tablist" aria-label="注册方式" data-role="reg-seg">
          <span class="au-mode-indicator" aria-hidden="true"></span>
          <button type="button" role="tab" aria-selected="${o==="join"}" tabindex="${o==="join"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="join">加入已有机构</button>
          <button type="button" role="tab" aria-selected="${o==="apply"}" tabindex="${o==="apply"?"0":"-1"}" class="au-mode-tab" data-act="switch-reg-tab" data-tab="apply">申请开通机构</button>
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
              <div class="au-logo">${Ii}</div>
              ${T}
            </main>
          </div>
          ${Ei()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,t.querySelectorAll('[data-act="back-login"]').forEach(oe=>{oe.addEventListener("click",()=>{at(),a.onBackToLogin()})}),t.querySelectorAll('[data-act="open-contact"]').forEach(oe=>{oe.addEventListener("click",we=>{Ut("contact",we.currentTarget)})}),t.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",oe=>{!m||!e.withdrawJoinApplication||g||Ut("withdraw_confirm",oe.currentTarget)}),t.querySelectorAll('[data-act="copy-receipt"]').forEach(oe=>{oe.addEventListener("click",()=>{const we=oe.dataset.copyVal??"";we&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(we).catch(()=>{}),oe.classList.add("is-copied"),oe.setAttribute("aria-label","已复制申请单号"),oe.innerHTML=$l,Xe!==null&&window.clearTimeout(Xe),Xe=window.setTimeout(()=>{Xe=null,oe.classList.remove("is-copied"),oe.setAttribute("aria-label","复制申请单号"),oe.innerHTML=Vo},1800))})}),!m&&!v&&!y?(t.querySelectorAll('[data-act="switch-reg-tab"]').forEach(oe=>{oe.addEventListener("click",()=>{const we=oe.dataset.tab;we&&Jt(we,!1)}),oe.addEventListener("keydown",we=>{const je=va.indexOf(o);we.key==="ArrowRight"?(we.preventDefault(),Jt(va[(je+1)%va.length],!0)):we.key==="ArrowLeft"?(we.preventDefault(),Jt(va[(je-1+va.length)%va.length],!0)):we.key==="Home"?(we.preventDefault(),Jt(va[0],!0)):we.key==="End"&&(we.preventDefault(),Jt(va[va.length-1],!0))})}),na(),j(!1),document.fonts?.ready.then(()=>{n||j(!1)})):y&&!E&&Ka(),A=ki(t)}_t(),y&&b&&!m&&!v?(async()=>{try{const T=await e.getInvitationPreview(b);if(n)return;if(C=T,O=T.prefillName??"",E=!1,_t(),!c&&T.status==="pending"&&!T.accountExists){const oe=da(T),we=O.trim()?oe?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";t.querySelector(we)?.focus({preventScroll:!0})}}catch(T){if(n)return;E=!1,q=T instanceof Error?T.message:"暂时无法读取邀请信息，请稍后再试。",_t()}})():!y&&!m&&!v&&Re.replace(/\D/g,"").length===9&&(Lt(Re),t.querySelector("#au-jn_name")?.focus({preventScroll:!0}))}function qn(t){const e=t.replace(/^#\/?/,"").split("?")[0]??"";return e==="login"||e==="register"||e==="join"||e==="apply"||e==="invite"}function go(t){const e=t.replace(/^#\/?/,""),[a="",n=""]=e.split("?"),o=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(o.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const s=o.get("tab");return{kind:"register",initialMode:a==="apply"||s==="apply"?"apply":"join",prefillCode:o.get("code")??void 0}}return{kind:"login"}}const cs=[{key:"home-no-projects",label:"首页 · 尚无项目",route:"#home"},{key:"no-projects",label:"项目配置 · 尚无项目",route:"#deployment?sec=projects"},{key:"no-buildings",label:"项目配置 · 尚无楼宇",route:"#deployment?sec=projects"}],fs="pacom.web.demo.example.",ps=fs+"data.",Co=fs+"current",Do=fs+"opened",Xi="example-first-project";function Wr(t){return cs.find(e=>e.key===t.searchParams.get("example"))}function vi(t){return{getItem:e=>sessionStorage.getItem(t+e),setItem:(e,a)=>sessionStorage.setItem(t+e,a),removeItem:e=>sessionStorage.removeItem(t+e)}}function el(){for(let t=sessionStorage.length-1;t>=0;t--){const e=sessionStorage.key(t);e?.startsWith(ps)&&sessionStorage.removeItem(e)}sessionStorage.removeItem(Co)}function tl(t,e){const a=new URL(location.href);return a.searchParams.set("example",t.key),e&&a.searchParams.set("launch","menu"),a.hash=t.route,a.href}function Hr(t){const e=new URL(tl(t,!1));sessionStorage.removeItem(Co),e.search===location.search?(history.replaceState(null,"",e),location.reload()):location.replace(e.href)}function Zr(){const t=sessionStorage.getItem(Do)==="1";el(),sessionStorage.removeItem(Do),t&&window.close(),window.setTimeout(()=>{const e=new URL(location.href);e.searchParams.delete("example"),e.searchParams.delete("launch"),e.hash="#home",location.replace(e.href)},0)}function Gr(){const t=new URL(location.href),e=Wr(t);if(!e)return;const a=t.searchParams.get("launch")==="menu";a&&(sessionStorage.setItem(Do,"1"),t.searchParams.delete("launch"),history.replaceState(null,"",t));const n=a||!t.hash||sessionStorage.getItem(Co)!==e.key;n&&(el(),sessionStorage.setItem(Co,e.key)),Il({persistent:vi(ps+"local."),tab:vi(ps+"tab.")}),(n||!t.hash)&&(t.hash=e.route,history.replaceState(null,"",t));const o={projects:[],buildings:[],floors:[],zones:[]};return e.key==="no-buildings"&&o.projects.push({id:Xi,name:"示例园区",timezone:"Asia/Shanghai"}),{example:e,fresh:n,fromMenu:sessionStorage.getItem(Do)==="1",organization:{id:"org-first-setup",name:"首次建档示例",spatial:o}}}const Kr=["org_admin","project_admin","operator","space_user"],bo=[{key:"login",label:"登录",group:"auth",hash:"#login",sessionRole:null},{key:"reg-join",label:"加入已有机构",group:"auth",hash:"#register",sessionRole:null},{key:"status-join",label:"加入申请已提交",group:"auth",hash:"#register",sessionRole:null,joinReceipt:{requestId:"JR-20261127-8421",organizationName:"广州国家实验室",maskedAccount:"138 •••• 8000",status:"pending_approval",submittedAt:"2026-11-27T09:30:00Z",withdrawToken:"demo-preset-wt-8421"}},{key:"reg-apply",label:"申请开通机构",group:"auth",hash:"#apply",sessionRole:null},{key:"status-apply",label:"开通申请已提交",group:"auth",hash:"#apply",sessionRole:null,applyReceipt:{applicationId:"APP-20261127-3902",organizationName:"广州天环智能科技有限公司",region:"广东省 广州市",maskedEmail:"c•••@company.com",status:"pending_review",submittedAt:"2026-11-27T09:35:00Z"}},{key:"inv-member",label:"成员邀请 ｜ 新账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:null},{key:"inv-admin-email",label:"机构管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=admin-email",sessionRole:null},{key:"inv-admin-phone",label:"机构管理员邀请 ｜ 补绑邮箱",group:"invite",hash:"#invite?token=admin-phone",sessionRole:null},{key:"inv-proj-email",label:"项目管理员邀请 ｜ 补绑手机",group:"invite",hash:"#invite?token=project-admin-email",sessionRole:null},{key:"inv-owner",label:"机构审核通过 ｜ 开通机构",group:"invite",hash:"#invite?token=owner-demo",sessionRole:null},{key:"inv-existing",label:"已有账户受邀 ｜ 引导登录",group:"invite",hash:"#invite?token=existing-demo",sessionRole:null},{key:"inv-signed-match",label:"已登录 ｜ 确认加入",group:"invite",hash:"#invite?token=existing-demo",sessionRole:"operator"},{key:"inv-signed-mismatch",label:"已登录 ｜ 切换受邀账户",group:"invite",hash:"#invite?token=member-demo",sessionRole:"org_admin"},{key:"inv-expired",label:"邀请链接已过期",group:"terminal",hash:"#invite?token=expired",sessionRole:null},{key:"inv-revoked",label:"邀请已撤销",group:"terminal",hash:"#invite?token=revoked",sessionRole:null},{key:"inv-accepted",label:"邀请已被接受",group:"terminal",hash:"#invite?token=accepted",sessionRole:null},{key:"inv-invalid",label:"邀请链接已失效",group:"terminal",hash:"#invite",sessionRole:null}];async function Yr(t){const e=Gr(),a=new Al(e?.organization);let n=e?.fresh?await a.switchDemoRole("org_admin"):await a.getSession();e?.fresh&&e.example.key==="no-buildings"&&fn({level:"project",projectId:Xi});let o="login",s="",l="",d="",p=window.location.hash&&!qn(window.location.hash)?window.location.hash:"",u=!1;document.querySelector("[data-demo-fab-root]")?.remove();const m=document.createElement("div");m.className="pacom-demo-fab-wrap",m.dataset.demoFabRoot="1",document.body.appendChild(m);function v(y){const c=y??document.body;m.parentElement!==c&&c.appendChild(m),m.classList.toggle("is-docked",!!y)}function k(y,c){const E=y.trim();if(E==="#login")return"login";if(E==="#apply"||E==="#register?tab=apply")return"reg-apply";if(E.startsWith("#register")||E.startsWith("#join"))return"reg-join";if(E.startsWith("#invite")){const q=go(E).inviteToken??"";return q?q==="expired"?"inv-expired":q==="revoked"?"inv-revoked":q==="accepted"?"inv-accepted":q.startsWith("owner")?"inv-owner":q==="admin-email"?"inv-admin-email":q==="admin-phone"?"inv-admin-phone":q==="project-admin-email"?"inv-proj-email":q==="existing-demo"?c?"inv-signed-match":"inv-existing":c?"inv-signed-mismatch":"inv-member":"inv-invalid"}return""}function g(){const y=bo.filter(q=>q.group==="auth"),c=bo.filter(q=>q.group==="invite"),E=bo.filter(q=>q.group==="terminal"),C=q=>{const O=o!=="app"&&l===q.key;return`
        <button type="button" class="pacom-demo-role-btn" aria-pressed="${O}" data-demo-preset="${q.key}">
          <span>${q.label}</span>
          ${O?Ie("check",14):"<span>→</span>"}
        </button>`};m.innerHTML=`
      ${u?`
          <div class="pacom-demo-fab-panel" id="demo-view-options" role="dialog" aria-label="演示视角切换">
            <div class="pacom-demo-fab-head">
              <span class="pacom-demo-fab-title">演示视角</span>
              <span class="pacom-badge pacom-badge--neutral">模拟数据</span>
            </div>
            ${e?`<button type="button" class="pacom-demo-role-btn" data-demo-example-return>${Ie("arrow-left",14)}<span>${e.fromMenu?"返回原演示":"进入常规演示"}</span></button>`:""}
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">首次建档</span>
              ${cs.map(q=>`<a class="pacom-demo-role-btn" data-demo-example="${q.key}" ${e?"":'target="_blank" rel="noopener" aria-describedby="demo-example-note"'}>
                <span>${q.label}</span><span aria-hidden="true">${e?"→":"↗"}</span>
              </a>`).join("")}
              <span class="pacom-demo-fab-sub" id="demo-example-note">${e?"重新选择示例会从空状态开始。":"在新标签页打开，保留当前页面。"}</span>
            </div>
            ${e?"":`
            <div class="pacom-demo-fab-roles">
              <span class="pacom-demo-fab-sec-title">工作区角色</span>
              ${Kr.map(q=>`
                  <button type="button" class="pacom-demo-role-btn" aria-pressed="${o==="app"&&n?.role===q}" data-demo-pick="${q}">
                    <span>${qt[q]}</span>
                    ${o==="app"&&n?.role===q?Ie("check",14):""}
                  </button>`).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">登录与注册</span>
              <span class="pacom-demo-fab-sub">测试邀请码 482 916 305 ｜ 验证码任意 6 位数字</span>
              ${y.map(C).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">邀请与开通激活</span>
              ${c.map(C).join("")}
            </div>
            <div class="pacom-demo-fab-section">
              <span class="pacom-demo-fab-sec-title">链接异常与终态</span>
              ${E.map(C).join("")}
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
    `,m.querySelector("[data-demo-fab-toggle]")?.addEventListener("click",q=>{q.stopPropagation(),u=!u,g(),(u?m.querySelector("[data-demo-example-return], [aria-pressed=true]")??m.querySelector("[data-demo-example]"):m.querySelector("[data-demo-fab-toggle]"))?.focus({preventScroll:q.detail>0})}),m.querySelector("[data-demo-example-return]")?.addEventListener("click",Zr),m.querySelectorAll("[data-demo-example]").forEach(q=>{const O=cs.find(N=>N.key===q.dataset.demoExample);O&&(q.href=tl(O,!e),q.addEventListener("click",N=>{N.ctrlKey||N.metaKey||N.altKey||N.shiftKey||(e?(N.preventDefault(),Hr(O)):window.setTimeout(()=>{u=!1,g(),m.querySelector("[data-demo-fab-toggle]")?.focus({preventScroll:!0})},0))}))}),m.querySelectorAll("[data-demo-pick]").forEach(q=>{q.addEventListener("click",async()=>{const O=q.dataset.demoPick;O&&(u=!1,n=await a.switchDemoRole(O),await b(n))})}),m.querySelectorAll("[data-demo-preset]").forEach(q=>{q.addEventListener("click",async()=>{const O=q.dataset.demoPreset,N=bo.find(K=>K.key===O);N&&(u=!1,d="",N.sessionRole&&(n=await a.switchDemoRole(N.sessionRole)),await A(N.hash,N.sessionRole===null,{presetKey:N.key,initialJoinReceipt:N.joinReceipt??null,initialApplyReceipt:N.applyReceipt??null}))})})}document.addEventListener("click",y=>{u&&(y.target?.closest("[data-demo-fab-root]")||(u=!1,g()))}),m.addEventListener("keydown",y=>{y.key==="Escape"&&u&&(y.preventDefault(),y.stopPropagation(),u=!1,g(),m.querySelector("[data-demo-fab-toggle]")?.focus())}),m.addEventListener("focusout",y=>{u&&y.relatedTarget instanceof HTMLElement&&!m.contains(y.relatedTarget)&&(u=!1,g())});async function A(y,c,E){zr(t),ui(t),fi(t),c&&n&&(await a.logout(),n=null);const C=go(y);if(o=C.kind,s=y,l=E?.presetKey??k(y,!!n),window.location.hash!==y&&(window.location.hash=y),g(),C.kind==="register"||C.kind==="invite"){Vr(t,a,{initialMode:C.initialMode,prefillCode:C.prefillCode,isInviteRoute:C.kind==="invite",inviteToken:C.inviteToken,currentSession:C.kind==="invite"?n:null,initialJoinReceipt:E?.initialJoinReceipt??null,initialApplyReceipt:E?.initialApplyReceipt??null,onBackToLogin:()=>{d="",A("#login",!1)},onGoLoginForInvite:(q,O,N)=>{d=N,A("#login",!1,{prefillAccount:q,notice:O})},onSwitchAccountForInvite:(q,O)=>{d=q,A("#login",!0,{notice:O})},onBackToWorkspace:()=>{n?b(n):A("#login",!1)},onAuthenticated:q=>{d="",b(q)}});return}Ur(t,a,q=>{if(n=q,d){const O=d;d="",A(O,!1);return}b(q)},{prefillAccount:E?.prefillAccount,notice:E?.notice,onOpenRegister:()=>{d="",A("#register",!1)}})}async function b(y){ui(t),fi(t),n=y,o="app",s="",l="",g(),(!window.location.hash||qn(window.location.hash))&&(window.location.hash=p||"#home"),p="",await Nr(t,a,y,()=>{d="",p="",A("#login",!0)},void 0,v)}if(window.addEventListener("hashchange",()=>{if(qn(window.location.hash)){if(window.location.hash===s)return;const y=go(window.location.hash);(o!==y.kind||window.location.hash!==s)&&A(window.location.hash,o==="app"&&y.kind!=="invite")}}),!n||qn(window.location.hash)){const y=qn(window.location.hash)?window.location.hash:"#login",c=go(y);await A(y,!!(n&&c.kind!=="invite"));return}await b(n)}async function Jr(){const t=document.getElementById("app");if(t)try{await Yr(t)}catch(e){t.innerHTML=`<div class="pacom-shell"><div class="pacom-alert-banner">演示环境初始化失败：${String(e)}</div></div>`}}Jr();
