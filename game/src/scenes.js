(function() {
  function getRng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function() {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function drawBoat(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(22, 0);
    ctx.lineTo(13, 10);
    ctx.lineTo(-13, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-2, -18, 4, 18);
    ctx.beginPath();
    ctx.moveTo(2, -16);
    ctx.lineTo(16, -9);
    ctx.lineTo(2, -2);
    ctx.closePath();
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.restore();
  }

  function drawHouse(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = c;
    ctx.fillRect(-18, -12, 36, 28);
    ctx.fillStyle = "#c0392b";
    ctx.beginPath();
    ctx.moveTo(-22, -12);
    ctx.lineTo(0, -30);
    ctx.lineTo(22, -12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f1c40f";
    ctx.fillRect(-5, -4, 4, 8);
    ctx.fillRect(3, -4, 4, 8);
    ctx.fillStyle = "#2c3e50";
    ctx.fillRect(-4, 4, 8, 12);
    ctx.restore();
  }

  function drawStall(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = "#795548";
    ctx.fillRect(-16, -5, 32, 22);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-20, -18);
    ctx.lineTo(20, -18);
    ctx.lineTo(15, -8);
    ctx.lineTo(-15, -8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillRect(-12, -16, 6, 8);
    ctx.fillRect(2, -16, 6, 8);
    ctx.restore();
  }

  function drawArch(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.strokeStyle = c;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 16, Math.PI, 0, false);
    ctx.stroke();
    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.arc(-6, 4, 5, 0, Math.PI * 2);
    ctx.arc(6, 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTree(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = "#8d6e63";
    ctx.fillRect(-3, 0, 6, 22);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(0, -10, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLantern(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(0, -12);
    ctx.stroke();
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f1c40f";
    ctx.fillRect(-3, -12, 6, 5);
    ctx.restore();
  }

  function drawBalloon(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.strokeStyle = "#7f8c8d";
    ctx.beginPath();
    ctx.moveTo(0, 16);
    ctx.lineTo(0, 0);
    ctx.stroke();
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(0, -10, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d35400";
    ctx.fillRect(-3, 13, 6, 4);
    ctx.restore();
  }

  function drawTent(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(-18, 12);
    ctx.lineTo(18, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#2c3e50";
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(-6, 12);
    ctx.lineTo(6, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCactus(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = c;
    ctx.fillRect(-4, -18, 8, 30);
    ctx.fillRect(-12, -8, 7, 12);
    ctx.fillRect(-12, -14, 5, 7);
    ctx.fillRect(5, -4, 7, 10);
    ctx.fillRect(7, -10, 5, 7);
    ctx.restore();
  }

  function drawCoral(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-8, 16);
    ctx.quadraticCurveTo(-12, 0, -20, -8);
    ctx.quadraticCurveTo(-8, -4, 0, 16);
    ctx.quadraticCurveTo(8, -4, 20, -8);
    ctx.quadraticCurveTo(12, 0, 8, 16);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBookshelf(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = "#4e342e";
    ctx.fillRect(-16, -22, 32, 44);
    ctx.fillStyle = c;
    ctx.fillRect(-12, -18, 6, 18);
    ctx.fillRect(-4, -18, 5, 18);
    ctx.fillRect(3, -18, 7, 18);
    ctx.fillStyle = "#3e2723";
    ctx.fillRect(-16, 0, 32, 3);
    ctx.fillStyle = "#e67e22";
    ctx.fillRect(-12, 4, 6, 16);
    ctx.fillRect(-4, 4, 7, 16);
    ctx.restore();
  }

  function drawShrineGate(ctx, x, y, s, c) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.shadowOffsetX = 0;
    ctx.fillStyle = c;
    ctx.fillRect(-15, -22, 5, 38);
    ctx.fillRect(10, -22, 5, 38);
    ctx.fillRect(-22, -26, 44, 5);
    ctx.fillRect(-18, -19, 36, 3);
    ctx.restore();
  }

  const SCENES = [
    // Harbor
    { world: "Harbor", name: "Morning Tides", seed: 101, sky: ["#4a90e2", "#f5a623"], ground: "#7f8c8d", accent: "#e74c3c", kind: "harbor" },
    { world: "Harbor", name: "Sunset Docks", seed: 102, sky: ["#d35400", "#8e44ad"], ground: "#5d6d7e", accent: "#f1c40f", kind: "harbor" },
    { world: "Harbor", name: "Stormy Pier", seed: 103, sky: ["#2c3e50", "#7f8c8d"], ground: "#34495e", accent: "#e67e22", kind: "harbor" },

    // Night Market
    { world: "Night Market", name: "Lantern Alley", seed: 201, sky: ["#0b0c10", "#1f2833"], ground: "#222222", accent: "#66fcf1", kind: "market" },
    { world: "Night Market", name: "Bazaar Stalls", seed: 202, sky: ["#140824", "#3b1443"], ground: "#2c1635", accent: "#ff007f", kind: "market" },
    { world: "Night Market", name: "Midnight Souk", seed: 203, sky: ["#050505", "#1a0033"], ground: "#111111", accent: "#ffbf00", kind: "market" },

    // Glasshouse
    { world: "Glasshouse", name: "Botanical Dome", seed: 301, sky: ["#203a43", "#2c5364"], ground: "#27ae60", accent: "#e056fd", kind: "glass" },
    { world: "Glasshouse", name: "Orchid Atrium", seed: 302, sky: ["#134e5e", "#71b280"], ground: "#1e8449", accent: "#f39c12", kind: "glass" },
    { world: "Glasshouse", name: "Tropical Conservatory", seed: 303, sky: ["#0f2027", "#203a43"], ground: "#196f3d", accent: "#00d2d3", kind: "glass" },

    // Old Library
    { world: "Old Library", name: "Grand Archives", seed: 401, sky: ["#2c1810", "#4a2511"], ground: "#5d4037", accent: "#ffd700", kind: "library" },
    { world: "Old Library", name: "Ancient Codex Hall", seed: 402, sky: ["#1a0f0a", "#3b2219"], ground: "#4e342e", accent: "#ff6b6b", kind: "library" },
    { world: "Old Library", name: "Forbidden Stacks", seed: 403, sky: ["#0d0806", "#261712"], ground: "#3e2723", accent: "#4cd137", kind: "library" },

    // Balloon Fair
    { world: "Balloon Fair", name: "Sky High Festival", seed: 501, sky: ["#00b4d8", "#90e0ef"], ground: "#80ed99", accent: "#ff007f", kind: "balloon" },
    { world: "Balloon Fair", name: "Cloud Parade", seed: 502, sky: ["#48cae4", "#ade8f4"], ground: "#57cc99", accent: "#ffb703", kind: "balloon" },
    { world: "Balloon Fair", name: "Sunset Ascent", seed: 503, sky: ["#ff70a6", "#ff9770"], ground: "#70c1b3", accent: "#ffe66d", kind: "balloon" },

    // Snow Shrine
    { world: "Snow Shrine", name: "Winter Sanctuary", seed: 601, sky: ["#243b55", "#4b79a1"], ground: "#ecf0f1", accent: "#e74c3c", kind: "snow" },
    { world: "Snow Shrine", name: "Frozen Torii", seed: 602, sky: ["#141e30", "#243b55"], ground: "#dfe6e9", accent: "#00cec9", kind: "snow" },
    { world: "Snow Shrine", name: "Blizzard Pagoda", seed: 603, sky: ["#0f2027", "#2c3e50"], ground: "#b2bec3", accent: "#fdcb6e", kind: "snow" },

    // Desert Caravan
    { world: "Desert Caravan", name: "Oasis Camp", seed: 701, sky: ["#f2994a", "#f2c94c"], ground: "#e59866", accent: "#9b59b6", kind: "desert" },
    { world: "Desert Caravan", name: "Dune Ridge", seed: 702, sky: ["#eb5757", "#f2994a"], ground: "#d35400", accent: "#3498db", kind: "desert" },
    { world: "Desert Caravan", name: "Starry Erg", seed: 703, sky: ["#2c3e50", "#d35400"], ground: "#ba4a00", accent: "#f1c40f", kind: "desert" },

    // Coral Reef
    { world: "Coral Reef", name: "Sunken Lagoon", seed: 801, sky: ["#005c8a", "#00b4d8"], ground: "#03396c", accent: "#ff6b81", kind: "reef" },
    { world: "Coral Reef", name: "Abyssal Garden", seed: 802, sky: ["#03045e", "#0077b6"], ground: "#023e8a", accent: "#ffbe0b", kind: "reef" },
    { world: "Coral Reef", name: "Neon Trench", seed: 803, sky: ["#0b090a", "#161a1d"], ground: "#014f86", accent: "#38b000", kind: "reef" }
  ];

  window.SCENES = SCENES;

  window.sceneDiffs = function(scene) {
    const spots = [];
    const rng = getRng(scene.seed);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const bx = (c + 0.5) / 5;
        const by = 0.25 + (r + 0.5) * 0.15;
        const jx = (rng() - 0.5) * 0.08;
        const jy = (rng() - 0.5) * 0.08;
        spots.push({
          x: Math.max(0.08, Math.min(0.92, bx + jx)),
          y: Math.max(0.2, Math.min(0.88, by + jy)),
          r: 0.035
        });
      }
    }
    return spots;
  };

  window.drawScene = function(ctx, w, h, scene, mutated, found) {
    const rng = getRng(scene.seed);

    // 1. Sky Gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.7);
    grad.addColorStop(0, scene.sky[0]);
    grad.addColorStop(1, scene.sky[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2. Ambient Details in Sky (Stars, Clouds, Birds, Bubbles, Lanterns)
    const ambientCount = 30;
    for (let i = 0; i < ambientCount; i++) {
      const ax = rng() * w;
      const ay = rng() * (h * 0.65);
      const as = rng() * 3 + 1;
      ctx.fillStyle = (i % 3 === 0) ? scene.accent : ((i % 2 === 0) ? "#ffffff" : scene.sky[1]);
      ctx.globalAlpha = rng() * 0.5 + 0.3;

      if (scene.kind === "reef") {
        // Bubbles
        ctx.beginPath();
        ctx.arc(ax, ay, as * 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (scene.kind === "market" || scene.kind === "library" || scene.kind === "snow") {
        // Stars or glowing sparkles
        ctx.fillRect(ax, ay, as * 1.2, as * 1.2);
      } else {
        // Clouds / birds / soft dots
        ctx.beginPath();
        ctx.ellipse(ax, ay, as * 3, as * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1.0;

    // Sun / Moon / Accent orb
    const sunX = w * (0.2 + rng() * 0.6);
    const sunY = h * (0.12 + rng() * 0.18);
    ctx.fillStyle = scene.accent;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(sunX, sunY, w * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // 3. Distant Skyline / Mountains with lit windows
    ctx.fillStyle = scene.sky[1];
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    let curX = 0;
    while (curX < w) {
      const segW = w * (0.08 + rng() * 0.12);
      const peakY = h * (0.42 + rng() * 0.18);
      curX += segW;
      ctx.lineTo(curX, peakY);
    }
    ctx.lineTo(w, h * 0.65);
    ctx.lineTo(w, h * 0.7);
    ctx.lineTo(0, h * 0.7);
    ctx.closePath();
    ctx.fill();

    // Lit windows on skyline/mountains
    ctx.fillStyle = "#ffdb4d";
    for (let wx = w * 0.05; wx < w * 0.95; wx += w * 0.06) {
      if (rng() > 0.3) {
        const wy = h * (0.52 + rng() * 0.1);
        ctx.fillRect(wx, wy, 4, 6);
        ctx.fillRect(wx + 6, wy, 4, 6);
      }
    }

    // 3.5 Layered Background Backdrop (Rolling Hills/Ridges)
    ctx.fillStyle = scene.sky[1];
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68);
    for (let lx = 0; lx <= w; lx += w * 0.15) {
      ctx.quadraticCurveTo(lx + w * 0.075, h * (0.63 + Math.sin(lx * 0.01 + scene.seed) * 0.05), lx + w * 0.15, h * 0.68);
    }
    ctx.lineTo(w, h * 0.7);
    ctx.lineTo(0, h * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1.0;

    // 4. Ground Fill
    ctx.fillStyle = scene.ground;
    ctx.fillRect(0, h * 0.7, w, h * 0.3);

    // 5. Foreground Ground Texture (rich patterns, tufts, pebbles, tiles, ripples)
    ctx.fillStyle = scene.sky[0];
    ctx.globalAlpha = 0.3;
    for (let gx = 10; gx < w; gx += 18) {
      const gy = h * (0.72 + (gx % 5) * 0.04);
      ctx.beginPath();
      if (scene.kind === "desert") {
        ctx.arc(gx, gy, 8, 0, Math.PI);
      } else if (scene.kind === "reef") {
        ctx.arc(gx, gy, 5, 0, Math.PI * 2);
      } else if (scene.kind === "snow") {
        ctx.fillRect(gx, gy, 6, 3);
      } else {
        ctx.moveTo(gx, gy + 8);
        ctx.lineTo(gx + 4, gy);
        ctx.lineTo(gx + 8, gy + 8);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // 6. Midground Row of Detailed Structures (Dense & Thematic)
    const structCount = 9;
    for (let i = 0; i < structCount; i++) {
      const sx = w * ((i + 0.5) / structCount + (rng() - 0.5) * 0.04);
      const sy = h * 0.67;
      const scale = w * 0.0011;
      const col = (i % 2 === 0) ? scene.accent : "#ffffff";

      if (scene.kind === "harbor") {
        if (i % 3 === 0) drawHouse(ctx, sx, sy - 10, scale, col);
        else if (i % 3 === 1) drawBoat(ctx, sx, sy - 5, scale, col);
        else drawStall(ctx, sx, sy - 8, scale, col);
      } else if (scene.kind === "market") {
        if (i % 2 === 0) drawStall(ctx, sx, sy - 8, scale, col);
        else drawLantern(ctx, sx, sy - 20, scale, col);
      } else if (scene.kind === "glass") {
        if (i % 2 === 0) drawArch(ctx, sx, sy - 12, scale, col);
        else drawTree(ctx, sx, sy - 10, scale, col);
      } else if (scene.kind === "library") {
        if (i % 2 === 0) drawBookshelf(ctx, sx, sy - 12, scale, col);
        else drawHouse(ctx, sx, sy - 10, scale, col);
      } else if (scene.kind === "balloon") {
        if (i % 2 === 0) drawBalloon(ctx, sx, sy - 20, scale, col);
        else drawHouse(ctx, sx, sy - 10, scale, col);
      } else if (scene.kind === "snow") {
        if (i % 2 === 0) drawShrineGate(ctx, sx, sy - 12, scale, col);
        else drawTree(ctx, sx, sy - 10, scale, col);
      } else if (scene.kind === "desert") {
        if (i % 2 === 0) drawTent(ctx, sx, sy - 10, scale, col);
        else drawCactus(ctx, sx, sy - 12, scale, col);
      } else if (scene.kind === "reef") {
        if (i % 2 === 0) drawCoral(ctx, sx, sy - 10, scale, col);
        else drawArch(ctx, sx, sy - 12, scale, col);
      }
    }

    // 7. Difference Items (Slightly smaller so they hide in the scene, same spots & mutations)
    const spots = window.sceneDiffs(scene);
    spots.forEach((spot, i) => {
      const px = spot.x * w;
      const py = spot.y * h;
      const isMutated = mutated && ((i * 7 + scene.seed) % 3 === 0);

      let itemColor = scene.accent;
      let scaleMod = 1.0;
      let skip = false;
      let double = false;

      if (isMutated) {
        const mutType = i % 4;
        if (mutType === 0) itemColor = "#ffffff";
        else if (mutType === 1) skip = true;
        else if (mutType === 2) double = true;
        else scaleMod = -1.0;
      }

      if (!skip) {
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(scaleMod * 0.75, 0.75); // Slightly smaller to hide in scene
        ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 3;
        ctx.shadowOffsetX = 0;
        ctx.fillStyle = itemColor;
        ctx.strokeStyle = itemColor;
        ctx.lineWidth = 2;

        const it = i % 4;
        if (it === 0) {
          ctx.beginPath();
          for (let p = 0; p < 5; p++) {
            const angle = (p * Math.PI * 2) / 5 - Math.PI / 2;
            const rx = Math.cos(angle) * 10;
            const ry = Math.sin(angle) * 10;
            if (p === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          }
          ctx.closePath();
          ctx.fill();
        } else if (it === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (it === 2) {
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(8, 0);
          ctx.lineTo(0, 10);
          ctx.lineTo(-8, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, 10, 6, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        if (double) {
          ctx.translate(14, 0);
          ctx.beginPath();
          ctx.arc(0, 0, 6, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // Found marker ring / checkmark
      const isFound = found && (Array.isArray(found) ? found.includes(i) : (found instanceof Set ? found.has(i) : found[i]));
      if (isFound) {
        ctx.save();
        // Larger gold found-ring
        ctx.strokeStyle = "#f1c40f";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(px, py, w * 0.038, 0, Math.PI * 2);
        ctx.stroke();

        // White inner ring
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, w * 0.031, 0, Math.PI * 2);
        ctx.stroke();

        // Checkmark
        ctx.strokeStyle = "#2ecc71";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px - 6, py);
        ctx.lineTo(px - 2, py + 5);
        ctx.lineTo(px + 8, py - 5);
        ctx.stroke();
        ctx.restore();
      }
    });

    // 8. Subtle Vignette
    const vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(1, "rgba(0, 0, 0, 0.4)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  };
})();
