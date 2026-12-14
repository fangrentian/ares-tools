"use strict";function useMouseTail(Y="canvas",k=window.innerWidth,q=window.innerHeight){const n=document.getElementById(Y);n.width=k,n.height=q;let h={TEXTURE_DOWNSAMPLE:1,DENSITY_DISSIPATION:.98,VELOCITY_DISSIPATION:.99,PRESSURE_DISSIPATION:.8,PRESSURE_ITERATIONS:25,CURL:28,SPLAT_RADIUS:.004},a=[],N=[];const{gl:e,ext:A}=K(n);function K(i){const o={alpha:!1,depth:!1,stencil:!1,antialias:!1};let r=i.getContext("webgl2",o);const t=!!r;t||(r=i.getContext("webgl",o)||i.getContext("experimental-webgl",o));let u,l;t?(r.getExtension("EXT_color_buffer_float"),l=r.getExtension("OES_texture_float_linear")):(u=r.getExtension("OES_texture_half_float"),l=r.getExtension("OES_texture_half_float_linear")),r.clearColor(0,0,0,1);const f=t?r.HALF_FLOAT:u.HALF_FLOAT_OES;let d,R,F;return t?(d=y(r,r.RGBA16F,r.RGBA,f),R=y(r,r.RG16F,r.RG,f),F=y(r,r.R16F,r.RED,f)):(d=y(r,r.RGBA,r.RGBA,f),R=y(r,r.RGBA,r.RGBA,f),F=y(r,r.RGBA,r.RGBA,f)),{gl:r,ext:{formatRGBA:d,formatRG:R,formatR:F,halfFloatTexType:f,supportLinearFiltering:l}}}function y(i,o,r,t){if(!J(i,o,r,t))switch(o){case i.R16F:return y(i,i.RG16F,i.RG,t);case i.RG16F:return y(i,i.RGBA16F,i.RGBA,t);default:return null}return{internalFormat:o,format:r}}function J(i,o,r,t){let u=i.createTexture();i.bindTexture(i.TEXTURE_2D,u),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,o,4,4,0,r,t,null);let l=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,l),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,u,0),i.checkFramebufferStatus(i.FRAMEBUFFER)==i.FRAMEBUFFER_COMPLETE}function G(){this.id=-1,this.x=0,this.y=0,this.dx=0,this.dy=0,this.down=!1,this.moved=!1,this.color=[30,0,300]}a.push(new G);class g{uniforms={};program=null;constructor(o,r){if(this.uniforms={},this.program=e.createProgram(),e.attachShader(this.program,o),e.attachShader(this.program,r),e.linkProgram(this.program),!e.getProgramParameter(this.program,e.LINK_STATUS))throw e.getProgramInfoLog(this.program);const t=e.getProgramParameter(this.program,e.ACTIVE_UNIFORMS);for(let u=0;u<t;u++){const l=e.getActiveUniform(this.program,u).name;this.uniforms[l]=e.getUniformLocation(this.program,l)}}bind(){e.useProgram(this.program)}}function c(i,o){const r=e.createShader(i);if(e.shaderSource(r,o),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw e.getShaderInfoLog(r);return r}const p=c(e.VERTEX_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`),Q=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;

    void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
    }
`),Z=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        gl_FragColor = texture2D(uTexture, vUv);
    }
`),$=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;

    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
    }
`),j=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform float dt;
    uniform float dissipation;

    vec4 bilerp (in sampler2D sam, in vec2 p) {
        vec4 st;
        st.xy = floor(p - 0.5) + 0.5;
        st.zw = st.xy + 1.0;
        vec4 uv = st * texelSize.xyxy;
        vec4 a = texture2D(sam, uv.xy);
        vec4 b = texture2D(sam, uv.zy);
        vec4 c = texture2D(sam, uv.xw);
        vec4 d = texture2D(sam, uv.zw);
        vec2 f = p - st.xy;
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main () {
        vec2 coord = gl_FragCoord.xy - dt * texture2D(uVelocity, vUv).xy;
        gl_FragColor = dissipation * bilerp(uSource, coord);
        gl_FragColor.a = 1.0;
    }
`),ee=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform float dt;
    uniform float dissipation;

    void main () {
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        gl_FragColor = dissipation * texture2D(uSource, coord);
        gl_FragColor.a = 1.0;
    }
`),re=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;

    vec2 sampleVelocity (in vec2 uv) {
        vec2 multiplier = vec2(1.0, 1.0);
        if (uv.x < 0.0) { uv.x = 0.0; multiplier.x = -1.0; }
        if (uv.x > 1.0) { uv.x = 1.0; multiplier.x = -1.0; }
        if (uv.y < 0.0) { uv.y = 0.0; multiplier.y = -1.0; }
        if (uv.y > 1.0) { uv.y = 1.0; multiplier.y = -1.0; }
        return multiplier * texture2D(uVelocity, uv).xy;
    }

    void main () {
        float L = sampleVelocity(vL).x;
        float R = sampleVelocity(vR).x;
        float T = sampleVelocity(vT).y;
        float B = sampleVelocity(vB).y;
        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
`),ie=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(vorticity, 0.0, 0.0, 1.0);
    }
`),te=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;

    void main () {
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;
        vec2 force = vec2(abs(T) - abs(B), 0.0);
        force *= 1.0 / length(force + 0.00001) * curl * C;
        vec2 vel = texture2D(uVelocity, vUv).xy;
        gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
    }
