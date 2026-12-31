"use server";

import config from "@payload-config";
import { handleServerFunctions } from "@payloadcms/next/layouts";

import { importMap } from "./admin/importMap";

export const serverFunction = async function (args: {
  name: string;
  args: Record<string, unknown>;
}) {
  "use server";
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
};
