
export function unlockVideo(video: HTMLVideoElement): () => void {
  const gestures = ["touchstart", "pointerdown", "click"] as const;
  let unlocked = false;

  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    const p = video.play();
    if (p && typeof p.then === "function") {
      p.then(() => video.pause()).catch(() => {
        // refused — wait for a genuine gesture instead
        unlocked = false;
      });
    } else {
      video.pause();
    }
  };

  const onGesture = () => {
    unlock();
    gestures.forEach((g) => window.removeEventListener(g, onGesture));
  };

  unlock();
  gestures.forEach((g) => window.addEventListener(g, onGesture, { passive: true }));

  return () => gestures.forEach((g) => window.removeEventListener(g, onGesture));
}
