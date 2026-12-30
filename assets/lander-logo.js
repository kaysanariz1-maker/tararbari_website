(() => {
  let dataRequest;
  function loadData() {
    if (!dataRequest) dataRequest = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/lander-logo-data.js';
      script.onload = () => {
        // The browser decodes these off the main thread, so the page never freezes.
        Promise.all(window.tararbariMesh.map(text => fetch('data:application/octet-stream;base64,' + text).then(r => r.arrayBuffer()).catch(() => bytes(text).buffer))).then(resolve, reject);
        window.tararbariMesh = null;
      };
      script.onerror = reject;
      document.head.append(script);
    });
    return dataRequest;
  }
  const bytes = value => Uint8Array.from(atob(value), char => char.charCodeAt(0));

  // The browser can throw a 3D picture away (the graphics chip stopped). Then a new one is made, a few times if needed.
  window.mountTararbariLogo = function mount(canvas) {
    const hero = canvas.closest('.tbHero');
    let node = canvas, stop, timer, tries = 0, over = false;
    const again = () => {
      node.parentElement?.classList.remove('mesh-ready');
      stop?.(); stop = null;
      if (over || tries++ > 6) return;
      timer = setTimeout(() => {
        const fresh = node.cloneNode();
        node.replaceWith(fresh); node = fresh; begin();
      }, 900 * tries);
    };
    const begin = () => { stop = make(node, hero, again); if (!stop) again(); };
    begin();
    return () => { over = true; clearTimeout(timer); stop?.(); };
  };
  function make(canvas, hero, again) {
    const gl = canvas.getContext('webgl2', {alpha: true, antialias: true});
    if (!gl) return null;
    canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); if (!disposed) again(); }, {once: true});
    let disposed = false;
    let release = () => {};
    loadData().then(async ([positions, indices, texture]) => {
      const bitmap = await createImageBitmap(new Blob([texture], {type: 'image/webp'}));
      if (disposed) { bitmap.close(); return; }
      const program = gl.createProgram();
      function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, '#version 300 es\n' + source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      }
      compile(gl.VERTEX_SHADER, `
        in vec3 position;
        uniform vec2 tilt;
        uniform float aspect;
        out vec3 point;
        void main(){
          point=position;
          vec3 p=(position-vec3(0,0,4.5))/82.;
          float c=cos(tilt.x), s=sin(tilt.x);
          p.yz=mat2(c,s,-s,c)*p.yz;
          c=cos(tilt.y);s=sin(tilt.y);
          p.xz=mat2(c,-s,s,c)*p.xz;
          gl_Position=vec4(p.x/max(1.,aspect),p.y*min(1.,aspect),-p.z*.5,1.-p.z*.28);
        }`);
      compile(gl.FRAGMENT_SHADER, `
        precision highp float;
        uniform sampler2D artwork;
        uniform float imageAspect;
        in vec3 point;
        out vec4 color;
        void main(){
          vec2 uv=vec2(point.x/150.+.5,.5-point.y*imageAspect/150.);
          vec3 ink=texture(artwork,uv).rgb;
          vec2 beyondRing=(uv-vec2(.50,.505))/vec2(.345,.375);
          if(dot(beyondRing,beyondRing)>1. && max(ink.r,max(ink.g,ink.b))<.27){
            vec2 pixel=1./vec2(textureSize(artwork,0));
            vec3 edgeLevel=vec3(0.);
            for(int i=0;i<8;i++){
              float angle=float(i)*.78539816;
              vec2 ray=pixel*vec2(cos(angle),sin(angle));
              for(int band=0;band<3;band++){
                vec3 neighbor=texture(artwork,uv+ray*(1.75+1.75*float(band))).rgb;
                edgeLevel[band]=max(edgeLevel[band],max(neighbor.r,max(neighbor.g,neighbor.b)));
              }
            }
            vec3 bands=smoothstep(vec3(.20),vec3(.30),edgeLevel);
            ink=mix(vec3(1.),vec3(207.,29.,29.)/255.,bands.z);
            ink=mix(ink,vec3(.055,.045,.04),bands.y);
            ink=mix(ink,vec3(247.,127.,35.)/255.,bands.x);
          }
          vec3 n=normalize(cross(dFdx(point),dFdy(point)));
          bool front=point.z>8.99;
          vec3 edge=max(ink,vec3(.12,.10,.075))*(.54+.23*abs(n.x)+.13*abs(n.y));
          color=vec4(front?ink:edge,1.);
        }`);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      const vertex = gl.createBuffer(), index = gl.createBuffer(), art = gl.createTexture();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertex);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
      const location = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
      const triangles = new Uint32Array(indices);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, art);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.uniform1f(gl.getUniformLocation(program, 'imageAspect'), bitmap.width / bitmap.height);
      bitmap.close();
      gl.enable(gl.DEPTH_TEST);
      const tilt = gl.getUniformLocation(program, 'tilt');
      const aspect = gl.getUniformLocation(program, 'aspect');
      const reduce = matchMedia('(max-width:0px)');
      let pitch = .10, yaw = -.24, goalPitch = pitch, goalYaw = yaw, frame = 0;
      function draw() {
        frame = 0;
        pitch += (goalPitch - pitch) * .16;
        yaw += (goalYaw - yaw) * .16;
        const ratio = Math.min(2, devicePixelRatio || 1);
        const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
        const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        gl.viewport(0, 0, width, height);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(tilt, pitch, yaw);
        gl.uniform1f(aspect, width / height);
        gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_INT, 0);
        if (Math.abs(goalPitch - pitch) + Math.abs(goalYaw - yaw) > .002) animate();
      }
      function animate() { if (!frame) frame = requestAnimationFrame(draw); }
      function move(event) {
        if (reduce.matches) return;
        const box = hero.getBoundingClientRect();
        const inside = v => Math.max(-.6, Math.min(.6, v));
        goalYaw = inside((event.clientX - box.left) / box.width - .5) * 1.18;
        goalPitch = inside(.5 - (event.clientY - box.top) / box.height) * .65;
        animate();
      }
      // On phones the logo follows the finger, also while the page scrolls
      function finger(event) {
        const box = canvas.getBoundingClientRect();
        if (box.bottom > 0 && box.top < innerHeight) move(event.touches[0]);
      }
      function reset() { goalPitch = .10; goalYaw = -.24; animate(); }
      const observer = new ResizeObserver(animate);
      observer.observe(canvas);
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', reset);
      addEventListener('touchmove', finger, {passive: true});
      addEventListener('touchend', reset, {passive: true});
      release = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', reset);
        removeEventListener('touchmove', finger);
        removeEventListener('touchend', reset);
        gl.deleteBuffer(vertex); gl.deleteBuffer(index);
        gl.deleteTexture(art); gl.deleteProgram(program);
      };
      draw();
      canvas.parentElement.classList.add('mesh-ready');
    }).catch(error => console.warn('TararBari logo preview:', error));
    // Weak graphics chips only hold a few 3D pictures: give this one back at once.
    return () => { disposed = true; release(); if (!gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext(); };
  }
})();
