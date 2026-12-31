"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export type SignupField = {
  key: string;
  label: string;
  fieldType: string;
  required?: boolean | null;
  options?: { label: string; value: string }[] | null;
};

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/40 disabled:opacity-50";

export function TestingSignupForm({
  slug,
  fields,
  disabled,
}: {
  slug: string;
  fields: SignupField[];
  disabled?: boolean;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string | string[]>>({});
  const [state, setState] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  function setValue(key: string, value: string | string[]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/testing/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, formData: values }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.message || "报名提交失败，请稍后再试。");
      }
      setState("done");
      setMessage("报名已提交，审核结果可在「我的报名」查看。");
      router.refresh();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "报名提交失败，请稍后再试。");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-xl border border-border bg-[#f5f5f7] px-6 py-8 dark:bg-[#1d1d1f]">
        <p className="font-display text-lg font-semibold">报名已提交</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{message}</p>
        <Link href="/testing/my" className="mt-4 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400">
          查看我的报名
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="mb-2 block text-sm font-medium" htmlFor={`testing-${field.key}`}>
            {field.label}
            {field.required ? <span className="text-blue-600 dark:text-blue-400"> *</span> : null}
          </label>
          {field.fieldType === "textarea" ? (
            <textarea
              id={`testing-${field.key}`}
              className={inputClass}
              rows={4}
              required={Boolean(field.required)}
              disabled={disabled}
              value={(values[field.key] as string) ?? ""}
              onChange={(e) => setValue(field.key, e.target.value)}
            />
          ) : field.fieldType === "select" ? (
            <select
              id={`testing-${field.key}`}
              className={inputClass}
              required={Boolean(field.required)}
              disabled={disabled}
              value={(values[field.key] as string) ?? ""}
              onChange={(e) => setValue(field.key, e.target.value)}
            >
              <option value="">请选择</option>
              {(field.options ?? []).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : field.fieldType === "radio" || field.fieldType === "checkbox" ? (
            <div className="flex flex-wrap gap-2">
              {(field.options ?? []).map((option) => {
                const current = values[field.key];
                const checked =
                  field.fieldType === "radio"
                    ? current === option.value
                    : Array.isArray(current) && current.includes(option.value);
                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${
                      checked
                        ? "border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500"
                        : "border-border hover:border-foreground/40"
                    } ${disabled ? "pointer-events-none opacity-50" : ""}`}
                  >
                    <input
                      type={field.fieldType}
                      name={field.key}
                      value={option.value}
                      checked={checked}
                      disabled={disabled}
                      className="sr-only"
                      onChange={() => {
                        if (field.fieldType === "radio") {
                          setValue(field.key, option.value);
                        } else {
                          const list = Array.isArray(current) ? current : [];
                          setValue(
                            field.key,
                            checked
                              ? list.filter((v) => v !== option.value)
                              : [...list, option.value],
                          );
                        }
                      }}
                    />
                    {option.label}
                  </label>
                );
              })}
            </div>
          ) : (
            <input
              id={`testing-${field.key}`}
              type={
                field.fieldType === "email"
                  ? "email"
                  : field.fieldType === "number"
                    ? "number"
                    : "text"
              }
              className={inputClass}
              required={Boolean(field.required)}
              disabled={disabled}
              value={(values[field.key] as string) ?? ""}
              onChange={(e) => setValue(field.key, e.target.value)}
            />
          )}
        </div>
      ))}
      {state === "error" && message ? (
        <p className="text-sm text-red-600 dark:text-red-400">{message}</p>
      ) : null}
      <button
        type="submit"
        disabled={disabled || state === "submitting"}
        className="rounded-full bg-blue-600 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-500 dark:hover:bg-blue-400"
      >
        {state === "submitting" ? "提交中…" : "提交报名"}
      </button>
    </form>
  );
}
