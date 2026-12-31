"use client";

import { useEffect } from "react";
import { flashcatRum } from "@flashcatcloud/browser-rum";

let initialized = false;

/**
 * Flashduty RUM（Web）初始化：只在浏览器端、只初始化一次。
 * 挂在前端 layout 的 Providers 内最早处；Payload admin 不挂。
 * 公有云不设 site/proxy，走 SDK 默认上报地址 browser.flashcat.cloud。
 */
export function Rum() {
  useEffect(() => {
    if (initialized) return;
    initialized = true;
    flashcatRum.init({
      applicationId: "FRdWKVrpyzNvW6XAGBtkN7",
      // 客户端凭据，随应用发布
      clientToken: "58f8302c5170578e97b04417db68e740586",
      service: "koring_space",
      env: "prod",
      version: "0.1.0",
      sessionSampleRate: 20,
      remoteConfigurationEnabled: true,
      sessionReplaySampleRate: 10,
      defaultPrivacyLevel: "mask-user-input",
      trackResources: true,
      trackLongTasks: true,
      trackUserInteractions: true,
    });
  }, []);
  return null;
}
