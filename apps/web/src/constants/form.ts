// iOS Safari はフォーカス時に font-size が 16px 未満の入力欄を自動ズームするため、
// モバイル幅では text-base (16px) にして横が見切れるのを防ぐ
export const inputClassName =
  "w-full rounded-md border border-border px-3 py-2 text-base focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm";
