import { useEffect, useRef } from "react"

// The moving orb from my own project, Oko: github.com/Tannuuuu/oko-voiceagent
export type OrbMood = "idle" | "listening" | "sent" | "error"

// Colours are red, green, blue from 0 to 1. Wobble is how much it bends, speed is how fast.
const moods = {
  idle: { light: [0.66, 0.85, 0.42], dark: [0.36, 0.62, 0.2], wobble: 0.09, speed: 0.35 },
  listening: { light: [0.52, 0.68, 1], dark: [0.25, 0.36, 0.86], wobble: 0.14, speed: 0.9 },
  sent: { light: [0.45, 0.88, 0.62], dark: [0.16, 0.62, 0.4], wobble: 0.1, speed: 0.6 },
  error: { light: [1, 0.55, 0.55], dark: [0.8, 0.24, 0.28], wobble: 0.07, speed: 0.3 },
}

// This small program runs on the graphics chip. It draws the ball, its wobble and its shine.
const corners = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`
const ball = `
precision highp float;
uniform vec2 res; uniform float time; uniform float amp;
uniform vec3 base; uniform vec3 deep;
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 perm(vec4 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy; i=mod289(i);
  vec4 p=perm(perm(perm(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx; vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_); vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y); vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=1.79284291400159-0.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float map(vec3 p){
  float n = snoise(p*1.05 + vec3(0.0, time*0.5, time*0.3))*0.75
          + snoise(p*2.1 - vec3(time*0.4, 0.0, time*0.35))*0.25;
  return length(p) - 0.92 - n*amp;
}
vec3 nrm(vec3 p){ vec2 e=vec2(0.002,0.0);
  return normalize(vec3(map(p+e.xyy)-map(p-e.xyy), map(p+e.yxy)-map(p-e.yxy), map(p+e.yyx)-map(p-e.yyx))); }
void main(){
  vec2 uv=(gl_FragCoord.xy*2.0-res)/min(res.x,res.y);
  vec3 ro=vec3(0.0,0.0,3.2), rd=normalize(vec3(uv*0.40,-1.0));
  float t=0.0, d; bool hit=false;
  for(int i=0;i<64;i++){ d=map(ro+rd*t); if(d<0.001){hit=true;break;} t+=d*0.8; if(t>6.0)break; }
  if(!hit){ gl_FragColor=vec4(0.0); return; }
  vec3 p=ro+rd*t, n=nrm(p), v=-rd;
  vec3 l1=normalize(vec3(-0.5,0.8,0.6)), l2=normalize(vec3(0.7,-0.2,0.5));
  float dif=clamp(dot(n,l1),0.0,1.0);
  float wrap=clamp((dot(n,l1)+0.5)/1.5,0.0,1.0);
  float fres=pow(1.0-clamp(dot(n,v),0.0,1.0),2.2);
  float s1=pow(clamp(dot(reflect(-l1,n),v),0.0,1.0),48.0);
  float s2=pow(clamp(dot(reflect(-l2,n),v),0.0,1.0),18.0);
  vec3 col=mix(deep, base, wrap);
  col += base*0.25*fres;                       // soft jelly rim
  col += vec3(1.0)*(s1*0.9 + s2*0.25);         // glossy highlights
  col = mix(col, vec3(1.0), fres*0.18);
  gl_FragColor=vec4(col, 1.0);
}`

// Preparing the program takes a second or two the first time, so the browser does it in the background.
const prepare = (gl: WebGLRenderingContext) => {
  const program = gl.createProgram()
  for (const [type, code] of [[gl.VERTEX_SHADER, corners], [gl.FRAGMENT_SHADER, ball]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return program
}

const startDrawing = (gl: WebGLRenderingContext, program: WebGLProgram) => {
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, "p")
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
  const slot = (name: string) => gl.getUniformLocation(program, name)
  return { res: slot("res"), time: slot("time"), amp: slot("amp"), base: slot("base"), deep: slot("deep") }
}

const Orb = ({ mood }: { mood: OrbMood }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const moodRef = useRef(mood) // lets the running animation see the newest mood

  useEffect(() => {
    moodRef.current = mood
  }, [mood])

  useEffect(() => {
    const canvas = canvasRef.current!
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false })
    if (!gl) return // very old browser: the plain CSS ball shows instead
    const background = gl.getExtension("KHR_parallel_shader_compile")
    const program = prepare(gl)
    let slots: ReturnType<typeof startDrawing>
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Start as idle, then move a little closer to the current mood in every frame
    const now = { light: [...moods.idle.light], dark: [...moods.idle.dark], wobble: 0.09, speed: 0.35, time: 0 }
    let last = performance.now()
    let frame = 0

    const draw = (t: number) => {
      const seconds = Math.min(0.05, (t - last) / 1000)
      last = t
      const goal = moods[moodRef.current]
      const step = 1 - Math.pow(0.002, seconds)
      const closer = (from: number, to: number) => from + (to - from) * step
      now.light = now.light.map((c, i) => closer(c, goal.light[i]))
      now.dark = now.dark.map((c, i) => closer(c, goal.dark[i]))
      now.wobble = closer(now.wobble, goal.wobble)
      now.speed = closer(now.speed, goal.speed)
      now.time += seconds * (calm ? 0.1 : now.speed)

      gl.uniform2f(slots.res, canvas.width, canvas.height)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(slots.time, now.time)
      gl.uniform1f(slots.amp, now.wobble)
      gl.uniform3fv(slots.base, now.light)
      gl.uniform3fv(slots.deep, now.dark)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      frame = requestAnimationFrame(draw)
    }

    // Check once per frame if the program is ready. Until then, the plain CSS ball shows.
    const wait = () => {
      if (background && !gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) {
        frame = requestAnimationFrame(wait)
        return
      }
      slots = startDrawing(gl, program)
      canvas.classList.remove("orb-plain")
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(wait)
    return () => cancelAnimationFrame(frame) // stop when the student logs out
  }, [])

  return <canvas ref={canvasRef} width={144} height={144} className="orb-plain size-10 min-[1240px]:size-18 rounded-full" aria-hidden="true" />
}

export default Orb
