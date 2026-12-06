import * as z from "zod"; //oxlint-disable-line eslint/id-length
import { type Rule, RuleSchema } from "../schemas/rule";
import { getRules } from "./get-rules";

export const saveRule = async (newRule: Rule) => {
  const savedRules = await getRules();

  const rulesToWrite = z
    .object({ rules: z.array(RuleSchema).default([]) })
    .parse({ rules: [...savedRules, newRule] });

  await browser.storage.local.set(rulesToWrite);
};
