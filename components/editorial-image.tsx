import Image from "next/image";

/**
 * 编辑插画配图：抽象几何生成图（public/images/），
 * 中性浅灰底 + 品牌蓝，深色模式下轻微压暗避免刺眼。
 * 全站配图统一走这里，圆角与边框与卡片一致。
 */
export function EditorialImage({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={2048}
        height={1152}
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 1024px"
        className="h-auto w-full dark:brightness-90"
      />
    </div>
  );
}
