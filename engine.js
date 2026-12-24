// One WebGL program renders every edit: sliders, looks, crop and fun effects. Views are plain 2D canvases that it draws into.
window.Engine = (() => {
  const KEYS = ['exposure', 'contrast', 'highlights', 'shadows', 'warmth', 'tint', 'saturation', 'vibrance', 'sharpness', 'fade', 'vignette', 'grain'];
  const FX = ['none', 'pixel', 'comic', 'glitch', 'vhs', 'bulge', 'mirror', 'thermal', 'duotone', 'miniature', 'sketch', 'water'];
  const blank = () => ({ ...Object.fromEntries(KEYS.map((k) => [k, 0])), look: 'none', lookAmt: 100, fx: 'none', fxAmt: 60, fxX: 0.5, fxY: 0.5, turn: 0, tilt: 0, flip: 1, aspect: 'original', free: 1, zoom: 1, cx: 0.5, cy: 0.5, stickers: [], marks: [], dBlur: 0, dLight: 0, dAt: null, light: 'natural', lightAmt: 70, px: 0.5, py: 0.4, pd: 0.12, lens: 'none', lx: 0.5, ly: 0.4, ld: 0.12 });
  // Portrait lights. They need the depth map, and look best with a face to aim at.
  const LIGHTS = { natural: 'Natural', studio: 'Studio', contour: 'Contour', stage: 'Stage', stagemono: 'Stage mono', highkey: 'High-key' };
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
  const fs = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 img,box,ctr,fp;uniform float ang,flip,fx,amt,time;uniform float p[12];uniform sampler2D dt;uniform vec4 dep;uniform float dl,clipw,warp,wd;uniform vec3 ch;uniform vec2 wq;uniform float lit,litA;uniform vec3 face;
  const vec3 L=vec3(.2126,.7152,.0722);
  float rnd(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  vec2 mapuv(vec2 q){vec2 d=(q-.5)*box;d.x*=flip;float c=cos(ang),s=sin(ang);return clamp(ctr+vec2(c*d.x-s*d.y,s*d.x+c*d.y)/img,.001,.999);}
  vec3 S(vec2 q){return texture2D(t,mapuv(q)).rgb;}
  float lum(vec2 q){return dot(S(q),L);}
  float D(vec2 q){return texture2D(dt,mapuv(q)).r;}
  float coc(float z){return smoothstep(.05,.34,abs(z-dep.y))*dep.x*30.;}
  float who(vec2 q){return smoothstep(.48,.7,D(q)/max(dep.y,.05));}
  vec2 pull(vec2 q,vec2 c,float R,float k,vec2 e){vec2 d=(q-c)*e;float r=length(d)/R;return r<1.?c+d*mix(k,1.,smoothstep(0.,1.,r))/e:q;}
  bool is(float n){return abs(fx-n)<.5;}
  void main(){
    vec2 q=v,px=1./vec2(900.,900.*box.y/box.x);float A=amt;
    float asp=box.x/box.y;
    vec2 e=vec2(asp,1.);
    if(warp>.5&&warp<1.5){vec2 o=vec2(wd*.5/asp,0.);q=pull(q,wq-o,wd*.62,.34,e);q=pull(q,wq+o,wd*.62,.34,e);}
    else if(warp>1.5&&warp<2.5)q=pull(q,wq+vec2(0.,wd*.4),wd*2.1,2.1,e);
    else if(warp>3.5){vec2 c0=wq+vec2(0.,wd*.75),u=(q-c0)*e/(wd*2.1);float r=length(u);if(r<1.){float k=1.-smoothstep(.25,1.,r);q=c0+u*vec2(mix(1.,.72,k),mix(1.,1.32,k))*wd*2.1/e;q=pull(q,wq+vec2(0.,wd*1.05),wd*.95,.62,e);}}
    else if(warp>2.5)q=pull(q,wq+vec2(0.,wd*1.05),wd*1.15,.42,e);
    if(is(1.)){float n=mix(160.,18.,A);vec2 g=vec2(n,n/asp);q=(floor(q*g)+.5)/g;}
    if(is(3.)){float b=floor(q.y*22.),r=rnd(vec2(b,floor(time*7.)));if(r>.72)q.x+=(r-.86)*.7*A;}
    if(is(4.))q.x+=sin(q.y*90.+time*5.)*.003*A+(rnd(vec2(floor(q.y*240.),floor(time*14.)))-.5)*.012*A;
    if(is(5.)){vec2 d=(q-fp)*vec2(asp,1.);float r=length(d),R=.38;if(r<R){float k=pow(r/R,A*1.5);q=fp+d*k/vec2(asp,1.);}}
    if(is(6.)){if(A<.34)q.x=fp.x-abs(q.x-fp.x);else if(A<.67)q=vec2(fp.x-abs(q.x-fp.x),fp.y-abs(q.y-fp.y));else{vec2 d=(q-fp)*vec2(asp,1.);float r=length(d),s=1.0472,a=mod(atan(d.y,d.x)+time*.12,s);a=abs(a-s*.5);q=fp+vec2(cos(a),sin(a))*r/vec2(asp,1.);}}
    if(is(11.)){q.x+=sin(q.y*26.+time*2.)*.022*A;q.y+=cos(q.x*20.+time*1.6)*.022*A;}
    vec3 c=S(q);float z=dep.w>.5?D(q):0.;
    if(dep.w>.5&&dep.x>0.){float k=coc(z),R=dep.x*30.,tw=rnd(floor(v*900.))*.5;vec3 s=c*(1.+3.*pow(lum(q),5.));float w=1.+3.*pow(lum(q),5.);
      for(int i=1;i<84;i++){float f=float(i),a=f*2.39996+tw,r=sqrt(f/84.)*R;vec2 o=q+vec2(cos(a),sin(a))*r*px;float zs=D(o),g=zs>z+.04?smoothstep(r-1.5,r+1.5,coc(zs)):smoothstep(r-1.5,r+1.5,k);vec3 t0=S(o);g*=1.+3.*pow(dot(t0,L),5.);s+=t0*g;w+=g;}
      c=s/w;}
    if(dep.w>.5)c*=pow(2.,dl*2.4*smoothstep(.04,.24,dep.y-z));
    if(dep.w>.5&&lit>.5){
      // m: how much this spot belongs to the subject. n: which way its surface faces, from the slope of the depth map.
      float m=who(q),e2=9.;vec2 sl=vec2(D(q+vec2(px.x*e2,0.))-D(q-vec2(px.x*e2,0.)),D(q+vec2(0.,px.y*e2))-D(q-vec2(0.,px.y*e2)));vec3 n=normalize(vec3(-sl*7.,1.));
      vec2 fd=(q-face.xy)*vec2(asp,1.)/max(face.z,.02);float on=exp(-dot(fd,fd)*.16),g=dot(c,L),K=litA;
      if(lit<1.5){vec3 k=c*pow(2.,.75*on);k=mix(k,1.-pow(1.-clamp(k,0.,1.),vec3(1.35)),.8*on);k+=.05*on*clamp(dot(n,normalize(vec3(-.4,-.6,.7))),0.,1.);c=mix(c,k,K*m);c*=1.-.14*K*(1.-m);}
      else if(lit<2.5){float key=clamp(dot(n,normalize(vec3(-.75,-.3,.55))),0.,1.),side=smoothstep(.2,2.6,fd.x+1.1);vec3 k=c*mix(1.32,.3,clamp(side*.72+(1.-key)*.75,0.,1.));k=(k-.5)*1.14+.5;c=mix(c,k,K*m);c*=1.-.35*K*(1.-m);}
      else{bool hk=lit>4.5;float pool=exp(-dot(fd,fd)*.05);vec3 k=hk?c*pow(2.,.5*on+.12):c*mix(.5,1.5,pool);
        if(lit>3.5){float h=dot(clamp(k,0.,1.),L);h=hk?1.-pow(1.-h,1.3):(h-.5)*1.25+.5;k=vec3(h);}
        vec3 bg=hk?vec3(.97):vec3(.012);vec3 out0=mix(bg,k,m);c=mix(c,out0,K);}
      c=max(c,0.);}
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
    c=clamp(c,0.,1.);
    if(clipw>.5){float st=step(.5,fract((gl_FragCoord.x+gl_FragCoord.y)/14.));if(max(c.r,max(c.g,c.b))>.992)c=mix(c,vec3(1.,.2,.25),st);else if(max(c.r,max(c.g,c.b))<.012)c=mix(c,vec3(.2,.5,1.),st);}
    c*=ch;
    if(dep.z>.5){z=D(v);c=z<.5?mix(vec3(.07,.06,.24),vec3(.62,.2,.5),z*2.):mix(vec3(.62,.2,.5),vec3(1.,.86,.5),z*2.-1.);}
    gl_FragColor=vec4(c,1.);}`;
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
    for (const u of ['img', 'box', 'ctr', 'fp', 'ang', 'flip', 'fx', 'amt', 'time', 'p', 't', 'dt', 'dep', 'dl', 'clipw', 'warp', 'wq', 'wd', 'ch', 'lit', 'litA', 'face']) U[u] = gl.getUniformLocation(pr, u);
    gl.uniform1i(U.t, 0); gl.uniform1i(U.dt, 1);
  }
  const cache = new Map();
  const upload = (c) => {
    const tex = gl && gl.createTexture();
    if (gl) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    }
    return { tex, still: c };
  };
  const picture = (src, max) => new Promise((ok, no) => {
    const im = new Image();
    im.onload = () => {
      // Large camera files are scaled down once: this is a preview.
      const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      ok(upload(c));
    };
    im.onerror = no; im.src = src;
  });
  // A depth map is small and soft. This makes its edges follow the edges in the photo (a guided filter), so hair and
  // ears are not cut off by a blur or a dark background.
  const refine = (still, small) => {
    const k = Math.min(1, 720 / Math.max(still.width, still.height)), W = Math.round(still.width * k), H = Math.round(still.height * k), N = W * H, R = Math.max(4, Math.round(W / 60));
    const read = (from) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, W, H); return [c, x, x.getImageData(0, 0, W, H)]; };
    const [, , a] = read(still), [c, x, d] = read(small), g = new Float32Array(N), p = new Float32Array(N);
    for (let i = 0; i < N; i++) { g[i] = (0.2126 * a.data[i * 4] + 0.7152 * a.data[i * 4 + 1] + 0.0722 * a.data[i * 4 + 2]) / 255; p[i] = d.data[i * 4] / 255; }
    const box = (src) => {
      const t = new Float32Array(N), o = new Float32Array(N);
      for (let r = 0; r < H; r++) { let s = 0, n = 0; const b = r * W; for (let q = 0; q < Math.min(R, W); q++) { s += src[b + q]; n++; } for (let q = 0; q < W; q++) { if (q + R < W) { s += src[b + q + R]; n++; } if (q - R - 1 >= 0) { s -= src[b + q - R - 1]; n--; } t[b + q] = s / n; } }
      for (let q = 0; q < W; q++) { let s = 0, n = 0; for (let r = 0; r < Math.min(R, H); r++) { s += t[r * W + q]; n++; } for (let r = 0; r < H; r++) { if (r + R < H) { s += t[(r + R) * W + q]; n++; } if (r - R - 1 >= 0) { s -= t[(r - R - 1) * W + q]; n--; } o[r * W + q] = s / n; } }
      return o;
    };
    const mul = (u, v) => u.map((n, i) => n * v[i]), mg = box(g), mp = box(p), gg = box(mul(g, g)), gp = box(mul(g, p)), A = new Float32Array(N), B = new Float32Array(N);
    for (let i = 0; i < N; i++) { A[i] = (gp[i] - mg[i] * mp[i]) / (gg[i] - mg[i] * mg[i] + 0.0012); B[i] = mp[i] - A[i] * mg[i]; }
    const mA = box(A), mB = box(B);
    for (let i = 0; i < N; i++) { const v = 255 * Math.min(1, Math.max(0, mA[i] * g[i] + mB[i])); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; }
    x.putImageData(d, 0, 0); return c;
  };
  // depth: the address of its depth map, light is near. Without one the depth settings do nothing.
  const load = (src, depth) => {
    if (!cache.has(src)) cache.set(src, Promise.all([picture(src, 1800), depth ? picture(depth, 600) : null]).then(([a, b]) => ({ ...a, w: a.still.width, h: a.still.height, src, depth: b && upload(refine(a.still, b.still)) })));
    return cache.get(src);
  };
  // How near a spot is, 0 to 1. x and y as parts of the photo.
  const near = (pic, x, y) => { const c = pic.depth?.still; return c ? c.getContext('2d').getImageData(Math.min(c.width - 1, Math.max(0, Math.round(x * c.width))), Math.min(c.height - 1, Math.max(0, Math.round(y * c.height))), 1, 1).data[0] / 255 : 0; };
  const ratio = { square: 1, '4:5': 0.8, '5:4': 1.25, '3:2': 1.5, '16:9': 16 / 9, '9:16': 9 / 16 };
  // The crop in image pixels: the largest box of that shape that a straightened photo still covers.
  const frame = (pic, s) => {
    const side = s.turn % 2 !== 0, W = side ? pic.h : pic.w, H = side ? pic.w : pic.h, r = s.aspect === 'free' ? s.free : ratio[s.aspect] || W / H;
    let w = Math.min(W, H * r), h = w / r;
    const a = Math.abs(s.tilt * Math.PI / 180), k = Math.min(1, W / (w * Math.cos(a) + h * Math.sin(a)), H / (w * Math.sin(a) + h * Math.cos(a))) / s.zoom;
    w *= k; h *= k;
    const ang = s.turn * Math.PI / 2 + s.tilt * Math.PI / 180, bw = Math.abs(w * Math.cos(ang)) + Math.abs(h * Math.sin(ang)), bh = Math.abs(w * Math.sin(ang)) + Math.abs(h * Math.cos(ang));
    const lim = (v, m) => Math.min(1 - m, Math.max(m, v));
    return { w, h, ang, cx: lim(s.cx, Math.min(0.5, bw / 2 / pic.w)), cy: lim(s.cy, Math.min(0.5, bh / 2 / pic.h)) };
  };
  // Between spots on the photo and spots in the crop, both as parts of 0 to 1.
  const toView = (pic, s, x, y) => { const f = frame(pic, s), a = (x - f.cx) * pic.w, b = (y - f.cy) * pic.h, c = Math.cos(f.ang), n = Math.sin(f.ang); return [(c * a + n * b) * s.flip / f.w + 0.5, (c * b - n * a) / f.h + 0.5]; };
  const toPhoto = (pic, s, x, y) => { const f = frame(pic, s), a = (x - 0.5) * f.w * s.flip, b = (y - 0.5) * f.h, c = Math.cos(f.ang), n = Math.sin(f.ang); return [f.cx + (c * a - n * b) / pic.w, f.cy + (n * a + c * b) / pic.h]; };
  const total = (s) => {
    const look = LOOKS[s.look][1], tone = window.Lens?.tone(s.lens) || {};
    return KEYS.map((k) => Math.max(-1, Math.min(1.4, (s[k] + (look[k] || 0) * s.lookAmt / 100 + (tone[k] || 0)) / 100)));
  };
  // view: only how it is shown, never part of the edit: { map, clip, ch: [red, green, blue] }
  const draw = (canvas, pic, s, width, time = 0, pan = 0, view = {}) => {
    const f = frame(pic, s), w = Math.round(width), h = Math.max(1, Math.round(width * f.h / f.w));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const out = canvas.getContext('2d');
    if (!gl) return out.drawImage(pic.still, 0, 0, w, h);
    if (gl.canvas.width < w || gl.canvas.height < h) { gl.canvas.width = Math.max(gl.canvas.width, w); gl.canvas.height = Math.max(gl.canvas.height, h); }
    gl.viewport(0, gl.canvas.height - h, w, h);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, pic.depth ? pic.depth.tex : pic.tex);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pic.tex);
    const z = 1 - Math.abs(pan) * 0.18;
    gl.uniform2f(U.img, pic.w, pic.h); gl.uniform2f(U.box, f.w * z, f.h * z);
    gl.uniform2f(U.ctr, f.cx + pan * 0.05, f.cy); gl.uniform2f(U.fp, s.fxX, s.fxY);
    gl.uniform1f(U.ang, f.ang); gl.uniform1f(U.flip, s.flip); gl.uniform1f(U.time, time);
    gl.uniform1f(U.fx, FX.indexOf(s.fx)); gl.uniform1f(U.amt, s.fxAmt / 100); gl.uniform1fv(U.p, total(s));
    gl.uniform4f(U.dep, s.dBlur / 100, s.dAt ?? 0.6, view.map && pic.depth ? 1 : 0, pic.depth ? 1 : 0); gl.uniform1f(U.dl, s.dLight / 100);
    gl.uniform1f(U.clipw, view.clip ? 1 : 0); gl.uniform3fv(U.ch, view.ch || [1, 1, 1]);
    const face = toView(pic, s, s.lx, s.ly);
    gl.uniform1f(U.warp, window.Lens?.warp(s.lens) || 0); gl.uniform2f(U.wq, face[0], face[1]); gl.uniform1f(U.wd, s.ld * pic.w / f.h);
    const at = toView(pic, s, s.px, s.py);
    gl.uniform1f(U.lit, pic.depth ? Object.keys(LIGHTS).indexOf(s.light) : 0); gl.uniform1f(U.litA, s.lightAmt / 100); gl.uniform3f(U.face, at[0], at[1], s.pd * pic.w / f.h);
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
  // "Straighten": turns the edges of the photo until most of them line up along rows or columns.
  const level = (pic) => {
    const W = 260, H = Math.round(W * pic.h / pic.w), c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(pic.still, 0, 0, W, H);
    const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H), edges = [];
    for (let i = 0; i < g.length; i++) g[i] = 0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2];
    for (let r = 2; r < H - 2; r++) for (let q = 2; q < W - 2; q++) {
      const i = r * W + q, gx = 2 * (g[i + 1] - g[i - 1]) + g[i + 1 + W] - g[i - 1 + W] + g[i + 1 - W] - g[i - 1 - W], gy = 2 * (g[i + W] - g[i - W]) + g[i + W + 1] - g[i - W + 1] + g[i + W - 1] - g[i - W - 1];
      const m = Math.hypot(gx, gy), flat = Math.abs(gy) > 2.5 * Math.abs(gx), up = Math.abs(gx) > 2.5 * Math.abs(gy);
      if (m > 24 && (flat || up)) edges.push([q - W / 2, r - H / 2, Math.min(m, 160), flat]);
    }
    const score = (deg) => {
      const a = deg * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), rows = new Float32Array(720), cols = new Float32Array(720);
      for (const [q, r, m, flat] of edges) { const v = flat ? r * cs - q * sn : q * cs + r * sn, b = 360 + v * 1.4, k = Math.floor(b), f = b - k, t = flat ? rows : cols; t[k] += m * (1 - f); t[k + 1] += m * f; }
      let n = 0; for (let i = 0; i < 720; i++) n += rows[i] ** 2 + cols[i] ** 2; return n;
    };
    const all = []; for (let a = -15; a <= 15; a += 0.5) all.push([a, score(a)]);
    let best = all.reduce((p, q) => (q[1] > p[1] ? q : p));
    const usual = all.map((q) => q[1]).sort((p, q) => p - q)[30] || 1;
    for (let a = best[0] - 0.5; a <= best[0] + 0.5; a += 0.1) { const n = score(a); if (n > best[1]) best = [a, n]; }
    return { deg: Math.round(best[0] * 10) / 10, sure: best[1] / usual };
  };
  const average = (pic) => {
    const c = document.createElement('canvas'); c.width = c.height = 1;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    const m = document.createElement('canvas'); m.width = m.height = 16; const y = m.getContext('2d'); y.drawImage(pic.still, 0, 0, 16, 16);
    const d = y.getImageData(0, 0, 16, 16).data; let r = 0, g = 0, b = 0, w = 0;
    for (let i = 0; i < d.length; i += 4) { const s = 8 + Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); r += d[i] * s; g += d[i + 1] * s; b += d[i + 2] * s; w += s; }
    return `rgb(${Math.round(r / w)},${Math.round(g / w)},${Math.round(b / w)})`;
  };
  return { KEYS, FX, LOOKS, LIGHTS, blank, load, draw, frame, toView, toPhoto, near, auto, level, average, ok: !!gl };
})();
