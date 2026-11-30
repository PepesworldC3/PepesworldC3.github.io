import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,K as u,L as d,M as f,N as p,O as m,P as h,Q as g,R as _,T as v,U as ee,V as y,W as b,X as x,Y as te,_ as ne,a as S,at as C,b as re,ct as w,et as ie,f as ae,h as oe,i as se,it as ce,j as le,k as T,l as ue,m as E,n as de,nt as fe,ot as D,p as pe,q as me,r as he,rt as O,st as k,t as ge,tt as _e,u as ve,v as ye,w as be,x as xe,y as A,z as Se}from"./pepe-CjLolMFh.js";import{n as Ce,o as j,r as M,s as N,t as we}from"./settings-CPUwie1r.js";var P={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},F=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Te=new Se(-1,1,1,-1,0,1),Ee=new class extends E{constructor(){super(),this.setAttribute(`position`,new a([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new a([0,2,0,0,2,0],2))}},I=class{constructor(e){this._mesh=new o(Ee,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Te)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},De=class extends F{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof x?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=C.clone(e.uniforms),this.material=new x({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new I(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Oe=class extends F{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ke=class extends F{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ae=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new D);this._width=n.width,this._height=n.height,t=new w(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new De(P),this.copyPass.material.blending=0,this.timer=new fe}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Oe!==void 0&&(r instanceof Oe?n=!0:r instanceof ke&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new D);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},je=class extends F{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new A}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Me={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new A(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},L=class e extends F{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new D(256,256):new D(e.x,e.y),this.clearColor=new A(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new w(i,a,{type:T,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new w(i,a,{type:T,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new w(i,a,{type:T,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Me;this.highPassUniforms=C.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new x({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new D(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=C.clone(P.uniforms),this.blendMaterial=new x({uniforms:this.copyUniforms,vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new A,this._oldClearAlpha=1,this._basic=new l,this._fsQuad=new I(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new D(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new x({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new D(.5,.5)},direction:{value:new D(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new x({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};L.BlurDirectionX=new D(1,0),L.BlurDirectionY=new D(0,1);var R={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Ne=class extends F{constructor(){super(),this.isOutputPass=!0,this.uniforms=C.clone(R.uniforms),this.material=new s({name:R.name,uniforms:this.uniforms,vertexShader:R.vertexShader,fragmentShader:R.fragmentShader}),this._fsQuad=new I(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Pe=`Exo 2`,z=(e,t,n=!1)=>`${n?`italic `:``}${e} ${Math.round(t)}px "${Pe}", Arial, sans-serif`;function Fe(){if(!document.fonts||!document.fonts.load)return Promise.resolve();let e=[`400`,`600`,`700`,`800`,`900`,`italic 400`,`italic 900`].map(e=>document.fonts.load(`${e} 32px "${Pe}"`,`Aà0`));return Promise.race([Promise.all(e).catch(()=>{}),new Promise(e=>setTimeout(e,3e3))])}var B=new Map;function V(e,t,n,r,{repeat:i=[1,1],srgb:a=!0,wrap:o=!0}={}){if(B.has(e))return B.get(e);let s=document.createElement(`canvas`);s.width=t,s.height=n,r(s.getContext(`2d`),t,n);let c=new oe(s);return o&&(c.wrapS=c.wrapT=u),c.repeat.set(i[0],i[1]),a&&(c.colorSpace=me),c.anisotropy=4,B.set(e,c),c}function H(e,t,n,r,i){let a=N(i),o=new Float32Array(e*t),s=1,c=0;for(let i=0;i<r;i++){let r=Math.max(2,Math.floor(n/2**i)),l=Math.ceil(e/r)+2,u=Math.ceil(t/r)+2,d=new Float32Array(l*u);for(let e=0;e<d.length;e++)d[e]=a();for(let n=0;n<t;n++){let t=n/r,i=Math.floor(t),a=t-i,c=a*a*(3-2*a);for(let t=0;t<e;t++){let a=t/r,u=Math.floor(a),f=a-u,p=f*f*(3-2*f),m=d[i*l+u],h=d[i*l+u+1],g=d[(i+1)*l+u],_=d[(i+1)*l+u+1];o[n*e+t]+=s*((m+(h-m)*p)*(1-c)+(g+(_-g)*p)*c)}}c+=s,s*=.5}for(let e=0;e<o.length;e++)o[e]/=c;return o}function U(e,t,n,r,i=.25){let a=N(r);for(let r=0;r<40;r++){let r=a()*t,o=a()*n*.6,s=40+a()*160,c=e.createLinearGradient(r,o,r,o+s);c.addColorStop(0,`rgba(20,16,12,${i*a()})`),c.addColorStop(1,`rgba(20,16,12,0)`),e.fillStyle=c,e.fillRect(r,o,3+a()*10,s)}for(let r=0;r<120;r++)e.fillStyle=`rgba(0,0,0,${.15*a()})`,e.beginPath(),e.arc(a()*t,a()*n,a()*6,0,Math.PI*2),e.fill()}var W=[{x:0,y:0,w:256,h:170},{x:256,y:0,w:128,h:170,plate:!0},{x:384,y:0,w:128,h:170},{x:0,y:170,w:128,h:170},{x:128,y:170,w:256,h:170,vent:!0},{x:384,y:170,w:128,h:170},{x:0,y:340,w:256,h:172},{x:256,y:340,w:256,h:172}],G=new Map;function Ie(e,t,n){let r=e+`:`+t+`x`+n;if(!G.has(r)){let i=N(e+1),a=[];for(let e=0;e<70;e++){let e=i()*t,r=i()*n,o=3+i()**3*40;a.push({x:e,y:r,rad:o})}G.set(r,a)}return G.get(r)}function K(e,t,n,r,i){if(B.has(e))return B.get(e);let a=document.createElement(`canvas`);a.width=t,a.height=n;let o=a.getContext(`2d`,{willReadFrequently:!0});i(o,t,n);let s=o.getImageData(0,0,t,n).data,c=new Float32Array(t*n);for(let e=0;e<t*n;e++)c[e]=s[e*4]/255;let l=o.createImageData(t,n);for(let e=0;e<n;e++)for(let i=0;i<t;i++){let a=c[e*t+(i-1+t)%t],o=c[e*t+(i+1)%t],s=c[(e-1+n)%n*t+i],u=c[(e+1)%n*t+i],d=-(o-a)*r,f=-(s-u)*r,p=1,m=Math.hypot(d,f,p);d/=m,f/=m,p/=m;let h=(e*t+i)*4;l.data[h]=(d*.5+.5)*255,l.data[h+1]=(f*.5+.5)*255,l.data[h+2]=(p*.5+.5)*255,l.data[h+3]=255}o.putImageData(l,0,0);let d=new oe(a);return d.wrapS=d.wrapT=u,d.colorSpace=``,d.anisotropy=4,B.set(e,d),d}var q={panel(e=`#5b6168`,t=1,n=`panel`){return V(`${n}-${e}-${t}`,512,512,(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,r,i);let a=H(128,128,32,4,t),o=n.getImageData(0,0,r,i);for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=(a[(e>>2)*128+(t>>2)]-.5)*34,i=(e*r+t)*4;o.data[i]+=n,o.data[i+1]+=n,o.data[i+2]+=n}n.putImageData(o,0,0);let s=N(t+5);for(let e of W){let{x:t,y:r,w:i,h:a}=e;n.fillStyle=s()<.5?`rgba(255,255,255,${.02+s()*.04})`:`rgba(0,0,0,${.03+s()*.06})`,n.fillRect(t+4,r+4,i-8,a-8),n.strokeStyle=`rgba(0,0,0,0.55)`,n.lineWidth=4,n.strokeRect(t+2,r+2,i-4,a-4),n.strokeStyle=`rgba(255,255,255,0.12)`,n.lineWidth=2,n.beginPath(),n.moveTo(t+5,r+a-5),n.lineTo(t+5,r+5),n.lineTo(t+i-5,r+5),n.stroke();for(let[e,o]of[[12,12],[i-12,12],[12,a-12],[i-12,a-12]])n.fillStyle=`rgba(0,0,0,0.5)`,n.beginPath(),n.arc(t+e,r+o,4,0,Math.PI*2),n.fill(),n.fillStyle=`rgba(255,255,255,0.18)`,n.beginPath(),n.arc(t+e-1,r+o-1,1.6,0,Math.PI*2),n.fill();if(e.vent){n.fillStyle=`rgba(0,0,0,0.38)`;for(let e=0;e<6;e++)n.fillRect(t+30,r+40+e*14,i-60,6)}if(e.plate){n.fillStyle=`rgba(210,200,170,0.35)`,n.fillRect(t+i/2-30,r+a-40,60,18),n.fillStyle=`rgba(0,0,0,0.35)`;for(let e=0;e<5;e++)n.fillRect(t+i/2-24+e*10,r+a-34,6,6)}for(let e=0;e<3;e++){if(s()<.5)continue;n.strokeStyle=`rgba(255,255,255,${.04+s()*.06})`,n.lineWidth=1;let e=t+10+s()*(i-20),o=r+10+s()*(a-20);n.beginPath(),n.moveTo(e,o),n.lineTo(e+(s()-.5)*60,o+(s()-.5)*20),n.stroke()}}for(let e=0;e<10;e++){let e=W[s()*W.length|0],t=e.x+(s()<.5?12:e.w-12),r=e.y+(s()<.5?12:e.h-12),i=n.createLinearGradient(t,r,t,r+50+s()*60);i.addColorStop(0,`rgba(110,60,25,0.35)`),i.addColorStop(1,`rgba(110,60,25,0)`),n.fillStyle=i,n.fillRect(t-2,r,4+s()*3,110)}U(n,r,i,t+9,.35)})},panelNormal(){return K(`n-panel`,512,512,2.2,e=>{for(let t of W){let{x:n,y:r,w:i,h:a}=t;e.fillStyle=`#8a8a8a`,e.fillRect(n,r,i,a),e.strokeStyle=`#202020`,e.lineWidth=6,e.strokeRect(n+2,r+2,i-4,a-4),e.strokeStyle=`#6a6a6a`,e.lineWidth=6,e.strokeRect(n+8,r+8,i-16,a-16);for(let[t,o]of[[12,12],[i-12,12],[12,a-12],[i-12,a-12]]){let i=e.createRadialGradient(n+t,r+o,0,n+t,r+o,6);i.addColorStop(0,`#ffffff`),i.addColorStop(1,`#8a8a8a`),e.fillStyle=i,e.beginPath(),e.arc(n+t,r+o,6,0,Math.PI*2),e.fill()}if(t.vent){e.fillStyle=`#303030`;for(let t=0;t<6;t++)e.fillRect(n+30,r+40+t*14,i-60,6)}t.plate&&(e.fillStyle=`#b0b0b0`,e.fillRect(n+i/2-30,r+a-40,60,18))}})},floorNormal(){return K(`n-floor`,256,256,2.6,(e,t,n)=>{e.fillStyle=`#808080`,e.fillRect(0,0,t,n),e.strokeStyle=`#202020`,e.lineWidth=4;for(let r=0;r<=t;r+=64)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();e.fillStyle=`#e0e0e0`;for(let r=8;r<n;r+=16)for(let n=8+r/16%2*8;n<t;n+=16)e.save(),e.translate(n,r),e.rotate(((n+r)%32==0?1:-1)*.6),e.fillRect(-5,-1.5,10,3),e.restore()})},moonNormal(e=3){return K(`n-moon-`+e,512,512,3.2,(t,n,r)=>{let i=H(n,r,96,6,e),a=t.createImageData(n,r);for(let e=0;e<n*r;e++){let t=40+i[e]*175;a.data[e*4]=a.data[e*4+1]=a.data[e*4+2]=t,a.data[e*4+3]=255}t.putImageData(a,0,0);for(let i of Ie(e,n,r)){let e=t.createRadialGradient(i.x,i.y,0,i.x,i.y,i.rad*1.15);e.addColorStop(0,`rgba(0,0,0,0.55)`),e.addColorStop(.75,`rgba(0,0,0,0.25)`),e.addColorStop(.88,`rgba(255,255,255,0.45)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.beginPath(),t.arc(i.x,i.y,i.rad*1.15,0,Math.PI*2),t.fill()}})},cardboard(e=1){return V(`cardboard-`+e+`-`+Ce(),256,256,(t,n,r)=>{let i=N(e);t.fillStyle=`#a5773f`,t.fillRect(0,0,n,r);for(let e=0;e<400;e++)t.fillStyle=`rgba(${i()<.5?`255,230,180`:`60,35,10`},${i()*.08})`,t.fillRect(i()*n,i()*r,2+i()*14,1);t.fillStyle=`rgba(210,190,140,0.75)`,t.fillRect(0,r/2-14,n,28),t.fillStyle=`rgba(60,40,20,0.55)`,t.font=z(800,22),t.textAlign=`center`,t.fillText(M([`FRAGILE`,`MEGA LUNA`,`ALTO ↑`,`SEMI`,`NON APRIRE`][e%5]),n/2,r*.8),t.strokeStyle=`rgba(60,40,20,0.4)`,t.lineWidth=3,t.strokeRect(2,2,n-4,r-4),U(t,n,r,e+2,.2)})},floor(e=2){return V(`floor-`+e,256,256,(t,n,r)=>{t.fillStyle=`#3a3d42`,t.fillRect(0,0,n,r),t.strokeStyle=`rgba(0,0,0,0.6)`,t.lineWidth=3;for(let e=0;e<=n;e+=64)t.beginPath(),t.moveTo(e,0),t.lineTo(e,r),t.stroke();t.fillStyle=`rgba(255,255,255,0.07)`;for(let e=8;e<r;e+=16)for(let r=8+e/16%2*8;r<n;r+=16)t.save(),t.translate(r,e),t.rotate(((r+e)%32==0?1:-1)*.6),t.fillRect(-5,-1.5,10,3),t.restore();U(t,n,r,e,.3)})},hazard(){return V(`hazard`,256,64,(e,t,n)=>{e.fillStyle=`#e8b822`,e.fillRect(0,0,t,n),e.fillStyle=`#151515`;for(let r=-64;r<t+64;r+=48)e.beginPath(),e.moveTo(r,n),e.lineTo(r+24,n),e.lineTo(r+24+40,0),e.lineTo(r+40,0),e.fill();U(e,t,n,3,.4)})},vent(){return V(`vent`,256,256,(e,t,n)=>{e.fillStyle=`#6c7177`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=16){let n=e.createLinearGradient(0,r,0,r+16);n.addColorStop(0,`rgba(255,255,255,0.15)`),n.addColorStop(.5,`rgba(0,0,0,0.0)`),n.addColorStop(1,`rgba(0,0,0,0.35)`),e.fillStyle=n,e.fillRect(0,r,t,16)}U(e,t,n,4,.5)})},moon(e=3){return V(`moon-`+e,512,512,(t,n,r)=>{let i=H(n,r,96,6,e),a=t.createImageData(n,r);for(let e=0;e<n*r;e++){let t=70+i[e]*110;a.data[e*4]=t,a.data[e*4+1]=t,a.data[e*4+2]=t*1.02,a.data[e*4+3]=255}t.putImageData(a,0,0);for(let{x:i,y:a,rad:o}of Ie(e,n,r))t.strokeStyle=`rgba(255,255,255,0.18)`,t.lineWidth=Math.max(1,o*.15),t.beginPath(),t.arc(i,a,o,0,Math.PI*2),t.stroke(),t.fillStyle=`rgba(0,0,0,0.22)`,t.beginPath(),t.arc(i+o*.12,a+o*.12,o*.85,0,Math.PI*2),t.fill()})},earth(){return V(`earth`,512,256,(e,t,n)=>{let r=H(t,n,64,5,77),i=H(t,n,40,4,99),a=e.createImageData(t,n);for(let e=0;e<n;e++)for(let o=0;o<t;o++){let s=e*t+o,c=Math.abs(e/n-.5)*2,l=20,u=60,d=150;if(r[s]>.53&&(l=70+r[s]*60,u=110+r[s]*40,d=50,r[s]>.62&&(l=150,u=130,d=80)),c>.82&&(l=u=d=235),i[s]>.56){let e=Math.min(1,(i[s]-.56)*5);l+=(245-l)*e,u+=(245-u)*e,d+=(250-d)*e}let f=s*4;a.data[f]=l,a.data[f+1]=u,a.data[f+2]=d,a.data[f+3]=255}e.putImageData(a,0,0)},{wrap:!0})},sign(e,{w:t=512,h:n=128,bg:r=`#1c1f24`,fg:i=`#e9e4d0`,border:a=`#e8b822`,size:o=54,key:s=``,board:c=!1,glow:l=!1}={}){return e=M(e),V(`sign-${e}-${r}-${i}-${t}x${n}-${s}-${c?`b`:l?`g`:`p`}`,t,n,s=>{let u=t/512;s.fillStyle=r,s.fillRect(0,0,t,n);let d=N(e.length*7+3);if(c){for(let e=0;e<16;e++)s.fillStyle=`rgba(60,80,140,${.03+d()*.05})`,s.beginPath(),s.ellipse(d()*t,d()*n,(30+d()*90)*u,(8+d()*22)*u,d()*.6-.3,0,Math.PI*2),s.fill();let e=s.createLinearGradient(0,0,t,n);e.addColorStop(0,`rgba(255,255,255,0)`),e.addColorStop(.42,`rgba(255,255,255,0.4)`),e.addColorStop(.5,`rgba(255,255,255,0)`),s.fillStyle=e,s.fillRect(0,0,t,n)}else if(!/rgba\([^)]*,\s*0\)/.test(r)){for(let e=0;e<n;e+=2*u)s.fillStyle=`rgba(255,255,255,${d()*(l?.015:.04)})`,s.fillRect(0,e,t,u);a&&(s.strokeStyle=a,s.lineWidth=10*u,s.strokeRect(8*u,8*u,t-16*u,n-16*u))}s.textAlign=`center`,s.textBaseline=`middle`;let f=e.split(`
`),p=f.map(e=>c&&/^\d+$/.test(e.trim())),m=p.map(e=>e?1.8:1),h=m.reduce((e,t)=>e+t,0),g=Math.min(o,(n-34*u)/(h*1.12)),_=n/2-h*g*1.12/2;if(f.forEach((e,n)=>{let r=m[n]*g*1.12,a=m[n]*g;for(s.font=z(800,a,c);s.measureText(e).width>t-44*u&&a>10;)a-=2,s.font=z(800,a,c);let o=_+r/2;s.save(),s.translate(t/2,o),c&&s.rotate((n%2?1:-1)*.018),s.fillStyle=p[n]?`#c0262a`:i,l&&(s.shadowColor=i,s.shadowBlur=14*u),s.fillText(e,0,0),s.restore(),_+=r}),l){s.fillStyle=`rgba(0,0,0,0.22)`;for(let e=0;e<t;e+=5*u)s.fillRect(e,0,1.2*u,n);for(let e=0;e<n;e+=5*u)s.fillRect(0,e,t,1.2*u)}U(s,t,n,e.length,c?.06:.22)},{wrap:!1})},screen(e,{color:t=`#6cff9a`,bg:n=`#04120a`,key:r=``}={}){return e=e.map(e=>M(e)),V(`screen-${e.join(`|`)}-${t}-${r}`,512,384,(r,i,a)=>{let o=r.createRadialGradient(i/2,a/2,20,i/2,a/2,i*.7);o.addColorStop(0,n),o.addColorStop(1,`#000`),r.fillStyle=o,r.fillRect(0,0,i,a),r.fillStyle=t,r.shadowColor=t,r.shadowBlur=10,r.font=z(700,40),r.textBaseline=`top`,e.forEach((e,t)=>r.fillText(e,26,24+t*48)),r.shadowBlur=0,r.fillRect(26,24+e.length*48+6,20,34),r.fillStyle=`rgba(0,0,0,0.35)`;for(let e=0;e<a;e+=6)r.fillRect(0,e,i,3)},{wrap:!1})},paper(e,{w:t=256,h:n=340,color:r=`#efe6cf`,ink:i=`#2b2118`,key:a=``}={}){return e=M(e),V(`paper-${e}-${r}-${a}-${t}-${Ce()}`,t,n,o=>{let s=t/256,c=N(e.length*13+1);o.fillStyle=r,o.fillRect(0,0,t,n);for(let e=0;e<300;e++)o.fillStyle=`rgba(120,95,60,${c()*.06})`,o.fillRect(c()*t,c()*n,(2+c()*10)*s,s);let l=o.createRadialGradient(t/2,n/2,t*.3,t/2,n/2,t*.85);l.addColorStop(0,`rgba(0,0,0,0)`),l.addColorStop(1,`rgba(110,80,40,0.35)`),o.fillStyle=l,o.fillRect(0,0,t,n);let u=a===`poster`,d=50*s;u&&(o.fillStyle=`#b8282c`,o.fillRect(14*s,14*s,t-28*s,34*s),o.fillStyle=`#fff3e0`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=z(900,22*s,!0),o.fillText(M(`AVVISO - MEGA LUNA`),t/2,31*s),d=84*s),o.fillStyle=i,o.textAlign=`center`,o.textBaseline=`alphabetic`;let f=e.split(`
`),p=30*s;for(o.font=z(800,p);f.some(e=>o.measureText(e).width>t-30*s)&&p>12;)--p,o.font=z(800,p);f.forEach((e,n)=>o.fillText(e,t/2,d+n*p*1.14)),o.fillStyle=`rgba(40,30,20,0.3)`;for(let e=d+f.length*p*1.14+16*s;e<n-40*s;e+=18*s)o.fillRect(24*s,e,t-48*s-e*7%(60*s),5*s);u&&(o.save(),o.translate(t-62*s,n-62*s),o.rotate(-.35),o.strokeStyle=`rgba(176,30,40,0.55)`,o.lineWidth=4*s,o.beginPath(),o.arc(0,0,36*s,0,Math.PI*2),o.stroke(),o.fillStyle=`rgba(176,30,40,0.55)`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=z(900,13*s),o.fillText(M(`LA`),0,-9*s),o.fillText(M(`DIREZIONE`),0,8*s),o.restore()),U(o,t,n,e.length+3,.16)},{wrap:!1})},radial(e=`rgba(255,255,255,1)`,t=`rgba(255,255,255,0)`,n=`radial`){return V(`${n}-${e}-${t}`,128,128,(n,r,i)=>{let a=n.createRadialGradient(r/2,i/2,0,r/2,i/2,r/2);a.addColorStop(0,e),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,r,i)},{wrap:!1,srgb:!0})},bandana(){return V(`bandana`,128,128,(e,t,n)=>{e.fillStyle=`#c0392b`,e.fillRect(0,0,t,n),e.fillStyle=`#f5d76e`;for(let r=8;r<n;r+=24)for(let n=8+(r%48?12:0);n<t;n+=24)e.beginPath(),e.arc(n,r,4,0,Math.PI*2),e.fill();e.strokeStyle=`#2c3e50`,e.lineWidth=3;for(let r=0;r<t;r+=32)e.beginPath(),e.moveTo(r,0),e.lineTo(r+16,n),e.stroke()})}},J=new k;function Y(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;J.copy(t),J[r]=0,J.normalize();let l=.5*o/(o+s),u=1-J.angleTo(e)/c;return Math.sign(J[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Le=class e extends ae{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new k,c=new k,l=new k(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new k,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Y(m,c,`z`,`y`,i,n),f[a+1]=1-Y(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Y(m,c,`z`,`y`,i,n),f[a+1]=1-Y(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Y(m,c,`x`,`z`,i,e),f[a+1]=Y(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Y(m,c,`x`,`z`,i,e),f[a+1]=1-Y(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Y(m,c,`x`,`y`,i,e),f[a+1]=1-Y(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Y(m,c,`x`,`y`,i,e),f[a+1]=1-Y(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},X=new Map;function Re(e,t,n,r=.06){let i=[e,t,n,r].join(`:`);return X.has(i)||X.set(i,new Le(e,t,n,3,Math.min(r,e/2-.001,t/2-.001,n/2-.001))),X.get(i)}var ze=new e(1,20,14),Z=new r(1,1,1,24);function Be(e,t={}){return new _({map:e,color:t.color??0xffffff,roughness:t.rough??.75,metalness:t.metal??.2,emissive:t.emissive??0,emissiveMap:t.emissiveMap??null,emissiveIntensity:t.ei??1,transparent:!!t.transparent})}var Ve=(e,t={})=>new d({color:e,roughness:t.rough??.35,metalness:t.metal??.05,clearcoat:t.cc??.6,clearcoatRoughness:.25}),Q=(e=9080985,t=.35)=>se(e,{metal:.85,rough:t}),He=(e,t=2)=>se(1118481,{emissive:e,ei:t});function Ue(e,t,n,r,i=.03,a=Q(7041144,.4),o=`y`){let s=new f(ze,a,r),c=new h,l=new b,u=new k(i,i,i);for(let e=0;e<r;e++){let i=e/r*Math.PI*2,a=o===`y`?new k(Math.sin(i)*t,n,Math.cos(i)*t):new k(Math.sin(i)*t,Math.cos(i)*t,n);c.compose(a,l,u),s.setMatrixAt(e,c)}return s.castShadow=!0,e.add(s),s}function We(e,t,n,r){let i=[];for(let r=0;r<=48;r++){let a=r/48*Math.PI*2;i.push(new k(Math.sign(Math.cos(a))*(e/2-n)+Math.cos(a)*n,Math.sign(Math.sin(a))*(t/2-n)+Math.sin(a)*n,0))}return new ce(new ne(i,!0),96,r,8,!0)}function Ge(){let e=new m,t=Ve(0xf2f1ec,{rough:.32}),n=Ve(0xc8302a,{rough:.3}),i=Q(2763824,.45),a=Q(0xb8bcc4,.3),s=[[.02,0],[.82,.02],[1,.35],[1.12,1.2],[1.16,2.3],[1.13,3.4],[1.04,4.3],[.9,4.95]],c=e=>{for(let t=1;t<s.length;t++)if(e<=s[t][1]){let[n,r]=s[t-1],[i,a]=s[t];return n+(i-n)*(e-r)/(a-r)}return .9},l=e=>e.map(([e,t])=>new D(e,t));S(new p(l(s),72),t,e,[0,.95,0]),S(new p(l([[.9,4.95],[.78,5.4],[.6,5.85],[.36,6.25],[.12,6.5],[.02,6.56]]),72),n,e,[0,.95,0]),S(Z,a,e,[0,7.7,0],[.025,.5,.025]),S(ze,He(0xff3030,3),e,[0,7.98,0],[.06,.06,.06]);for(let t of[1.55,2.9,4.25]){let n=c(t);S(new O(n+.004,.012,6,72),i,e,[0,t+.95,0],null,[Math.PI/2,0,0]),Ue(e,n+.01,t+1,28,.018)}S(new r(c(3.5)+.01,c(3.3)+.01,.34,72,1,!0),n,e,[0,4.35,0]);let u=q.sign(`ROCKET PEP`,{w:1024,h:160,bg:`#f2f1ec`,fg:`#c8302a`,border:null,size:110,key:`rocketlabel`}),f=new o(new r(c(2.3)+.012,c(2.1)+.012,.42,48,1,!0,-.9,1.8),Be(u,{rough:.4,metal:0}));f.position.y=2.2+.95,e.add(f);let h=new m;h.position.set(0,5.15,c(4.2)-.02),h.rotation.x=-.12,e.add(h),S(new O(.42,.075,14,40),a,h,[0,0,.03]),Ue(h,.42,.11,12,.025,i,`z`);let ee=S(new ye(.4,40),new d({color:2241348,emissive:0xffc870,emissiveIntensity:.5,roughness:.05,clearcoat:1}),h,[0,0,.02]),y=new o(We(.7,1.1,.18,.018),i);y.position.set(c(2.5)*Math.sin(1.2)+.01,3.1,c(2.5)*Math.cos(1.2)+.01),y.rotation.y=1.2,e.add(y);let b=new g;b.moveTo(0,1.9),b.lineTo(0,0),b.quadraticCurveTo(.6,-.15,1.05,-.35),b.lineTo(1,.45),b.quadraticCurveTo(.45,1.1,0,1.9);let x=new v(b,{depth:.1,bevelEnabled:!0,bevelSize:.035,bevelThickness:.035,bevelSegments:3,curveSegments:16});x.translate(0,0,-.05);for(let r=0;r<4;r++){let i=new m;i.rotation.y=Math.PI/4+r*Math.PI/2,e.add(i),S(x,n,i,[.92,.95,0]),S(Re(.9,.08,.14,.03),t,i,[1.45,1.3,0],null,[0,0,-.55])}S(new r(.52,.78,.85,40,1,!0),new _({color:2763824,roughness:.5,metalness:.8,side:2}),e,[0,.5,0]),S(new O(.78,.05,10,40),a,e,[0,.08,0],null,[Math.PI/2,0,0]),S(new xe(.45,.5,32,1,!0),He(0xff6a20,.6),e,[0,.6,0],null,[Math.PI,0,0]);for(let t of[.4,2.5,4.6]){let n=Math.sin(t),r=Math.cos(t);S(Z,a,e,[n*1.25,.6,r*1.25],[.06,1.3,.06],[r*.38,0,-n*.38]),S(Z,i,e,[n*1.48,.06,r*1.48],[.22,.08,.22])}return{group:e,glass:ee}}new e(1,12,8),new e(1,20,12),new r(1,1,1,24);var $=[];function Ke(e){if(!$.length)for(let e=0;e<6;e++){let t=new le(1,3),n=t.attributes.position,r=N(100+e),i=[r()*10,r()*10,r()*10];for(let t=0;t<n.count;t++){let r=n.getX(t),a=n.getY(t),o=n.getZ(t),s=1+j(r*1.7+i[0]+a*.6)*.18+j(a*2.3+i[1]+o*.9)*.14+j(o*4.1+i[2]+r)*.06,c=a*s;c<-.35&&(c=-.35+(c+.35)*.2),n.setXYZ(t,r*s,c,o*s*(.85+e*.05))}t.deleteAttribute(`normal`);let a=ue(t,1e-4);a.computeVertexNormals(),$.push(a)}return $[Math.abs(e)%$.length]}function qe(t,{earthPos:n=[40,55,-260],earthR:r=14}={}){t.background=new A(0);let i=N(42),a=2600,s=new Float32Array(a*3),l=new Float32Array(a*3);for(let e=0;e<a;e++){let t=i()*Math.PI*2,n=Math.acos(i()*1.1-.1);s[e*3]=380*Math.sin(n)*Math.cos(t),s[e*3+1]=380*Math.cos(n),s[e*3+2]=380*Math.sin(n)*Math.sin(t);let r=.5+i()*.5,a=i();l[e*3]=r*(a>.85?1:.85),l[e*3+1]=r*.9,l[e*3+2]=r*(a<.15?1:.95)}let u=new E;u.setAttribute(`position`,new pe(s,3)),u.setAttribute(`color`,new pe(l,3));let d=new c(u,new ee({size:1.6,sizeAttenuation:!1,vertexColors:!0,fog:!1}));t.add(d);let f=new o(new e(r,64,40),new _({map:q.earth(),emissive:662067,emissiveIntensity:.8,roughness:1,fog:!1}));f.position.set(...n),f.rotation.z=.4,t.add(f);let p=new o(new e(r*1.015,48,32),new _({color:0xffffff,transparent:!0,opacity:.18,roughness:1,fog:!1,depthWrite:!1}));f.add(p);let m=new ie(new _e({map:q.radial(`rgba(90,150,255,0.55)`,`rgba(60,120,255,0)`),transparent:!0,depthWrite:!1,fog:!1,blending:2}));return m.scale.setScalar(r*3.2),m.position.copy(f.position),t.add(m),{stars:d,earth:f}}var Je=class{constructor(e){this.game=e;let r=this.scene=new te;this.camera=new n(42,16/9,.1,1200),r.fog=new i(0,.012);let a=qe(r,{earthPos:[-30,32,-140],earthR:16});this.earth=a.earth;let s=new be(0xfff1dc,2.4);s.position.set(-20,25,15),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-12,right:12,top:10,bottom:-6}),r.add(s),r.add(new t(2767462,1118481,.6));let c=q.moon().clone();c.repeat.set(30,30),c.needsUpdate=!0;let l=new y(400,400,100,100);l.rotateX(-Math.PI/2);let u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getZ(e),r=Math.hypot(t,n);u.setY(e,Math.sin(t*.05)*Math.cos(n*.04)*1.5+Math.max(0,r-30)*.08)}l.computeVertexNormals();let d=q.moonNormal().clone();d.repeat.set(30,30),d.needsUpdate=!0;let f=new o(l,new _({map:c,normalMap:d,normalScale:new D(1.2,1.2),roughness:1}));f.receiveShadow=!0,r.add(f);let p=Ke(1),m=new _({color:9342610,roughness:1}),h=N(3);for(let e=0;e<60;e++){let t=new o(Ke(e),m),n=.2+h()**3*2;t.scale.set(n,n*.7,n),t.position.set((h()-.5)*60,n*.2,-h()*40+5),t.rotation.set(h()*3,h()*3,0),t.castShadow=t.receiveShadow=!0,r.add(t)}let g=new o(p,m);g.scale.set(1.3,.8,1.1),g.position.set(1.5,.3,0),g.castShadow=g.receiveShadow=!0,r.add(g),this.pepe=de(),this.anim=new ge(this.pepe),this.anim.set(`sit`),this.pepe.root.position.set(1.5,1,.5),this.pepe.root.rotation.y=.85,r.add(this.pepe.root);let v=Ge();v.group.position.set(-5.5,0,-4),v.group.rotation.z=.2,r.add(v.group),this.epep=de({evil:!0}),this.epepAnim=new ge(this.epep),this.epep.root.rotation.z=Math.PI,this.epep.root.position.set(9,2.3,-9),he(this.epep.root,-1,0),this.epep.root.visible=!1,r.add(this.epep.root),this.t=0,this.nextEgg=14+Math.random()*10}update(e){this.t+=e;let t=this.t;this.anim.update(e),this.earth.rotation.y+=e*.02,this.camera.position.set(6+Math.sin(t*.05)*2,2.2+Math.sin(t*.07)*.3,8.5),this.camera.lookAt(-1.5,2.6,-6),this.nextEgg-=e,this.nextEgg<=0&&(this.nextEgg=25+Math.random()*20,this.epep.root.visible=!0,this.egg=.35,this.game.renderer.fx.glitch=.5),this.egg>0&&(this.egg-=e,this.epepAnim.update(e),this.egg<=0&&(this.epep.root.visible=!1,this.game.renderer.fx.glitch=0))}dispose(){this.game.renderer.fx.glitch=0}};async function Ye(e,{onReady:t,onGlitch:n}={}){we.load(),await Fe();let r={glitch:0},i=new Je({renderer:{fx:r}}),a=new ve({canvas:e,antialias:!0,powerPreference:`high-performance`});a.outputColorSpace=me,a.toneMapping=4,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=1;let o=new Ae(a);o.addPass(new je(i.scene,i.camera)),o.addPass(new L(new D(256,256),.5,.55,.86)),o.addPass(new Ne);let s=()=>{let t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight,r=Math.min(devicePixelRatio||1,1.75);a.setPixelRatio(r),a.setSize(t,n,!1),o.setPixelRatio(r),o.setSize(t,n),i.camera.aspect=t/n,i.camera.filmOffset=-Math.max(2,Math.min(11,(1.9-t/n)*14)),i.camera.updateProjectionMatrix()};s(),addEventListener(`resize`,s);let c=0,l=0,u=0,d=0;addEventListener(`pointermove`,e=>{u=e.clientX/innerWidth-.5,d=e.clientY/innerHeight-.5},{passive:!0});let f=!0,p=0,m=performance.now(),h=!0,g=!1,_=e=>{if(p=0,!f)return;let a=Math.min(.05,(e-m)/1e3);m=e,i.update(a),c+=(u-c)*.04,l+=(d-l)*.04;let s=i.camera;s.position.x+=c*.9,s.position.y-=l*.45,s.lookAt(-1.5+c*.6,2.4,-6),o.render(a);let v=r.glitch>0;v&&!g&&n&&n(),g=v,h&&(h=!1,t&&t()),p=requestAnimationFrame(_)};return p=requestAnimationFrame(_),{setActive(e){e!==f&&(f=e,e&&!p&&(m=performance.now(),p=requestAnimationFrame(_)))}}}export{Ye as startHero};