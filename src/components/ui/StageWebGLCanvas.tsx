"use client";

import { useEffect, useRef, useState } from "react";

export type StageTransitionMode = "bottom-left" | "from-left" | "fade";

interface StageWebGLCanvasProps {
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  preloadSrcs: string[];
  transitionMode: StageTransitionMode;
  transitionOrigin: { x: number; y: number };
  isPlaying: boolean;
  muted?: boolean;
  reducedMotion?: boolean;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_currTex;
uniform sampler2D u_nextTex;
uniform vec2 u_res;
uniform vec2 u_currSize;
uniform vec2 u_nextSize;
uniform float u_progress;
uniform float u_time;
uniform vec2 u_pointer;
uniform vec2 u_ptrVel;
uniform float u_hover;
uniform vec2 u_origin;
uniform float u_mode; // 0 = bottom-left radial bloom, 1 = left curtain wipe, 2 = smooth film dissolve
uniform float u_playing;

vec2 coverUv(vec2 uv, vec2 res, vec2 imgSize, float zoom, vec2 offset) {
  float resAspect = res.x / max(res.y, 1.0);
  float imgAspect = imgSize.x / max(imgSize.y, 1.0);
  vec2 scale = vec2(1.0);

  if (resAspect > imgAspect) {
    scale.y = imgAspect / resAspect;
  } else {
    scale.x = resAspect / imgAspect;
  }

  vec2 centered = (uv - 0.5) * scale / max(zoom, 0.001) + 0.5 + offset;
  return clamp(centered, 0.002, 0.998);
}

vec2 containPortraitUv(vec2 uv, vec2 res, vec2 imgSize, float zoom, vec2 offset, out float inBox, out vec2 localUv) {
  float resAspect = res.x / max(res.y, 1.0);
  float imgAspect = imgSize.x / max(imgSize.y, 1.0);
  float fgHeight = 0.90;
  float fgWidth = fgHeight * imgAspect / resAspect;
  vec2 halfSize = vec2(fgWidth * 0.5, fgHeight * 0.5);
  vec2 delta = (uv - 0.5) / max(zoom, 0.001) + offset * 0.3;
  localUv = (delta / max(halfSize, vec2(0.0001))) * 0.5 + 0.5;
  vec2 aspectDelta = delta * vec2(resAspect, 1.0);
  vec2 aspectHalf = halfSize * vec2(resAspect, 1.0);
  float r = 0.024;
  vec2 q = abs(aspectDelta) - (aspectHalf - r);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  inBox = 1.0 - smoothstep(-0.003, 0.003, d);
  return clamp(localUv, 0.002, 0.998);
}

vec3 sampleStageTexture(sampler2D tex, vec2 baseUv, vec2 res, vec2 imgSize, float zoom, vec2 offset, float chroma) {
  float resAspect = res.x / max(res.y, 1.0);
  float imgAspect = imgSize.x / max(imgSize.y, 1.0);
  if (imgAspect / max(resAspect, 0.001) < 0.72) {
    vec2 bgUv = coverUv(baseUv, res, imgSize, zoom * 1.12, offset);
    vec2 bOff = vec2(0.018, 0.028);
    vec3 bgCol = (
      texture(tex, bgUv).rgb +
      texture(tex, clamp(bgUv + vec2(bOff.x, 0.0), 0.002, 0.998)).rgb +
      texture(tex, clamp(bgUv - vec2(bOff.x, 0.0), 0.002, 0.998)).rgb +
      texture(tex, clamp(bgUv + vec2(0.0, bOff.y), 0.002, 0.998)).rgb +
      texture(tex, clamp(bgUv - vec2(0.0, bOff.y), 0.002, 0.998)).rgb
    ) * 0.2 * 0.34;

    float inBox = 0.0;
    vec2 localUv = vec2(0.0);
    vec2 fgUv = containPortraitUv(baseUv, res, imgSize, zoom, offset, inBox, localUv);
    vec3 fgCol = vec3(
      texture(tex, clamp(fgUv + vec2(chroma, 0.0), 0.002, 0.998)).r,
      texture(tex, fgUv).g,
      texture(tex, clamp(fgUv - vec2(chroma, 0.0), 0.002, 0.998)).b
    );
    float edgeDist = max(abs(localUv.x - 0.5), abs(localUv.y - 0.5));
    float border = smoothstep(0.01, 0.002, abs(edgeDist - 0.5)) * inBox;
    vec3 framed = mix(fgCol, vec3(0.957, 0.937, 0.914), border * 0.14);
    return mix(bgCol, framed, inBox);
  }
  vec2 uvCover = coverUv(baseUv, res, imgSize, zoom, offset);
  return vec3(
    texture(tex, clamp(uvCover + vec2(chroma, 0.0), 0.002, 0.998)).r,
    texture(tex, uvCover).g,
    texture(tex, clamp(uvCover - vec2(chroma, 0.0), 0.002, 0.998)).b
  );
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 aspectUv = vec2(v_uv.x * aspect, v_uv.y);
  vec2 aspectOrigin = vec2(u_origin.x * aspect, u_origin.y);

  // Smooth continuous 24fps crane dolly + subtle tactile pointer depth
  float driftX = sin(u_time * 0.24) * 0.011 * u_playing;
  float driftY = cos(u_time * 0.17) * 0.008 * u_playing;

  // Fluid circular wake distortion localized tightly under fast cursor velocity
  vec2 ptrAspect = vec2(u_pointer.x * aspect, u_pointer.y);
  float ptrDist = distance(aspectUv, ptrAspect);
  float wakeEnvelope = exp(-ptrDist * ptrDist * 14.0) * u_hover;
  vec2 wakeRipple = u_ptrVel * wakeEnvelope * 1.45;

  vec2 ptrShift = (u_pointer - 0.5) * mix(0.006, 0.022, u_hover) + vec2(driftX, driftY) - wakeRipple;

  float reveal = 1.0;
  float seamMask = 0.0;
  vec2 refractDir = vec2(0.0);

  if (u_progress < 0.999) {
    float bell = sin(clamp(u_progress, 0.0, 1.0) * 3.14159265);

    if (u_mode < 0.5) {
      // Bottom-Left PiP radial optical expansion wave across the full screen
      float waveNoise = sin(v_uv.x * 8.0 + u_time * 1.8) * 0.016
                      + cos(v_uv.y * 7.0 - u_time * 1.4) * 0.016;
      float dist = distance(aspectUv, aspectOrigin) + waveNoise;
      float maxRadius = distance(vec2(aspect, 0.0), aspectOrigin) + 0.22;
      float front = mix(0.02, maxRadius, u_progress);

      reveal = 1.0 - smoothstep(front - 0.16, front + 0.04, dist);
      seamMask = exp(-pow((dist - front) * 9.5, 2.0)) * bell;
      vec2 radialVec = aspectUv - aspectOrigin;
      refractDir = (length(radialVec) > 0.0001 ? normalize(radialVec) : vec2(1.0, -1.0)) * seamMask * 0.028;
    } else if (u_mode < 1.5) {
      // Directional horizontal sweep from Left -> Right for Previous gesture
      float wave = sin(v_uv.y * 5.0 + u_time * 1.5) * 0.025;
      float coord = v_uv.x * 0.85 + v_uv.y * 0.15 + wave;
      float thresh = mix(-0.18, 1.18, u_progress);
      reveal = 1.0 - smoothstep(thresh - 0.16, thresh + 0.06, coord);
      seamMask = exp(-pow((coord - thresh) * 9.0, 2.0)) * bell;
      refractDir = vec2(0.85, 0.15) * seamMask * 0.024;
    } else {
      // Silky cinema shot cross-dissolve inside same project
      reveal = smoothstep(0.0, 1.0, u_progress);
      seamMask = bell * 0.25;
    }
  }

  float currZoom = 1.02 + sin(u_time * 0.25) * 0.018 * u_playing + (u_mode < 1.5 ? u_progress * 0.04 : 0.0);
  float nextZoom = 1.02 + (u_mode < 1.5 ? (1.0 - u_progress) * 0.055 : 0.0) + sin(u_time * 0.22) * 0.014 * u_playing;

  // Subtle prism dispersion strictly along transition glass wave or fast cursor wake
  float wakeChroma = length(u_ptrVel) * wakeEnvelope * 0.18;
  float chroma = seamMask * 0.005 + wakeChroma;
  vec3 colCurr = sampleStageTexture(u_currTex, v_uv + refractDir, u_res, u_currSize, currZoom, -ptrShift, chroma);
  vec3 colNext = sampleStageTexture(u_nextTex, v_uv - refractDir * 0.75, u_res, u_nextSize, nextZoom, -ptrShift, chroma);

  // Dim outgoing slightly during radial morph takeover
  if (u_mode < 1.5 && u_progress < 0.999) {
    colCurr *= mix(1.0, 0.65, u_progress);
  }

  vec3 mixed = mix(colCurr, colNext, reveal);

  // Delicate layered studio light shimmer + floating light motes
  float caustic = sin(v_uv.x * 2.6 + v_uv.y * 1.8 - u_time * 0.42) * 0.5 + 0.5;
  float beam = sin((v_uv.x - v_uv.y * 0.65) * 4.2 + u_time * 0.28) * 0.5 + 0.5;
  mixed *= 0.94 + (caustic * 0.05 + beam * 0.04) * u_playing;

  // Subtle interactive warm studio lens highlight following pointer
  float ptrGlow = exp(-ptrDist * 2.2) * u_hover;
  mixed += vec3(0.957, 0.937, 0.914) * ptrGlow * 0.055;

  // Crisp optical glass edge glow along expanding aperture ripple
  mixed += vec3(0.957, 0.937, 0.914) * seamMask * 0.075;

  // Soft 35mm cinema grain & subtle edge vignette
  float edgeVignette = smoothstep(1.15, 0.35, length((v_uv - 0.5) * vec2(1.05, 1.15)));
  mixed *= mix(0.76, 1.0, edgeVignette);
  float grain = (hash(v_uv * u_res + fract(u_time) * 53.0) - 0.5) * 0.015;
  mixed += grain;

  outColor = vec4(clamp(mixed, 0.0, 1.0), 1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface TexEntry {
  texture: WebGLTexture;
  width: number;
  height: number;
}

export default function StageWebGLCanvas({
  imageSrc,
  videoSrc,
  alt,
  preloadSrcs,
  transitionMode,
  transitionOrigin,
  isPlaying,
  muted = true,
  reducedMotion = false,
}: StageWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  const glRef = useRef<WebGL2RenderingContext | null>(null);
  const texMapRef = useRef<Map<string, TexEntry>>(new Map());
  const stateRef = useRef({
    currSrc: imageSrc,
    nextSrc: imageSrc,
    progress: 1,
    animStart: 0,
    duration: 900,
    animating: false,
    modeNum: 0,
    originX: transitionOrigin.x,
    originY: transitionOrigin.y,
    playingFlag: isPlaying ? 1 : 0,
    ptrX: 0.5,
    ptrY: 0.5,
    targetPtrX: 0.5,
    targetPtrY: 0.5,
    velX: 0,
    velY: 0,
    hover: 0,
    targetHover: 0,
  });

  stateRef.current.playingFlag = isPlaying ? 1 : 0;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = muted;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, muted, videoSrc]);

  const uploadTexture = (src: string, onReady?: (s: string) => void) => {
    const gl = glRef.current;
    if (!gl) return;
    if (texMapRef.current.has(src)) {
      onReady?.(src);
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const activeGl = glRef.current;
      if (!activeGl || activeGl.isContextLost()) return;
      if (texMapRef.current.has(src)) {
        onReady?.(src);
        return;
      }

      const texture = activeGl.createTexture();
      if (!texture) return;

      activeGl.bindTexture(activeGl.TEXTURE_2D, texture);
      activeGl.texParameteri(
        activeGl.TEXTURE_2D,
        activeGl.TEXTURE_WRAP_S,
        activeGl.CLAMP_TO_EDGE
      );
      activeGl.texParameteri(
        activeGl.TEXTURE_2D,
        activeGl.TEXTURE_WRAP_T,
        activeGl.CLAMP_TO_EDGE
      );
      activeGl.texParameteri(
        activeGl.TEXTURE_2D,
        activeGl.TEXTURE_MIN_FILTER,
        activeGl.LINEAR
      );
      activeGl.texParameteri(
        activeGl.TEXTURE_2D,
        activeGl.TEXTURE_MAG_FILTER,
        activeGl.LINEAR
      );
      activeGl.texImage2D(
        activeGl.TEXTURE_2D,
        0,
        activeGl.RGBA,
        activeGl.RGBA,
        activeGl.UNSIGNED_BYTE,
        img
      );

      texMapRef.current.set(src, {
        texture,
        width: img.naturalWidth || 1600,
        height: img.naturalHeight || 1000,
      });
      onReady?.(src);
    };
    img.src = src;
  };

  // Trigger shader transition whenever imageSrc changes
  useEffect(() => {
    const st = stateRef.current;
    if (st.nextSrc === imageSrc) return;

    const modeVal =
      transitionMode === "bottom-left"
        ? 0
        : transitionMode === "from-left"
          ? 1
          : 2;
    const dur = transitionMode === "fade" ? 1050 : 880;

    if (reducedMotion) {
      st.currSrc = imageSrc;
      st.nextSrc = imageSrc;
      st.progress = 1;
      st.animating = false;
      uploadTexture(imageSrc);
      return;
    }

    const begin = () => {
      const cur = stateRef.current;
      if (cur.progress > 0.45) {
        cur.currSrc = cur.nextSrc;
      }
      cur.nextSrc = imageSrc;
      cur.modeNum = modeVal;
      cur.originX = transitionOrigin.x;
      cur.originY = transitionOrigin.y;
      cur.duration = dur;
      cur.progress = 0;
      cur.animStart = performance.now();
      cur.animating = true;
    };

    if (texMapRef.current.has(imageSrc)) {
      begin();
    } else {
      uploadTexture(imageSrc, () => {
        if (stateRef.current.nextSrc !== imageSrc) {
          begin();
        }
      });
    }
  }, [imageSrc, transitionMode, transitionOrigin.x, transitionOrigin.y, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || videoSrc) {
      setWebglReady(false);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    glRef.current = gl;
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uCurrTex = gl.getUniformLocation(program, "u_currTex");
    const uNextTex = gl.getUniformLocation(program, "u_nextTex");
    const uRes = gl.getUniformLocation(program, "u_res");
    const uCurrSize = gl.getUniformLocation(program, "u_currSize");
    const uNextSize = gl.getUniformLocation(program, "u_nextSize");
    const uProgress = gl.getUniformLocation(program, "u_progress");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uPointer = gl.getUniformLocation(program, "u_pointer");
    const uPtrVel = gl.getUniformLocation(program, "u_ptrVel");
    const uHover = gl.getUniformLocation(program, "u_hover");
    const uOrigin = gl.getUniformLocation(program, "u_origin");
    const uMode = gl.getUniformLocation(program, "u_mode");
    const uPlaying = gl.getUniformLocation(program, "u_playing");

    const resize = () => {
      const rect = container.getBoundingClientRect();
      // Capping DPR cleanly at 1.5 keeps 1920px fullscreen shaders locked at 120fps on laptops
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    // Warm all project + reel shot GPU textures immediately on mount
    const uniqueSrcs = Array.from(new Set([imageSrc, ...preloadSrcs]));
    uniqueSrcs.forEach((src) => {
      uploadTexture(src, (loaded) => {
        if (loaded === stateRef.current.currSrc) {
          setWebglReady(true);
        }
      });
    });

    const t0 = performance.now();
    let rafId = 0;

    const render = (now: number) => {
      const st = stateRef.current;

      if (st.animating) {
        const raw = Math.min(1, (now - st.animStart) / st.duration);
        st.progress = 1 - Math.pow(1 - raw, 3);
        if (raw >= 1) {
          st.progress = 1;
          st.currSrc = st.nextSrc;
          st.animating = false;
        }
      }

      const prevX = st.ptrX;
      const prevY = st.ptrY;
      st.ptrX += (st.targetPtrX - st.ptrX) * 0.1;
      st.ptrY += (st.targetPtrY - st.ptrY) * 0.1;
      st.velX += ((st.ptrX - prevX) - st.velX) * 0.25;
      st.velY += ((st.ptrY - prevY) - st.velY) * 0.25;
      st.hover += (st.targetHover - st.hover) * 0.08;

      const currEntry =
        texMapRef.current.get(st.currSrc) ?? texMapRef.current.get(st.nextSrc);
      const nextEntry = texMapRef.current.get(st.nextSrc) ?? currEntry;

      if (currEntry && nextEntry) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, currEntry.texture);
        gl.uniform1i(uCurrTex, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, nextEntry.texture);
        gl.uniform1i(uNextTex, 1);

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uCurrSize, currEntry.width, currEntry.height);
        gl.uniform2f(uNextSize, nextEntry.width, nextEntry.height);
        gl.uniform1f(uProgress, st.progress);
        gl.uniform1f(uTime, (now - t0) * 0.001);
        gl.uniform2f(uPointer, st.ptrX, st.ptrY);
        gl.uniform2f(uPtrVel, st.velX, st.velY);
        gl.uniform1f(uHover, st.hover);
        gl.uniform2f(uOrigin, st.originX, st.originY);
        gl.uniform1f(uMode, st.modeNum);
        gl.uniform1f(uPlaying, st.playingFlag);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      texMapRef.current.forEach(({ texture }) => gl.deleteTexture(texture));
      texMapRef.current.clear();
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      glRef.current = null;
    };
  }, [reducedMotion, videoSrc]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.targetPtrX =
      (e.clientX - rect.left) / Math.max(rect.width, 1);
    stateRef.current.targetPtrY =
      (e.clientY - rect.top) / Math.max(rect.height, 1);
    stateRef.current.targetHover = 1;
  };

  const handlePointerLeave = () => {
    stateRef.current.targetPtrX = 0.5;
    stateRef.current.targetPtrY = 0.5;
    stateRef.current.targetHover = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-full w-full overflow-hidden bg-[#262625]"
    >
      {videoSrc ? (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#181817] px-4 pt-[84px] pb-[196px] sm:pb-[204px] lg:px-10 lg:pt-[96px] lg:pb-[192px]">
          <img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
          />
          <video
            ref={videoRef}
            key={videoSrc}
            src={videoSrc}
            poster={imageSrc}
            crossOrigin="anonymous"
            preload="auto"
            autoPlay
            muted={muted}
            loop
            playsInline
            className="relative z-10 h-full w-auto max-w-full rounded-[14px] object-contain shadow-[0_32px_90px_-16px_rgba(0,0,0,0.88)] ring-1 ring-[#F4EFE9]/15"
          />
        </div>
      ) : (
        <>
          <img
            src={imageSrc}
            alt={alt}
            className="h-full w-full object-cover"
          />
          {!reducedMotion && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${webglReady ? "opacity-100" : "opacity-0"
                }`}
            />
          )}
        </>
      )}
    </div>
  );
}

