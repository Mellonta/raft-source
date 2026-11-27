import assert from "node:assert/strict";
import { setPrivacyModeForTest } from "../config/privacyMode";
import { createApiTest } from "../test/integration/apiTest";

const test = createApiTest();

test("portal can read the effective policy without an account, with no cached or private configuration", async ({ app }) => {
  try {
    for (const enabled of [false, true]) {
      setPrivacyModeForTest(enabled);
      const response = await fetch(`${app.baseUrl}/api/privacy-mode`);
      assert.equal(response.status, 200);
      assert.match(response.headers.get("cache-control") ?? "", /no-store/);
      assert.deepEqual(await response.json(), { enabled });
    }
  } finally { setPrivacyModeForTest(false); }
});
