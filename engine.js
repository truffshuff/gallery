// One WebGL program renders every edit: sliders, looks, crop and fun effects. Views are plain 2D canvases that it draws into.
window.Engine = (() => {
  const KEYS = ['exposure', 'contrast', 'highlights', 'shadows', 'warmth', 'tint', 'saturation', 'vibrance', 'sharpness', 'fade', 'vignette', 'grain'];
  const FX = ['none', 'pixel', 'comic', 'glitch', 'vhs', 'bulge', 'mirror', 'thermal', 'duotone', 'miniature', 'sketch', 'water'];
  const blank = () => ({ ...Object.fromEntries(KEYS.map((k) => [k, 0])), look: 'none', lookAmt: 100, fx: 'none', fxAmt: 60, fxX: 0.5, fxY: 0.5, turn: 0, tilt: 0, flip: 1, aspect: 'original', zoom: 1, cx: 0.5, cy: 0.5, stickers: [] });
  const LOOKS = {
    none: ['Original', {}],
    lively: ['Lively', { contrast: 18, vibrance: 45, saturation: 8, shadows: 15 }],
    golden: ['Golden', { warmth: 42, exposure: 6, highlights: -20, vibrance: 20, fade: 8 }],
    fjord: ['Fjord', { warmth: -34, contrast: 14, saturation: -14, shadows: 12, tint: -8 }],
    film: ['Film', { fade: 34, contrast: 10, grain: 34, warmth: 12, saturation: -16 }],
    matte: ['Matte', { fade: 52, contrast: -14, saturation: -22, highlights: -20 }],
    noir: ['Noir', { saturation: -100, contrast: 42, vignette: 45, grain: 22 }],
    silver: ['Silver', { saturation: -100, exposure: 8, contrast: 8, shadows: 20 }],
    candy: ['Candy', { tint: 34, vibrance: 40, exposure: 10, fade: 16 }],
    dusk: ['Dusk', { exposure: -22, warmth: 22, tint: 20, vignette: 40, contrast: 14 }],
    crisp: ['Crisp', { sharpness: 60, contrast: 16, highlights: -30, shadows: 28 }],
  };
  const gl = document.createElement('canvas').getContext('webgl', { preserveDrawingBuffer: true, premultipliedAlpha: false });
  const vs = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const fs = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 img,box,ctr,fp;uniform float ang,flip,fx,amt,time;uniform float p[12];
  const vec3 L=vec3(.2126,.7152,.0722);
  float rnd(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  vec2 mapuv(vec2 q){vec2 d=(q-.5)*box;d.x*=flip;float c=cos(ang),s=sin(ang);return clamp(ctr+vec2(c*d.x-s*d.y,s*d.x+c*d.y)/img,.001,.999);}
  vec3 S(vec2 q){return texture2D(t,mapuv(q)).rgb;}
  float lum(vec2 q){return dot(S(q),L);}
  bool is(float n){return abs(fx-n)<.5;}
  void main(){
    vec2 q=v,px=1./vec2(900.,900.*box.y/box.x);float A=amt;
    float asp=box.x/box.y;
    if(is(1.)){float n=mix(160.,18.,A);vec2 g=vec2(n,n/asp);q=(floor(q*g)+.5)/g;}
    if(is(3.)){float b=floor(q.y*22.),r=rnd(vec2(b,floor(time*7.)));if(r>.72)q.x+=(r-.86)*.7*A;}
    if(is(4.))q.x+=sin(q.y*90.+time*5.)*.003*A+(rnd(vec2(floor(q.y*240.),floor(time*14.)))-.5)*.012*A;
    if(is(5.)){vec2 d=(q-fp)*vec2(asp,1.);float r=length(d),R=.38;if(r<R){float k=pow(r/R,A*1.5);q=fp+d*k/vec2(asp,1.);}}
    if(is(6.)){if(A<.34)q.x=fp.x-abs(q.x-fp.x);else if(A<.67)q=vec2(fp.x-abs(q.x-fp.x),fp.y-abs(q.y-fp.y));else{vec2 d=(q-fp)*vec2(asp,1.);float r=length(d),s=1.0472,a=mod(atan(d.y,d.x)+time*.12,s);a=abs(a-s*.5);q=fp+vec2(cos(a),sin(a))*r/vec2(asp,1.);}}
    if(is(11.)){q.x+=sin(q.y*26.+time*2.)*.022*A;q.y+=cos(q.x*20.+time*1.6)*.022*A;}
    vec3 c=S(q);
    if(is(3.)){float o=.018*A;c=vec3(S(q+vec2(o,0.)).r,c.g,S(q-vec2(o,0.)).b);}
    if(is(4.)){float o=.007*A;c=vec3(S(q+vec2(o,0.)).r,c.g,S(q-vec2(o*1.4,0.)).b);}
    if(is(9.)){float d=smoothstep(.06,.42,abs(q.y-fp.y))*A*13.;vec3 s=c;float w=1.;for(int i=0;i<22;i++){float f=float(i),a=f*2.39996,r=sqrt(f/22.)*d;s+=S(q+vec2(cos(a),sin(a))*r*px);w+=1.;}c=s/w;c=mix(vec3(dot(c,L)),c,1.+.4*A);}
    float sh=p[8];if(sh!=0.){vec3 b=(S(q+vec2(px.x,0.))+S(q-vec2(px.x,0.))+S(q+vec2(0.,px.y))+S(q-vec2(0.,px.y)))*.25;c=clamp(c+(c-b)*(sh>0.?sh*2.6:sh),0.,1.);}
    c*=pow(2.,p[0]*1.6);
    float l=dot(clamp(c,0.,1.),L);
    c+=p[3]*.42*pow(1.-l,2.4)*(l*1.6+.12);c+=p[2]*.36*pow(l,2.2);
    c=(clamp(c,0.,1.)-.5)*(p[1]>0.?1.+p[1]*1.1:1.+p[1]*.7)+.5;
    c.r+=p[4]*.13;c.b-=p[4]*.15;c.g-=p[5]*.09;c.rb+=p[5]*.05;
    c=clamp(c,0.,1.);l=dot(c,L);float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));
    c=mix(vec3(l),c,max(0.,1.+p[6]+p[7]*(1.-(mx-mn))*.9));c=clamp(c,0.,1.);
    if(is(2.)){l=dot(c,L);float pl=(floor(l*5.)+.5)/5.;vec3 k=clamp(mix(vec3(l),c,1.9)*pl/max(l,.05),0.,1.);vec2 g=mat2(.7,-.7,.7,.7)*(v*vec2(asp,1.)*mix(150.,60.,A));float dt=length(fract(g)-.5),rr=(1.-l)*.56;k=mix(k,k*.5,(1.-smoothstep(rr-.1,rr+.1,dt))*(1.-smoothstep(.6,.8,l)));float e=abs(lum(q+vec2(px.x*1.8,0.))-lum(q-vec2(px.x*1.8,0.)))+abs(lum(q+vec2(0.,px.y*1.8))-lum(q-vec2(0.,px.y*1.8)));k=mix(k,vec3(.07,.05,.1),smoothstep(.13,.3,e));c=mix(c,k,min(1.,A*1.7));}
    if(is(7.)){l=dot(c,L);vec3 h=l<.25?mix(vec3(.02,.0,.2),vec3(.45,.0,.6),l*4.):l<.5?mix(vec3(.45,.0,.6),vec3(.95,.2,.2),(l-.25)*4.):l<.75?mix(vec3(.95,.2,.2),vec3(1.,.8,.1),(l-.5)*4.):mix(vec3(1.,.8,.1),vec3(1.),(l-.75)*4.);c=mix(c,h,A);}
    if(is(8.)){l=smoothstep(.05,.9,dot(c,L));c=mix(c,mix(vec3(.12,.1,.42),vec3(1.,.62,.5),l),A);}
    if(is(10.)){float gx=lum(q+vec2(px.x*1.4,0.))-lum(q-vec2(px.x*1.4,0.)),gy=lum(q+vec2(0.,px.y*1.4))-lum(q-vec2(0.,px.y*1.4));float e=1.-smoothstep(.02,.22,length(vec2(gx,gy)));float ha=step(.5,fract((v.x*asp+v.y)*110.))*step(dot(c,L),.34)*.35;c=mix(c,vec3(.97,.96,.93)*e-ha,A);}
    if(is(4.)){c*=1.-.16*A*step(.5,fract(v.y*170.));c=mix(c,vec3(dot(c,L)),.25*A);}
    vec2 d=(v-.5)*1.3;c*=1.-max(p[10],0.)*smoothstep(.25,1.,length(d))*1.15;c+=max(-p[10],0.)*smoothstep(.25,1.,length(d))*.6;
    c=c*(1.-p[9]*.28)+p[9]*vec3(.15,.15,.17);
    c+=(rnd(floor(v*vec2(720.,720./asp))+floor(time*0.))-.5)*p[11]*.3;
    gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
  const U = {};
  if (gl) {
    const pr = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(k);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      gl.attachShader(pr, s);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    for (const u of ['img', 'box', 'ctr', 'fp', 'ang', 'flip', 'fx', 'amt', 'time', 'p']) U[u] = gl.getUniformLocation(pr, u);
  }
  const cache = new Map();
  const load = (src) => {
    if (!cache.has(src)) cache.set(src, new Promise((ok, no) => {
      const im = new Image();
      im.onload = () => {
        // Large camera files are scaled down once: this is a preview.
        const k = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const tex = gl && gl.createTexture();
        if (gl) {
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
          for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
        }
        ok({ tex, w: c.width, h: c.height, src, still: c });
      };
      im.onerror = no; im.src = src;
    }));
    return cache.get(src);
  };
  const ratio = { square: 1, '4:5': 0.8, '5:4': 1.25, '3:2': 1.5, '16:9': 16 / 9, '9:16': 9 / 16 };
  // The crop in image pixels: the largest box of that shape that a straightened photo still covers.
  const frame = (pic, s) => {
    const side = s.turn % 2 !== 0, W = side ? pic.h : pic.w, H = side ? pic.w : pic.h, r = ratio[s.aspect] || W / H;
    let w = Math.min(W, H * r), h = w / r;
    const a = Math.abs(s.tilt * Math.PI / 180), k = Math.min(1, W / (w * Math.cos(a) + h * Math.sin(a)), H / (w * Math.sin(a) + h * Math.cos(a))) / s.zoom;
    w *= k; h *= k;
    const ang = s.turn * Math.PI / 2 + s.tilt * Math.PI / 180, bw = Math.abs(w * Math.cos(ang)) + Math.abs(h * Math.sin(ang)), bh = Math.abs(w * Math.sin(ang)) + Math.abs(h * Math.cos(ang));
    const lim = (v, m) => Math.min(1 - m, Math.max(m, v));
    return { w, h, ang, cx: lim(s.cx, Math.min(0.5, bw / 2 / pic.w)), cy: lim(s.cy, Math.min(0.5, bh / 2 / pic.h)) };
  };
  const total = (s) => {
    const look = LOOKS[s.look][1];
    return KEYS.map((k) => Math.max(-1, Math.min(1.4, (s[k] + (look[k] || 0) * s.lookAmt / 100) / 100)));
  };
  const draw = (canvas, pic, s, width, time = 0, pan = 0) => {
    const f = frame(pic, s), w = Math.round(width), h = Math.max(1, Math.round(width * f.h / f.w));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const out = canvas.getContext('2d');
    if (!gl) return out.drawImage(pic.still, 0, 0, w, h);
    if (gl.canvas.width < w || gl.canvas.height < h) { gl.canvas.width = Math.max(gl.canvas.width, w); gl.canvas.height = Math.max(gl.canvas.height, h); }
    gl.viewport(0, gl.canvas.height - h, w, h);
    gl.bindTexture(gl.TEXTURE_2D, pic.tex);
    const z = 1 - Math.abs(pan) * 0.18;
    gl.uniform2f(U.img, pic.w, pic.h); gl.uniform2f(U.box, f.w * z, f.h * z);
    gl.uniform2f(U.ctr, f.cx + pan * 0.05, f.cy); gl.uniform2f(U.fp, s.fxX, s.fxY);
    gl.uniform1f(U.ang, f.ang); gl.uniform1f(U.flip, s.flip); gl.uniform1f(U.time, time);
    gl.uniform1f(U.fx, FX.indexOf(s.fx)); gl.uniform1f(U.amt, s.fxAmt / 100); gl.uniform1fv(U.p, total(s));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    out.drawImage(gl.canvas, 0, 0, w, h, 0, 0, w, h);
  };
  // "Auto": reads the photo's own brightness spread, as the server could from the preview file.
  const auto = (pic) => {
    const c = document.createElement('canvas'); c.width = c.height = 48;
    const x = c.getContext('2d'); x.drawImage(pic.still, 0, 0, 48, 48);
    const d = x.getImageData(0, 0, 48, 48).data, l = [];
    let r = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { l.push(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]); r += d[i]; b += d[i + 2]; }
    l.sort((a, z) => a - z);
    const lo = l[115], hi = l[2188], mid = l[1152], n = l.length;
    const c10 = (v, m) => Math.round(Math.max(-m, Math.min(m, v)));
    return { exposure: c10((118 - mid) * 0.32, 32), contrast: c10((205 - (hi - lo)) * 0.28, 34), shadows: c10((60 - lo) * 0.7, 36), highlights: c10((215 - hi) * 0.5, 30), warmth: c10((b - r) / n * 0.25, 16), vibrance: 26, sharpness: 14 };
  };
  const average = (pic) => {
    const c = document.createElement('canvas'); c.width = c.height = 1;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    const m = document.createElement('canvas'); m.width = m.height = 16; const y = m.getContext('2d'); y.drawImage(pic.still, 0, 0, 16, 16);
    const d = y.getImageData(0, 0, 16, 16).data; let r = 0, g = 0, b = 0, w = 0;
    for (let i = 0; i < d.length; i += 4) { const s = 8 + Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); r += d[i] * s; g += d[i + 1] * s; b += d[i + 2] * s; w += s; }
    return `rgb(${Math.round(r / w)},${Math.round(g / w)},${Math.round(b / w)})`;
  };
  return { KEYS, FX, LOOKS, blank, load, draw, frame, auto, average, ok: !!gl };
})();
