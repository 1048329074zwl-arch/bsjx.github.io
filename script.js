const projects = [
  {
    title: "品牌发布短片",
    type: "Brand Film",
    category: "brand",
    year: "2026",
    role: "剪辑 / 动效包装 / 调色",
    brief: "为新产品发布制作 60 秒品牌短片，用克制的镜头节奏建立科技感与可信度。",
    result: "完成主片、15 秒社媒版本和发布会屏幕循环版本，统一视觉节奏与品牌识别。",
    cover: "linear-gradient(135deg, rgba(201,168,106,.9), transparent 36%), linear-gradient(24deg, #111318, #2d3440 48%, #f4f1ea)"
  },
  {
    title: "城市夜行视觉实验",
    type: "Motion Study",
    category: "motion",
    year: "2026",
    role: "视觉概念 / 剪辑 / 声画节奏",
    brief: "以夜间城市光源为素材，探索快速剪辑、抽象转场和音乐情绪之间的关系。",
    result: "形成一支 45 秒实验短片，可作为个人审美和节奏控制能力展示。",
    cover: "linear-gradient(120deg, rgba(130,146,168,.82), transparent 48%), linear-gradient(30deg, #08090b, #263247 54%, #d66144)"
  },
  {
    title: "活动开场动态主视觉",
    type: "Event Motion",
    category: "event",
    year: "2025",
    role: "AE 动效 / 屏幕适配 / 输出管理",
    brief: "为品牌年度活动设计大屏开场视觉，要求在超宽屏比例中保持冲击力与信息清晰度。",
    result: "交付主屏、侧屏和倒计时版本，建立完整的现场播放素材包。",
    cover: "linear-gradient(145deg, rgba(224,111,60,.82), transparent 42%), linear-gradient(28deg, #111318, #432a27 48%, #c9a86a)"
  },
  {
    title: "社媒产品种草视频",
    type: "Social Video",
    category: "social",
    year: "2025",
    role: "脚本拆解 / 剪辑 / 字幕包装",
    brief: "将产品卖点拆成适合竖屏传播的短视频结构，强化前三秒注意力和转化信息。",
    result: "输出 6 条 9:16 短视频模板，支持后续批量内容生产。",
    cover: "linear-gradient(135deg, rgba(143,181,155,.86), transparent 40%), linear-gradient(20deg, #0d1110, #26322d 52%, #ece8d8)"
  },
  {
    title: "音乐现场回顾片",
    type: "Recap Film",
    category: "event",
    year: "2025",
    role: "素材整理 / 多机位剪辑 / 调色",
    brief: "从大量现场素材中提炼气氛高点，制作兼具情绪和传播效率的活动回顾片。",
    result: "交付 90 秒完整版和 30 秒传播版，保留现场能量与品牌露出。",
    cover: "linear-gradient(150deg, rgba(214,97,68,.78), transparent 44%), linear-gradient(22deg, #090a0e, #2a1824 48%, #8292a8)"
  },
  {
    title: "应用功能演示动画",
    type: "Product Demo",
    category: "motion",
    year: "2024",
    role: "信息设计 / UI 动效 / 合成",
    brief: "用动态界面演示复杂功能，让观众在短时间内理解产品流程和核心价值。",
    result: "建立模块化镜头模板，方便后续版本快速更新。",
    cover: "linear-gradient(132deg, rgba(130,146,168,.9), transparent 38%), linear-gradient(24deg, #0f1218, #1d2634 52%, #c9a86a)"
  },
  {
    title: "品牌形象片调色方案",
    type: "Color Grading",
    category: "brand",
    year: "2024",
    role: "调色 / 画面统一 / 风格测试",
    brief: "针对不同场景素材统一肤色、对比度和品牌情绪，让整支影片保持高级而真实的质感。",
    result: "输出三套 Look 方案与最终调色母版，为品牌后续影像建立参考。",
    cover: "linear-gradient(140deg, rgba(201,168,106,.74), transparent 42%), linear-gradient(20deg, #111318, #36312b 48%, #8fb59b)"
  },
  {
    title: "招聘宣传短片",
    type: "Employer Brand",
    category: "social",
    year: "2024",
    role: "剪辑 / 采访结构 / 包装",
    brief: "为企业招聘季制作宣传短片，在真实员工表达和品牌形象之间建立信任感。",
    result: "交付横版主片与竖版切条，适配官网、招聘平台和社媒渠道。",
    cover: "linear-gradient(135deg, rgba(244,241,234,.78), transparent 34%), linear-gradient(24deg, #0a0b0f, #26303a 46%, #e06f3c)"
  }
];

