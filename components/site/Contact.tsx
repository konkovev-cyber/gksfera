"use client";

import { Phone, MessageCircle, MapPin, Navigation, Clock, Star, ExternalLink } from "lucide-react";
import { useContent } from "./ContentContext";

import { Reveal } from "./Reveal";
import { safeHref, toTelHref } from "@/lib/utils";

/**
 * «Где нас найти» — та же стеклоткань, что и в форме записи: слева стеклянная
 * карточка с волосяными разделителями, справа карта в такой же рамке. Секция
 * больше не лежит на кремовой полосе: поверх mesh-фона полосы читались
 * инородными, а стеклу нужен прозрачный задник, чтобы blur было видно.
 * Иконки в кружках — brand-warm на 12% и «чернильный» знак: сам янтарь как
 * мелкий текст на белом даёт 2.46:1.
 */
export function Contact() {
  const content = useContent();
  const mapsLink = `https://yandex.ru/maps/?text=${encodeURIComponent(content.siteConfig.mapQuery)}`;
  const routeLink = `https://yandex.ru/maps/?rtext=~${encodeURIComponent(content.siteConfig.mapQuery)}`;
  const yandexMapsUrl = String(content.siteConfig.yandexMapsUrl ?? "").trim();
  const twoGisUrl = String(content.siteConfig.twoGisUrl ?? "").trim();
  const entrancePhoto = String(content.siteConfig.entrancePhoto ?? "").trim();
  const entranceHint = String(content.siteConfig.entranceHint ?? "").trim();

  const rows = [
    {
      icon: MapPin,
      tone: "warm" as const,
      label: "Адрес",
      value: `${content.siteConfig.city}, ${content.siteConfig.address}`,
      note: content.siteConfig.addressDetails,
    },
    {
      icon: Phone,
      tone: "warm" as const,
      label: "Телефон",
      value: content.siteConfig.phone,
      href: toTelHref(content.siteConfig.phoneHref, content.siteConfig.phone),
    },
    // Порядок отражает реальность связи: из мессенджеров в России штатно работает
    // MAX, поэтому он идёт первым, а VK — как соцсеть, вторым. Если ссылки в
    // настройках нет, строку не показываем (пустая ссылка = битая кнопка).
    ...(content.siteConfig.maxUrl
      ? [
          {
            icon: MessageCircle,
            tone: "teal" as const,
            label: "Мессенджер",
            value: "MAX Messenger",
            href: content.siteConfig.maxUrl,
            external: true,
          },
        ]
      : []),
    {
      icon: MessageCircle,
      tone: "teal" as const,
      label: "Социальная сеть",
      value: content.siteConfig.vkDisplay,
      href: content.siteConfig.vkUrl,
      external: true,
    },
    {
      icon: Clock,
      tone: "teal" as const,
      label: "Режим работы",
      value: content.siteConfig.workingHoursShort,
      note: "По предварительной записи",
    },
  ];

  return (
    <section id="contacts" className="section-padding relative overflow-hidden">
      {/* Световые пятна задника — те же, что в блоке доверия */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 -top-10 h-72 w-72 rounded-full bg-brand-warm/12 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-teal/12 blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-warm-ink mb-3">
            Контакты
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-foreground text-balance leading-[1.15]">
            Где нас найти
          </h2>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Контактная информация */}
          <Reveal>
            <div className="flex flex-col gap-5">
              <div className="glass rounded-2xl p-6 sm:p-7">
                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {content.siteConfig.fullName}
                </h3>

                <div className="divide-y divide-hairline/60">
                  {rows.map(({ icon: Icon, tone, label, value, note, href, external }) => (
                    <div key={label} className="flex items-start gap-3.5 py-4 first:pt-2 last:pb-0">
                      <div
                        className={cnIcon(tone)}
                        aria-hidden
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-h-[44px] flex flex-col justify-center">
                        <p className="text-xs uppercase tracking-wider font-semibold text-foreground/60">
                          {label}
                        </p>
                        {href ? (
                          <a
                            href={href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="text-base font-medium text-foreground hover:text-brand-warm-ink dark:hover:text-brand-warm-ink transition-colors inline-flex items-center min-h-[28px]"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-base font-medium text-foreground">{value}</p>
                        )}
                        {note && (
                          <p className="text-xs text-foreground/60 mt-0.5">{note}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={toTelHref(content.siteConfig.phoneHref, content.siteConfig.phone)}
                    className="btn-cta h-12 px-5 font-semibold text-sm flex-1"
                  >
                    <Phone className="w-4 h-4" />
                    Позвонить
                  </a>
                  {content.siteConfig.maxUrl && (
                    <a
                      href={content.siteConfig.maxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline h-12 px-5 font-semibold text-sm flex-1"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Написать в MAX
                    </a>
                  )}
                  <a
                    href={content.siteConfig.vkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline h-12 px-5 font-semibold text-sm flex-1"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Написать в VK
                  </a>
                </div>
              </div>

              {/* Кнопки карты */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-contact flex-1 justify-center text-sm font-semibold text-foreground"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-brand-warm/12 ring-1 ring-brand-warm/25 flex-shrink-0">
                    <MapPin className="w-4 h-4 text-brand-warm-ink" />
                  </span>
                  Открыть на карте
                </a>
                <a
                  href={routeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-contact flex-1 justify-center text-sm font-semibold text-foreground"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-brand-teal/12 ring-1 ring-brand-teal/25 flex-shrink-0">
                    <Navigation className="w-4 h-4 text-brand-teal-ink" />
                  </span>
                  Построить маршрут
                </a>
              </div>

              {(yandexMapsUrl || twoGisUrl) && (
                <div className="flex flex-col sm:flex-row gap-3">
                  {yandexMapsUrl && (
                    <a
                      href={safeHref(yandexMapsUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-contact flex-1 justify-center text-sm font-semibold text-foreground"
                    >
                      <span className="grid place-items-center w-9 h-9 rounded-full bg-amber-500/15 ring-1 ring-amber-500/30 flex-shrink-0">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      </span>
                      Отзывы на Яндекс.Картах
                    </a>
                  )}
                  {twoGisUrl && (
                    <a
                      href={safeHref(twoGisUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-contact flex-1 justify-center text-sm font-semibold text-foreground"
                    >
                      <span className="grid place-items-center w-9 h-9 rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30 flex-shrink-0">
                        <ExternalLink className="w-4 h-4 text-emerald-600" />
                      </span>
                      Открыть в 2ГИС
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>

          {/* Карта + ориентир входа */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-3 h-full">
              <div className="relative w-full flex-1 min-h-[380px] rounded-2xl overflow-hidden glass p-1.5 flex flex-col">
                <div className="group relative w-full flex-1 min-h-[360px] rounded-xl overflow-hidden bg-muted">
                  <iframe
                    src="https://maps.google.com/maps?q=44.629878,39.121598&z=16&output=embed&hl=ru"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowFullScreen
                    loading="lazy"
                    title="Карта: Учебно-развивающая студия «Сфера»"
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 0 }}
                  />
                </div>
              </div>

              {(entrancePhoto || entranceHint) && (
                <div className="glass rounded-2xl p-3.5 border border-border/60 flex items-center gap-3.5">
                  {entrancePhoto && (
                    <a
                      href={safeHref(entrancePhoto)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 w-24 h-16 rounded-xl overflow-hidden border border-border/60 bg-muted block"
                      title="Открыть фото входа в полном размере"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={entrancePhoto}
                        alt="Вход в учебно-развивающую студию «Сфера»"
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </a>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-warm-ink">
                      Как нас найти
                    </p>
                    <p className="text-sm text-foreground/85 leading-snug mt-0.5">
                      {entranceHint || `${content.siteConfig.address}, ${content.siteConfig.addressDetails}`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Кружок иконки: тёплый/холодный акцент, знак — «чернильным» тоном. */
function cnIcon(tone: "warm" | "teal") {
  return tone === "warm"
    ? "flex-shrink-0 grid place-items-center w-10 h-10 rounded-full bg-brand-warm/12 text-brand-warm-ink ring-1 ring-brand-warm/25"
    : "flex-shrink-0 grid place-items-center w-10 h-10 rounded-full bg-brand-teal/12 text-brand-teal-ink ring-1 ring-brand-teal/25";
}
