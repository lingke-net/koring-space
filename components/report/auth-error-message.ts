/**
 * 把 OAuth 流程回传的 `auth_error` code 映射成中文提示。
 * 仅用于展示；未知 code 一律回退到通用文案。
 */
const REPORT_AUTH_ERROR_MESSAGES: Record<string, string> = {
  config: "报告系统尚未完成 Koring Account 授权配置，请联系站点管理员。",
  access_denied: "你已取消 Koring Account 授权。如需提交报告，请重新授权。",
  invalid_state: "授权请求已失效或校验失败，请重新发起授权。",
  state_mismatch: "授权请求校验失败，请重新发起授权。",
  state_expired: "授权请求已过期，请重新发起授权。",
  missing_code: "Koring Account 未返回授权码，请重新发起授权。",
  exchange_failed: "授权码兑换失败，请重新发起授权。",
  userinfo_failed: "无法获取 Koring Account 账户信息，请重新授权。",
  invalid_scope: "Koring Account 未授予提交报告所需的权限，请重新授权或联系站点管理员。",
  unauthorized_client: "当前应用未被 Koring Account 授权，请联系站点管理员。",
  invalid_client: "Koring Account 应用配置有误，请联系站点管理员。",
  server_error: "Koring Account 授权服务暂时不可用，请稍后重试。",
  temporarily_unavailable: "Koring Account 授权服务暂时不可用，请稍后重试。",
  oauth_error: "Koring Account 授权未完成，请重新发起授权。",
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
