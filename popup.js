import { controlVideo } from "./player.js";

const MIN_RATE = 0.25;
const MAX_RATE = 10;

const translations = {
  ru: {
    locale: "ru-RU",
    language: "Переключить язык на английский",
    themeDark: "Включить тёмную тему",
    themeLight: "Включить светлую тему",
    videoLoading: "Поиск видео",
    videoFound: "Видео найдено",
    videoNotFound: "Видео не найдено",
    noAccess: "Нет доступа",
    speed: "Скорость видео",
    currentSpeed: "Текущая скорость",
    quickSelect: "Быстрый выбор",
    decrease: "Уменьшить скорость на 0,05×",
    increase: "Увеличить скорость на 0,05×",
    fastForward: "Включить скорость 10×",
    fine: "Точная настройка",
    reset: "Сброс",
    resetTitle: "Вернуть обычную скорость 1×",
    captions: {
      loading: "Подключаемся к плееру…",
      "wrong-page": "Откройте видео на YouTube",
      "no-video": "Ожидаем видеоплеер…",
      "access-error": "Откройте расширение снова на вкладке YouTube",
      "unsupported-rate": "Плеер не принял эту скорость"
    }
  },
  en: {
    locale: "en-US",
    language: "Switch language to Russian",
    themeDark: "Switch to dark theme",
    themeLight: "Switch to light theme",
    videoLoading: "Finding video",
    videoFound: "Video found",
    videoNotFound: "Video not found",
    noAccess: "No access",
    speed: "Playback speed",
    currentSpeed: "Current speed",
    quickSelect: "Quick select",
    decrease: "Decrease speed by 0.05×",
    increase: "Increase speed by 0.05×",
    fastForward: "Play at 10× speed",
    fine: "Trim",
    reset: "Reset",
    resetTitle: "Reset playback speed to 1×",
    captions: {
      loading: "Connecting to player…",
      "wrong-page": "Open a video on YouTube",
      "no-video": "Waiting for the video player…",
      "access-error": "Reopen the extension on the YouTube tab",
      "unsupported-rate": "The player could not set this speed"
    }
  }
};

