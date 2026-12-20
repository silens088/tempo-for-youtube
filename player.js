// Executed inside the active YouTube tab by chrome.scripting.executeScript.
// null means read the current rate without changing the player.
export function controlVideo(rate) {
  if (!["youtube.com", "www.youtube.com", "m.youtube.com"].includes(location.hostname)) {
    return { status: "wrong-page" };
  }

  const activeShort = location.pathname.startsWith("/shorts/")
    ? document.querySelector("ytd-reel-video-renderer[is-active] video")
    : null;
  const video = activeShort
    || document.querySelector("#movie_player video.html5-main-video")
    || document.querySelector("#movie_player video")
    || document.querySelector("video.html5-main-video");

  if (!video) {
    return { status: "no-video" };
  }

  if (rate === null) {
    return { status: "ready", rate: video.playbackRate };
  }

  if (!Number.isFinite(rate) || rate < 0.25 || rate > 10) {
    return { status: "unsupported-rate", rate: video.playbackRate };
  }

  try {
    video.playbackRate = rate;
  } catch {
    return { status: "unsupported-rate", rate: video.playbackRate };
  }

  const status = Math.abs(video.playbackRate - rate) < 0.001 ? "ready" : "unsupported-rate";
  return { status, rate: video.playbackRate };
}
