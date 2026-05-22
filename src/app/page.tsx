"use client";

import { useMemo, useState } from "react";

type Role = "company" | "clinic" | "customer" | "insurer";
type OpportunityStatus = "待跟进" | "已拜访" | "签约中" | "已合作";

type Opportunity = {
  id: number;
  name: string;
  city: string;
  district: string;
  status: OpportunityStatus;
  owner: string;
  radiusProtected: boolean;
  signed: boolean;
};

const roles: { key: Role; label: string; desc: string }[] = [
  { key: "company", label: "公司端", desc: "拓展、签约、审核、BI" },
  { key: "clinic", label: "门诊端", desc: "入驻、预存、出单、理赔" },
  { key: "customer", label: "C端", desc: "保单查询与保障说明" },
  { key: "insurer", label: "保司端", desc: "资料查看与导出" },
];

const initialOpportunities: Opportunity[] = [
  { id: 1, name: "深圳爱齿口腔", city: "深圳", district: "南山", status: "已合作", owner: "李然", radiusProtected: true, signed: true },
  { id: 2, name: "杭州悦牙门诊", city: "杭州", district: "滨江", status: "签约中", owner: "周宁", radiusProtected: true, signed: false },
  { id: 3, name: "成都卓美口腔", city: "成都", district: "高新", status: "已拜访", owner: "陈昊", radiusProtected: false, signed: false },
  { id: 4, name: "武汉优植牙科", city: "武汉", district: "武昌", status: "待跟进", owner: "赵琪", radiusProtected: false, signed: false },
];

const visitTemplates = [
  "院长最关心成交转化，希望提升高客单种植牙咨询成交率。",
  "门诊担心理赔是否真的可执行，希望看到标准流程和案例。",
  "门诊对网格保护感兴趣，希望确认周边 3 公里内是否独家合作。",
];

