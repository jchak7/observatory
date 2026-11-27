/* Aurora — a tiny WebGL fbm shader behind the glass. Falls back to CSS gradients.
   Tints follow the current chapter via setColors(). Pauses when the tab is hidden
   and renders at half resolution so it stays off the main thread's budget. */
(function () {
  const canvas = document.getElementById('aurora');
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let gl = null;
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) { gl = null; }
  if (!gl) { canvas.classList.add('aurora--css'); window.AURORA = { setColors() {} }; return; }

  const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
  const fs = `
    precision highp float;
    uniform vec2 u_res; uniform float u_t; uniform vec3 u_c1; uniform vec3 u_c2; uniform float u_amt;
    float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*f*(f*(f*6.-15.)+10.);   /* quintic: no visible cell folds */
      return mix(mix(hash(i), hash(i+vec2(1.,0.)), u.x), mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), u.x), u.y); }
    float fbm(vec2 p){ float v = 0., a = .5; mat2 m = mat2(1.5, 0.9, -0.9, 1.5);
      for (int i = 0; i < 4; i++) { v += a * noise(p); p = m * p; a *= .45; } return v; }
    void main(){
      vec2 uv = gl_FragCoord.xy / u_res; vec2 p = uv; p.x *= u_res.x / u_res.y;
      float t = u_t * .03;
      /* two slow, large-scale fields, gently warped */
      float n1 = fbm(p * .9 + vec2(t * .7, -t * .4));
      float n2 = fbm(p * 1.3 - vec2(t * .35, t * .55) + (n1 - .5) * .6);
      /* soft ribbons: bell curves around mid-noise instead of hard thresholds */
      float r1 = exp(-pow((n1 - .55) * 4.2, 2.));
      float r2 = exp(-pow((n2 - .5) * 4.8, 2.));
      /* placement: one glow high-right, one low-left; everything fades toward the centre so text stays crisp */
      float topRight = exp(-pow(length((uv - vec2(.78, .88)) * vec2(1., 1.5)) * 1.35, 2.));
      float lowLeft = exp(-pow(length((uv - vec2(.12, .1)) * vec2(1., 1.4)) * 1.6, 2.));
      vec3 col = u_c1 * (r1 * .55 + .18) * topRight * .9 + u_c2 * (r2 * .5 + .12) * lowLeft * .55;
      col += u_c1 * r2 * .05;                       /* faint dust everywhere */
      col *= u_amt;
      gl_FragColor = vec4(col, 1.) * 0.85;
    }`;
  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.classList.add('aurora--css'); window.AURORA = { setColors() {} }; return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const uRes = U('u_res'), uT = U('u_t'), uC1 = U('u_c1'), uC2 = U('u_c2'), uAmt = U('u_amt');
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // colours as 0..1 vectors; current eases toward target each frame
  const cur = { c1: [159 / 255, 184 / 255, 1], c2: [110 / 255, 231 / 255, 240 / 255] };
  const tgt = { c1: cur.c1.slice(), c2: cur.c2.slice() };
  const toVec = (rgb) => rgb.trim().split(/\s+/).map((v) => Math.min(1, +v / 255));
  window.AURORA = {
    setColors(rgb1, rgb2) { try { tgt.c1 = toVec(rgb1); tgt.c2 = toVec(rgb2); } catch (e) { /* ignore */ } }
  };

  const DPR = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5;
  function resize() { canvas.width = Math.max(2, Math.floor(innerWidth * DPR)); canvas.height = Math.max(2, Math.floor(innerHeight * DPR)); gl.viewport(0, 0, canvas.width, canvas.height); }
  resize(); addEventListener('resize', resize, { passive: true });

  let running = true, start = performance.now(), lastT = 0, frozen = reduce;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running && !frozen) requestAnimationFrame(frame); });
  function frame(now) {
    if (!running) return;
    const t = (now - start) / 1000;
    for (let i = 0; i < 3; i++) { cur.c1[i] += (tgt.c1[i] - cur.c1[i]) * .03; cur.c2[i] += (tgt.c2[i] - cur.c2[i]) * .03; }
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uT, frozen ? 12.0 : t);
    gl.uniform3fv(uC1, cur.c1); gl.uniform3fv(uC2, cur.c2); gl.uniform1f(uAmt, 1.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    lastT = t;
    if (!frozen) requestAnimationFrame(frame);
    else setTimeout(() => requestAnimationFrame(frame), 250); /* colours still follow the chapter, slowly */
  }
  requestAnimationFrame(frame);
})();
