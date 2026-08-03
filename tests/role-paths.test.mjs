import test from "node:test";
import assert from "node:assert/strict";
import { CAREER_ROLES } from "../src/lib/job-fit.ts";
import { getRolePath, ROLE_PATHS } from "../src/lib/role-paths.ts";

test("role paths: every career role has a complete bilingual three-stage path", () => {
  assert.equal(CAREER_ROLES.length, 12);
  for (const role of CAREER_ROLES) {
    const path = ROLE_PATHS[role.key];
    assert.ok(path, `${role.key} has a role path`);
    assert.equal(path.roleKey, role.key);
    assert.equal(path.stages.length, 3);
    for (const stage of path.stages) {
      assert.ok(stage.monthZh && stage.monthEn);
      assert.ok(stage.titleZh && stage.titleEn);
      assert.ok(stage.focusZh && stage.focusEn);
      assert.ok(stage.actionsZh.length >= 2 && stage.actionsEn.length >= 2);
      for (const s of [...stage.actionsZh, ...stage.actionsEn]) assert.ok(s.trim().length > 0);
    }
  }
});

test("role paths: getRolePath handles unknown keys", () => {
  assert.equal(getRolePath("not-a-role"), null);
  assert.equal(getRolePath("product-manager")?.roleKey, "product-manager");
});
