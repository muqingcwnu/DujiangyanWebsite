export type Locale = 'en' | 'cn'

export type HeritageSection = {
  id: string
  kicker: string
  title: string
  body: string
  diagramHint: string
}

export type NavCopy = {
  brand: string
  home: string
  intro: string
  features: string
  today: string
  gallery: string
  timeline: string
  unesco: string
  water: string
  methodology: string
  dujiangyan: string
  map: string
}

export type FeatureCard = {
  id: string
  title: string
  body: string
  image: string
  alt: string
}

export type GalleryItem = {
  src: string
  alt: string
  caption: string
}

export type PlaceCard = {
  src: string
  alt: string
  caption: string
}

export type WaterTechItem = {
  src: string
  alt: string
  caption: string
}

export type Milestone = {
  year: string
  title: string
  body: string
}

export type HeroAnatomyStep = {
  id: string
  title: string
  body: string
  thumb: string
  xPct: number
  yPct: number
}

export type HeritageCopy = {
  navOther: string
  navOtherHref: string
  nav: NavCopy
  badge: string
  heroIntroTitle: string
  heroIntroBody: string
  featuresTitle: string
  featuresSubtitle: string
  features: FeatureCard[]
  timelineTitle: string
  timelineSubtitle: string
  milestones: Milestone[]
  todayTitle: string
  todayBody: string
  todayImage: string
  todayAlt: string
  todayCaption: string
  galleryTitle: string
  gallerySubtitle: string
  gallery: GalleryItem[]
  unescoTitle: string
  unescoBody: string
  waterTitle: string
  waterBody: string
  waterImage: string
  waterAlt: string
  waterTechTitle: string
  waterTechSubtitle: string
  waterTechGallery: WaterTechItem[]
  methodologyTitle: string
  methodologyBody: string
  heroAnatomyHelper: string
  heroAnatomySteps: HeroAnatomyStep[]
  sections: HeritageSection[]
  recognitionImage: string
  recognitionAlt: string
  dujiangyanGalleryTitle: string
  dujiangyanGallerySubtitle: string
  dujiangyanGallery: PlaceCard[]
  mapTitle: string
  mapBody: string
  mapImage: string
  mapAlt: string
  footer: string
}

