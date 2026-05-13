// ─── Hex ↔ HSL ↔ RGB conversions ───────────────────────────────────────────

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function rgbToHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0');
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function isValidHex(hex) {
  return /^#([0-9A-Fa-f]{6})$/.test(hex);
}

// ─── Palette generators ──────────────────────────────────────────────────────

function getComplementary(h, s, l) {
  return [
    hslToHex(h, s, l),
    hslToHex((h + 180) % 360, s, l),
    hslToHex(h, s, Math.min(l + 15, 90)),
    hslToHex((h + 180) % 360, s, Math.min(l + 15, 90)),
  ];
}

function getAnalogous(h, s, l) {
  return [
    hslToHex((h - 40 + 360) % 360, s, l),
    hslToHex((h - 20 + 360) % 360, s, l),
    hslToHex(h, s, l),
    hslToHex((h + 20) % 360, s, l),
    hslToHex((h + 40) % 360, s, l),
  ];
}

function getTriadic(h, s, l) {
  return [
    hslToHex(h, s, l),
    hslToHex((h + 120) % 360, s, l),
    hslToHex((h + 240) % 360, s, l),
    hslToHex((h + 60) % 360, s, l),
  ];
}

function getShades(h, s) {
  return [10, 22, 38, 52, 65, 78].map(l => hslToHex(h, s, l));
}

// ─── UI helpers ──────────────────────────────────────────────────────────────

function renderPalette(containerId, colors) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  colors.forEach((hex, i) => {
    const card = document.createElement('div');
    card.className = 'color-card';
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="swatch-block" style="background:${hex}"></div>
      <div class="card-info">
        <div class="card-hex">${hex.toUpperCase()}</div>
        <div class="card-copy">click to copy</div>
      </div>
    `;
    card.addEventListener('click', () => copyToClipboard(hex.toUpperCase()));
    container.appendChild(card);
  });
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => showToast(`Copied ${text}`));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function generate(hex) {
  if (!isValidHex(hex)) {
    document.getElementById('errorMsg').textContent = 'Please enter a valid hex like #A1B2C3';
    return;
  }
  document.getElementById('errorMsg').textContent = '';

  const rgb = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(rgb);

  renderPalette('complementary', getComplementary(h, s, l));
  renderPalette('analogous',     getAnalogous(h, s, l));
  renderPalette('triadic',       getTriadic(h, s, l));
  renderPalette('shades',        getShades(h, s));

  // sync UI
  document.getElementById('swatch').style.background = hex;
  document.getElementById('colorPicker').value = hex;
  document.getElementById('hexInput').value = hex.toUpperCase();

  // update blob color for fun
  document.querySelector('.blob-1').style.background = hex;
}

// ─── Event listeners ─────────────────────────────────────────────────────────

const hexInput    = document.getElementById('hexInput');
const colorPicker = document.getElementById('colorPicker');
const generateBtn = document.getElementById('generateBtn');

generateBtn.addEventListener('click', () => {
  const val = hexInput.value.trim();
  generate(val.startsWith('#') ? val : '#' + val);
});

hexInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') generateBtn.click();
});

hexInput.addEventListener('input', () => {
  document.getElementById('errorMsg').textContent = '';
});

colorPicker.addEventListener('input', () => {
  const hex = colorPicker.value;
  document.getElementById('swatch').style.background = hex;
  hexInput.value = hex.toUpperCase();
});

colorPicker.addEventListener('change', () => {
  generate(colorPicker.value);
});

// ─── Init ────────────────────────────────────────────────────────────────────
generate('#6C63FF');