const grid = document.querySelector("#projectGrid");
const detail = document.querySelector("#projectDetail");
const filterButtons = document.querySelectorAll(".filter-button");
const placeholderVideo = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

function renderProjects(filter = "all") {
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);

  grid.innerHTML = visibleProjects.map((project) => {
    const index = projects.indexOf(project);
    return `
      <article class="project-card ${index === 0 ? "active" : ""}" data-index="${index}" tabindex="0" role="button" aria-label="查看 ${project.title} 详情">
        <div class="project-cover" style="--cover: ${project.cover}">
          <video muted loop playsinline preload="metadata" aria-label="${project.title} 视频占位">
            <source src="${placeholderVideo}" type="video/mp4" />
          </video>
        </div>
        <div class="project-meta">
          <span>${project.type}</span>
          <span>${project.year}</span>
        </div>
        <div>
          <h3>${project.title}</h3>
          <p>${project.brief}</p>
        </div>
      </article>
    `;
  }).join("");
}

function fadeVolume(video, target = 0.68) {
  let volume = 0;
  video.volume = 0;
  video.muted = false;
  window.clearInterval(video.dataset.volumeTimer);
  const timer = window.setInterval(() => {
    volume = Math.min(target, volume + 0.06);
    video.volume = volume;
    if (volume >= target) window.clearInterval(timer);
  }, 90);
  video.dataset.volumeTimer = timer;
}

function bindDetailVideo() {
  const visual = detail.querySelector(".detail-visual");
  const video = detail.querySelector(".detail-visual video");
  const playButton = detail.querySelector(".play-overlay");
  if (!visual || !video || !playButton) return;

  const startVideo = async () => {
    try {
      await video.play();
      fadeVolume(video);
      visual.classList.add("is-playing");
    } catch {
      video.muted = true;
      await video.play().catch(() => {});
      visual.classList.add("is-playing");
    }
  };

  visual.addEventListener("mouseenter", startVideo);
  playButton.addEventListener("click", startVideo);
}

function renderDetail(index) {
  const project = projects[index];
  detail.innerHTML = `
    <div class="detail-visual" style="--cover: ${project.cover}">
      <video controls muted loop playsinline preload="metadata" aria-label="${project.title} 视频播放占位">
        <source src="${placeholderVideo}" type="video/mp4" />
      </video>
      <button class="play-overlay" type="button" aria-label="播放视频"></button>
    </div>
    <div class="detail-copy">
      <p class="eyebrow">${project.type} / ${project.year}</p>
      <h2>${project.title}</h2>
      <p>${project.brief}</p>
      <div class="detail-list">
        <div><span>我的角色</span><strong>${project.role}</strong></div>
        <div><span>项目目标</span><strong>提升传播效率与视觉记忆点</strong></div>
        <div><span>交付内容</span><strong>主片 / 切条 / 过程资产</strong></div>
      </div>
      <p>${project.result}</p>
      <div class="process-grid" aria-label="过程图占位">
        <span style="--cover: ${project.cover}"></span>
        <span style="--cover: linear-gradient(135deg, #171a20, #c9a86a)"></span>
        <span style="--cover: linear-gradient(135deg, #101216, #8292a8)"></span>
      </div>
    </div>
  `;

  document.querySelectorAll(".project-card").forEach((card) => {
    card.classList.toggle("active", Number(card.dataset.index) === index);
  });
  bindDetailVideo();
}

renderProjects();
renderDetail(0);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  renderDetail(Number(card.dataset.index));
  document.querySelector("#featured").scrollIntoView({ behavior: "smooth", block: "start" });
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".project-card");
  if (!card) return;
  event.preventDefault();
  renderDetail(Number(card.dataset.index));
});