export const COPY: Record<Locale, HeritageCopy> = {
  en: {
    navOther: '中文',
    navOtherHref: '/cn',
    nav: {
      brand: 'Dujiangyan Lab',
      home: 'Home',
      intro: 'Intro',
      features: 'Features',
      timeline: 'Timeline',
      today: 'Today',
      gallery: 'Gallery',
      unesco: 'UNESCO',
      water: 'Water control',
      methodology: 'Methodology',
      dujiangyan: 'Dujiangyan',
      map: 'Map',
    },
    badge: 'UNESCO World Heritage · Sichuan',
    heroIntroTitle: 'Anlan Bridge',
    heroIntroBody:
      'A bamboo-cable suspension crossing at Dujiangyan—rebuilt many times, still teaching how light structure can live above heavy water.',
    featuresTitle: 'Core features',
    featuresSubtitle:
      'Close readings of Anlan bridge joinery, cable paths, and deck rhythm—paired with channel metaphors from the water works.',
    features: [
      {
        id: 'f-anatomy',
        title: 'Span anatomy',
        body: 'Read how deck, parapet, and suspension lines share load: a diagram-first way to see the bridge as a tensile instrument.',
        image: '/images/bridge/anatomy.jpeg',
        alt: 'Annotated anatomy diagram of the suspension bridge',
      },
      {
        id: 'f-section',
        title: 'Cross-section engineering',
        body: 'Layering of boards, stiffeners, and air gaps that keep the deck light while resisting flutter in river wind.',
        image: '/images/bridge/cross_section.jpeg',
        alt: 'Bridge cross section technical drawing',
      },
      {
        id: 'f-deck',
        title: 'Deck rhythm & wear',
        body: 'Bamboo running boards create a tactile meter for footsteps—maintenance is visible, honest, and continuous.',
        image: '/images/bridge/deck.jpeg',
        alt: 'Close-up of bridge deck boards',
      },
      {
        id: 'f-rail',
        title: 'Bamboo hand-rail',
        body: 'A secondary cable path for the body: small deflections absorb sway so the crossing feels steadier than it looks.',
        image: '/images/bridge/railing.jpeg',
        alt: 'Bamboo railing detail on the bridge',
      },
      {
        id: 'f-pavilion',
        title: 'Pavilion crown',
        body: 'Light roof mass marks the midpoint—ceremonial pause above the fastest water.',
        image: '/images/bridge/pavilion.jpeg',
        alt: 'Pavilion roof detail above the bridge',
      },
      {
        id: 'f-anchor',
        title: 'Stone anchor chamber',
        body: 'Mass converts cable tension into bedrock bearing; the chamber is the quiet half of the suspension story.',
        image: '/images/bridge/anchor.jpeg',
        alt: 'Stone anchor chamber structural detail',
      },
      {
        id: 'f-pier',
        title: 'Pier & windlass',
        body: 'Mechanical advantage for retensioning: sag control is part of seasonal care, not an emergency patch.',
        image: '/images/bridge/pier_windlass.jpeg',
        alt: 'Stone pier with windlass mechanism',
      },
      {
        id: 'f-channel',
        title: 'Channel metaphor',
        body: 'A hydraulic section reminds us bridges and weirs share one question—how to move dangerous energy sideways instead of upward.',
        image: '/images/water/hydraulic_section.jpeg',
        alt: 'Hydraulic channel cross section diagram',
      },
    ],
    galleryTitle: 'Image gallery',
    gallerySubtitle: 'Field textures: joinery, fibers, stone, and mist above the Min.',
    timelineTitle: 'Timeline',
    timelineSubtitle: 'From Qin channel cutting to UNESCO recognition and continuous irrigation.',
    milestones: [
      {
        year: '256 BCE',
        title: 'System founded',
        body: 'Li Bing’s team cuts Baopingkou and stages weirs to split the Min without a closure dam.',
      },
      {
        year: 'Han–Tang',
        title: 'Canal maturation',
        body: 'Maintenance regimes codify silt flushing, bank repair, and seasonal drawdown.',
      },
      {
        year: '2000 CE',
        title: 'World Heritage',
        body: 'Dujiangyan–Qingchengshan inscribed; engineering heritage framed as living landscape.',
      },
      {
        year: 'Today',
        title: 'Still irrigating',
        body: 'Modern telemetry overlays ancient geometry—gates optional because the terrain already thinks.',
      },
    ],
    heroAnatomyHelper: '',
    heroAnatomySteps: [
      {
        id: 'h-pavilion-l',
        title: 'Bridgehead pavilion (left)',
        body: 'Entry marker and shelter: the roof line frames the crossing before you step onto moving cables.',
        thumb: '/images/bridge/pavilion.jpeg',
        xPct: 11,
        yPct: 44,
      },
      {
        id: 'h-pier-l',
        title: 'Stone pier (left)',
        body: 'Mass in the current spreads cable tension into the riverbed so the trestle can stay slender above.',
        thumb: '/images/bridge/pier_windlass.jpeg',
        xPct: 20,
        yPct: 70,
      },
      {
        id: 'h-cable-l',
        title: 'Bamboo main cables (left span)',
        body: 'Braided bundles behave like soft beams: they stretch, share load, and telegraph maintenance needs visually.',
        thumb: '/images/water/bamboo.jpeg',
        xPct: 34,
        yPct: 36,
      },
      {
        id: 'h-anchor',
        title: 'Anchor chamber',
        body: 'The stone frame hides windlasses that retension the system—where pull is turned into calm bearing.',
        thumb: '/images/bridge/anchor.jpeg',
        xPct: 50,
        yPct: 52,
      },
      {
        id: 'h-cable-r',
        title: 'Bamboo main cables (right span)',
        body: 'Symmetry is engineered, not decorative: paired spans balance side sway during wind and crowd loads.',
        thumb: '/images/bridge/railing.jpeg',
        xPct: 66,
        yPct: 36,
      },
      {
        id: 'h-pier-r',
        title: 'Stone pier (right)',
        body: 'Twin piers choreograph the deck’s rhythm; seasonal checks begin at the stone–wood joint.',
        thumb: '/images/bridge/pier_windlass.jpeg',
        xPct: 80,
        yPct: 70,
      },
      {
        id: 'h-pavilion-r',
        title: 'Bridgehead pavilion (right)',
        body: 'Exit pavilion mirrors the entrance—closure for the body after crossing open sky above the Min.',
        thumb: '/images/bridge/pavilion.jpeg',
        xPct: 89,
        yPct: 44,
      },
    ],
    gallery: [
      {
        src: '/images/bridge/windlass.jpeg',
        alt: 'Wooden windlass detail',
        caption: 'Wooden windlass',
      },
      {
        src: '/images/bridge/pile_bent.jpeg',
        alt: 'Wooden pile bent detail',
        caption: 'Pile bent',
      },
      {
        src: '/images/water/bamboo.jpeg',
        alt: 'Bamboo cables over river mist',
        caption: 'Bamboo cables · mist',
      },
      {
        src: '/images/bridge/anatomy.jpeg',
        alt: 'Bridge anatomy overview',
        caption: 'Anatomy plate',
      },
      {
        src: '/images/bridge/pavilion.jpeg',
        alt: 'Pavilion roof',
        caption: 'Pavilion crown',
      },
      {
        src: '/images/bridge/deck.jpeg',
        alt: 'Deck detail',
        caption: 'Deck rhythm',
      },
    ],
    sections: [
      {
        id: 'intro',
        kicker: 'System core',
        title: 'Three organs, one living river',
        body: 'Instead of blocking the Min with a wall, engineers shaped islands, weirs, and a narrow intake so the river self-regulates: more discharge to the outer channel in floods, more to the inner channel in drought, with sediment lifted out on the curve.',
        diagramHint: 'Read the schematic as a circuit: outer channel, inner channel, and the narrow throat that meters irrigation.',
      },
      {
        id: 'yuzui',
        kicker: 'Fish Mouth · Yuzui',
        title: 'Split ratio without a gate',
        body: 'The midstream wedge divides flow into “inner” and “outer” arms. Because the outer bed is wider and slightly lower in the wet season, it carries the excess safely eastward while the inner arm keeps a dependable supply for canals.',
        diagramHint: 'The stone wedge is the decision point: where the river chooses how much water each plain receives.',
      },
      {
        id: 'feishayan',
        kicker: 'Flying Sand Weir',
        title: 'Spill energy and peel silt',
        body: 'A low lateral crest on the inner channel acts as an overflow: when inflow is high, water jumps the weir back toward the outer river, carrying grit with it. The bend and the sudden drop work like a coarse filter for the irrigation head.',
        diagramHint: 'Follow the red spill trace—floodwater rejoins the outer channel instead of ramming the intake.',
      },
      {
        id: 'baopingkou',
        kicker: 'Bottle-Neck · Baopingkou',
        title: 'A rock slot that calms the inner river',
        body: 'Cut through the mountain, the “Bottle-Neck” throttles the inner flow after the split. The constriction raises water level just enough for canals while damping surge velocity—classic staged pressure control without moving parts.',
        diagramHint: 'The dark slot is the meter: it sets the safe ceiling of water admitted to the plain.',
      },
      {
        id: 'bridge',
        kicker: 'Anlan Suspension Bridge',
        title: 'Light structure over heavy water',
        body: 'Above the turbulence, bamboo cables and a lacquered deck provided passage for tools, people, and ritual processions. The bridge is cultural infrastructure layered on hydraulic infrastructure—both are about crossing force with care.',
        diagramHint: 'The dashed catenary is symbolic: a human line stretched across engineered chaos.',
      },
      {
        id: 'heritage',
        kicker: 'Living heritage',
        title: 'Still teaching after two millennia',
        body: 'Dujiangyan remains operational. Its lesson is architectural: cooperate with gradients, curvature, and sediment transport. This page is an interpretive diagram—not a survey sheet or official engineering record.',
        diagramHint: 'When every layer glows softly, think of the whole basin as one tuned instrument.',
      },
    ],
    todayTitle: "Today’s bridge",
    todayBody:
      'The current crossing is maintained as working heritage: cables retensioned, decks renewed, and stone bases checked after flood seasons. What you see is a living cycle, not a frozen replica.',
    todayImage: '/images/bridge/todays-bridge.webp',
    todayAlt: 'Anlan suspension bridge crossing today above the Min River',
    todayCaption: 'The living crossing today — cables, deck, and piers kept in seasonal maintenance.',
    unescoTitle: 'UNESCO World Heritage',
    unescoBody:
      'Dujiangyan Irrigation System and Qingcheng Mountain are recognized as a living landscape where engineering, ecology, and ritual routes remain in use.',
    waterTitle: 'Water control at full scale',
    waterBody:
      'The system works by shaping flow—splitting, spilling, and metering—so floods and sediment are redirected without a closure dam.',
    waterImage: '/images/water-tech/Dujiangyan Hydraluic System.jpg',
    waterAlt: 'Dujiangyan hydraulic system diagram',
    waterTechTitle: 'Water technology gallery',
    waterTechSubtitle: 'Diagrams and photographs of flood routing, intakes, and maintenance at Dujiangyan.',
    waterTechGallery: [
      {
        src: '/images/water-tech/Dujiangyan Hydraluic System.jpg',
        alt: 'Dujiangyan hydraulic system diagram',
        caption: 'Dujiangyan hydraulic system',
      },
      {
        src: '/images/water-tech/Chengdu Plain Irrigation Network.jpg',
        alt: 'Chengdu plain irrigation network diagram',
        caption: 'Chengdu plain irrigation network',
      },
      {
        src: '/images/water-tech/Dry SeasonFlow Division.jpg',
        alt: 'Dry season flow division diagram',
        caption: 'Dry season flow division',
      },
      {
        src: '/images/water-tech/Flood Season flow reveral.jpg',
        alt: 'Flood season flow reversal diagram',
        caption: 'Flood season flow reversal',
      },
      {
        src: '/images/water-tech/Flying Sand Weir (Feishayan).jpg',
        alt: 'Flying Sand Weir illustration',
        caption: 'Flying Sand Weir (Feishayan)',
      },
      {
        src: '/images/water-tech/Flying Sand Weir - Sediment Discharge.jpg',
        alt: 'Flying Sand Weir sediment discharge diagram',
        caption: 'Flying Sand Weir: sediment discharge',
      },
      {
        src: '/images/water-tech/Bottle-Neck Channel (Bapoingkou).jpg',
        alt: 'Bottle-Neck Channel (Baopingkou) diagram',
        caption: 'Bottle-Neck Channel (Baopingkou)',
      },
      {
        src: '/images/water-tech/Bottle-Neck Channel - Flood Control.jpg',
        alt: 'Bottle-Neck Channel flood control diagram',
        caption: 'Bottle-Neck Channel: flood control',
      },
      {
        src: '/images/water-tech/Bamboo Gabion.jpg',
        alt: 'Bamboo gabion illustration',
        caption: 'Bamboo gabion',
      },
      {
        src: '/images/water-tech/Annual Maintenance (Suishu).jpg',
        alt: 'Annual maintenance (Suishu) diagram',
        caption: 'Annual maintenance (Suishu)',
      },
    ],
    methodologyTitle: 'Core methodology',
    methodologyBody:
      'Read the water works as architecture: geometry, gradients, and maintenance routines that let the river do most of the regulation.',
    recognitionImage: '/images/unesco/world-heritage-stone.jpg',
    recognitionAlt: 'World Heritage stone inscription',
    dujiangyanGalleryTitle: 'Dujiangyan architecture',
    dujiangyanGallerySubtitle: 'Selected halls, bridges, and landmarks around the irrigation system.',
    dujiangyanGallery: [
      { src: '/images/dujiangyan/erwang-temple.webp', alt: 'Erwang Temple (Two Kings Temple)', caption: 'Erwang Temple (Two Kings Temple) · 二王庙' },
      { src: '/images/dujiangyan/fulong-temple.jpg', alt: 'Fulong Temple', caption: 'Fulong Temple · 伏龙观' },
      { src: '/images/dujiangyan/anlan-bridge.webp', alt: 'Anlan Suspension Bridge', caption: 'Anlan Suspension Bridge · 安澜索桥' },
      { src: '/images/dujiangyan/baopingkou.jpg', alt: 'Baopingkou (Bottle-Neck Channel)', caption: 'Baopingkou (Bottle-Neck Channel) · 宝瓶口' },
      { src: '/images/dujiangyan/yuzui.jpg', alt: 'Yuzui (Fish Mouth Levee)', caption: 'Yuzui (Fish Mouth Levee) · 鱼嘴' },
      { src: '/images/dujiangyan/feishayan.jpg', alt: 'Feishayan (Flying Sand Weir)', caption: 'Feishayan (Flying Sand Weir) · 飞沙堰' },
      { src: '/images/dujiangyan/yulei-pass.jpg', alt: 'Yulei Pass (Yulei Mountain Gate)', caption: 'Yulei Pass (Yulei Mountain Gate) · 玉垒关' },
      { src: '/images/dujiangyan/lidui-park.jpg', alt: 'Lidui Park (historic riverfront)', caption: 'Lidui Park · 离堆公园' },
    ],
    mapTitle: 'Map',
    mapBody: 'A quick orientation map for the Dujiangyan irrigation system and its surrounding sites.',
    mapImage: '/images/map/map-update.jpg',
    mapAlt: 'Dujiangyan map',
    footer: 'Self-hosted fonts · No Google services · React, Vite, Framer Motion.',
  },
  cn: {
    navOther: 'English',
    navOtherHref: '/en',
    nav: {
      brand: '都江堰读本',
      home: '首页',
      intro: '简介',
      features: '核心看点',
      timeline: '时间轴',
      today: '今日索桥',
      gallery: '图集',
      unesco: '世界遗产',
      water: '治水全图',
      methodology: '方法论',
      dujiangyan: '都江堰建筑',
      map: '地图',
    },
    badge: '世界文化遗产 · 四川都江堰',
    heroIntroTitle: '安澜索桥',
    heroIntroBody:
      '都江堰体系中的竹索悬桥——历代修缮重建，至今仍以“轻结构”跨越“强水势”，是可用的活态遗产。',
    featuresTitle: '核心看点',
    featuresSubtitle:
      '以索桥节点细读（索、墩、锚、桥面）对照都江堰的分流与节制，看见“跨水”与“分水”共享的工程伦理。',
    features: [
      {
        id: 'f-anatomy',
        title: '索桥解剖图',
        body: '从总览图阅读索、栏、桥面如何分担荷载，把索桥理解成一张可调校的拉力乐器。',
        image: '/images/bridge/anatomy.jpeg',
        alt: '安澜索桥解剖示意',
      },
      {
        id: 'f-section',
        title: '横剖工程',
        body: '铺板、加劲与透气层的叠合，让桥面在江风中保持轻与韧。',
        image: '/images/bridge/cross_section.jpeg',
        alt: '索桥横剖结构图',
      },
      {
        id: 'f-deck',
        title: '桥面与磨损节律',
        body: '竹木铺板形成可触知的步距节律，养护痕迹公开可见，是“活态使用”的一部分。',
        image: '/images/bridge/deck.jpeg',
        alt: '桥面竹木板近景',
      },
      {
        id: 'f-rail',
        title: '竹栏扶手',
        body: '为身体提供第二条索径：微小变形吸收晃动，让跨越更稳。',
        image: '/images/bridge/railing.jpeg',
        alt: '竹制栏杆细部',
      },
      {
        id: 'f-pavilion',
        title: '亭阁冠顶',
        body: '轻量屋顶标识跨中节点，在急流之上形成礼仪性的停顿。',
        image: '/images/bridge/pavilion.jpeg',
        alt: '桥亭屋顶细部',
      },
      {
        id: 'f-anchor',
        title: '石锚室',
        body: '以自重把索拉力转译为岩基承压，是悬索叙事里沉默的一半。',
        image: '/images/bridge/anchor.jpeg',
        alt: '石锚室结构细部',
      },
      {
        id: 'f-pier',
        title: '墩台与绞盘',
        body: '用机械利益重张索形，索垂调节属于季节性的日常功课。',
        image: '/images/bridge/pier_windlass.jpeg',
        alt: '墩台与绞盘装置',
      },
      {
        id: 'f-channel',
        title: '渠槽隐喻',
        body: '水工剖面提醒我们：桥与堰共同处理“如何把危险能量侧向疏导”，而不是一味加高对抗。',
        image: '/images/water/hydraulic_section.jpeg',
        alt: '渠道与节制剖面示意',
      },
    ],
    galleryTitle: '影像图集',
    gallerySubtitle: '现场肌理：木石、竹索与江雾。',
    timelineTitle: '时间轴',
    timelineSubtitle: '从秦代凿山分水，到世界遗产命名与今日仍在运行的灌溉。',
    milestones: [
      {
        year: '公元前256年',
        title: '工程奠基',
        body: '李冰主持开凿宝瓶口，配合分水堤与溢流堰，实现无坝引水与排沙。',
      },
      {
        year: '汉唐',
        title: '渠系成熟',
        body: '岁修制度成形：清淤、护岸、汛枯调度写入地方水利实践。',
      },
      {
        year: '2000年',
        title: '世界遗产',
        body: '都江堰—青城山列入名录，活态工程与景观整体保护。',
      },
      {
        year: '当代',
        title: '仍在灌溉',
        body: '现代监测叠加古老地形逻辑，节制流量仍主要依赖结构与河床关系。',
      },
    ],
    heroAnatomyHelper: '',
    heroAnatomySteps: [
      {
        id: 'h-pavilion-l',
        title: '桥头亭阁（左）',
        body: '入口标识与遮蔽：屋脊先框定“跨江”的仪式感，再上索面。',
        thumb: '/images/bridge/pavilion.jpeg',
        xPct: 11,
        yPct: 44,
      },
      {
        id: 'h-pier-l',
        title: '石墩（左）',
        body: '水中自重把索力分摊到河床，使上部木排架得以保持轻盈。',
        thumb: '/images/bridge/pier_windlass.jpeg',
        xPct: 20,
        yPct: 70,
      },
      {
        id: 'h-cable-l',
        title: '竹索主缆（左跨）',
        body: '编束竹缆近似柔性梁：可伸长、分载，并以可见形变提示养护节律。',
        thumb: '/images/water/bamboo.jpeg',
        xPct: 34,
        yPct: 36,
      },
      {
        id: 'h-anchor',
        title: '锚碇室',
        body: '石框内藏绞盘，把拉力转为稳定的承压路径，是悬索叙事里“沉默的一半”。',
        thumb: '/images/bridge/anchor.jpeg',
        xPct: 50,
        yPct: 52,
      },
      {
        id: 'h-cable-r',
        title: '竹索主缆（右跨）',
        body: '对称不是装饰，而是抗风与人群摆动时的侧向平衡策略。',
        thumb: '/images/bridge/railing.jpeg',
        xPct: 66,
        yPct: 36,
      },
      {
        id: 'h-pier-r',
        title: '石墩（右）',
        body: '左右墩台共同规定桥面节拍，岁修常从木石接头处开始检查。',
        thumb: '/images/bridge/pier_windlass.jpeg',
        xPct: 80,
        yPct: 70,
      },
      {
        id: 'h-pavilion-r',
        title: '桥头亭阁（右）',
        body: '与入口亭阁对称呼应，在凌空跨江之后，为身体提供收束与停顿。',
        thumb: '/images/bridge/pavilion.jpeg',
        xPct: 89,
        yPct: 44,
      },
    ],
    gallery: [
      {
        src: '/images/bridge/windlass.jpeg',
        alt: '木制绞盘',
        caption: '木绞盘',
      },
      {
        src: '/images/bridge/pile_bent.jpeg',
        alt: '木桩弯架',
        caption: '桩架弯件',
      },
      {
        src: '/images/water/bamboo.jpeg',
        alt: '竹索与江雾',
        caption: '竹索·江雾',
      },
      {
        src: '/images/bridge/anatomy.jpeg',
        alt: '解剖总图',
        caption: '解剖总图',
      },
      {
        src: '/images/bridge/pavilion.jpeg',
        alt: '亭顶',
        caption: '亭顶',
      },
      {
        src: '/images/bridge/deck.jpeg',
        alt: '桥面',
        caption: '桥面',
      },
    ],
    sections: [
      {
        id: 'intro',
        kicker: '总体架构',
        title: '三件器官，一条活江',
        body: '工程不以高坝截流，而以江心分水堤、侧向溢流堰与山体切口协同：汛期把多余水量与泥沙导向外江，旱季保障内江进流，宝瓶口节制入灌流量，形成可自我修复的分流—泄洪—引水链条。',
        diagramHint: '把示意图读成“水路电路”：外江、内江与被凿开的宝瓶口共同决定平原的水量上限。',
      },
      {
        id: 'yuzui',
        kicker: '鱼嘴分水',
        title: '不用闸门的分水比',
        body: '江心堤形如鱼吻，将岷江一分为二。洪水期外江河床更宽、流势更顺，可承担更多下泄；枯水期则让更多清流进入内江，为灌区“保底”。分水比随水位自然变化，体现因势利导。',
        diagramHint: '石堤是“决策点”：决定多少水去外江泄洪，多少水入内江灌溉。',
      },
      {
        id: 'feishayan',
        kicker: '飞沙堰',
        title: '溢流削峰，借弯排沙',
        body: '内江侧向的低堰在流量过大时成为溢洪通道，水流翻越堰体回到外江，同时挟带走部分推移质泥沙。弯道环流与跌落相结合，使进入宝瓶口前的水体更“干净”、更平稳。',
        diagramHint: '红色溢流线表示：洪峰优先被送回外江，而不是顶向内江深槽。',
      },
      {
        id: 'baopingkou',
        kicker: '宝瓶口',
        title: '山岩上的节制孔口',
        body: '在玉垒山开凿的狭窄进口，对内江形成节流：抬高上游水位以利引水入渠，同时限制最大入流量，降低平原遭受突发洪水的风险。它是整个系统的流量上限与稳定器。',
        diagramHint: '深色“瓶口”即流量计：决定进入成都平原的水量天花板。',
      },
      {
        id: 'bridge',
        kicker: '安澜索桥',
        title: '悬索跨流，人文叠加',
        body: '索桥以竹缆承托桥面，朱漆标识与节律索影，使人在激流之上获得可通行的文化通道。它与堤堰同属“跨越水力”的基础设施：一个用材料，一个用地形。',
        diagramHint: '虚线悬索为意象表达：人的路径叠合在千年水工之上。',
      },
      {
        id: 'heritage',
        kicker: '活态遗产',
        title: '仍在运行，仍在示范',
        body: '都江堰至今仍在发挥灌溉与防洪作用。其方法论可概括为：顺应比对抗更省力的稳定。本页为科普性结构阐释，不能替代官方测绘、水文资料或工程管理信息。',
        diagramHint: '当各层柔光同时亮起，把它想象成一座被调校了两千年的水文乐器。',
      },
    ],
    todayTitle: '今日索桥',
    todayBody:
      '如今的跨江仍以“可用”为前提：张力校正、桥面更新、墩台巡检常态化。你看到的不是一件静止展品，而是一套持续维护的循环。',
    todayImage: '/images/bridge/todays-bridge.webp',
    todayAlt: '今日安澜索桥跨岷江实景',
    todayCaption: '今日索桥全貌——索面、桥面与墩台随汛期与岁修持续维护。',
    unescoTitle: '世界文化遗产',
    unescoBody:
      '都江堰水利工程与青城山作为活态文化景观，被认可为工程、生态与行旅路径仍在使用的整体系统。',
    waterTitle: '治水全图',
    waterBody:
      '通过分流、溢洪与节流三类动作，把洪峰与泥沙侧向疏导，而不是用高坝正面对抗。',
    waterImage: '/images/water-tech/Dujiangyan Hydraluic System.jpg',
    waterAlt: '都江堰水工系统示意',
    waterTechTitle: '水工技术图集',
    waterTechSubtitle: '都江堰分洪、引水与岁修相关的图示与照片。',
    waterTechGallery: [
      {
        src: '/images/water-tech/Dujiangyan Hydraluic System.jpg',
        alt: '都江堰水工系统示意',
        caption: '都江堰水工系统',
      },
      {
        src: '/images/water-tech/Chengdu Plain Irrigation Network.jpg',
        alt: '成都平原灌溉网络示意',
        caption: '成都平原灌溉网络',
      },
      {
        src: '/images/water-tech/Dry SeasonFlow Division.jpg',
        alt: '枯水期分流示意',
        caption: '枯水期分流',
      },
      {
        src: '/images/water-tech/Flood Season flow reveral.jpg',
        alt: '汛期来流反转示意',
        caption: '汛期来流反转',
      },
      {
        src: '/images/water-tech/Flying Sand Weir (Feishayan).jpg',
        alt: '飞沙堰示意图',
        caption: '飞沙堰',
      },
      {
        src: '/images/water-tech/Flying Sand Weir - Sediment Discharge.jpg',
        alt: '飞沙堰排沙示意',
        caption: '飞沙堰：排沙',
      },
      {
        src: '/images/water-tech/Bottle-Neck Channel (Bapoingkou).jpg',
        alt: '宝瓶口渠道示意',
        caption: '宝瓶口',
      },
      {
        src: '/images/water-tech/Bottle-Neck Channel - Flood Control.jpg',
        alt: '宝瓶口防洪示意',
        caption: '宝瓶口：防洪',
      },
      {
        src: '/images/water-tech/Bamboo Gabion.jpg',
        alt: '竹笼/竹笼护岸示意',
        caption: '竹笼护岸',
      },
      {
        src: '/images/water-tech/Annual Maintenance (Suishu).jpg',
        alt: '岁修维护示意',
        caption: '岁修维护（岁修）',
      },
    ],
    methodologyTitle: '核心方法论',
    methodologyBody:
      '把水工读作建筑：用几何、坡降与维护制度，让河流本身完成多数调节工作。',
    recognitionImage: '/images/unesco/world-heritage-stone.jpg',
    recognitionAlt: '世界遗产石刻',
    dujiangyanGalleryTitle: '都江堰建筑与桥梁',
    dujiangyanGallerySubtitle: '都江堰周边代表性建筑与景点。',
    dujiangyanGallery: [
      { src: '/images/dujiangyan/erwang-temple.webp', alt: '二王庙', caption: '二王庙' },
      { src: '/images/dujiangyan/fulong-temple.jpg', alt: '伏龙观', caption: '伏龙观' },
      { src: '/images/dujiangyan/anlan-bridge.webp', alt: '安澜索桥', caption: '安澜索桥' },
      { src: '/images/dujiangyan/baopingkou.jpg', alt: '宝瓶口', caption: '宝瓶口' },
      { src: '/images/dujiangyan/yuzui.jpg', alt: '鱼嘴', caption: '鱼嘴' },
      { src: '/images/dujiangyan/feishayan.jpg', alt: '飞沙堰', caption: '飞沙堰' },
      { src: '/images/dujiangyan/yulei-pass.jpg', alt: '玉垒关', caption: '玉垒关' },
      { src: '/images/dujiangyan/lidui-park.jpg', alt: '离堆公园', caption: '离堆公园' },
    ],
    mapTitle: '地图',
    mapBody: '用于快速定位都江堰水利系统与周边建筑/景点的示意地图。',
    mapImage: '/images/map/map-update.jpg',
    mapAlt: '都江堰地图',
    footer: '字体自托管 · 不使用谷歌字体与分析 · React、Vite、Framer Motion。',
  },
}
