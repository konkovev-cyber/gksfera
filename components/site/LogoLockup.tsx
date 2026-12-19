import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Единый логотип-блок: круглая марка + текстовая подпись.
 *
 * Раньше в шапке был отдельный wordmark-овал (картинка logo-wordmark.png),
 * а в подвале — круглая иконка с текстом, набранным на месте. Разъезжались:
 * в шапке подпись звала «Развивающая студия», в подвале — «Студия · Горячий
 * Ключ». Теперь один компонент, правки идут в оба места сразу.
 */
type Props = {
  /** md — как в подвале (иконка 44px), sm — чуть компактнее */
  size?: "sm" | "md";
  /** на тёмном фоне (подвал): светлый текст и кольцевая обводка */
  onDark?: boolean;
  /** шапка грузится вместе с первым экраном */
  priority?: boolean;
  /** подпись под названием */
  caption?: string;
  /** праздничный акцент (новогодняя шапочка на эмблеме) */
  festive?: boolean;
  className?: string;
};

export const LOGO_CAPTION = "Студия · Горячий Ключ";

export function LogoLockup({ size = "md", onDark = false, priority = false, caption = LOGO_CAPTION, festive = false, className }: Props) {
  const box = size === "sm" ? "w-10 h-10" : "w-11 h-11";
  const title = size === "sm" ? "text-base" : "text-lg sm:text-xl";

  return (
    <div className={cn("flex items-center gap-2.5 sm:gap-3 min-w-0", className)}>
      <div className="relative flex-shrink-0 overflow-visible">
        <div
          className={cn(
            "relative rounded-full overflow-hidden bg-paper shadow-sm transition-transform duration-300 group-hover:scale-105",
            box,
            onDark ? "ring-1 ring-on-scrim/15" : "ring-1 ring-hairline/60",
          )}
        >
          <Image
            src="/images/logo-icon.png"
            alt="Логотип студии «Сфера»"
            width={88}
            height={88}
            priority={priority}
            className="w-full h-full object-cover"
          />
        </div>
        {festive && (
          <svg
            viewBox="0 0 36 28"
            aria-hidden="true"
            className="absolute -top-3 -right-1.5 w-6 h-5 rotate-12 pointer-events-none drop-shadow-sm"
          >
            {/* Рубиново-бордовый колпак шапки Деда Мороза */}
            <path
              d="M6 20 C7 9 12 4 18 4 C24 4 29 9 30 20 Z"
              fill="#B91C2E"
            />
            {/* Мягкий блик на бархате */}
            <path
              d="M11 16 C12 9 15 6 18 6 C16 9 14.5 13 14 16 Z"
              fill="#E55364"
              opacity="0.45"
            />
            {/* Пышная меховая опушка с классическим вырезом по центру */}
            <path
              d="M4 20 Q4 16.5 8 16.5 Q13 16.5 18 14.2 Q23 16.5 28 16.5 Q32 16.5 32 20 Q32 24 27 24 H9 Q4 24 4 20 Z"
              fill="#FFFFFF"
            />
            {/* Золотая звёздочка-снежинка на опушке */}
            <path
              d="M18 16.2 L18.8 18.2 L21 18.3 L19.3 19.6 L19.9 21.7 L18 20.5 L16.1 21.7 L16.7 19.6 L15 18.3 L17.2 18.2 Z"
              fill="#F6B954"
            />
          </svg>
        )}
      </div>
      <div className="flex flex-col leading-tight min-w-0">
        <span
          className={cn(
            "font-display font-extrabold tracking-tight whitespace-nowrap",
            title,
            onDark ? "text-on-scrim" : "text-foreground",
          )}
        >
          СФЕРА
        </span>
        <span
          className={cn(
            "text-[10px] sm:text-[11px] font-medium whitespace-nowrap mt-0.5",
            onDark ? "text-on-scrim/65" : "text-muted-foreground",
          )}
        >
          {caption}
        </span>
      </div>
    </div>
  );
}
