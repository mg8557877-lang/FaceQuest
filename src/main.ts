import { startCamera } from './camera/camera';
import { createFaceLandmarker } from './faceDetection/faceLandmarker';
import type { FaceLandmarker } from '@mediapipe/tasks-vision';

const startBtn = document.getElementById('startCameraBtn') as HTMLButtonElement;
const videoEl = document.getElementById('webcam') as HTMLVideoElement;
const statusEl = document.getElementById('status') as HTMLParagraphElement;

let faceLandmarker: FaceLandmarker | null = null;
let lastVideoTime = -1;

function detectLoop() {
  if (faceLandmarker && videoEl.readyState >= 2) {
    if (videoEl.currentTime !== lastVideoTime) {
      lastVideoTime = videoEl.currentTime;
      const results = faceLandmarker.detectForVideo(videoEl, performance.now());

      if (results.faceLandmarks && results.faceLandmarks.length > 0) {
        statusEl.textContent = `זוהו פנים! (${results.faceLandmarks[0].length} נקודות)`;
      } else {
        statusEl.textContent = 'לא זוהו פנים מול המצלמה';
      }
    }
  }
  requestAnimationFrame(detectLoop);
}

startBtn.addEventListener('click', async () => {
  try {
    startBtn.disabled = true;
    statusEl.textContent = 'טוען מודל זיהוי פנים...';
    faceLandmarker = await createFaceLandmarker();

    statusEl.textContent = 'מבקש גישה למצלמה...';
    await startCamera(videoEl);

    statusEl.textContent = 'המצלמה פעילה — מתחיל זיהוי...';
    detectLoop();
  } catch (err) {
    statusEl.textContent = `שגיאה: ${(err as Error).message}`;
    startBtn.disabled = false;
  }
});