"use client";

import { useEffect, useRef } from "react";
import "./backdrop.css";

export type BackdropTone = "warm" | "rose" | "cool";

/* luz principal, luz secundária e o pequeno reflexo roxo da marca */
const TONES: Record<BackdropTone, [string, string, string]> = {
  warm: ["#d9d6cf", "#8c8a88", "#8012da"],
  rose: ["#ddd2cc", "#938785", "#8012da"],
  cool: ["#cbd5dd", "#7f8992", "#8012da"],
};

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/* feixes de luz neutra que se movem devagar, um foco que segue o mouse, granulação e vinheta */
const FRAGMENT = `
precision mediump float;
uniform vec2 r, m;
uniform float t;
uniform vec3 a, b, c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*n(p);p=p*2.03+17.;k*=.5;}return v;}
float curtain(vec2 uv,float y,float s,float speed){
  float w=fbm(vec2(uv.x*1.3+t*speed,uv.y*.8-t*speed*.6));
  float d=uv.y-y-(w-.5)*.8-uv.x*s;
  float rays=.5+n(vec2(uv.x*7.+w*4.,t*.1));
  return exp(-d*d*(d>0.?20.:130.))*rays;
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 q=vec2(uv.x*r.x/r.y,uv.y);
  vec3 base=vec3(.031,.031,.039);
  vec3 col=base;
  col+=b*fbm(q*1.5+vec2(t*.022,-t*.016))*(1.-abs(uv.y-.45))*.035;
  col+=a*curtain(q,.30,.07,.04)*.05;
  col+=b*curtain(q+vec2(3.1,0.),.66,-.11,.03)*.05;
  vec2 g=(uv-vec2(.86,.34))*vec2(r.x/r.y,1.);
  col+=c*exp(-dot(g,g)*14.)*.06;
  vec2 d=(uv-m)*vec2(r.x/r.y,1.);
  col+=a*exp(-dot(d,d)*8.)*.045;
  col*=1.-.4*pow(length((uv-.5)*vec2(1.15,1.)),2.2);
  col=mix(base,col,smoothstep(0.,.2,uv.y));
  col+=(h(gl_FragCoord.xy+fract(t))-.5)*.035;
  gl_FragColor=vec4(col,1.);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/**
 * Fundo do hero. O CSS desenha a versão parada (celular, movimento reduzido, aparelho
 * fraco); no computador um shader pequeno entra por cima, em meia resolução, a 30
 * quadros, e para quando sai da tela.
 */
export function HeroBackdrop({ tone = "warm" }: { tone?: BackdropTone }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (!matchMedia("(pointer: fine) and (min-width: 900px)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    let cleanup = () => {};

    const start = setTimeout(() => {
      if (document.documentElement.dataset.fx !== "alto") return;
      const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
      if (!gl) return;
      const program = gl.createProgram()!;
      for (const [type, source] of [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, FRAGMENT],
      ] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const at = (name: string) => gl.getUniformLocation(program, name);
      const [r, m, t] = [at("r"), at("m"), at("t")];
      TONES[tone].forEach((hex, i) => gl.uniform3fv(at("abc"[i]), rgb(hex)));

      const size = () => {
        canvas.width = Math.round(canvas.clientWidth * 0.55);
        canvas.height = Math.round(canvas.clientHeight * 0.55);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(r, canvas.width, canvas.height);
      };
      size();

      const target = { x: 0.5, y: 0.7 };
      const spot = { ...target };
      const move = (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        target.x = (e.clientX - box.left) / box.width;
        target.y = 1 - (e.clientY - box.top) / box.height;
      };

      let last = 0;
      const draw = (now: number) => {
        frame = visible ? requestAnimationFrame(draw) : 0;
        if (now - last < 32) return;
        last = now;
        spot.x += (target.x - spot.x) * 0.08;
        spot.y += (target.y - spot.y) * 0.08;
        gl.uniform2f(m, spot.x, spot.y);
        gl.uniform1f(t, now / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.dataset.on = "";
      };

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(draw);
      });
      io.observe(canvas);
      const ro = new ResizeObserver(size);
      ro.observe(canvas);
      addEventListener("pointermove", move, { passive: true });
      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        removeEventListener("pointermove", move);
      };
    }, 400);

    return () => {
      clearTimeout(start);
      visible = false;
      cancelAnimationFrame(frame);
      cleanup();
    };
  }, [tone]);

  return (
    <div className={`backdrop backdrop--${tone}`} data-watch="" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
