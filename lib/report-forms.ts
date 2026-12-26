/**
 * Koring Space —— 报告/反馈表单定义与纯函数校验
 *
 * 这个模块同时被服务端（页面、/api/report/submit）和客户端
 * （components/report/report-form-view.tsx）引用，因此：
 *   - 不依赖 Node 内置模块或 next/headers
 *   - 不包含任何副作用
 *
 * 提交到 Koring Account 时，formKey 必须匹配
 * `^[a-z0-9][a-z0-9._:-]{0,63}$`（见 Account 的 report_submissions 约束），
 * 因此这里使用 `space:report:<form-id>` 的形式，而不是带 `/` 的路径。
 */

export type ReportFieldType =
  | "text"
  | "textarea"
  | "select"
  | "checkbox"
  | "number"
  | "log";

export type ReportField = {
  name: string;
  label: string;
  type: ReportFieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: { value: string; label: string }[];
  maxLength?: number;
};

export type ReportForm = {
  id: string;
  formKey: string;
  kind: "feedback" | "log" | "form";
  title: string;
  description: string;
  fields: ReportField[];
};

export type ReportNamespace = {
  slug: string;
  title: string;
  description: string;
  forms: ReportForm[];
};

/** 表单类型的展示用中文名 */
export const REPORT_KIND_LABELS: Record<ReportForm["kind"], string> = {
  feedback: "反馈",
  log: "日志",
  form: "表单",
};

/** formKey 约束（与 Account 数据库 check 一致） */
export const REPORT_FORM_KEY_PATTERN = /^[a-z0-9][a-z0-9._:-]{0,63}$/;

export const REPORT_NAMESPACES: Record<string, ReportNamespace> = {
  feedback: {
    slug: "feedback",
    title: "问题与建议",
    description:
      "Bug、启动失败、体验不顺——写下发生了什么。",
    forms: [
      {
        id: "bug",
        formKey: "space:report:feedback-bug",
        kind: "feedback",
        title: "问题反馈",
        description:
          "写清表现与复现步骤，问题才找得到来路。",
        fields: [
          {
            name: "title",
            label: "标题",
            type: "text",
            required: true,
            placeholder: "一句话说清问题",
            maxLength: 200,
          },
          {
            name: "description",
            label: "问题描述",
            type: "textarea",
            required: true,
            placeholder:
              "发生了什么，出现几次，你原本期望什么。",
            maxLength: 5000,
          },
          {
            name: "steps",
            label: "复现步骤",
            type: "textarea",
            required: true,
            placeholder: "1. 打开……\n2. 点击……\n3. 出现……",
            maxLength: 4000,
          },
          {
            name: "severity",
            label: "严重程度",
            type: "select",
            required: true,
            options: [
              { value: "low", label: "低 · 不影响使用" },
              { value: "medium", label: "中 · 部分功能异常" },
              { value: "high", label: "高 · 主要功能不可用" },
              { value: "critical", label: "严重 · 无法启动或数据丢失" },
            ],
          },
          {
            name: "contact",
            label: "联系方式",
            type: "text",
            required: false,
            placeholder: "邮箱或 QQ",
            help: "仅在需要追问细节时联系你。",
            maxLength: 120,
          },
        ],
      },
      {
        id: "feature",
        formKey: "space:report:feedback-feature",
        kind: "feedback",
        title: "功能建议",
        description:
          "缺了什么，哪里不顺——说说你想要的样子。",
        fields: [
          {
            name: "title",
            label: "标题",
            type: "text",
            required: true,
            placeholder: "一句话说清建议",
            maxLength: 200,
          },
          {
            name: "content",
            label: "建议内容",
            type: "textarea",
            required: true,
            placeholder:
              "想要什么功能，解决什么问题，在什么场景下用。",
            maxLength: 5000,
          },
        ],
      },
    ],
  },
  log: {
    slug: "log",
    title: "日志上传",
    description:
      "启动失败或崩溃时，日志比描述更接近真相。",
    forms: [
      {
        id: "launcher-log",
        formKey: "space:report:log-launcher",
        kind: "log",
        title: "启动器日志上传",
        description:
          "上传 Launcher 日志，并写下当时发生了什么。",
        fields: [
          {
            name: "title",
            label: "标题",
            type: "text",
            required: true,
            placeholder: "一句话说清问题",
            maxLength: 200,
          },
          {
            name: "log",
            label: "日志文件",
            type: "log",
            required: true,
            help: ".log / .txt，最大 512 KB；通常在 Launcher 的 logs 目录。",
          },
          {
            name: "occurredAt",
            label: "发生时间",
            type: "text",
            required: false,
            placeholder: "例如：2026-12-26 22:00",
            help: "用于与日志对照时间。",
            maxLength: 100,
          },
          {
            name: "description",
            label: "问题描述",
            type: "textarea",
            required: true,
            placeholder:
              "当时在做什么，出现了什么，原本期望什么。",
            maxLength: 4000,
          },
        ],
      },
      {
        id: "crash",
        formKey: "space:report:log-crash",
        kind: "log",
        title: "崩溃报告",
        description:
          "崩溃之后，把日志留给我们。",
        fields: [
          {
            name: "title",
            label: "标题",
            type: "text",
            required: true,
            placeholder: "一句话说清崩溃情况",
            maxLength: 200,
          },
          {
            name: "log",
            label: "日志文件",
            type: "log",
            required: true,
            help: ".log / .txt，最大 512 KB。",
          },
          {
            name: "gameVersion",
            label: "游戏版本",
            type: "text",
            required: false,
            placeholder: "例如：1.21.4 / Launcher 2.3.0",
            maxLength: 80,
          },
        ],
      },
    ],
  },
};

