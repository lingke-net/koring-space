"use client";

import {
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  validateReportFields,
  type ReportField,
  type ReportForm,
} from "@/lib/report-forms";
import type { ReportUser } from "@/lib/report-auth";
import { reportAuthErrorMessage } from "@/components/report/auth-error-message";
import { SignOutButton } from "@/components/report/sign-out-button";

/** 与 /api/report/submit 保持一致：512 KB */
const MAX_LOG_BYTES = 524288;
const LOG_ACCEPT = ".log,.txt,text/plain";

type FieldValue = string | boolean;
type FieldErrors = Record<string, string>;
type SelectedLog = { name: string; size: number; content: string };
type SubmitError = { message: string; reauth: boolean };
type SubmitSuccess = { id: string | null };

export type ReportFormViewProps = {
  form: ReportForm;
  namespace: string;
  user: ReportUser | null;
  authorizeHref: string;
  /** OAuth 回调带回的 auth_error code（可选） */
  authError?: string | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function createInitialValues(form: ReportForm): Record<string, FieldValue> {
  const initial: Record<string, FieldValue> = {};
  for (const field of form.fields) {
    if (field.type === "log") continue;
    initial[field.name] = field.type === "checkbox" ? false : "";
  }
  return initial;
}

/** 生成幂等键：优先 crypto.randomUUID()，不可用时退回随机串（均满足 8..100 字符） */
function createClientRequestId(): string {
  try {
    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      return crypto.randomUUID();
    }
  } catch {
    // 忽略，使用下面的兜底
  }
  return `req-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** 轻量必填校验（同时覆盖 log / checkbox / select） */
function collectRequiredErrors(
  form: ReportForm,
  values: Record<string, FieldValue>,
  logs: Record<string, SelectedLog>,
): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of form.fields) {
    if (field.type === "log") {
      if (field.required && !logs[field.name]) {
        errors[field.name] = `请上传「${field.label}」`;
      }
      continue;
    }
    if (field.type === "checkbox") {
      if (field.required && values[field.name] !== true) {
        errors[field.name] = `请勾选「${field.label}」`;
      }
      continue;
    }
    const value = values[field.name];
    const text = typeof value === "string" ? value.trim() : "";
    if (field.required && !text) {
      errors[field.name] =
        field.type === "select"
          ? `请选择「${field.label}」`
          : `请填写「${field.label}」`;
    }
  }
  return errors;
}

/** 把本地表单状态整理成 API 的 data（最终以 validateReportFields 的结果为准） */
function buildSubmissionData(
  form: ReportForm,
  values: Record<string, FieldValue>,
): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  for (const field of form.fields) {
    if (field.type === "log") continue;
    const value = values[field.name];
    if (field.type === "checkbox") {
      data[field.name] = value === true;
      continue;
    }
    const text = typeof value === "string" ? value : "";
    if (field.type === "number") {
      const trimmed = text.trim();
      if (trimmed === "") continue;
      data[field.name] = Number(trimmed);
      continue;
    }
    data[field.name] = text;
  }
  return data;
}

function describeSubmitError(status: number, body: unknown): SubmitError {
  const errorObject =
    isRecord(body) && isRecord(body.error) ? body.error : null;
  const code =
    errorObject && typeof errorObject.code === "string"
      ? errorObject.code
      : "";
  const message =
    errorObject && typeof errorObject.message === "string"
      ? errorObject.message.trim()
      : "";

  switch (code) {
    case "auth_required":
      return {
        message: "登录授权已失效，请重新使用 Koring Account 授权后再提交。",
        reauth: true,
      };
    case "session_expired":
      return {
        message: "Koring Account 授权已过期，请重新授权后再提交。",
        reauth: true,
      };
    case "rate_limited":
      return { message: "提交过于频繁，请稍后再试。", reauth: false };
    case "invalid_request":
      return {
        message: message || "提交内容有误，请检查后重试。",
        reauth: false,
      };
    case "invalid_form_key":
      return {
        message: "表单不存在或已下线，请返回表单列表重新选择。",
        reauth: false,
      };
    case "payload_too_large":
      return {
        message: "日志内容超过 512 KB 上限，请压缩或截取后再上传。",
        reauth: false,
      };
    case "account_unavailable":
      return {
        message: message || "提交服务暂不可用，请稍后重试。",
        reauth: false,
      };
    case "account_error":
      return {
        message: message || "Account 返回异常，请稍后重试。",
        reauth: false,
      };
    case "oauth_not_configured":
      return {
        message:
          message ||
          "报告系统尚未完成 Koring Account 授权配置，请联系站点管理员。",
        reauth: false,
      };
    case "invalid_token":
    case "invalid_grant":
    case "insufficient_scope":
    case "unauthorized_client":
      return {
        message: "Koring Account 授权已失效或权限不足，请重新授权后再提交。",
        reauth: true,
      };
    default:
      if (status === 401) {
        return {
          message: "登录授权已失效，请重新使用 Koring Account 授权后再提交。",
          reauth: true,
        };
      }
      if (status === 429) {
        return { message: "提交过于频繁，请稍后再试。", reauth: false };
      }
      return {
        message: message || "提交失败，请稍后重试。",
        reauth: false,
      };
  }
}

export function ReportFormView({
  form,
  namespace,
  user,
  authorizeHref,
  authError,
}: ReportFormViewProps) {
  const idPrefix = useId();
  const [values, setValues] = useState<Record<string, FieldValue>>(() =>
    createInitialValues(form),
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [logFiles, setLogFiles] = useState<Record<string, SelectedLog>>({});
  const [logErrors, setLogErrors] = useState<FieldErrors>({});
  const [readingLog, setReadingLog] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState<SubmitError | null>(null);
  const [success, setSuccess] = useState<SubmitSuccess | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  /** 幂等键：首次提交时生成；提交成功后换新 */
  const clientRequestIdRef = useRef<string | null>(null);

  const authErrorMessage = reportAuthErrorMessage(authError);
  const currentUserId = user?.sub ?? null;

  function updateValue(name: string, value: FieldValue) {
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!(name in previous)) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  function removeLog(name: string) {
    setLogFiles((previous) => {
      if (!(name in previous)) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    setLogErrors((previous) => {
      if (!(name in previous)) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  async function handleLogFile(field: ReportField, file: File) {
    const fieldName = field.name;
    // 重新选择文件时先丢弃旧文件与旧错误
    removeLog(fieldName);
    setSubmitError(null);

    const mime = (file.type || "").toLowerCase();
    const looksLikeText =
      mime === "" ||
      mime === "application/octet-stream" ||
      mime === "text/plain" ||
      mime.startsWith("text/");
    if (!/\.(log|txt)$/i.test(file.name) || !looksLikeText) {
      setLogErrors((previous) => ({
        ...previous,
        [fieldName]: "仅支持 .log 或 .txt 文本日志文件。",
      }));
      return;
    }
    if (file.size > MAX_LOG_BYTES) {
      setLogErrors((previous) => ({
        ...previous,
        [fieldName]: `日志文件不能超过 512 KB（当前 ${formatBytes(file.size)}）。`,
      }));
      return;
    }

    setReadingLog(fieldName);
    try {
      const content = await file.text();
      if (new Blob([content]).size > MAX_LOG_BYTES) {
        setLogErrors((previous) => ({
          ...previous,
          [fieldName]: "日志文件不能超过 512 KB，请压缩或截取后再上传。",
        }));
        return;
      }
      if (!content.trim()) {
        setLogErrors((previous) => ({
          ...previous,
          [fieldName]: "日志文件内容为空，请选择包含日志内容的文件。",
        }));
        return;
      }
      setLogFiles((previous) => ({
        ...previous,
        [fieldName]: { name: file.name, size: file.size, content },
      }));
    } catch {
      setLogErrors((previous) => ({
        ...previous,
        [fieldName]: "日志文件读取失败，请重新选择。",
      }));
    } finally {
      setReadingLog((current) => (current === fieldName ? null : current));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setSuccess(null);
    setSubmitError(null);

    // 1) 轻量必填校验
    const missing = collectRequiredErrors(form, values, logFiles);
    if (Object.keys(missing).length > 0) {
      setErrors(missing);
      const firstInvalid = form.fields.find((field) => missing[field.name]);
      if (firstInvalid) {
        document.getElementById(`${idPrefix}-${firstInvalid.name}`)?.focus();
      }
      return;
    }
    setErrors({});

    // 2) 与提交路由一致的字段校验（maxLength / select / number / checkbox）
    const validated = validateReportFields(
      form,
      buildSubmissionData(form, values),
    );
    if (!validated.ok) {
      setSubmitError({ message: validated.message, reauth: false });
      return;
    }

    const logField = form.fields.find((field) => field.type === "log");
    const selectedLog = logField ? logFiles[logField.name] : undefined;
    const requestId =
      clientRequestIdRef.current ??
      (clientRequestIdRef.current = createClientRequestId());

    setPending(true);
    try {
      const response = await fetch("/api/report/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          namespace,
          formId: form.id,
          data: validated.values,
          logContent: logField ? selectedLog?.content : undefined,
          logFileName: logField ? selectedLog?.name : undefined,
          clientRequestId: requestId,
        }),
      });

      let responseBody: unknown = null;
      try {
        responseBody = await response.json();
      } catch {
        responseBody = null;
      }
      const record = isRecord(responseBody) ? responseBody : null;

      if (response.ok && record?.ok !== false) {
        const dataObject = record && isRecord(record.data) ? record.data : null;
        const id =
          dataObject && typeof dataObject.id === "string" && dataObject.id
            ? dataObject.id
            : null;

        // 成功：展示回执并重置表单；为下一次提交生成新的幂等键
        setSuccess({ id });
        setValues(createInitialValues(form));
        setErrors({});
        setLogFiles({});
        setLogErrors({});
        clientRequestIdRef.current = createClientRequestId();
        return;
      }

      setSubmitError(describeSubmitError(response.status, responseBody));
    } catch {
      setSubmitError({
        message: "网络请求失败，请检查网络连接后重试。",
        reauth: false,
      });
    } finally {
      setPending(false);
    }
  }

  const avatarUrl =
    user && user.picture && !avatarFailed ? user.picture : null;
  const initial = user
    ? (Array.from(user.name.trim())[0] ?? "K").toUpperCase()
    : "K";

  function renderField(field: ReportField): ReactNode {
    const fieldId = `${idPrefix}-${field.name}`;
    const error = errors[field.name] ?? logErrors[field.name];
    const describedBy =
      [
        field.help ? `${fieldId}-help` : null,
        error ? `${fieldId}-error` : null,
      ]
        .filter(Boolean)
        .join(" ") || undefined;
    const rawValue = values[field.name];
    const textValue = typeof rawValue === "string" ? rawValue : "";
    const invalid = error ? true : undefined;

    const labelContent = (
      <>
        {field.label}
        {field.required ? (
          <span className="ml-1 text-destructive" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            （可选）
          </span>
        )}
      </>
    );

    const helpAndError = (
      <>
        {field.help ? (
          <p
            id={`${fieldId}-help`}
            className="text-xs leading-relaxed text-muted-foreground"
          >
            {field.help}
          </p>
        ) : null}
        {error ? (
          <p
            id={`${fieldId}-error`}
            role="alert"
            className="text-[13px] leading-relaxed text-destructive"
          >
            {error}
          </p>
        ) : null}
      </>
    );

    if (field.type === "checkbox") {
      return (
        <div key={field.name} className="space-y-2">
          <label
            htmlFor={fieldId}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-background/60 p-3.5 text-sm leading-relaxed transition-colors hover:border-foreground/20",
              pending && "cursor-not-allowed opacity-60",
            )}
          >
            <input
              id={fieldId}
              name={field.name}
              type="checkbox"
              checked={rawValue === true}
              disabled={pending}
              required={field.required}
              aria-invalid={invalid}
              aria-describedby={describedBy}
              onChange={(event) =>
                updateValue(field.name, event.target.checked)
              }
              className="mt-0.5 size-4 shrink-0 accent-blue-600 dark:accent-blue-400"
            />
            <span>{labelContent}</span>
          </label>
          {helpAndError}
        </div>
      );
    }

    if (field.type === "log") {
      const selected = logFiles[field.name];
      const reading = readingLog === field.name;
      return (
        <div key={field.name} className="space-y-2">
          <label htmlFor={fieldId} className="block text-sm font-medium">
            {labelContent}
          </label>
          <input
            id={fieldId}
            name={field.name}
            type="file"
            accept={LOG_ACCEPT}
            disabled={pending || reading}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            onChange={(event) => {
              const file = event.target.files?.[0];
              // 清空原生 input，保证移除后可以再次选择同一个文件
              event.target.value = "";
              if (file) void handleLogFile(field, file);
            }}
            className="block w-full cursor-pointer rounded-xl border border-border bg-background/60 text-sm text-muted-foreground transition-colors file:mr-3 file:cursor-pointer file:rounded-l-xl file:border-0 file:border-r file:border-border file:bg-secondary file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-foreground hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive"
          />
          {selected ? (
            <div className="flex items-center gap-3 rounded-xl border border-border bg-background/60 p-3">
              <FileText
                className="size-4 shrink-0 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{selected.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatBytes(selected.size)} · 已读取，可提交
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeLog(field.name)}
                disabled={pending}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="size-3.5" aria-hidden="true" />
                移除
              </button>
            </div>
          ) : null}
          {reading ? (
            <p role="status" className="text-xs text-muted-foreground">
              正在读取日志文件…
            </p>
          ) : null}
          {helpAndError}
        </div>
      );
    }

    if (field.type === "select") {
      return (
        <div key={field.name} className="space-y-2">
          <label htmlFor={fieldId} className="block text-sm font-medium">
            {labelContent}
          </label>
          <select
            id={fieldId}
            name={field.name}
            value={textValue}
            disabled={pending}
            required={field.required}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            onChange={(event) => updateValue(field.name, event.target.value)}
            className={cn(
              "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-[15px] outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive dark:bg-input/30",
              textValue === "" && "text-muted-foreground",
            )}
          >
            <option value="">
              {field.required
                ? `请选择${field.label}`
                : `请选择${field.label}（可选）`}
            </option>
            {(field.options ?? []).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {helpAndError}
        </div>
      );
    }

    if (field.type === "textarea") {
      return (
        <div key={field.name} className="space-y-2">
          <label htmlFor={fieldId} className="block text-sm font-medium">
            {labelContent}
          </label>
          <Textarea
            id={fieldId}
            name={field.name}
            value={textValue}
            placeholder={field.placeholder}
            maxLength={field.maxLength}
            rows={4}
            disabled={pending}
            required={field.required}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            onChange={(event) => updateValue(field.name, event.target.value)}
            className="min-h-28 rounded-xl px-3.5 py-3 text-[15px] md:text-[15px]"
          />
          {helpAndError}
        </div>
      );
    }

    return (
      <div key={field.name} className="space-y-2">
        <label htmlFor={fieldId} className="block text-sm font-medium">
          {labelContent}
        </label>
        <Input
          id={fieldId}
          name={field.name}
          type={field.type === "number" ? "number" : "text"}
          step={field.type === "number" ? "any" : undefined}
          value={textValue}
          placeholder={field.placeholder}
          maxLength={field.type === "number" ? undefined : field.maxLength}
          disabled={pending}
          required={field.required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          onChange={(event) => updateValue(field.name, event.target.value)}
          className="h-11 rounded-xl px-3.5 text-[15px] md:text-[15px]"
        />
        {helpAndError}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {authErrorMessage ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{authErrorMessage}</p>
        </div>
      ) : null}

      {!user ? (
        // 授权门禁：未授权时不渲染表单字段
        <section
          aria-labelledby={`${idPrefix}-auth-title`}
          className="rounded-2xl border border-border bg-card p-6 md:p-8"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-blue-600 dark:text-blue-400">
            <Lock className="size-5" aria-hidden="true" />
          </span>
          <h2
            id={`${idPrefix}-auth-title`}
            className="mt-4 font-display text-xl font-semibold tracking-tight md:text-2xl"
          >
            填写前需要 Koring Account 授权
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
            填写前需使用 Koring Account
            授权，授权后将显示你的账户信息，并以该身份提交。你将在 Koring Account
            页面确认授权，我们不会在本站接触你的密码。
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              asChild
              className="h-11 rounded-xl px-5 text-[15px] font-semibold"
            >
              <a href={authorizeHref}>
                使用 Koring Account 授权
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              仅获取基本资料与提交报告的权限
            </span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            授权完成后会自动返回本页面，届时即可填写并提交。
          </p>
        </section>
      ) : (
        <form
          key={currentUserId ?? "authorized"}
          onSubmit={handleSubmit}
          noValidate
          aria-busy={pending || undefined}
          className="space-y-5"
        >
          {/* 已授权：身份条 */}
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="size-10 shrink-0 rounded-full border border-border object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-base font-semibold text-foreground"
                  >
                    {initial}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{user.name}</p>
                  {user.email ? (
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Button
                  asChild
                  variant="outline"
                  className="h-9 rounded-full px-4 text-sm"
                >
                  <a href={authorizeHref}>切换账号</a>
                </Button>
                <SignOutButton />
              </div>
            </div>
            <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              本次提交将使用该账户身份，我们不会在本站保存你的密码。
            </p>
          </div>

          {/* 表单字段 */}
          <section
            aria-label="表单内容"
            className="rounded-2xl border border-border bg-card p-5 md:p-7"
          >
            <div className="space-y-6">
              {form.fields.map((field) => renderField(field))}
            </div>
          </section>

          {/* 成功回执（位于提交按钮附近，提交后立即可见） */}
          {success ? (
            <div
              role="status"
              className="rounded-2xl border border-blue-600/20 bg-blue-600/5 p-5 dark:border-blue-400/25 dark:bg-blue-400/10"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-400/15 dark:text-blue-400">
                  <CheckCircle2 className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold">
                    我们已收到你的报告
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    感谢你的反馈，我们会尽快查看并处理。
                  </p>
                  {success.id ? (
                    <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
                      回执编号：
                      <span className="text-foreground">{success.id}</span>
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {submitError ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
            >
              <AlertCircle
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                {submitError.message}
                {submitError.reauth ? (
                  <>
                    {" "}
                    <a
                      href={authorizeHref}
                      className="font-medium underline underline-offset-2"
                    >
                      重新授权
                    </a>
                  </>
                ) : null}
              </p>
            </div>
          ) : null}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              请确认填写内容真实、完整。请勿在描述或日志中留下密码等敏感信息。
            </p>
            <Button
              type="submit"
              disabled={pending}
              className="h-11 shrink-0 rounded-xl px-6 text-[15px] font-semibold"
            >
              {pending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  提交中…
                </>
              ) : (
                <>
                  提交
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
