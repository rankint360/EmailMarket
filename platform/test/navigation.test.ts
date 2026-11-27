import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { assets } from "../src/ui.js";

test("workspace navigation selects one panel and prevents cross-workspace remnants", async () => {
  const nodes = new Map<
    string,
    {
      hidden: boolean;
      disabled: boolean;
      onclick?: () => unknown;
      addEventListener: () => void;
      replaceChildren: () => void;
      textContent: string;
      reset: () => void;
      elements: Record<string, Record<string, unknown>>;
    }
  >();
  const get = (id: string) => {
    if (!nodes.has(id))
      nodes.set(id, {
        hidden: true,
        disabled: false,
        addEventListener() {},
        replaceChildren() {},
        textContent: "",
        reset() {},
        elements: {
          content: {},
          name: {},
          subscribed: {},
          evidence: {},
          template: {},
          group: {},
        },
      });
    return nodes.get(id)!;
  };
  const pending = new Promise(() => {});
  const context = {
    document: { getElementById: get },
    fetch: () => pending,
    FormData: class {},
    console,
  };
  runInNewContext(assets.js, context);
  runInNewContext(
    "chooseWorkspace({id:'one',name:'One',role:'owner'},'audience')",
    context,
  );
  assert.equal(get("audience").hidden, false);
  assert.equal(get("marketing").hidden, true);
  runInNewContext(
    "chooseWorkspace({id:'two',name:'Two',role:'viewer'},'marketing')",
    context,
  );
  assert.equal(get("audience").hidden, true);
  assert.equal(get("marketing").hidden, false);
  assert.equal(get("nav-team").disabled, true);
  get("nav-workspaces").onclick!();
  assert.equal(get("workspace").hidden, false);
  assert.equal(get("marketing").hidden, true);
});