export default function Home() {
  const [role, setRole] = useState<Role>("company");
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(2);
  const [visitNote, setVisitNote] = useState(visitTemplates[0]);
  const [visitSaved, setVisitSaved] = useState(false);
  const [signedClinic, setSignedClinic] = useState(false);
  const [clinicStep, setClinicStep] = useState(2);
  const [claimSubmitted, setClaimSubmitted] = useState(false);
  const [customerFound, setCustomerFound] = useState(false);
  const [exportDone, setExportDone] = useState(false);

  const selectedOpportunity = useMemo(
    () => opportunities.find((item) => item.id === selectedOpportunityId) ?? opportunities[0],
    [opportunities, selectedOpportunityId]
  );

  const aiSummary = useMemo(() => {
    const note = visitNote.trim();
    if (!note) {
      return {
        level: "待补充",
        concern: "暂无沟通内容",
        next: "请先录入本次拜访纪要。",
        script: "先确认诊所关注点，再匹配保障卖点。",
      };
    }

    const concern = note.includes("理赔")
      ? "理赔可信度"
      : note.includes("独家") || note.includes("网格")
        ? "网格独家保护"
        : "成交转化提升";

    const level = note.includes("合作") || note.includes("签约") ? "高意向" : note.includes("担心") ? "中意向" : "待培育";

    const next =
      concern === "理赔可信度"
        ? "建议 2 天内二访，重点展示理赔流程和成功案例。"
        : concern === "网格独家保护"
          ? "建议携带网格保护示意图复访，推动锁格签约。"
          : "建议补充成交话术，突出 5 年保障带来的转化提升。";

    const script =
      concern === "理赔可信度"
        ? "这不是单纯卖保险，而是把术后 5 年风险保障变成门诊成交信任。"
        : concern === "网格独家保护"
          ? "合作后可优先占领周边合作半径，帮助门诊建立差异化优势。"
          : "客户买的是种植牙方案，门诊卖的是放心和保障，保险正好补上最后一环。";

    return { level, concern, next, script };
  }, [visitNote]);

  const funnel = {
    leads: opportunities.length + 14,
    visited: 13,
    pitched: 10,
    intended: 6,
    signed: 3,
    activated: 2,
  };

  const saveVisit = () => {
    setVisitSaved(true);
    setOpportunities((prev) =>
      prev.map((item) =>
        item.id === selectedOpportunityId
          ? { ...item, status: item.status === "待跟进" ? "已拜访" : item.status }
          : item
      )
    );
    setTimeout(() => setVisitSaved(false), 2200);
  };

  const triggerSign = () => {
    setSignedClinic(true);
    setOpportunities((prev) =>
      prev.map((item) =>
        item.id === selectedOpportunityId ? { ...item, status: "签约中" } : item
      )
    );
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[28px] bg-gradient-to-r from-sky-900 via-cyan-800 to-emerald-700 text-white shadow-2xl">
          <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.3fr_0.9fr] lg:px-10">
            <div>
              <div className="mb-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">种植牙保障险平台 Demo</div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">一期可运行交互演示版</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-cyan-50/95 sm:text-base">
                按 PRD 与一期任务拆解构建，覆盖公司端拓展签约、门诊端出单理赔、C 端保单查询、保司资料导出，地图、电子签、AI、BI 以可交互 Mock 方式呈现。
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {roles.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setRole(item.key)}
                    className={`rounded-2xl px-4 py-3 text-left transition ${
                      role === item.key ? "bg-white text-slate-900 shadow-lg" : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    <div className="font-semibold">{item.label}</div>
                    <div className={`text-xs ${role === item.key ? "text-slate-500" : "text-cyan-50/80"}`}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 rounded-3xl bg-white/10 p-5 backdrop-blur">
              <div className="grid grid-cols-2 gap-4">
                <StatCard title="本周新增商机" value="18" hint="+6 较上周" />
                <StatCard title="已签约门诊" value="3" hint="锁定 3 个核心网格" />
                <StatCard title="待审核出单" value="12" hint="运营处理中" />
                <StatCard title="理赔处理中" value="4" hint="均为 mock 流程" />
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-semibold">Demo 导航</h2>
            <p className="mt-1 text-sm text-slate-500">切换不同角色查看完整流程。</p>
            <div className="mt-4 space-y-3">
              {roles.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setRole(item.key)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    role === item.key
                      ? "border-cyan-600 bg-cyan-50 text-cyan-900"
                      : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs text-slate-500">{item.desc}</div>
                </button>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <div className="font-semibold text-slate-900">一期增强能力</div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>AI 地推跟进助手</li>
                <li>BI 拓展转化漏斗 + 地图热力</li>
              </ul>
            </div>
          </aside>

          <section className="space-y-6">
            {role === "company" && (
              <CompanyPanel
                opportunities={opportunities}
                selectedOpportunity={selectedOpportunity}
                selectedOpportunityId={selectedOpportunityId}
                onSelectOpportunity={setSelectedOpportunityId}
                visitNote={visitNote}
                setVisitNote={setVisitNote}
                saveVisit={saveVisit}
                visitSaved={visitSaved}
                aiSummary={aiSummary}
                funnel={funnel}
                triggerSign={triggerSign}
                signedClinic={signedClinic}
              />
            )}
            {role === "clinic" && (
              <ClinicPanel clinicStep={clinicStep} setClinicStep={setClinicStep} claimSubmitted={claimSubmitted} setClaimSubmitted={setClaimSubmitted} />
            )}
            {role === "customer" && (
              <CustomerPanel customerFound={customerFound} setCustomerFound={setCustomerFound} />
            )}
            {role === "insurer" && <InsurerPanel exportDone={exportDone} setExportDone={setExportDone} />}
          </section>
        </div>
      </div>
    </main>
  );
}

function CompanyPanel({
  opportunities,
  selectedOpportunity,
  selectedOpportunityId,
  onSelectOpportunity,
  visitNote,
  setVisitNote,
  saveVisit,
  visitSaved,
  aiSummary,
  funnel,
  triggerSign,
  signedClinic,
}: {
  opportunities: Opportunity[];
  selectedOpportunity: Opportunity;
  selectedOpportunityId: number;
  onSelectOpportunity: (id: number) => void;
  visitNote: string;
  setVisitNote: (value: string) => void;
  saveVisit: () => void;
  visitSaved: boolean;
  aiSummary: { level: string; concern: string; next: string; script: string };
  funnel: Record<string, number>;
  triggerSign: () => void;
  signedClinic: boolean;
}) {
  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.95fr]">
        <Card title="商机地图 / 网格分布" desc="地图能力先用网格卡片 mock，突出合作保护和待拓展区域。">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {opportunities.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectOpportunity(item.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  item.id === selectedOpportunityId ? "border-cyan-600 bg-cyan-50" : "border-slate-200 bg-slate-50 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{item.city} · {item.district}</span>
                  <span className={`rounded-full px-2 py-1 text-xs ${badgeClass(item.status)}`}>{item.status}</span>
                </div>
                <div className="mt-3 text-base font-semibold text-slate-900">{item.name}</div>
                <div className="mt-2 text-sm text-slate-500">负责人：{item.owner}</div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className={`rounded-full px-2 py-1 ${item.radiusProtected ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                    {item.radiusProtected ? "3km 网格已锁定/占用" : "可拓展网格"}
                  </span>
                  {item.signed && <span className="rounded-full bg-sky-100 px-2 py-1 text-sky-700">已签约</span>}
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card title="BI 驾驶舱" desc="一期只保留最关键的拓展转化漏斗与热力视角。">
          <div className="grid grid-cols-2 gap-3">
            <StatCard title="商机数" value={String(funnel.leads)} hint="全国诊所线索池" />
            <StatCard title="已拜访" value={String(funnel.visited)} hint="拜访率 72%" />
            <StatCard title="已讲方案" value={String(funnel.pitched)} hint="讲解转化稳定" />
            <StatCard title="有意向" value={String(funnel.intended)} hint="重点二访池" />
            <StatCard title="已签约" value={String(funnel.signed)} hint="签约率 23%" />
            <StatCard title="已激活" value={String(funnel.activated)} hint="已进入出单" />
          </div>
          <div className="mt-4 rounded-2xl bg-slate-50 p-4">
            <div className="mb-3 text-sm font-semibold text-slate-700">区域热力（Mock）</div>
            <div className="grid grid-cols-3 gap-3 text-center text-sm">
              {[
                ["深圳", "高热", "bg-emerald-500"],
                ["杭州", "转化中", "bg-cyan-500"],
                ["成都", "待攻坚", "bg-amber-500"],
              ].map(([city, state, color]) => (
                <div key={city} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                  <div className={`mx-auto mb-2 h-3 w-16 rounded-full ${color}`} />
                  <div className="font-semibold">{city}</div>
                  <div className="text-xs text-slate-500">{state}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr_0.9fr]">
        <Card title="商机详情与跟进" desc="围绕一期主链路：拜访 → 讲解 → 签约。">
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold">{selectedOpportunity.name}</div>
                  <div className="mt-1 text-sm text-slate-500">{selectedOpportunity.city} · {selectedOpportunity.district} · 负责人 {selectedOpportunity.owner}</div>
                </div>
                <span className={`rounded-full px-2 py-1 text-xs ${badgeClass(selectedOpportunity.status)}`}>{selectedOpportunity.status}</span>
              </div>
              <div className="mt-3 grid gap-2 text-sm text-slate-600">
                <div>关注点：提升咨询转化、理赔可信度、区域独家保护</div>
                <div>下一动作：二访院长 + 演示理赔流程 + 发起电子签</div>
              </div>
            </div>
            <label className="block text-sm font-medium text-slate-700">拜访纪要</label>
            <textarea
              value={visitNote}
              onChange={(e) => setVisitNote(e.target.value)}
              className="min-h-40 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-0 transition focus:border-cyan-500"
            />
            <div className="flex flex-wrap gap-3">
              {visitTemplates.map((item) => (
                <button key={item} onClick={() => setVisitNote(item)} className="rounded-full bg-slate-100 px-3 py-2 text-xs text-slate-600 hover:bg-slate-200">
                  快速填充
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={saveVisit} className="rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-700">保存拜访记录</button>
              <button onClick={triggerSign} className="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">发起电子签约</button>
            </div>
            {visitSaved && <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">拜访记录已保存，并同步进入商机时间线。</div>}
            {signedClinic && <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-700">已发起电子签 Mock 流程，当前签约状态：待门诊确认。</div>}
          </div>
        </Card>

        <Card title="AI 地推跟进助手" desc="一期核心 AI 能力，只做纪要总结与下一步建议。">
          <div className="space-y-4">
            <AIPanel label="意向判断" value={aiSummary.level} />
            <AIPanel label="主要顾虑" value={aiSummary.concern} />
            <AIPanel label="推荐下一步" value={aiSummary.next} />
            <AIPanel label="推荐话术" value={aiSummary.script} />
          </div>
        </Card>

        <Card title="签约 / 审核 / 出单概览" desc="展示一期关键状态面板。">
          <div className="space-y-3 text-sm">
            {[
              ["签约进度", signedClinic ? "待门诊签署" : "待发起", "text-sky-700 bg-sky-50"],
              ["入驻资料", "已收集 8/10", "text-amber-700 bg-amber-50"],
              ["出单审核", "12 单待审核", "text-cyan-700 bg-cyan-50"],
              ["理赔协同", "4 单处理中", "text-emerald-700 bg-emerald-50"],
            ].map(([k, v, cls]) => (
              <div key={k} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="text-slate-600">{k}</span>
                <span className={`rounded-full px-2 py-1 text-xs ${cls}`}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function ClinicPanel({ clinicStep, setClinicStep, claimSubmitted, setClaimSubmitted }: {
  clinicStep: number;
  setClinicStep: (n: number) => void;
  claimSubmitted: boolean;
  setClaimSubmitted: (v: boolean) => void;
}) {
  const steps = ["提交入驻", "电子签约", "充值预存", "提交投保资料", "查看保单"];
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card title="门诊端工作台" desc="一期 Demo 聚焦入驻、预存、出单、理赔基础闭环。">
        <div className="grid gap-3 sm:grid-cols-2">
          <StatCard title="账户余额" value="¥ 12,000" hint="可用于按单扣费" />
          <StatCard title="本月出单" value="26" hint="目标完成 72%" />
          <StatCard title="待补件" value="3" hint="运营已退回" />
          <StatCard title="理赔处理中" value="1" hint="门诊已发起" />
        </div>
        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
          <div className="mb-3 text-sm font-semibold">门诊接入步骤</div>
          <div className="flex flex-wrap gap-2">
            {steps.map((step, index) => {
              const active = clinicStep === index + 1;
              const done = clinicStep > index + 1;
              return (
                <button
                  key={step}
                  onClick={() => setClinicStep(index + 1)}
                  className={`rounded-full px-3 py-2 text-xs ${done ? "bg-emerald-100 text-emerald-700" : active ? "bg-cyan-600 text-white" : "bg-white text-slate-500 ring-1 ring-slate-200"}`}
                >
                  {index + 1}. {step}
                </button>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            {clinicStep === 1 && <div>填写门诊基础信息、联系人、营业资质，提交合作申请。</div>}
            {clinicStep === 2 && <div>查看合同预览并确认签署，电子签功能当前为 Demo Mock 流程。</div>}
            {clinicStep === 3 && <div>充值预存账户，后续每单按固定档保费自动扣减。</div>}
            {clinicStep === 4 && <div>录入客户信息、种牙资料、上传附件并提交给运营审核。</div>}
            {clinicStep === 5 && <div>审核通过后可查看电子保单并引导客户到 C 端查询。</div>}
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        <Card title="出单申请 Demo" desc="按 PRD 的门诊提交资料流程做交互展示。">
          <div className="space-y-3 text-sm">
            <InputRow label="客户姓名" value="王女士" />
            <InputRow label="联系电话" value="138****6621" />
            <InputRow label="种牙项目" value="单颗种植牙" />
            <InputRow label="资料状态" value="已上传病历、术前影像、身份证明" />
            <div className="rounded-2xl bg-amber-50 px-4 py-3 text-amber-700">当前状态：待运营审核（Mock）</div>
          </div>
        </Card>

        <Card title="理赔申请 Demo" desc="理赔由门诊发起，C 端查看说明。">
          <p className="text-sm text-slate-600">模拟用户在保障期内出现损伤，门诊代用户提交理赔资料。</p>
          <button
            onClick={() => setClaimSubmitted(true)}
            className="mt-4 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            发起理赔申请
          </button>
          {claimSubmitted && <div className="mt-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">理赔申请已提交，当前状态：待审核补充诊疗资料。</div>}
        </Card>
      </div>
    </div>
  );
}

function CustomerPanel({ customerFound, setCustomerFound }: { customerFound: boolean; setCustomerFound: (v: boolean) => void }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card title="C 端保单查询" desc="一期采用 H5 轻入口，这里以 Demo 页面模拟查询体验。">
        <div className="space-y-3 text-sm">
          <InputRow label="手机号" value="138****6621" />
          <InputRow label="保单号" value="DENTAL-2026-001258" />
          <InputRow label="身份校验" value="姓名 + 证件后四位" />
          <button onClick={() => setCustomerFound(true)} className="mt-2 rounded-2xl bg-cyan-600 px-4 py-3 font-semibold text-white hover:bg-cyan-700">
            查询我的保单
          </button>
        </div>
      </Card>
      <Card title="保单详情 / 保障说明" desc="只要身份校验通过，即可查看本人保单摘要。">
        {customerFound ? (
          <div className="space-y-4 text-sm">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="text-lg font-semibold">种植牙保障险</div>
              <div className="mt-2 text-slate-600">保障状态：有效中</div>
              <div className="text-slate-600">保障期限：2026-05-01 至 2031-04-30</div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-800">
              保障摘要：5 年内因保障约定范围内牙体受损，可按规则申请修补/更换服务。
            </div>
            <div className="rounded-2xl bg-sky-50 p-4 text-sky-800">理赔说明：请先联系投保门诊，由门诊代为发起理赔申请并补充资料。</div>
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-500">输入手机号与保单信息后，可在这里查看保单详情与保障说明。</div>
        )}
      </Card>
    </div>
  );
}

function InsurerPanel({ exportDone, setExportDone }: { exportDone: boolean; setExportDone: (v: boolean) => void }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card title="保司资料查看中心" desc="一期仅做查看与导出，不做深度系统对接。">
        <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">门诊</th>
                <th className="px-4 py-3 text-left font-medium">城市</th>
                <th className="px-4 py-3 text-left font-medium">资料状态</th>
                <th className="px-4 py-3 text-left font-medium">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {[
                ["深圳爱齿口腔", "深圳", "待导出"],
                ["杭州悦牙门诊", "杭州", "资料齐全"],
                ["成都卓美口腔", "成都", "待补件"],
              ].map(([clinic, city, status]) => (
                <tr key={clinic}>
                  <td className="px-4 py-3">{clinic}</td>
                  <td className="px-4 py-3 text-slate-600">{city}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">{status}</span></td>
                  <td className="px-4 py-3 text-cyan-700">查看详情</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="批量导出 Mock" desc="模拟导出 Excel / 附件压缩包流程。">
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 p-4">筛选条件：2026-05-01 ~ 2026-05-22 · 深圳/杭州 · 状态=待导出</div>
          <button onClick={() => setExportDone(true)} className="rounded-2xl bg-slate-900 px-4 py-3 font-semibold text-white hover:bg-slate-700">
            批量导出资料包
          </button>
          {exportDone && <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700">导出成功（Mock）：已生成 12 份资料，记录已写入导出日志。</div>}
        </div>
      </Card>
    </div>
  );
}

function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
      </div>
      {children}
    </section>
  );
}

function StatCard({ title, value, hint }: { title: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl bg-white/80 p-4 ring-1 ring-slate-200">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="mt-2 text-2xl font-bold text-slate-900">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{hint}</div>
    </div>
  );
}

function AIPanel({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-2 text-sm leading-6 text-slate-700">{value}</div>
    </div>
  );
}

function InputRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700">{value}</div>
    </div>
  );
}

function badgeClass(status: OpportunityStatus) {
  switch (status) {
    case "已合作":
      return "bg-emerald-100 text-emerald-700";
    case "签约中":
      return "bg-sky-100 text-sky-700";
    case "已拜访":
      return "bg-amber-100 text-amber-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}