/** 按 slug 取命名空间；不存在（或 slug 是原型链属性）时返回 undefined */
export function getReportNamespace(slug: string): ReportNamespace | undefined {
  if (typeof slug !== "string" || !Object.prototype.hasOwnProperty.call(REPORT_NAMESPACES, slug)) {
    return undefined;
  }
  return REPORT_NAMESPACES[slug];
}

/** 按命名空间 slug + 表单 id 取表单；不存在时返回 undefined */
export function getReportForm(
  slug: string,
  formId: string,
): ReportForm | undefined {
  const namespace = getReportNamespace(slug);
  if (!namespace) return undefined;
  return namespace.forms.find((form) => form.id === formId);
}

export type ReportValidationResult =
  | { ok: true; values: Record<string, string | number | boolean> }
  | { ok: false; message: string };

/**
 * 校验并规范化提交数据。
 *
 * 规则：
 *  - 只处理 form.fields 中声明的字段，未知字段直接忽略；
 *  - text / textarea：必须为字符串（缺省视为空），必填时去空白后不能为空，
 *    maxLength 按原始字符串长度检查，返回值会 trim；
 *  - select：值必须在 options 中，必填时不能为空；
 *  - number：接受有限数字或数字字符串，返回 number；可选且为空时省略该键；
 *  - checkbox：必须为布尔值（缺省视为 false），必填时必须为 true；
 *  - log 字段不参与 data 校验（日志内容由 /api/report/submit 单独校验）。
 */
export function validateReportFields(
  form: ReportForm,
  data: Record<string, unknown>,
): ReportValidationResult {
  const values: Record<string, string | number | boolean> = {};
  const source: Record<string, unknown> =
    data && typeof data === "object" ? data : {};

  for (const field of form.fields) {
    const raw = source[field.name];

    switch (field.type) {
      case "log":
        // 日志字段由服务端单独校验 logContent，不出现在 fields 中。
        continue;

      case "checkbox": {
        if (raw !== undefined && raw !== null && typeof raw !== "boolean") {
          return { ok: false, message: `「${field.label}」必须为布尔值` };
        }
        const checked = raw === true;
        if (field.required && !checked) {
          return { ok: false, message: `请勾选「${field.label}」` };
        }
        values[field.name] = checked;
        continue;
      }

      case "number": {
        if (
          raw === undefined ||
          raw === null ||
          (typeof raw === "string" && raw.trim() === "")
        ) {
          if (field.required) {
            return { ok: false, message: `请填写「${field.label}」` };
          }
          continue;
        }

        let numeric: number;
        if (typeof raw === "number") {
          numeric = raw;
        } else if (typeof raw === "string") {
          numeric = Number(raw.trim());
        } else {
          return { ok: false, message: `「${field.label}」必须是有效数字` };
        }

        if (!Number.isFinite(numeric)) {
          return { ok: false, message: `「${field.label}」必须是有效数字` };
        }
        values[field.name] = numeric;
        continue;
      }

      case "select": {
        if (raw !== undefined && raw !== null && typeof raw !== "string") {
          return { ok: false, message: `「${field.label}」不是有效选项` };
        }
        const selected = typeof raw === "string" ? raw.trim() : "";
        if (!selected) {
          if (field.required) {
            return { ok: false, message: `请选择「${field.label}」` };
          }
          values[field.name] = "";
          continue;
        }
        const options = field.options ?? [];
        if (!options.some((option) => option.value === selected)) {
          return { ok: false, message: `「${field.label}」不是有效选项` };
        }
        values[field.name] = selected;
        continue;
      }

      case "text":
      case "textarea": {
        if (raw !== undefined && raw !== null && typeof raw !== "string") {
          return { ok: false, message: `「${field.label}」格式不正确` };
        }
        const value = typeof raw === "string" ? raw : "";
        if (field.maxLength !== undefined && value.length > field.maxLength) {
          return {
            ok: false,
            message: `「${field.label}」不能超过 ${field.maxLength} 个字符`,
          };
        }
        const trimmed = value.trim();
        if (field.required && !trimmed) {
          return { ok: false, message: `请填写「${field.label}」` };
        }
        values[field.name] = trimmed;
        continue;
      }
    }
  }

  return { ok: true, values };
}