const speedCard = document.querySelector("#speed-card");
const speed = document.querySelector("#current-speed");
const caption = document.querySelector("#speed-caption");
const connection = document.querySelector("#connection");
const connectionLabel = document.querySelector("#connection-label");
const presets = document.querySelector("#presets");
const presetButtons = [...document.querySelectorAll(".preset")];
const fastForward = document.querySelector("#fast-forward");
const decrease = document.querySelector("#decrease");
const increase = document.querySelector("#increase");
const slider = document.querySelector("#rate-slider");
const FINE_STEP = Number(slider.step);
const sliderValue = document.querySelector("#slider-value");
const reset = document.querySelector("#reset");
const languageToggle = document.querySelector("#language-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

let tabId;
let currentRate = null;
let desiredRate = null;
let pendingRequests = 0;
let requests = Promise.resolve();
let lastResult = { status: "loading" };
let language = localStorage.getItem("tempo-language") === "en" ? "en" : "ru";
let theme = localStorage.getItem("tempo-theme") === "light" ? "light" : "dark";
let messages = translations[language];
let formatter = new Intl.NumberFormat(messages.locale, { maximumFractionDigits: 2 });

function labelButton(button, label) {
  button.setAttribute("aria-label", label);
  button.title = label;
}

function renderTheme() {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  labelButton(themeToggle, isLight ? messages.themeDark : messages.themeLight);
  themeIcon.textContent = isLight ? "☾" : "☀︎";
}

function renderLanguage() {
  messages = translations[language];
  formatter = new Intl.NumberFormat(messages.locale, { maximumFractionDigits: 2 });
  document.documentElement.lang = language;
  languageToggle.textContent = language.toUpperCase();
  labelButton(languageToggle, messages.language);
  speedCard.setAttribute("aria-label", messages.currentSpeed);
  document.querySelector("#speed-label").textContent = messages.speed;
  document.querySelector("#presets-label").textContent = messages.quickSelect;
  document.querySelector("#slider-label").textContent = messages.fine;
  document.querySelector("#reset-label").textContent = messages.reset;
  document.querySelector("#range-min").textContent = formatRate(MIN_RATE);
  document.querySelector("#range-max").textContent = formatRate(MAX_RATE);
  labelButton(decrease, messages.decrease);
  labelButton(increase, messages.increase);
  labelButton(fastForward, messages.fastForward);
  labelButton(reset, messages.resetTitle);
  for (const button of presetButtons) {
    if (button !== fastForward) {
      button.textContent = formatRate(Number(button.dataset.rate));
    }
  }
  renderTheme();
  renderState(lastResult);
}

function formatRate(rate) {
  return `${formatter.format(rate)}×`;
}

function clampRate(rate) {
  return Math.round(Math.min(MAX_RATE, Math.max(MIN_RATE, rate)) * 100) / 100;
}

function showSliderRate(rate, preview = false) {
  sliderValue.textContent = formatRate(rate);
  sliderValue.hidden = !preview || Math.abs(rate - currentRate) < 0.001;
  slider.setAttribute("aria-valuetext", formatRate(rate));
  const percent = (rate - MIN_RATE) / (MAX_RATE - MIN_RATE) * 100;
  slider.style.setProperty("--fill", `${percent}%`);
}

function renderState(result) {
  lastResult = result;
  const hasVideo = Number.isFinite(result.rate);
  currentRate = hasVideo ? result.rate : null;
  const isLoading = result.status === "loading";
  const isError = result.status === "unsupported-rate" || result.status === "access-error";

  connection.dataset.state = isLoading ? "loading" : hasVideo ? "ready" : "not-found";
  speedCard.dataset.state = isLoading ? "loading" : isError ? "error" : hasVideo ? "ready" : "empty";
  connectionLabel.textContent = isLoading ? messages.videoLoading : hasVideo ? messages.videoFound : messages.videoNotFound;
  if (result.status === "access-error") {
    connectionLabel.textContent = messages.noAccess;
  }
  speed.textContent = hasVideo ? formatRate(currentRate) : "—";
  caption.textContent = messages.captions[result.status] ?? "";

  presets.disabled = !hasVideo;
  slider.disabled = !hasVideo;
  decrease.disabled = !hasVideo || currentRate <= MIN_RATE;
  increase.disabled = !hasVideo || currentRate >= MAX_RATE;
  reset.disabled = !hasVideo || currentRate === 1;

  for (const button of presetButtons) {
    const selected = hasVideo && Math.abs(Number(button.dataset.rate) - currentRate) < 0.001;
    button.setAttribute("aria-pressed", String(selected));
  }

  if (!hasVideo) {
    slider.value = 1;
    sliderValue.textContent = "—";
    sliderValue.hidden = true;
    slider.setAttribute("aria-valuetext", "");
    slider.style.setProperty("--fill", "0%");
  } else if (!slider.matches(":active")) {
    slider.value = clampRate(currentRate);
    showSliderRate(Number(slider.value));
  }
}

function enqueueRequest(rate = null) {
  pendingRequests += 1;
  requests = requests.then(async () => {
    try {
      const [injection] = await chrome.scripting.executeScript({
        target: { tabId },
        func: controlVideo,
        args: [rate]
      });
      renderState(injection?.result ?? { status: "access-error" });
    } catch {
      renderState({ status: "access-error" });
    }
  }).finally(() => {
    pendingRequests -= 1;
    if (pendingRequests === 0) {
      desiredRate = null;
    }
  });
}

function chooseRate(rate) {
  if (currentRate === null) return;
  desiredRate = clampRate(rate);
  enqueueRequest(desiredRate);
}

for (const button of presetButtons) {
  button.addEventListener("click", () => chooseRate(Number(button.dataset.rate)));
}

decrease.addEventListener("click", () => chooseRate((desiredRate ?? currentRate) - FINE_STEP));
increase.addEventListener("click", () => chooseRate((desiredRate ?? currentRate) + FINE_STEP));
reset.addEventListener("click", () => chooseRate(1));
slider.addEventListener("input", () => showSliderRate(Number(slider.value), true));
slider.addEventListener("change", () => chooseRate(Number(slider.value)));
languageToggle.addEventListener("click", () => {
  language = language === "ru" ? "en" : "ru";
  localStorage.setItem("tempo-language", language);
  renderLanguage();
});
themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("tempo-theme", theme);
  renderTheme();
});

async function initialize() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url || !["youtube.com", "www.youtube.com", "m.youtube.com"].includes(new URL(tab.url).hostname)) {
      renderState({ status: "wrong-page" });
      return;
    }
    tabId = tab.id;
    enqueueRequest();

    // Keep the display in sync if YouTube changes the speed or loads a new player.
    setInterval(() => {
      if (pendingRequests === 0 && !slider.matches(":active")) {
        enqueueRequest();
      }
    }, 1200);
  } catch {
    renderState({ status: "access-error" });
  }
}

renderLanguage();
initialize();
