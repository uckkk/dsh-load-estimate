import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "用电负荷估算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "load_estimate",
    description: "用电负荷估算：按参数精确计算，返回详细结果。",
    parameters: {"area":{"type":"number","required":true,"description":"建筑面积（平方米）"},"per_m2":{"type":"number","description":"单位面积负荷W/m²，默认80"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const area = Number(a.area);
  const perM2 = Number(a.per_m2 || 80);
  const total = area * perM2;
  return { output: { area, per_m2_w: perM2, est_total_w: r2(total), est_total_kw: r2(total / 1000), note: "住宅用电负荷估算：约60-100W/m²（普通住宅80）。实际需按电器铭牌功率求和×需用系数(0.6-0.8)。" } };
})(args),
  }));
}

export { apply, inject, name };
