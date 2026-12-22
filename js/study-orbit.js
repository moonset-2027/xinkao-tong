/* ==========================================================================
   信考通 · STUDY ORBIT
   Blender 预设展台（assets/3d/study-orbit.glb）+ 本地 Three.js 交互。
   八个入口共用一条可拖动的学习轨道；所有信息同时以文字、按钮和链接提供，
   没有 WebGL、没有 GLB 或脚本被阻止时都会落回静态桌面。
   ========================================================================== */
(function () {
  'use strict';

  if (window.XXKOrbit) return;

  const STOPS = [
    {
      key: 'home', label: '首页', href: '#/home', accent: '#c9ef72',
      title: '从今天，练到考试那天。',
      desc: '先看一眼还有几天，再从每日一练开始。错题、速记、模考都收在这张书桌上。',
      meta: '每日一练 · 倒计时 · 七模块地图'
    },
    {
      key: 'practice', label: '刷题', href: '#/practice', accent: '#f3b080',
      title: '1,200 道题，一题一题拿下。',
      desc: '选择题、判断题、多选题、填空题、排序题都在这里；七大学科模块随你挑，答完立刻看解析。',
      meta: '1,200 道 · 5 种题型 · 7 大模块'
    },
    {
      key: 'labs', label: '操作题', href: '#/labs', accent: '#8ad6c8',
      title: '把手放到键盘上。',
      desc: '60 道 Python、表格、Access 上机操作题，每道 10 分、5 个评分点。材料能下载，Python 能直接运行判分。',
      meta: '60 道 · Python 20 / 表格 20 / Access 20'
    },
    {
      key: 'mock', label: '模考', href: '#/mock', accent: '#f0cc63',
      title: '60 分钟，进一次考场。',
      desc: '两套完整结构仿真卷，答题卡、标记、暂离续考和自动交卷都配齐；交卷后逐题复盘。',
      meta: '2 套 · 60 分钟 · 100 分'
    },
    {
      key: 'wrong', label: '错题本', href: '#/wrong', accent: '#ee8f6c',
      title: '错过的题，再捞回来。',
      desc: '答错自动进错题本，按模块筛选重练。把“不会”的地方，留在真正进考场之前。',
      meta: '答错自动收录 · 答对移出 · 按模块筛'
    },
    {
      key: 'notes', label: '速记', href: '#/notes', accent: '#d9f28f',
      title: '考前十分钟，翻这一本。',
      desc: '8 份速记手册和 10 条必背，把 Python、表格、Access 的易错点压成能扫一眼的清单。',
      meta: '8 份速记手册 · 10 条必背'
    },
    {
      key: 'report', label: '学习报告', href: '#/report', accent: '#91d4bb',
      title: '把努力，读成一条曲线。',
      desc: '学习报告记录累计作答、正确率、模块分布、模考历史和上机完成进度，下一步练哪里一眼就知道。',
      meta: '累计作答 · 正确率 · 模考曲线 · 操作题进度'
    },
    {
      key: 'about', label: '关于', href: '#/about', accent: '#d6b8ce',
      title: '信息有出处，练习有边界。',
      desc: '这是非官方自学站：题库为原创仿真，考试时间来自公开渠道。关于来源、声明和用法都在这里。',
      meta: '考试信息 · 来源 · 免责声明'
    }
  ];

  const ROUTE_INDEX = Object.fromEntries(STOPS.map((stop, index) => [stop.key, index]));
  const PAD = (value) => String(value).padStart(2, '0');
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const RESET_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.35-5.66"/><path d="M4 4v5h5"/></svg>';
  const EXPAND_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/></svg>';

  let current = null;
  let glbBufferPromise = null;

  function stopMarkup(stop, index) {
    const no = PAD(index + 1);
    return `<section class="orbit-stage is-loading" data-orbit-stage data-active-route="${stop.key}" style="--orbit-accent:${stop.accent}" aria-labelledby="orbit-heading">
      <div class="orbit-intro">
        <div>
          <span class="kicker">STUDY ORBIT · 3D 学习轨道</span>
          <h2 id="orbit-heading">把备考，转成一圈<em>看得见的进度。</em></h2>
        </div>
        <p>八个站点，一条轨道。<strong>按住拖动</strong>让它转起来，点一个站点看详情，再用下面的按钮进入；键盘 ← → 也能换站。</p>
      </div>
      <div class="orbit-board">
        <div class="orbit-figure">
          <div class="orbit-frame">
            <canvas class="orbit-canvas" data-orbit-canvas tabindex="0" role="group" aria-roledescription="3D 学习轨道" aria-label="3D 学习轨道，共 8 站。左右方向键换站，Enter 进入。"></canvas>
            <span class="orbit-badge" aria-hidden="true"><i></i>3D · 8 STOPS</span>
            <div class="orbit-tools">
              <button type="button" class="orbit-tool" data-orbit-action="reset" aria-label="转回当前页面这一站" title="转回当前页面这一站">${RESET_ICON}</button>
              <button type="button" class="orbit-tool" data-orbit-action="fullscreen" aria-label="全屏查看 3D 学习轨道" title="全屏查看 3D 学习轨道">${EXPAND_ICON}</button>
            </div>
            <div class="orbit-fallback" aria-hidden="true">
              <img src="assets/3d/hero-study-desk-720.webp" alt="" width="720" height="720" loading="lazy" decoding="async">
              <p>3D 展台当前不可用，已显示静态桌面；下方 8 个站点仍然可以点击进入。</p>
            </div>
            <div class="orbit-loading" aria-hidden="true"><span class="orbit-loader"></span>正在搭建 3D 学习轨道…</div>
            <div class="orbit-hint" aria-hidden="true"><span class="orbit-hint-key">DRAG</span> 拖动旋转 <span class="orbit-hint-sep">·</span> <span class="orbit-hint-key">CLICK</span> 点击换站</div>
          </div>
          <div class="orbit-tabs" role="group" aria-label="选择要预览的学习站点">
            ${STOPS.map((item, i) => `<button type="button" class="orbit-tab" data-orbit-tab="${i}" aria-pressed="${i === index}" title="${item.title}"><span class="n">${PAD(i + 1)}</span>${item.label}</button>`).join('')}
          </div>
          <p class="orbit-note">拖动旋转 · 点击 / ← → 换站 · Enter 进入 · 双击展品也能出发</p>
        </div>
        <aside class="orbit-now" data-orbit-card data-bg="${no}" aria-live="polite">
          <div class="orbit-now-top"><span>NOW VIEWING</span><span class="orbit-now-count"><span data-orbit-count>${no}</span><small> / 08</small></span></div>
          <span class="orbit-now-route" data-orbit-route></span>
          <h3 data-orbit-heading></h3>
          <p class="orbit-now-desc" data-orbit-desc></p>
          <p class="orbit-now-meta" data-orbit-meta></p>
          <a class="orbit-go" data-orbit-go href="${stop.href}"><span data-orbit-go-label>进入这一站</span>${ARROW}</a>
          <span class="orbit-now-foot">3D 展台 · 八个站点</span>
        </aside>
      </div>
    </section>`;
  }

  function getGlbBuffer() {
    if (!glbBufferPromise) {
      glbBufferPromise = fetch(new URL('assets/3d/study-orbit.glb', document.baseURI))
        .then((response) => {
          if (!response.ok) throw new Error('study-orbit.glb: HTTP ' + response.status);
          return response.arrayBuffer();
        })
        .catch((error) => { glbBufferPromise = null; throw error; });
    }
    return glbBufferPromise;
  }

  function roundedRect(ctx, x, y, w, h, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function makeLabelSprite(THREE, label, accent) {
    const S = 2;
    const canvas = document.createElement('canvas');
    const measure = canvas.getContext('2d');
    const font = '700 43px -apple-system, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
    measure.font = font;
    const textWidth = Math.ceil(measure.measureText(label).width);
    const width = textWidth + 48 + 12 + 10 + 20;
    const height = 78;
    canvas.width = width * S;
    canvas.height = height * S;
    const ctx = canvas.getContext('2d');
    ctx.scale(S, S);
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#18231d';
    roundedRect(ctx, 1, 1, width - 2, height - 2, 23);
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = 'rgba(255, 253, 247, .22)';
    roundedRect(ctx, 2.2, 2.2, width - 4.4, height - 4.4, 21);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(47, height / 2, 5.1, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.fillStyle = '#fffdf7';
    ctx.fillText(label, 61, height / 2 + 1.5);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false });
    const sprite = new THREE.Sprite(material);
    const worldHeight = 0.43;
    sprite.scale.set(worldHeight * width / height, worldHeight, 1);
    sprite.renderOrder = 4;
    return sprite;
  }

  function createInstance(section, activeRoute) {
    const activeIndex = ROUTE_INDEX[activeRoute];
    const canvas = section.querySelector('[data-orbit-canvas]');
    const frame = section.querySelector('.orbit-frame');
    const card = section.querySelector('[data-orbit-card]');
    const goLink = section.querySelector('[data-orbit-go]');
    const goLabel = section.querySelector('[data-orbit-go-label]');
    const tabs = Array.from(section.querySelectorAll('[data-orbit-tab]'));
    const fallbackText = section.querySelector('.orbit-fallback p');
    const fullscreenButton = section.querySelector('[data-orbit-action="fullscreen"]');
    const resetButton = section.querySelector('[data-orbit-action="reset"]');

    let selected = activeIndex;
    let destroyed = false;
    let sceneApi = null;
    let fallbackShown = false;
    const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const motion = { reduced: !!(motionQuery && motionQuery.matches) };
    const onMotionChange = () => { motion.reduced = !!(motionQuery && motionQuery.matches); if (sceneApi) sceneApi.motionChanged(); };
    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
      else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);
    }

    function showFallback(message) {
      if (fallbackShown) return;
      fallbackShown = true;
      section.classList.remove('is-loading', 'is-ready');
      section.classList.add('has-fallback');
      if (message) fallbackText.textContent = message;
    }

    function updateSelectionDom() {
      const stop = STOPS[selected];
      const no = PAD(selected + 1);
      section.style.setProperty('--orbit-accent', stop.accent);
      card.dataset.bg = no;
      section.querySelector('[data-orbit-count]').textContent = no;
      section.querySelector('[data-orbit-route]').textContent = stop.label;
      section.querySelector('[data-orbit-heading]').textContent = stop.title;
      section.querySelector('[data-orbit-desc]').textContent = stop.desc;
      section.querySelector('[data-orbit-meta]').textContent = stop.meta;
      goLink.href = stop.href;
      const onCurrentPage = selected === activeIndex;
      goLabel.textContent = onCurrentPage ? '继续看这一页' : '进入这一站';
      goLink.setAttribute('aria-label', onCurrentPage ? `继续看本页正文：${stop.label}` : `进入${stop.label}页面`);
      tabs.forEach((tab, index) => tab.setAttribute('aria-pressed', String(index === selected)));
      canvas.setAttribute('aria-label', `3D 学习轨道，共 8 站，当前预览${stop.label}：${stop.title}。左右方向键换站，Enter 进入。`);
    }

    function selectStation(index, options = {}) {
      const next = ((index % STOPS.length) + STOPS.length) % STOPS.length;
      selected = next;
      updateSelectionDom();
      if (sceneApi) sceneApi.select(next, options);
    }

    function scrollToPageContent() {
      const next = section.nextElementSibling;
      const target = next || section;
      target.scrollIntoView({ behavior: motion.reduced ? 'auto' : 'smooth', block: 'start' });
    }

    function chooseCurrent() {
      if (selected === activeIndex) scrollToPageContent();
      else window.location.hash = STOPS[selected].href;
    }

    function onSectionClick(event) {
      const tab = event.target.closest && event.target.closest('[data-orbit-tab]');
      if (tab) {
        selectStation(Number(tab.dataset.orbitTab), { snap: true });
        return;
      }
      const action = event.target.closest && event.target.closest('[data-orbit-action]');
      if (action) {
        if (action.dataset.orbitAction === 'reset') selectStation(activeIndex, { snap: true });
        else if (action.dataset.orbitAction === 'fullscreen') {
          if (document.fullscreenElement === frame) {
            if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
          } else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => {});
        }
        return;
      }
      const go = event.target.closest && event.target.closest('[data-orbit-go]');
      if (go && selected === activeIndex && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
        event.preventDefault();
        scrollToPageContent();
      }
    }
    section.addEventListener('click', onSectionClick);

    if (fullscreenButton && !frame.requestFullscreen) fullscreenButton.hidden = true;

    updateSelectionDom();
    resetButton.setAttribute('title', '转回当前页面这一站');

    async function setupThree() {
      if (window.XXK_DISABLE_3D || !window.XXKThreeLib || !window.XXKThreeLib.THREE) {
        throw new Error('3D assets are not enabled in this browser');
      }
      const L = window.XXKThreeLib;
      const THREE = L.THREE;
      const buffer = await getGlbBuffer();
      if (destroyed) return null;

      const gltf = await new Promise((resolve, reject) => {
        new L.GLTFLoader().parse(buffer, '', resolve, reject);
      });
      if (destroyed) {
        gltf.scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : (object.material ? [object.material] : []);
          materials.forEach((material) => material.dispose());
        });
        return null;
      }

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch (error) {
        throw new Error('WebGL is unavailable: ' + error.message);
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 90);
      const target = new THREE.Vector3(0, 0.7, 0);
      let elevation = 0.59;
      const cameraDirection = new THREE.Vector3();
      let cameraDistance = 11;
      const world = gltf.scene;
      const orbit = new THREE.Group();
      orbit.name = 'StudyOrbitRuntime';
      const base = world.getObjectByName('OrbitBase');
      if (!base) throw new Error('OrbitBase is missing from study-orbit.glb');
      base.parent.remove(base);
      orbit.add(base);
      scene.add(orbit);

      const angleStep = (Math.PI * 2) / STOPS.length;
      const radius = 3.27;
      const stationStates = [];
      for (let index = 0; index < STOPS.length; index += 1) {
        const stop = STOPS[index];
        const object = world.getObjectByName('Station_' + stop.key);
        if (!object) throw new Error('Station_' + stop.key + ' is missing from study-orbit.glb');
        object.parent.remove(object);
        object.position.set(Math.sin(index * angleStep) * radius, 0, Math.cos(index * angleStep) * radius);
        // 真实桌面小件在 780px 画布上略小；统一放大一点，仍保留各站之间的呼吸。
        object.scale.setScalar(1.16);
        object.rotation.set(0, index * angleStep, 0);
        object.userData.orbitIndex = index;
        object.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        orbit.add(object);
        stationStates.push({ object, phase: index * 1.31, lift: 0, top: 0 });
      }

      scene.updateMatrixWorld(true);
      // 小屏画布只有 300px 高；把站点标签稍微放大，缩放后仍能读清。
      const labelHeight = frame.clientWidth < 520 ? 0.6 : 0.43;
      const labelSprites = [];
      for (let index = 0; index < stationStates.length; index += 1) {
        const state = stationStates[index];
        const box = new THREE.Box3().setFromObject(state.object);
        state.top = box.max.y;
        const sprite = makeLabelSprite(THREE, STOPS[index].label, STOPS[index].accent);
        sprite.position.set(state.object.position.x, state.top + 0.25 + labelHeight / 2, state.object.position.z);
        labelSprites.push(sprite);
        orbit.add(sprite);
      }

      const haloGroup = new THREE.Group();
      const haloMaterial = new THREE.MeshBasicMaterial({
        color: STOPS[activeIndex].accent, transparent: true, opacity: 0.86, side: THREE.DoubleSide, depthWrite: false, toneMapped: false
      });
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.64, 0.74, 64), haloMaterial);
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.143;
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: STOPS[activeIndex].accent, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false, toneMapped: false
      });
      const glow = new THREE.Mesh(new THREE.CircleGeometry(0.74, 48), glowMaterial);
      glow.rotation.x = -Math.PI / 2;
      glow.position.y = 0.142;
      haloGroup.add(glow, halo);
      orbit.add(haloGroup);

      const placeHalo = (index) => {
        const object = stationStates[index].object;
        haloGroup.position.set(object.position.x, 0, object.position.z);
        haloMaterial.color.set(STOPS[index].accent);
        glowMaterial.color.set(STOPS[index].accent);
      };

      let rotation = -activeIndex * angleStep;
      let targetRotation = rotation;
      orbit.rotation.y = rotation;
      placeHalo(activeIndex);
      scene.updateMatrixWorld(true);

      scene.add(new THREE.HemisphereLight(0xfff7e8, 0x23443a, 1.1));
      const keyLight = new THREE.DirectionalLight(0xfff0d2, 2.65);
      keyLight.position.set(-4.5, 9, 7);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -6;
      keyLight.shadow.camera.right = 6;
      keyLight.shadow.camera.top = 6;
      keyLight.shadow.camera.bottom = -6;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 30;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0xddefff, 0.72);
      fillLight.position.set(6, 4, -3);
      scene.add(fillLight);
      const greenRim = new THREE.DirectionalLight(0xc9ef72, 0.55);
      greenRim.position.set(0, 5, -6);
      scene.add(greenRim);

      let environmentTarget = null;
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const room = new L.RoomEnvironment();
        environmentTarget = pmrem.fromScene(room, 0.04);
        scene.environment = environmentTarget.texture;
        scene.environmentIntensity = 0.34;
        if (room.dispose) room.dispose();
        pmrem.dispose();
      } catch (error) {
        environmentTarget = null;
      }

      // 相机拟合使用真实轮廓采样点（圆盘边缘、站点包围盒、标签四角），
      // 而不是整个轴对齐盒子的 8 个角：盒子角落在圆盘之外，会让展台显得过小。
      const stageBox = new THREE.Box3().setFromObject(base);
      stageBox.expandByObject(orbit);
      const center = stageBox.getCenter(new THREE.Vector3());
      const fitPoints = [];
      const baseBounds = new THREE.Box3().setFromObject(base);
      const baseRadius = Math.max(Math.abs(baseBounds.min.x), Math.abs(baseBounds.max.x), Math.abs(baseBounds.min.z), Math.abs(baseBounds.max.z));
      for (let step = 0; step < 72; step += 1) {
        const angle = (step / 72) * Math.PI * 2;
        for (const y of [baseBounds.min.y, baseBounds.max.y]) {
          fitPoints.push(new THREE.Vector3(Math.sin(angle) * baseRadius, y, Math.cos(angle) * baseRadius));
        }
      }
      for (const state of stationStates) {
        const bounds = new THREE.Box3().setFromObject(state.object);
        for (const x of [bounds.min.x, bounds.max.x]) {
          for (const y of [bounds.min.y, bounds.max.y]) {
            for (const z of [bounds.min.z, bounds.max.z]) fitPoints.push(new THREE.Vector3(x, y, z));
          }
        }
      }
      for (const sprite of labelSprites) {
        const halfWidth = sprite.scale.x / 2;
        const halfHeight = sprite.scale.y / 2;
        const anchor = sprite.getWorldPosition(new THREE.Vector3());
        const x = anchor.x;
        const y = anchor.y;
        const z = anchor.z;
        fitPoints.push(
          new THREE.Vector3(x - halfWidth, y - halfHeight, z),
          new THREE.Vector3(x + halfWidth, y - halfHeight, z),
          new THREE.Vector3(x - halfWidth, y + halfHeight, z),
          new THREE.Vector3(x + halfWidth, y + halfHeight, z)
        );
      }
      const fitTarget = center;
      const projected = new THREE.Vector3();

      function fitCamera() {
        const width = frame.clientWidth;
        const height = frame.clientHeight;
        if (!width || !height) return;
        const aspect = width / height;
        // 手机窄幅时四周要留一点余量，否则 "学习报告" 标签会贴住展台边缘。
        const fitLimit = width < 380 ? 0.94 : 0.985;
        camera.aspect = aspect;
        const elevationDeg = aspect < 0.8 ? 40 : aspect < 1.15 ? 37 : 33;
        elevation = THREE.MathUtils.degToRad(elevationDeg);
        cameraDirection.set(0, Math.sin(elevation), Math.cos(elevation));
        cameraDistance = 11;
        for (let pass = 0; pass < 20; pass += 1) {
          camera.position.copy(fitTarget).addScaledVector(cameraDirection, cameraDistance);
          camera.lookAt(fitTarget);
          camera.updateMatrixWorld();
          camera.updateProjectionMatrix();
          let maxCoordinate = 0;
          for (const point of fitPoints) {
            projected.copy(point).project(camera);
            maxCoordinate = Math.max(maxCoordinate, Math.abs(projected.x), Math.abs(projected.y));
          }
          const ratio = maxCoordinate / fitLimit;
          if (Math.abs(ratio - 1) < 0.006) break;
          // 始终按比例继续逼近，而不是在 0.88–1 的死区停下；
          // 否则相机会停在“略小于满幅”的中间状态，展台只剩一半宽度。
          cameraDistance *= Math.min(1.25, Math.max(0.82, ratio));
        }
        camera.position.copy(fitTarget).addScaledVector(cameraDirection, cameraDistance);
        camera.lookAt(fitTarget);
        camera.updateMatrixWorld();
        camera.updateProjectionMatrix();
      }

      camera.position.copy(fitTarget).addScaledVector(cameraDirection, cameraDistance);
      camera.lookAt(fitTarget);

      let hovered = -1;
      let drag = null;
      let lastPick = 0;
      let rafId = 0;
      let inView = true;
      let disposed = false;
      let lastFrame = performance.now();
      let reduced = motion.reduced;
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2();
      const tmpVector = new THREE.Vector3();

      function stationFromHit(hit) {
        let object = hit.object;
        while (object && object.userData.orbitIndex === undefined) object = object.parent;
        return object ? object.userData.orbitIndex : -1;
      }

      function pickAt(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return -1;
        pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(stationStates.map((state) => state.object), true);
        return hits.length ? stationFromHit(hits[0]) : -1;
      }

      function setHovered(index) {
        if (hovered === index) return;
        hovered = index;
        canvas.classList.toggle('is-hovering', index >= 0);
      }

      function nearestStation() {
        let nearest = -1;
        let nearestDistance = Infinity;
        for (let index = 0; index < STOPS.length; index += 1) {
          const difference = (rotation + index * angleStep) % (Math.PI * 2);
          const distance = Math.abs(Math.atan2(Math.sin(difference), Math.cos(difference)));
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearest = index;
          }
        }
        return nearest;
      }

      function rotationToFront(index) {
        const desired = -index * angleStep;
        return desired + Math.round((rotation - desired) / (Math.PI * 2)) * Math.PI * 2;
      }

      function select(index, options = {}) {
        selected = index;
        placeHalo(index);
        if (options.snap !== false) targetRotation = rotationToFront(index);
        requestRender();
      }

      function renderFrame() {
        if (disposed) return;
        const now = performance.now();
        const delta = Math.max(0.001, Math.min(0.05, (now - lastFrame) / 1000));
        lastFrame = now;
        const ease = reduced ? 1 : 1 - Math.exp(-delta * 10.5);
        rotation += (targetRotation - rotation) * ease;
        orbit.rotation.y = rotation;
        const seconds = now / 1000;
        for (let index = 0; index < stationStates.length; index += 1) {
          const state = stationStates[index];
          const goal = index === selected ? 1 : (index === hovered ? 0.55 : 0);
          state.lift += (goal - state.lift) * (reduced ? 1 : 1 - Math.exp(-delta * 9));
          const bob = reduced ? 0 : Math.sin(seconds * 1.45 + state.phase) * 0.012;
          state.object.position.y = state.lift * 0.09 + bob * (0.45 + state.lift);
          state.object.scale.setScalar(1 + state.lift * 0.055);
        }
        if (!reduced) {
          const pulse = 0.84 + Math.sin(seconds * 2.6) * 0.12;
          haloMaterial.opacity = pulse;
        } else {
          haloMaterial.opacity = 0.86;
        }
        renderer.render(scene, camera);
      }

      function requestRender() {
        if (disposed) return;
        lastFrame = performance.now();
        if (!rafId) rafId = requestAnimationFrame(loop);
      }

      function loop() {
        rafId = 0;
        renderFrame();
        if (!disposed && inView && !document.hidden) requestRender();
        else if (!disposed && inView && document.hidden) {
          // visibilitychange 会重新启动循环
        }
      }

      function startLoop() {
        if (disposed || rafId || document.hidden) return;
        lastFrame = performance.now();
        rafId = requestAnimationFrame(loop);
      }
      function stopLoop() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      }

      const resizeObserver = new ResizeObserver(() => {
        if (disposed) return;
        const width = Math.floor(frame.clientWidth);
        const height = Math.floor(frame.clientHeight);
        if (!width || !height) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        fitCamera();
        renderer.render(scene, camera);
      });
      resizeObserver.observe(frame);

      const intersectionObserver = new IntersectionObserver((entries) => {
        inView = entries[entries.length - 1].isIntersecting;
        if (inView) startLoop();
        else stopLoop();
      }, { threshold: 0.02 });
      intersectionObserver.observe(section);

      function onVisibilityChange() {
        if (document.hidden) stopLoop();
        else if (inView) startLoop();
      }
      document.addEventListener('visibilitychange', onVisibilityChange);

      function onPointerDown(event) {
        if (event.button !== undefined && event.button !== 0) return;
        canvas.focus({ preventScroll: true });
        drag = {
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          rotation: rotation,
          moved: false
        };
        try { canvas.setPointerCapture(event.pointerId); } catch (error) {}
      }

      function onPointerMove(event) {
        if (drag && drag.id === event.pointerId) {
          const dx = event.clientX - drag.startX;
          const dy = event.clientY - drag.startY;
          if (!drag.moved && Math.hypot(dx, dy) > 5) {
            drag.moved = true;
            canvas.classList.add('is-dragging');
            setHovered(-1);
          }
          if (drag.moved) {
            rotation = drag.rotation + dx * 0.0085;
            targetRotation = rotation;
            requestRender();
          }
          return;
        }
        if (!drag) setHovered(pickAt(event.clientX, event.clientY));
      }

      function endDrag(event) {
        if (!drag || drag.id !== event.pointerId) return null;
        const finished = drag;
        drag = null;
        canvas.classList.remove('is-dragging');
        try { canvas.releasePointerCapture(event.pointerId); } catch (error) {}
        return finished;
      }

      function onPointerUp(event) {
        const finished = endDrag(event);
        if (!finished) return;
        if (finished.moved) {
          const nearest = nearestStation();
          selectStation(nearest, { snap: true });
        } else {
          const hitIndex = pickAt(event.clientX, event.clientY);
          if (hitIndex >= 0) {
            const now = performance.now();
            selectStation(hitIndex, { snap: true });
            lastPick = now;
          }
        }
        requestRender();
      }

      function onPointerCancel(event) {
        if (drag && drag.id === event.pointerId) {
          drag = null;
          canvas.classList.remove('is-dragging');
        }
      }

      function onPointerLeave() {
        if (!drag) setHovered(-1);
      }

      function onDoubleClick(event) {
        const hitIndex = pickAt(event.clientX, event.clientY);
        if (hitIndex < 0) return;
        selectStation(hitIndex, { snap: true });
        chooseCurrent();
      }

      function onKeyDown(event) {
        let handled = true;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          selectStation(selected + (event.key === 'ArrowRight' ? 1 : -1), { snap: true });
        } else if (event.key === 'Home' || event.key === 'End') {
          selectStation(event.key === 'Home' ? 0 : STOPS.length - 1, { snap: true });
        } else if (event.key === 'Enter' || event.key === ' ') {
          chooseCurrent();
        } else {
          handled = false;
        }
        if (handled) event.preventDefault();
      }

      function onContextLost(event) {
        event.preventDefault();
        showFallback('3D 渲染中断，已显示静态桌面；下方 8 个站点仍然可以点击进入。');
      }

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerCancel);
      canvas.addEventListener('pointerleave', onPointerLeave);
      canvas.addEventListener('dblclick', onDoubleClick);
      canvas.addEventListener('keydown', onKeyDown);
      canvas.addEventListener('webglcontextlost', onContextLost);

      fitCamera();
      renderer.setSize(Math.max(1, Math.floor(frame.clientWidth)), Math.max(1, Math.floor(frame.clientHeight)), false);
      renderer.render(scene, camera);
      requestAnimationFrame(() => { if (!disposed) { fitCamera(); renderer.render(scene, camera); startLoop(); } });

      return {
        select(index, options) {
          if (disposed) return;
          select(index, options);
        },
        motionChanged() {
          reduced = motion.reduced;
          requestRender();
        },
        dispose() {
          if (disposed) return;
          disposed = true;
          stopLoop();
          resizeObserver.disconnect();
          intersectionObserver.disconnect();
          document.removeEventListener('visibilitychange', onVisibilityChange);
          canvas.removeEventListener('pointerdown', onPointerDown);
          canvas.removeEventListener('pointermove', onPointerMove);
          canvas.removeEventListener('pointerup', onPointerUp);
          canvas.removeEventListener('pointercancel', onPointerCancel);
          canvas.removeEventListener('pointerleave', onPointerLeave);
          canvas.removeEventListener('dblclick', onDoubleClick);
          canvas.removeEventListener('keydown', onKeyDown);
          canvas.removeEventListener('webglcontextlost', onContextLost);
          setHovered(-1);
          if (environmentTarget) environmentTarget.dispose();
          const geometries = new Set();
          const materials = new Set();
          const textures = new Set();
          scene.traverse((object) => {
            if (object.geometry && !object.isSprite) geometries.add(object.geometry);
            const objectMaterials = Array.isArray(object.material) ? object.material : (object.material ? [object.material] : []);
            objectMaterials.forEach((material) => materials.add(material));
          });
          materials.forEach((material) => {
            ['map', 'alphaMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap'].forEach((key) => {
              if (material[key] && material[key].isTexture) textures.add(material[key]);
            });
          });
          geometries.forEach((geometry) => geometry.dispose());
          textures.forEach((texture) => texture.dispose());
          materials.forEach((material) => material.dispose());
          scene.clear();
          renderer.dispose();
          if (renderer.forceContextLoss) renderer.forceContextLoss();
        }
      };
    }

    setupThree().then((api) => {
      if (destroyed) {
        if (api) api.dispose();
        return;
      }
      if (!api) { showFallback(); return; }
      sceneApi = api;
      section.classList.remove('is-loading');
      section.classList.add('is-ready');
      sceneApi.select(selected, { snap: true });
    }).catch((error) => {
      if (destroyed) return;
      console.warn('Study Orbit 3D fallback:', error && error.message ? error.message : error);
      showFallback();
    });

    function onFullscreenChange() {
      if (document.fullscreenElement === frame) {
        if (sceneApi) sceneApi.select(selected, { snap: false });
      }
    }
    document.addEventListener('fullscreenchange', onFullscreenChange);

    return {
      destroy() {
        if (destroyed) return;
        destroyed = true;
        section.removeEventListener('click', onSectionClick);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        if (motionQuery) {
          if (motionQuery.removeEventListener) motionQuery.removeEventListener('change', onMotionChange);
          else if (motionQuery.removeListener) motionQuery.removeListener(onMotionChange);
        }
        if (sceneApi) sceneApi.dispose();
        if (document.fullscreenElement === frame && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      }
    };
  }

  function mountForRoute(route) {
    if (current) {
      current.destroy();
      current = null;
    }
    if (!(route in ROUTE_INDEX)) return;
    const page = document.querySelector('#main-content .page');
    if (!page) return;
    const anchor = route === 'home' ? page.querySelector('.hero') : page.querySelector('.page-head');
    if (!anchor) return;
    const holder = document.createElement('div');
    holder.innerHTML = stopMarkup(STOPS[ROUTE_INDEX[route]], ROUTE_INDEX[route]);
    const section = holder.firstElementChild;
    anchor.insertAdjacentElement('afterend', section);
    current = createInstance(section, route);
  }

  window.XXKOrbit = { mountForRoute, stops: STOPS.map((stop) => stop.key) };
})();
