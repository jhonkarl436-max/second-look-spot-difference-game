(function() {
  // DOM Elements
  const panelA = document.getElementById('panelA');
  const panelB = document.getElementById('panelB');
  const ctxA = panelA ? panelA.getContext('2d') : null;
  const ctxB = panelB ? panelB.getContext('2d') : null;

  const hudScene = document.getElementById('hudScene');
  const hudFound = document.getElementById('hudFound');
  const hudLeft = document.getElementById('hudLeft');
  const hudScore = document.getElementById('hudScore');
  const hudStreak = document.getElementById('hudStreak');
  const hudHearts = document.getElementById('hudHearts');
  const timerBar = document.getElementById('timerBar');

  const btnHint = document.getElementById('btnHint');
  const btnFlicker = document.getElementById('btnFlicker');
  const btnLoupe = document.getElementById('btnLoupe');
  const btnLevels = document.getElementById('btnLevels');
  const btnRestart = document.getElementById('btnRestart');
  const selDiff = document.getElementById('selDiff');
  const overlay = document.getElementById('overlay');

  if (!window.SCENES || !window.SCENES.length) {
    console.error("SCENES not loaded");
    return;
  }

  // Audio helper (WebAudio)
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, type, duration, vol = 0.1) {
    try {
      const ac = getAudioContext();
      if (!ac) return;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(vol, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + duration);
    } catch (e) {
      // Ignore audio policy restrictions before interaction
    }
  }

  function soundSuccess() {
    playTone(523.25, 'sine', 0.1, 0.12);
    setTimeout(() => playTone(659.25, 'sine', 0.1, 0.12), 80);
    setTimeout(() => playTone(783.99, 'sine', 0.15, 0.15), 160);
  }

  function soundError() {
    playTone(180, 'sawtooth', 0.2, 0.15);
    setTimeout(() => playTone(120, 'sawtooth', 0.2, 0.15), 100);
  }

  function soundHint() {
    playTone(880, 'triangle', 0.2, 0.1);
  }

  function soundWin() {
    [523.25, 587.33, 659.25, 783.99, 1046.50].forEach((f, i) => {
      setTimeout(() => playTone(f, 'sine', 0.3, 0.15), i * 120);
    });
  }

  function soundLose() {
    [330, 311, 294, 277].forEach((f, i) => {
      setTimeout(() => playTone(f, 'sawtooth', 0.25, 0.15), i * 150);
    });
  }

  // Game State
  const TOTAL_SCENES = window.SCENES.length;
  let currentSceneIndex = 0;
  let foundSet = new Set();
  let score = 0;
  let streak = 0;
  let hearts = 3;
  let maxHearts = 3;
  let timeLeft = 60;
  let maxTime = 60;
  let timerRunning = false;
  let timerInterval = null;
  let hintsLeft = 3;
  let hintSpot = null;
  let hintTimer = null;
  let flickering = false;
  let flickerTimer = null;
  let loupeActive = false;
  let mousePos = { x: -100, y: -100 };
  let activeHoverCanvas = null;
  let gameEnded = null; // 'win' | 'lose' | null

  // Progress storage
  function loadProgress() {
    try {
      const data = localStorage.getItem('spot2_progress');
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(sceneIdx, foundCount) {
    try {
      const prog = loadProgress();
      const currentBest = prog[sceneIdx] || 0;
      if (foundCount > currentBest) {
        prog[sceneIdx] = foundCount;
        localStorage.setItem('spot2_progress', JSON.stringify(prog));
      }
    } catch (e) {}
  }

  // Difficulty settings
  function applyDifficulty(diff) {
    if (diff === 'relaxed') {
      maxHearts = 5;
      maxTime = 120;
    } else if (diff === 'expert') {
      maxHearts = 2;
      maxTime = 40;
    } else {
      // classic
      maxHearts = 3;
      maxTime = 60;
    }
  }

  // Initialize Scene
  function initScene(index, customFound = null, customStreak = 0, customScore = 0) {
    currentSceneIndex = index;
    const scene = window.SCENES[index];
    const diffVal = selDiff ? selDiff.value : 'classic';
    applyDifficulty(diffVal);

    hearts = maxHearts;
    timeLeft = maxTime;
    streak = customStreak;
    score = customScore;
    foundSet = customFound ? new Set(customFound) : new Set();
    hintsLeft = 3;
    hintSpot = null;
    flickering = false;
    gameEnded = null;

    if (hintTimer) clearTimeout(hintTimer);
    if (flickerTimer) clearTimeout(flickerTimer);
    stopTimer();
    startTimer();

    updateHUD();
    renderCanvases();
  }

  // Timer Management
  function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (gameEnded) return;
      timeLeft -= 0.25;
      if (timeLeft <= 0) {
        timeLeft = 0;
        updateTimerBar();
        triggerLose("Time's Up!");
      } else {
        updateTimerBar();
      }
    }, 250);
  }

  function stopTimer() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // Update HUD
  function updateHUD() {
    if (hudScene) hudScene.innerHTML = `Scene: <strong>${currentSceneIndex + 1}/${TOTAL_SCENES}</strong>`;
    if (hudFound) hudFound.innerHTML = `Found: <strong>${foundSet.size}</strong>`;
    if (hudLeft) hudLeft.innerHTML = `Left: <strong>${20 - foundSet.size}</strong>`;
    if (hudScore) hudScore.innerHTML = `Score: <strong>${score}</strong>`;
    if (hudStreak) hudStreak.innerHTML = `Streak: <strong>${streak}x</strong>`;
    if (hudHearts) {
      let hStr = '';
      for (let i = 0; i < maxHearts; i++) {
        hStr += i < hearts ? '❤️' : '🖤';
      }
      hudHearts.innerHTML = hStr;
    }
    updateTimerBar();
  }

  function updateTimerBar() {
    if (!timerBar) return;
    const pct = Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));
    timerBar.style.width = pct + '%';
    if (pct < 25) {
      timerBar.style.background = 'var(--danger)';
    } else if (pct < 50) {
      timerBar.style.background = 'var(--accent-gold)';
    } else {
      timerBar.style.background = 'linear-gradient(90deg, var(--accent-gold), var(--success))';
    }
  }

  // Render Canvases crisp
  function resizeCanvasToDisplaySize(canvas) {
    if (!canvas) return false;
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    const width = Math.floor(displayWidth * dpr);
    const height = Math.floor(displayHeight * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    return false;
  }

  function renderCanvases() {
    if (!ctxA || !ctxB) return;
    resizeCanvasToDisplaySize(panelA);
    resizeCanvasToDisplaySize(panelB);

    const w = panelA.width;
    const h = panelA.height;
    const scene = window.SCENES[currentSceneIndex];

    // Clear & Draw Panel A (Original)
    ctxA.clearRect(0, 0, w, h);
    window.drawScene(ctxA, w, h, scene, false, foundSet);

    // Clear & Draw Panel B (Changed / Mutated)
    ctxB.clearRect(0, 0, w, h);
    const showOriginal = flickering;
    window.drawScene(ctxB, w, h, scene, !showOriginal, foundSet);

    // Draw hint pulsing ring if active
    if (hintSpot !== null) {
      const spots = window.sceneDiffs(scene);
      if (spots[hintSpot]) {
        const hx = spots[hintSpot].x * w;
        const hy = spots[hintSpot].y * h;
        const time = Date.now() * 0.008;
        const radius = w * 0.04 + Math.sin(time) * (w * 0.01);
        ctxB.save();
        ctxB.strokeStyle = '#f1c40f';
        ctxB.lineWidth = 5;
        ctxB.beginPath();
        ctxB.arc(hx, hy, Math.max(12, radius), 0, Math.PI * 2);
        ctxB.stroke();
        ctxB.strokeStyle = '#ffffff';
        ctxB.lineWidth = 2.5;
        ctxB.beginPath();
        ctxB.arc(hx, hy, Math.max(8, radius * 0.8), 0, Math.PI * 2);
        ctxB.stroke();
        ctxB.restore();
      }
    }

    // Draw Loupe magnifier if active
    if (loupeActive && activeHoverCanvas) {
      drawLoupe(activeHoverCanvas, activeHoverCanvas === panelA ? ctxA : ctxB, w, h, scene, activeHoverCanvas === panelA ? false : !showOriginal);
    }
  }

  function drawLoupe(sourceCanvas, sourceCtx, w, h, scene, isMutated) {
    const rx = mousePos.x;
    const ry = mousePos.y;
    if (rx < 0 || ry < 0 || rx > sourceCanvas.clientWidth || ry > sourceCanvas.clientHeight) return;

    const scaleX = w / sourceCanvas.clientWidth;
    const scaleY = h / sourceCanvas.clientHeight;
    const cx = rx * scaleX;
    const cy = ry * scaleY;

    const lensRadius = 80;
    const zoom = 2.0;

    sourceCtx.save();
    sourceCtx.beginPath();
    sourceCtx.arc(cx, cy, lensRadius, 0, Math.PI * 2);
    sourceCtx.clip();

    // Clear and redraw inside lens
    sourceCtx.fillStyle = '#121520';
    sourceCtx.fillRect(cx - lensRadius, cy - lensRadius, lensRadius * 2, lensRadius * 2);

    sourceCtx.save();
    sourceCtx.translate(cx, cy);
    sourceCtx.scale(zoom, zoom);
    sourceCtx.translate(-cx, -cy);

    window.drawScene(sourceCtx, w, h, scene, isMutated, foundSet);
    sourceCtx.restore();

    // Lens border & glass shine
    sourceCtx.strokeStyle = '#f3c669';
    sourceCtx.lineWidth = 4;
    sourceCtx.beginPath();
    sourceCtx.arc(cx, cy, lensRadius, 0, Math.PI * 2);
    sourceCtx.stroke();

    sourceCtx.restore();
  }

  // Animation loop for smooth animations (hint pulse, loupe)
  function animLoop() {
    if (!gameEnded && (hintSpot !== null || loupeActive || flickering)) {
      renderCanvases();
    }
    requestAnimationFrame(animLoop);
  }
  requestAnimationFrame(animLoop);

  // Click handler on panels
  function handlePanelClick(e) {
    if (gameEnded) return;
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const w = canvas.width;
    const h = canvas.height;
    const scaleX = w / canvas.clientWidth;
    const scaleY = h / canvas.clientHeight;
    const normX = clickX / canvas.clientWidth;
    const normY = clickY / canvas.clientHeight;

    const scene = window.SCENES[currentSceneIndex];
    const spots = window.sceneDiffs(scene);

    let foundIndex = -1;
    for (let i = 0; i < spots.length; i++) {
      if (foundSet.has(i)) continue;
      const spot = spots[i];
      const dx = spot.x - normX;
      const dy = spot.y - normY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // Click tolerance radius (approx 35 pixels normalized)
      if (dist < 0.06) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== -1) {
      // Correct!
      foundSet.add(foundIndex);
      streak++;
      const bonus = streak * 50;
      score += 100 + bonus;
      soundSuccess();
      saveProgress(currentSceneIndex, foundSet.size);

      if (hintSpot === foundIndex) {
        hintSpot = null;
        if (hintTimer) clearTimeout(hintTimer);
      }

      updateHUD();
      renderCanvases();

      if (foundSet.size >= 20) {
        stopTimer();
        soundWin();
        saveProgress(currentSceneIndex, 20);
        triggerWin();
      }
    } else {
      // Miss!
      hearts--;
      streak = 0;
      soundError();
      updateHUD();

      // Flash red frame border
      const frame = canvas.closest('.canvas-frame');
      if (frame) {
        frame.style.borderColor = 'var(--danger)';
        setTimeout(() => {
          frame.style.borderColor = 'var(--border-color)';
        }, 300);
      }

      if (hearts <= 0) {
        stopTimer();
        soundLose();
        triggerLose("Out of Hearts!");
      }
    }
  }

  if (panelA) {
    panelA.addEventListener('click', handlePanelClick);
    panelA.addEventListener('mousemove', (e) => {
      const rect = panelA.getBoundingClientRect();
      mousePos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      activeHoverCanvas = panelA;
    });
    panelA.addEventListener('mouseleave', () => { activeHoverCanvas = null; });
  }

  if (panelB) {
    panelB.addEventListener('click', handlePanelClick);
    panelB.addEventListener('mousemove', (e) => {
      const rect = panelB.getBoundingClientRect();
      mousePos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      activeHoverCanvas = panelB;
    });
    panelB.addEventListener('mouseleave', () => { activeHoverCanvas = null; });
  }

  // Toolbar Actions
  if (btnHint) {
    btnHint.addEventListener('click', () => {
      if (gameEnded) return;
      if (hintsLeft <= 0) return;
      const scene = window.SCENES[currentSceneIndex];
      const spots = window.sceneDiffs(scene);
      const unfound = [];
      for (let i = 0; i < spots.length; i++) {
        if (!foundSet.has(i)) unfound.push(i);
      }
      if (unfound.length === 0) return;

      hintsLeft--;
      hintSpot = unfound[Math.floor(Math.random() * unfound.length)];
      soundHint();
      renderCanvases();

      if (hintTimer) clearTimeout(hintTimer);
      hintTimer = setTimeout(() => {
        hintSpot = null;
      }, 4000);
    });
  }

  if (btnFlicker) {
    btnFlicker.addEventListener('click', () => {
      if (gameEnded || flickering) return;
      flickering = true;
      let count = 0;
      const flickerInterval = setInterval(() => {
        flickering = !flickering;
        renderCanvases();
        count++;
        if (count >= 8) {
          clearInterval(flickerInterval);
          flickering = false;
          renderCanvases();
        }
      }, 250);
    });
  }

  if (btnLoupe) {
    btnLoupe.addEventListener('click', () => {
      loupeActive = !loupeActive;
      if (btnLoupe) {
        btnLoupe.style.borderColor = loupeActive ? 'var(--accent-gold)' : 'var(--border-color)';
        btnLoupe.style.color = loupeActive ? 'var(--accent-gold)' : 'var(--text-primary)';
      }
      renderCanvases();
    });
  }

  if (btnLevels) {
    btnLevels.addEventListener('click', () => {
      openLevelsModal();
    });
  }

  if (btnRestart) {
    btnRestart.addEventListener('click', () => {
      initScene(currentSceneIndex);
    });
  }

  if (selDiff) {
    selDiff.addEventListener('change', () => {
      initScene(currentSceneIndex);
    });
  }

  // Overlays (Levels, Win, Lose)
  function showOverlay(title, htmlContent) {
    if (!overlay) return;
    const titleEl = document.getElementById('overlayTitle');
    const contentEl = document.getElementById('overlayContent');
    if (titleEl) titleEl.textContent = title;
    if (contentEl) contentEl.innerHTML = htmlContent;
    overlay.style.display = 'flex';
  }

  function hideOverlay() {
    if (overlay) overlay.style.display = 'none';
  }

  function openLevelsModal() {
    stopTimer();
    const prog = loadProgress();
    let html = '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; max-height: 65vh; overflow-y: auto; padding: 10px;">';
    
    window.SCENES.forEach((scene, idx) => {
      const best = prog[idx] || 0;
      const isComplete = best >= 20;
      html += `
        <div class="level-card" data-scene="${idx}" style="background: var(--bg-panel); border: 1px solid var(--border-color); border-radius: 10px; padding: 10px; cursor: pointer; text-align: left; transition: all 0.2s;">
          <div style="font-size: 0.75rem; color: var(--accent-gold); font-weight: 600; margin-bottom: 4px;">${scene.world}</div>
          <div style="font-size: 0.9rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${scene.name}</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary); display: flex; justify-content: space-between;">
            <span>Found:</span>
            <strong style="color: ${isComplete ? 'var(--success)' : 'var(--text-primary)'}">${best}/20</strong>
          </div>
        </div>
      `;
    });
    html += '</div>';
    html += '<div style="margin-top: 15px;"><button class="btn btn-primary" id="btnCloseModal" style="margin: 0 auto;">Resume Game</button></div>';

    showOverlay('🗺️ World & Level Select', html);

    // Bind clicks
    if (overlay) {
      overlay.querySelectorAll('.level-card').forEach(card => {
        card.addEventListener('click', (e) => {
          const sIdx = parseInt(card.getAttribute('data-scene'), 10);
          hideOverlay();
          initScene(sIdx);
        });
      });
      const closeBtn = document.getElementById('btnCloseModal');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          hideOverlay();
          startTimer();
        });
      }
    }
  }

  function triggerWin() {
    gameEnded = 'win';
    const nextIdx = (currentSceneIndex + 1) % TOTAL_SCENES;
    const html = `
      <div style="font-size: 1.1rem; color: var(--text-primary); margin-bottom: 10px;">
        ✨ Magnificent! You found all 20 differences in <strong>${window.SCENES[currentSceneIndex].name}</strong>!
      </div>
      <div style="font-size: 1.3rem; font-weight: 700; color: var(--accent-gold); margin-bottom: 20px;">
        Final Score: ${score} points
      </div>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-primary" id="btnNextLevel">Next Picture ➡️</button>
        <button class="btn" id="btnWinLevels">🗺️ Level Select</button>
        <button class="btn" id="btnWinRestart">🔄 Play Again</button>
      </div>
    `;
    showOverlay('🏆 Level Complete!', html);

    if (overlay) {
      const nextBtn = document.getElementById('btnNextLevel');
      if (nextBtn) nextBtn.addEventListener('click', () => { hideOverlay(); initScene(nextIdx); });
      const levBtn = document.getElementById('btnWinLevels');
      if (levBtn) levBtn.addEventListener('click', () => { hideOverlay(); openLevelsModal(); });
      const resBtn = document.getElementById('btnWinRestart');
      if (resBtn) resBtn.addEventListener('click', () => { hideOverlay(); initScene(currentSceneIndex); });
    }
  }

  function triggerLose(reason) {
    gameEnded = 'lose';
    const html = `
      <div style="font-size: 1.1rem; color: var(--danger); margin-bottom: 10px;">
        ❌ ${reason}
      </div>
      <div style="font-size: 1rem; color: var(--text-secondary); margin-bottom: 20px;">
        You found ${foundSet.size}/20 differences before running out. Don't give up!
      </div>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-primary" id="btnRetry">🔄 Try Again</button>
        <button class="btn" id="btnLoseLevels">🗺️ Level Select</button>
      </div>
    `;
    showOverlay('Game Over', html);

    if (overlay) {
      const retryBtn = document.getElementById('btnRetry');
      if (retryBtn) retryBtn.addEventListener('click', () => { hideOverlay(); initScene(currentSceneIndex); });
      const levBtn = document.getElementById('btnLoseLevels');
      if (levBtn) levBtn.addEventListener('click', () => { hideOverlay(); openLevelsModal(); });
    }
  }

  // URL Shot Modes handling (?shot=play|levels|night|win)
  function handleShotModes() {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    if (!shot) {
      initScene(0);
      return;
    }

    if (shot === 'play') {
      // picture 1 with 14 found, 6 left, mid timer, streak 5
      const found14 = Array.from({length: 14}, (_, i) => i);
      initScene(0, found14, 5, 1400);
      timeLeft = maxTime / 2;
    } else if (shot === 'levels') {
      initScene(0);
      openLevelsModal();
    } else if (shot === 'night') {
      // Night Market picture (index 3, Lantern Alley) with 11 found
      const found11 = Array.from({length: 11}, (_, i) => i);
      initScene(3, found11, 3, 1100);
    } else if (shot === 'win') {
      // win overlay with 20 found on picture 0
      const found20 = Array.from({length: 20}, (_, i) => i);
      initScene(0, found20, 10, 3000);
      stopTimer();
      triggerWin();
    } else {
      initScene(0);
    }
  }

  // Window resize handler
  window.addEventListener('resize', () => {
    renderCanvases();
  });

  // Start app
  handleShotModes();
})();
