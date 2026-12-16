// Слои города рисуем один раз при изменении размера. В кадре смещаем готовые полосы.
function createScenery(width, height, ground) {
  function surface(w) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = height;
    return canvas.getContext("2d");
  }

  // При возврате к прежнему размеру сохраняем тот же силуэт города.
  let seed = 41;
  function random(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * n);
  }

  const sky = surface(width);
  const sunset = sky.createLinearGradient(0, 0, 0, ground);
  sunset.addColorStop(0, "#151746");
  sunset.addColorStop(0.35, "#493782");
  sunset.addColorStop(0.6, "#a45296");
  sunset.addColorStop(0.82, "#ff997b");
  sunset.addColorStop(1, "#ffcb82");
  sky.fillStyle = sunset;
  sky.fillRect(0, 0, width, ground);

  const moonX = Math.round(width * 0.81);
  const moonY = 30;
  const glow = sky.createRadialGradient(moonX, moonY, 8, moonX, moonY, 26);
  glow.addColorStop(0, "#ffc77577");
  glow.addColorStop(1, "#ffa46b00");
  sky.fillStyle = glow;
  sky.fillRect(moonX - 26, moonY - 26, 52, 52);

  function disc(radius, color) {
    sky.fillStyle = color;
    for (let y = -radius; y <= radius; y++) {
      const dx = Math.round(Math.sqrt((radius + 0.25) ** 2 - y ** 2));
      sky.fillRect(moonX - dx, moonY + y, dx * 2 + 1, 1);
    }
  }
  disc(11, "#ffbc7938");
  disc(10, "#ffd17c");
  disc(9, "#fff3bb");
  sky.fillStyle = "#ffda8d";
  sky.fillRect(moonX - 7, moonY - 1, 3, 3);
  sky.fillRect(moonX - 5, moonY - 3, 3, 3);
  sky.fillRect(moonX - 3, moonY + 4, 2, 2);
  sky.fillRect(moonX + 3, moonY - 6, 2, 2);
  sky.fillRect(moonX + 5, moonY - 5, 1, 2);

  const stars = [];
  for (let i = 0; i < width / 2; i++) {
    const x = random(width),
      y = random(38);
    if (Math.hypot(x - moonX, y - moonY) > 12) {
      stars.push({ x, y, phase: random(20), large: i % 12 === 0 });
    }
  }

  function cloud(x, y, size) {
    sky.fillStyle = "#9456a0";
    sky.fillRect(x, y, size, 2);
    sky.fillRect(x + 4, y - 2, size - 9, 2);
    sky.fillRect(x + 7, y - 4, 9, 2);
    sky.fillRect(x + 9, y - 5, 5, 1);
    sky.fillStyle = "#e27da0";
    sky.fillRect(x - 2, y + 2, size + 8, 1);
    sky.fillRect(x + size - 7, y + 4, 10, 1);
    sky.fillStyle = "#ffc09f";
    sky.fillRect(x + size - 2, y + 2, 6, 1);
  }
  cloud(-4, 32, 27);
  cloud(Math.round(width * 0.32), 43, 26);
  cloud(moonX - 24, 37, 21);
  cloud(width - 13, 30, 20);

  function skyline(parallax, base, side, windows, min, range) {
    const layer = surface(width + 90);
    for (let x = -6; x < layer.canvas.width;) {
      const w = 7 + random(11);
      const top = ground - min - random(range);
      layer.fillStyle = base;
      layer.fillRect(x, top, w, ground - top);
      if (random(3) === 0) layer.fillRect(x + 2, top - 2, w - 5, 2);
      if (w >= 12 && random(3) === 0) {
        layer.fillRect(x + 4, top - 7, 1, 7);
        layer.fillStyle = "#ff8e9b";
        layer.fillRect(x + 4, top - 8, 1, 1);
      }
      layer.fillStyle = side;
      layer.fillRect(x + w - 3, top, 3, ground - top);
      layer.fillRect(x, top, w, 1);
      for (let y = top + 3; y < ground - 1; y += 4) {
        for (let col = x + 2; col < x + w - 3; col += 3) {
          if (random(10) < 5) continue;
          layer.fillStyle = windows[random(windows.length)];
          layer.fillRect(col, y, 1 + random(2), 2);
        }
      }
      x += w + random(3);
    }
    return { image: layer.canvas, parallax };
  }

  const layers = [
    skyline(0.1, "#673e83", "#875288", ["#bb6891", "#945798"], 15, 17),
    skyline(0.27, "#35295f", "#503572", ["#8053a0", "#ffae85", "#c86092"], 10, 20),
    skyline(0.55, "#161936", "#232049", ["#464080", "#7559ad", "#ffbd7d"], 5, 12),
  ];

  function draw(ctx, distance, time) {
    ctx.drawImage(sky.canvas, 0, 0);
    ctx.fillStyle = "#fff4d5";
    for (const { x, y, phase, large } of stars) {
      ctx.globalAlpha = 0.65 + 0.35 * Math.sin(time * 1.8 + phase);
      ctx.fillRect(x, y, 1, 1);
      if (large) {
        ctx.globalAlpha *= 0.6;
        ctx.fillRect(x - 1, y, 3, 1);
        ctx.fillRect(x, y - 1, 1, 3);
      }
    }
    ctx.globalAlpha = 1;

    // В меню птицы продолжают лететь, даже когда город неподвижен.
    const flockX = width + 15 - Math.floor((time * 13 + distance * 0.12) % (width * 2));
    ctx.fillStyle = "#2b2256";
    for (let i = 0; i < 3; i++) {
      const x = flockX + i * 7;
      const y = 31 + (i === 1 ? 3 : 0);
      const wing = Math.sin(time * 9 + i) > 0 ? -1 : 0;
      ctx.fillRect(x, y + wing, 2, 1);
      ctx.fillRect(x + 2, y + 1, 1, 1);
      ctx.fillRect(x + 3, y + wing, 2, 1);
    }
    for (const layer of layers) {
      const dx = Math.floor(distance * layer.parallax) % layer.image.width;
      ctx.drawImage(layer.image, -dx, 0);
      ctx.drawImage(layer.image, layer.image.width - dx, 0);
    }

    ctx.fillStyle = "#11142e";
    ctx.fillRect(0, ground, width, height - ground);
    ctx.fillStyle = "#84f4d0";
    ctx.fillRect(0, ground, width, 2);
    ctx.fillStyle = "#367e90";
    ctx.fillRect(0, ground + 2, width, 1);
    ctx.fillStyle = "#262851";
    ctx.fillRect(0, ground + 3, width, 4);
    for (let x = -Math.floor(distance % 16); x < width; x += 16) {
      ctx.fillStyle = "#161932";
      ctx.fillRect(x, ground + 3, 1, 4);
      ctx.fillStyle = "#464572";
      ctx.fillRect(x + 1, ground + 3, 12, 1);
      ctx.fillStyle = "#2d3059";
      ctx.fillRect(x + 5, ground + 11, 8, 2);
    }
  }

  return { draw };
}
