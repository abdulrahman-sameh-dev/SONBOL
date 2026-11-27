// Pure gate rules for G1-G6. No database access here, so they are easy to test.
// G3 (engineer approval of the recommendation) is the hard rule: nothing reaches the farmer without it.

export type Role = "admin" | "ops" | "field" | "engineer";
export type Gate = "G1" | "G2" | "G3" | "G4" | "G5" | "G6";
export const GATES: Gate[] = ["G1", "G2", "G3", "G4", "G5", "G6"];

export const GATE_LABELS_AR: Record<Gate, string> = {
  G1: "قبول العينة",
  G2: "قبول تقرير المعمل",
  G3: "اعتماد التوصية",
  G4: "قبول المنتج",
  G5: "إطلاق الطلب",
  G6: "إغلاق الحالة",
};

// Appendix B of the pilot plan: the 8 parts of a recommendation report.
export const REC_SECTIONS = [
  "farm_crop_stage",
  "sample_lab_details",
  "results_units_methods",
  "interpretation_limitations",
  "recommendation_details",
  "irrigation_management",
  "precautions_reassessment",
  "approval_block",
] as const;
export type RecSection = (typeof REC_SECTIONS)[number];

export const REC_SECTION_LABELS_AR: Record<RecSection, string> = {
  farm_crop_stage: "المزرعة والقطعة والمحصول ومرحلة النمو",
  sample_lab_details: "العينة والتاريخ والعمق وبيانات المعمل",
  results_units_methods: "النتائج والوحدات وطرق التحليل",
  interpretation_limitations: "تفسير المهندس والقيود",
  recommendation_details: "الهدف الغذائي ونوع المنتج والكمية والتوقيت وطريقة الإضافة",
  irrigation_management: "اعتبارات الري والإدارة",
  precautions_reassessment: "احتياطات الأمان وشروط إعادة التقييم",
  approval_block: "إعداد واعتماد وتاريخ الإصدار والنسخة",
};

// The approval block is filled by the system on approval, so the engineer writes the other 7.
export const REC_SECTIONS_TO_WRITE = REC_SECTIONS.filter((s) => s !== "approval_block");

export interface CaseSnapshot {
  passed: Gate[];
  sample?: { identity_ok: boolean; custody_ok: boolean; lab_accepted: boolean; sample_code?: string | null; lab_name?: string | null; collected_at?: string | null };
  labReport?: { right_sample: boolean; tests_complete: boolean; units_checked: boolean; hasFile: boolean; results?: string | null };
  recommendation?: { status: string; sections: Partial<Record<RecSection, string>>; prepared_by: number | null };
  order?: { docs_checked: boolean; status: string } | null;
  followUps: { done: boolean }[];
  openIssues: { critical: boolean }[];
}

export interface GateResult { ok: boolean; missing: string[] }

const has = (c: CaseSnapshot, g: Gate) => c.passed.includes(g);
const fail = (...m: string[]): GateResult => ({ ok: m.length === 0, missing: m });

export function checkGate(gate: Gate, c: CaseSnapshot, opts: { approverId?: number; allowSelfApproval?: boolean } = {}): GateResult {
  const m: string[] = [];
  switch (gate) {
    case "G1": {
      const s = c.sample;
      if (!s) return fail("لا توجد عينة مسجلة");
      if (!s.sample_code) m.push("كود العينة");
      if (!s.collected_at) m.push("تاريخ الجمع");
      if (!s.lab_name) m.push("اسم المعمل");
      if (!s.identity_ok) m.push("تأكيد هوية العينة");
      if (!s.custody_ok) m.push("تأكيد سلسلة الحيازة");
      if (!s.lab_accepted) m.push("قبول المعمل للعينة");
      return fail(...m);
    }
    case "G2": {
      if (!has(c, "G1")) m.push("G1 لم تتحقق");
      const r = c.labReport;
      if (!r) return fail(...m, "لا يوجد تقرير معمل");
      if (!r.hasFile && !r.results) m.push("ملف التقرير أو النتائج");
      if (!r.right_sample) m.push("التقرير يخص العينة الصحيحة");
      if (!r.tests_complete) m.push("اكتمال التحاليل");
      if (!r.units_checked) m.push("مراجعة الوحدات");
      return fail(...m);
    }
    case "G3": {
      if (!has(c, "G2")) m.push("G2 لم تتحقق");
      const rec = c.recommendation;
      if (!rec) return fail(...m, "لا توجد توصية");
      if (rec.status !== "submitted") m.push("التوصية لم تُرسل للمراجعة");
      for (const s of REC_SECTIONS_TO_WRITE) if (!rec.sections[s]?.trim()) m.push(`قسم ناقص: ${REC_SECTION_LABELS_AR[s]}`);
      if (!opts.allowSelfApproval && opts.approverId !== undefined && rec.prepared_by === opts.approverId)
        m.push("المعتمد لا يمكن أن يكون معد التوصية (مراجعة مستقلة)");
      return fail(...m);
    }
    case "G4": {
      if (!has(c, "G3")) m.push("G3 لم تتحقق (لا طلب قبل اعتماد التوصية)");
      if (!c.order) return fail(...m, "لا يوجد طلب منتج");
      if (!c.order.docs_checked) m.push("مراجعة مستندات المنتج");
      return fail(...m);
    }
    case "G5": {
      if (!has(c, "G4")) m.push("G4 لم تتحقق");
      if (c.openIssues.some((i) => i.critical)) m.push("توجد مشكلة حرجة مفتوحة (سلامة أو امتثال)");
      if (c.order && c.order.status === "requested") m.push("الطلب لم يؤكد بعد");
      return fail(...m);
    }
    case "G6": {
      if (!has(c, "G3")) m.push("G3 لم تتحقق");
      if (c.order && !has(c, "G5")) m.push("الطلب لم يُطلق (G5)");
      if (!c.followUps.some((f) => f.done)) m.push("لا توجد متابعة منجزة");
      if (c.openIssues.length) m.push("توجد مشكلات مفتوحة");
      return fail(...m);
    }
  }
}

const GATE_ROLES: Record<Gate, Role[]> = {
  G1: ["admin", "ops", "field"],
  G2: ["admin", "ops", "engineer"],
  G3: ["engineer"],
  G4: ["admin", "ops"],
  G5: ["admin", "ops"],
  G6: ["admin", "ops"],
};
export const canPassGate = (role: Role, gate: Gate) => GATE_ROLES[gate].includes(role);

export function currentStage(passed: Gate[]): Gate | "DONE" {
  for (const g of GATES) if (!passed.includes(g)) return g;
  return "DONE";
}

// What the farmer's status link may show. Never an unapproved recommendation.
export function farmerVisible(c: Pick<CaseSnapshot, "passed">) {
  return { showRecommendation: c.passed.includes("G3") };
}
