export async function startCamera(videoElement: HTMLVideoElement): Promise<void> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error("הדפדפן לא תומך בגישה למצלמה");
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    video: { width: 640, height: 480 },
    audio: false,
  });

  videoElement.srcObject = stream;
  await videoElement.play();
}