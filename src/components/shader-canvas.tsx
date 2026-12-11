"use client";

import { useEffect, useRef } from "react";

/** number → float, "#rrggbb" → vec3 color, any other string → sampler2D image URL. */
export type ShaderUniforms = Record<string, number | string>;

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

function hexToRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1, 7), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    return null;
  }
  return shader;
}

/**
 * Full-size WebGL canvas running a fragment shader. Provides the
 * `u_resolution`, `u_time` and `u_mouse` uniforms (mouse in canvas pixels,
 * origin bottom-left). With `pointer="inside"` the mouse is zero while the
 * pointer is outside the canvas; with `"window"` it is tracked everywhere
 * (and may be negative). Pauses offscreen. Under `prefers-reduced-motion`
 * `u_time` stays at zero, so only the pointer moves the scene.
 */
export function ShaderCanvas({
  fragment,
  uniforms = {},
  pixelRatio = 1.5,
  pointer = "inside",
  className,
}: {
  fragment: string;
  uniforms?: ShaderUniforms;
  /** Upper bound for devicePixelRatio. */
  pixelRatio?: number;
  pointer?: "inside" | "window";
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const uniformsKey = JSON.stringify(uniforms);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(
      gl,
      gl.FRAGMENT_SHADER,
      `precision highp float;\n${fragment}`,
    );
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL API, not a React hook
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const pos = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const loc = (name: string) => gl.getUniformLocation(program, name);
    const uRes = loc("u_resolution");
    const uTime = loc("u_time");
    const uMouse = loc("u_mouse");

    let textureUnit = 0;
    for (const [name, value] of Object.entries(
      JSON.parse(uniformsKey) as ShaderUniforms,
    )) {
      const l = loc(name);
      if (typeof value === "number") gl.uniform1f(l, value);
      else if (value.startsWith("#")) gl.uniform3f(l, ...hexToRgb(value));
      else {
        const unit = textureUnit++;
        gl.uniform1i(l, unit);
        const img = new Image();
        img.onload = () => {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            img,
          );
          for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
            gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE);
          for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
            gl.texParameteri(gl.TEXTURE_2D, p, gl.LINEAR);
        };
        img.src = value;
      }
    }

    const ratio = () => Math.min(window.devicePixelRatio || 1, pixelRatio);
    const resize = () => {
      const r = ratio();
      canvas.width = Math.round(canvas.clientWidth * r);
      canvas.height = Math.round(canvas.clientHeight * r);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const mouse = [0, 0];
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      const track = inside || pointer === "window";
      // Keep a tracked point off exact (0,0), which shaders read as "no pointer".
      mouse[0] = track ? (e.clientX - rect.left) * ratio() || 0.5 : 0;
      mouse[1] = track ? (rect.bottom - e.clientY) * ratio() || 0.5 : 0;
    };
    window.addEventListener("pointermove", onPointerMove);

    let frame = 0;
    let visible = false;
    const start = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(
        uTime,
        reducedMotion.matches ? 0 : (performance.now() - start) / 1000,
      );
      gl.uniform2f(uMouse, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible) frame = requestAnimationFrame(draw);
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    intersection.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteProgram(program);
    };
  }, [fragment, uniformsKey, pixelRatio, pointer]);

  return <canvas ref={ref} className={className} />;
}
