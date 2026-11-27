import test from "node:test";
import assert from "node:assert/strict";
import { checkGate, canPassGate, farmerVisible, REC_SECTIONS_TO_WRITE, type CaseSnapshot } from "../src/lib/gates.ts";

const full = Object.fromEntries(REC_SECTIONS_TO_WRITE.map((s) => [s, "x"]));
const base = (): CaseSnapshot => ({ passed: [], followUps: [], openIssues: [] });

test("G1 needs complete sample checks", () => {
  assert.equal(checkGate("G1", base()).ok, false);
  const c = base();
  c.sample = { identity_ok: true, custody_ok: true, lab_accepted: true, sample_code: "S1", lab_name: "L", collected_at: "2026-11-01" };
  assert.equal(checkGate("G1", c).ok, true);
});
test("G2 needs G1, report and all three checks", () => {
  const c = base();
  c.labReport = { right_sample: true, tests_complete: true, units_checked: true, hasFile: true };
  assert.equal(checkGate("G2", c).ok, false);
  c.passed = ["G1"];
  assert.equal(checkGate("G2", c).ok, true);
  c.labReport.units_checked = false;
  assert.equal(checkGate("G2", c).ok, false);
});
test("G3 hard gate: only engineers, needs all sections, submitted, independent approver", () => {
  assert.equal(canPassGate("ops", "G3"), false);
  assert.equal(canPassGate("admin", "G3"), false);
  assert.equal(canPassGate("engineer", "G3"), true);
  const c = base();
  c.passed = ["G1", "G2"];
  c.recommendation = { status: "submitted", sections: full, prepared_by: 5 };
  assert.equal(checkGate("G3", c, { approverId: 6 }).ok, true);
  assert.equal(checkGate("G3", c, { approverId: 5 }).ok, false);
  assert.equal(checkGate("G3", c, { approverId: 5, allowSelfApproval: true }).ok, true);
  c.recommendation.sections = { ...full, irrigation_management: " " };
  assert.equal(checkGate("G3", c, { approverId: 6 }).ok, false);
  c.recommendation = { status: "draft", sections: full, prepared_by: 5 };
  assert.equal(checkGate("G3", c, { approverId: 6 }).ok, false);
});
test("no order before G3", () => {
  const c = base();
  c.order = { docs_checked: true, status: "confirmed" };
  assert.equal(checkGate("G4", c).ok, false);
  c.passed = ["G3"];
  assert.equal(checkGate("G4", c).ok, true);
});
test("G5 blocked by critical open issue", () => {
  const c = base();
  c.passed = ["G3", "G4"];
  c.order = { docs_checked: true, status: "confirmed" };
  assert.equal(checkGate("G5", c).ok, true);
  c.openIssues = [{ critical: true }];
  assert.equal(checkGate("G5", c).ok, false);
});
test("G6 needs done follow-up and no open issues", () => {
  const c = base();
  c.passed = ["G3"];
  assert.equal(checkGate("G6", c).ok, false);
  c.followUps = [{ done: true }];
  assert.equal(checkGate("G6", c).ok, true);
  c.openIssues = [{ critical: false }];
  assert.equal(checkGate("G6", c).ok, false);
});
test("farmer sees recommendation only after G3", () => {
  assert.equal(farmerVisible({ passed: ["G1", "G2"] }).showRecommendation, false);
  assert.equal(farmerVisible({ passed: ["G1", "G2", "G3"] }).showRecommendation, true);
});
