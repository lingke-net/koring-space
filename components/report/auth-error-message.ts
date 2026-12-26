/**
 * 把 OAuth 流程回传的 `auth_error` code 映射成中文提示。
 * 仅用于展示；未知 code 一律回退到通用文案。
 */
const REPORT_AUTH_ERROR_MESSAGES: Record<string, string> = {
  config: "授权配置未完成，请联系站点管理员。",
  access_denied: "已取消授权。",
  invalid_state: "授权校验失败，请重新授权。",
  state_mismatch: "授权校验失败，请重新授权。",
  state_expired: "授权请求已过期，请重新授权。",
  missing_code: "未收到授权码，请重新授权。",
  exchange_failed: "授权失败，请重新授权。",
  userinfo_failed: "未能读取账户信息，请重新授权。",
  invalid_scope: "授权权限不足，请重新授权。",
  unauthorized_client: "授权配置有误，请联系站点管理员。",
  invalid_client: "授权配置有误，请联系站点管理员。",
  server_error: "授权服务暂不可用，请稍后再试。",
  temporarily_unavailable: "授权服务暂不可用，请稍后再试。",
  oauth_error: "授权未完成，请重新授权。",
};

const DEFAULT_AUTH_ERROR_MESSAGE = REPORT_AUTH_ERROR_MESSAGES.oauth_error;

export function reportAuthErrorMessage(
  code: string | null | undefined,
): string | null {
  if (!code) return null;
  if (Object.prototype.hasOwnProperty.call(REPORT_AUTH_ERROR_MESSAGES, code)) {
    return REPORT_AUTH_ERROR_MESSAGES[code];
  }
  return DEFAULT_AUTH_ERROR_MESSAGE;
}
