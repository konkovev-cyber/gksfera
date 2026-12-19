export const SNOW_STORAGE_KEY = "sfera-snow";
const SNOW_EVENT = "sfera-snow-change";

/** Читает сохранённый выбор посетителя по снегу (по умолчанию включён). */
export function isSnowEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(SNOW_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

/** Сохраняет выбор посетителя и оповещает подписчиков. */
export function setSnowEnabled(on: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SNOW_STORAGE_KEY, on ? "on" : "off");
  } catch {}
  window.dispatchEvent(new CustomEvent<boolean>(SNOW_EVENT, { detail: on }));
}

/** Подписка на изменение настройки снега (включая другие вкладки). */
export function subscribeSnow(cb: (on: boolean) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onCustom = (e: Event) => {
    const ce = e as CustomEvent<boolean>;
    cb(typeof ce.detail === "boolean" ? ce.detail : isSnowEnabled());
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === SNOW_STORAGE_KEY) cb(e.newValue !== "off");
  };
  window.addEventListener(SNOW_EVENT, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SNOW_EVENT, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}