`),oe=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;

    vec2 boundary (in vec2 uv) {
        uv = min(max(uv, 0.0), 1.0);
        return uv;
    }

    void main () {
        float L = texture2D(uPressure, boundary(vL)).x;
        float R = texture2D(uPressure, boundary(vR)).x;
        float T = texture2D(uPressure, boundary(vT)).x;
        float B = texture2D(uPressure, boundary(vB)).x;
        float C = texture2D(uPressure, vUv).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
`),ae=c(e.FRAGMENT_SHADER,`
    precision highp float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;

    vec2 boundary (in vec2 uv) {
        uv = min(max(uv, 0.0), 1.0);
        return uv;
    }

    void main () {
        float L = texture2D(uPressure, boundary(vL)).x;
        float R = texture2D(uPressure, boundary(vR)).x;
        float T = texture2D(uPressure, boundary(vT)).x;
        float B = texture2D(uPressure, boundary(vB)).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`);let m,s,D,v,P,B,E;O();const b=new g(p,Q),X=new g(p,Z),_=new g(p,$),x=new g(p,A.supportLinearFiltering?ee:j),M=new g(p,re),I=new g(p,ie),S=new g(p,te),U=new g(p,oe),w=new g(p,ae);function O(){m=e.drawingBufferWidth>>h.TEXTURE_DOWNSAMPLE,s=e.drawingBufferHeight>>h.TEXTURE_DOWNSAMPLE;const i=A.halfFloatTexType,o=A.formatRGBA,r=A.formatRG,t=A.formatR;D=C(2,m,s,o.internalFormat,o.format,i,A.supportLinearFiltering?e.LINEAR:e.NEAREST),v=C(0,m,s,r.internalFormat,r.format,i,A.supportLinearFiltering?e.LINEAR:e.NEAREST),P=L(4,m,s,t.internalFormat,t.format,i,e.NEAREST),B=L(5,m,s,t.internalFormat,t.format,i,e.NEAREST),E=C(6,m,s,t.internalFormat,t.format,i,e.NEAREST)}function L(i,o,r,t,u,l,f){e.activeTexture(e.TEXTURE0+i);let d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,o,r,0,u,l,null);let R=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,R),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,d,0),e.viewport(0,0,o,r),e.clear(e.COLOR_BUFFER_BIT),[d,R,i]}function C(i,o,r,t,u,l,f){let d=L(i,o,r,t,u,l,f),R=L(i+1,o,r,t,u,l,f);return{get read(){return d},get write(){return R},swap(){let F=d;d=R,R=F}}}const T=(e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),e.STATIC_DRAW),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(0),i=>{e.bindFramebuffer(e.FRAMEBUFFER,i),e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0)});let V=Date.now();W(parseInt((Math.random()*20).toString())+5),H();function H(){ne();const i=Math.min((Date.now()-V)/1e3,.016);V=Date.now(),e.viewport(0,0,m,s),N.length>0&&W(N.pop()),x.bind(),e.uniform2f(x.uniforms.texelSize,1/m,1/s),e.uniform1i(x.uniforms.uVelocity,v.read[2]),e.uniform1i(x.uniforms.uSource,v.read[2]),e.uniform1f(x.uniforms.dt,i),e.uniform1f(x.uniforms.dissipation,h.VELOCITY_DISSIPATION),T(v.write[1]),v.swap(),e.uniform1i(x.uniforms.uVelocity,v.read[2]),e.uniform1i(x.uniforms.uSource,D.read[2]),e.uniform1f(x.uniforms.dissipation,h.DENSITY_DISSIPATION),T(D.write[1]),D.swap();for(let r=0;r<a.length;r++){const t=a[r];t.moved&&(z(t.x,t.y,t.dx,t.dy,t.color),t.moved=!1)}I.bind(),e.uniform2f(I.uniforms.texelSize,1/m,1/s),e.uniform1i(I.uniforms.uVelocity,v.read[2]),T(B[1]),S.bind(),e.uniform2f(S.uniforms.texelSize,1/m,1/s),e.uniform1i(S.uniforms.uVelocity,v.read[2]),e.uniform1i(S.uniforms.uCurl,B[2]),e.uniform1f(S.uniforms.curl,h.CURL),e.uniform1f(S.uniforms.dt,i),T(v.write[1]),v.swap(),M.bind(),e.uniform2f(M.uniforms.texelSize,1/m,1/s),e.uniform1i(M.uniforms.uVelocity,v.read[2]),T(P[1]),b.bind();let o=E.read[2];e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,E.read[0]),e.uniform1i(b.uniforms.uTexture,o),e.uniform1f(b.uniforms.value,h.PRESSURE_DISSIPATION),T(E.write[1]),E.swap(),U.bind(),e.uniform2f(U.uniforms.texelSize,1/m,1/s),e.uniform1i(U.uniforms.uDivergence,P[2]),o=E.read[2],e.uniform1i(U.uniforms.uPressure,o),e.activeTexture(e.TEXTURE0+o);for(let r=0;r<h.PRESSURE_ITERATIONS;r++)e.bindTexture(e.TEXTURE_2D,E.read[0]),T(E.write[1]),E.swap();w.bind(),e.uniform2f(w.uniforms.texelSize,1/m,1/s),e.uniform1i(w.uniforms.uPressure,E.read[2]),e.uniform1i(w.uniforms.uVelocity,v.read[2]),T(v.write[1]),v.swap(),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),X.bind(),e.uniform1i(X.uniforms.uTexture,D.read[2]),T(null),requestAnimationFrame(H)}function z(i,o,r,t,u){_.bind(),e.uniform1i(_.uniforms.uTarget,v.read[2]),e.uniform1f(_.uniforms.aspectRatio,n.width/n.height),e.uniform2f(_.uniforms.point,i/n.width,1-o/n.height),e.uniform3f(_.uniforms.color,r,-t,1),e.uniform1f(_.uniforms.radius,h.SPLAT_RADIUS),T(v.write[1]),v.swap(),e.uniform1i(_.uniforms.uTarget,D.read[2]),e.uniform3f(_.uniforms.color,u[0]*.3,u[1]*.3,u[2]*.3),T(D.write[1]),D.swap()}function W(i){for(let o=0;o<i;o++){const r=[Math.random()*10,Math.random()*10,Math.random()*10],t=n.width*Math.random(),u=n.height*Math.random(),l=1e3*(Math.random()-.5),f=1e3*(Math.random()-.5);z(t,u,l,f,r)}}function ne(){(n.width!=n.clientWidth||n.height!=n.clientHeight)&&(n.width=n.clientWidth,n.height=n.clientHeight,O())}n.addEventListener("mousemove",i=>{a[0].moved=a[0].down,a[0].dx=(i.offsetX-a[0].x)*10,a[0].dy=(i.offsetY-a[0].y)*10,a[0].x=i.offsetX,a[0].y=i.offsetY}),n.addEventListener("touchmove",i=>{i.preventDefault();const o=i.targetTouches;for(let r=0;r<o.length;r++){let t=a[r];t.moved=t.down,t.dx=(o[r].pageX-t.x)*10,t.dy=(o[r].pageY-t.y)*10,t.x=o[r].pageX,t.y=o[r].pageY}},!1),n.addEventListener("mousemove",()=>{a[0].down=!0,a[0].color=[Math.random()+.2,Math.random()+.2,Math.random()+.2]}),n.addEventListener("touchstart",i=>{i.preventDefault();const o=i.targetTouches;for(let r=0;r<o.length;r++)r>=a.length&&a.push(new G),a[r].id=o[r].identifier,a[r].down=!0,a[r].x=o[r].pageX,a[r].y=o[r].pageY,a[r].color=[Math.random()+.2,Math.random()+.2,Math.random()+.2]}),window.addEventListener("mouseleave",()=>{a[0].down=!1}),window.addEventListener("touchend",i=>{const o=i.changedTouches;for(let r=0;r<o.length;r++)for(let t=0;t<a.length;t++)o[r].identifier==a[t].id&&(a[t].down=!1)})}exports.useMouseTail=useMouseTail;
