"use client";

import { useEffect, useRef, useState } from "react";

interface HeroShaderCanvasProps {
  imageSrc: string;
  videoSrc?: string;
  portraitImageSrc?: string;
  portraitVideoSrc?: string;
  alt: string;
}

const PORTRAIT_MEDIA_QUERY = "(orientation: portrait), (max-width: 767px)";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D u_texture;
  uniform vec2 u_resolution;
  uniform vec2 u_imageSize;
  uniform vec2 u_mouse;
  uniform float u_velocity;
  uniform float u_time;
  varying vec2 v_uv;

  // Aspect-ratio-preserving cover UVs
  vec2 getCoverUv(vec2 uv, vec2 res, vec2 img) {
    vec2 s = res;
    vec2 i = img;
    float rs = s.x / max(s.y, 1.0);
    float ri = i.x / max(i.y, 1.0);
    vec2 newUv = uv;
    if (rs > ri) {
      float scale = rs / ri;
      newUv.y = (uv.y - 0.5) / scale + 0.5;
    } else {
      float scale = ri / rs;
      newUv.x = (uv.x - 0.5) / scale + 0.5;
    }
    return newUv;
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 coverUv = getCoverUv(v_uv, u_resolution, u_imageSize);

    // Subtle slow breathing camera drift
    vec2 drift = vec2(
      sin(u_time * 0.28) * 0.004,
      cos(u_time * 0.22) * 0.004
    );

    // Distance from pointer in aspect-corrected space
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 aspectUv = vec2(v_uv.x * aspect, v_uv.y);
    vec2 aspectMouse = vec2(u_mouse.x * aspect, u_mouse.y);
    float dist = distance(aspectUv, aspectMouse);

    // Interactive liquid optical lens displacement near pointer
    float influence = exp(-dist * 4.2);
    vec2 dir = normalize(aspectUv - aspectMouse + vec2(0.0001));
    float ripple = sin(dist * 24.0 - u_time * 3.2) * 0.0045 * influence * (0.35 + u_velocity * 1.4);
    vec2 offset = dir * (ripple + 0.012 * influence * u_velocity);

    // Subtle optical aberration (monochrome-balanced warm stone separation)
    vec2 uvR = clamp(coverUv + drift + offset * 1.15, 0.001, 0.999);
    vec2 uvG = clamp(coverUv + drift + offset, 0.001, 0.999);
    vec2 uvB = clamp(coverUv + drift + offset * 0.85, 0.001, 0.999);

    float r = texture2D(u_texture, uvR).r;
    float g = texture2D(u_texture, uvG).g;
    float b = texture2D(u_texture, uvB).b;
    vec3 color = vec3(r, g, b);

    // Soft warm-cream cursor spotlight lift preserving Charcoal/Sand palette
    float spotlight = exp(-dist * 2.8) * 0.14;
    color += vec3(0.957, 0.937, 0.914) * spotlight;

    // Subtle film grain
    float grain = (hash(v_uv * u_resolution + fract(u_time) * 100.0) - 0.5) * 0.028;
    color += grain;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function HeroShaderCanvas({
  imageSrc,
  videoSrc,
  portraitImageSrc,
  portraitVideoSrc,
  alt,
}: HeroShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const [overrideVideoSrc, setOverrideVideoSrc] = useState<string | null>(null);

  const activeImageSrc =
    isPortrait && portraitImageSrc ? portraitImageSrc : imageSrc;
  const expectedVideoSrc =
    isPortrait && portraitVideoSrc ? portraitVideoSrc : videoSrc;

  useEffect(() => {
    const mq = window.matchMedia(PORTRAIT_MEDIA_QUERY);
    setIsPortrait(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsPortrait(e.matches);
      if (portraitVideoSrc && videoSrc) {
        setOverrideVideoSrc(e.matches ? portraitVideoSrc : videoSrc);
      }
    };

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [portraitVideoSrc, videoSrc]);

  useEffect(() => {
    if (!videoSrc || fallbackMode) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    let visible = true;
    const ensurePlay = () => {
      if (document.hidden || !visible || !video.paused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    const verifyMatchedSource = () => {
      if (!portraitVideoSrc || !videoSrc || overrideVideoSrc) return;
      const target = window.matchMedia(PORTRAIT_MEDIA_QUERY).matches
        ? portraitVideoSrc
        : videoSrc;
      if (video.currentSrc && video.currentSrc !== target) {
        setOverrideVideoSrc(target);
      }
    };

    const onReady = () => {
      verifyMatchedSource();
      ensurePlay();
    };
    const onEnded = () => {
      video.currentTime = 0;
      ensurePlay();
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else {
        ensurePlay();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          ensurePlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px" }
    );

    io.observe(video);
    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    video.addEventListener("ended", onEnded);
    document.addEventListener("visibilitychange", onVisibility);

    if (overrideVideoSrc) {
      video.load();
    }
    ensurePlay();

    return () => {
      io.disconnect();
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("ended", onEnded);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [videoSrc, portraitVideoSrc, overrideVideoSrc, fallbackMode]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }
    if (videoSrc) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackMode(true);
      return;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uImgSize = gl.getUniformLocation(program, "u_imageSize");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uVel = gl.getUniformLocation(program, "u_velocity");
    const uTime = gl.getUniformLocation(program, "u_time");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let imgW = 1920;
    let imgH = 1080;
    let texReady = false;

    const img = new Image();
    img.crossOrigin = "anonymous";
    const uploadTexture = () => {
      if (texReady || !img.naturalWidth) return;
      imgW = img.naturalWidth || 1920;
      imgH = img.naturalHeight || 1080;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texReady = true;
    };
    img.onload = uploadTexture;
    img.src = activeImageSrc;
    if (img.complete) uploadTexture();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(parent.clientWidth * dpr));
      const h = Math.max(1, Math.floor(parent.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let targetX = 0.5;
    let targetY = 0.45;
    let currentX = 0.5;
    let currentY = 0.45;
    let velocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
      const dx = nx - targetX;
      const dy = ny - targetY;
      velocity = Math.min(1.0, velocity + Math.hypot(dx, dy) * 7.5);
      targetX = nx;
      targetY = ny;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      if (texReady) {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        velocity *= 0.93;

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uImgSize, imgW, imgH);
        gl.uniform2f(uMouse, currentX, currentY);
        gl.uniform1f(uVel, velocity);
        gl.uniform1f(uTime, (now - start) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [activeImageSrc, expectedVideoSrc]);

  if (videoSrc && !fallbackMode) {
    return (
      <video
        ref={videoRef}
        src={overrideVideoSrc ?? (!portraitVideoSrc ? videoSrc : undefined)}
        poster={activeImageSrc}
        preload="auto"
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        className="h-full w-full transform-gpu object-cover opacity-85"
      >
        {!overrideVideoSrc && portraitVideoSrc && (
          <>
            <source
              src={portraitVideoSrc}
              media={PORTRAIT_MEDIA_QUERY}
              type="video/mp4"
            />
            <source src={videoSrc} type="video/mp4" />
          </>
        )}
      </video>
    );
  }

  if (fallbackMode) {
    return (
      <picture className="block h-full w-full">
        {portraitImageSrc && (
          <source srcSet={portraitImageSrc} media={PORTRAIT_MEDIA_QUERY} />
        )}
        <img
          src={imageSrc}
          alt={alt}
          className="h-full w-full object-cover opacity-75"
        />
      </picture>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt}
      role="img"
      className="h-full w-full opacity-80"
    />
  );
}
