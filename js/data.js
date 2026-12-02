/* ==========================================================================
   RAILS Lab — site data
   To add a news item, publication, or project, add one entry to the
   corresponding array below. Newest items first.

   Bilingual fields: write xxx_ko (한국어) and xxx_en (English).
   If you write only one of them, that text is shown in both languages.
   ========================================================================== */

/* ---- News ---------------------------------------------------------------
   tag: Paper | Award | Lab | Recruiting | Service | Project
        (shown as 논문 | 수상 | 연구실 | 모집 | 학회활동 | 과제 in Korean)
   ------------------------------------------------------------------------- */
const NEWS = [
  {
    date: "2026.11",
    tag: "Paper",
    title_ko: "Structural Control and Health Monitoring 논문 게재",
    title_en: "New paper in Structural Control and Health Monitoring",
    body_ko: "고속철도 현장 하중을 받는 테르밋 용접 레일의 피로수명과 임계 결함 크기를 평가한 논문 \"Fatigue-Life Assessment and Critical Defect Size of Thermite-Welded Rails Under High-Speed Field Loads\"가 게재되었습니다.",
    body_en: "\"Fatigue-Life Assessment and Critical Defect Size of Thermite-Welded Rails Under High-Speed Field Loads\" has been published in Structural Control and Health Monitoring (Nov 2026)."
  },
  {
    date: "2026.10",
    tag: "Award",
    title_ko: "한국철도학회 신진과학자상 수상",
    title_en: "Young Scientist Award, Korean Society for Railway",
    body_ko: "지구철 교수가 2026 한국철도학회 정기총회 및 추계학술대회(10월 29일, 제주)에서 신진과학자상을 수상했습니다.",
    body_en: "Prof. Ji received the Young Scientist Award from the Korean Society for Railway at its 2026 Annual Meeting and Autumn Conference (Oct 29, Jeju)."
  },
  {
    date: "2026.08",
    tag: "Paper",
    title_ko: "Developments in the Built Environment 논문 게재",
    title_en: "New paper in Developments in the Built Environment",
    body_ko: "20년간의 유지보수 데이터를 바탕으로 분기기 부품의 위험도 기반 유지보수 최적화 방법을 제시한 논문 \"Risk-Informed Maintenance Optimization of Railway Turnout Components\"가 온라인 게재되었습니다(In press).",
    body_en: "\"Risk-Informed Maintenance Optimization of Railway Turnout Components: A 20-Year Empirical Reliability Framework with Imperfect Maintenance\" is now in press (available online, Aug 2026)."
  },
  {
    date: "2026.08",
    tag: "Lab",
    title_ko: "RAILS Lab 개소",
    title_en: "RAILS Lab launches at KNUT",
    body_ko: "지구철 교수가 국립한국교통대학교 철도인프라공학과 조교수로 부임하며 철도궤도 구조·재료 및 유지관리 연구실(RAILS Lab)을 열었습니다.",
    body_en: "Prof. Koochul Ji joins the Department of Railway Infrastructure Engineering at Korea National University of Transportation as an Assistant Professor, founding the Railway AI & Intelligent Life-cycle Systems (RAILS) Lab."
  },
  {
    date: "2026.08",
    tag: "Recruiting",
    title_ko: "오픈 멤버를 모집합니다!",
    title_en: "We are recruiting founding members!",
    body_ko: "RAILS Lab의 첫 대학원생(석사·박사·석박사통합과정)과 학부연구생을 모집합니다. 자세한 내용은 학생 모집 페이지를 참고하세요.",
    body_en: "RAILS Lab is looking for its first graduate students (M.S. / Ph.D. / combined) and undergraduate research interns. See the Join Us page for details."
  },
  {
    date: "2026",
    tag: "Award",
    title_ko: "한국철도기술연구원 우수논문상 수상",
    title_en: "KRRI Excellence Paper Award",
    body_ko: "지구철 교수가 한국철도기술연구원 우수논문상을 수상했습니다.",
    body_en: "Prof. Ji received the Excellence Paper Award from the Korea Railroad Research Institute."
  },
  {
    date: "2026",
    tag: "Paper",
    title_ko: "Acta Geotechnica · Applied Clay Science 논문 게재",
    title_en: "New papers in Acta Geotechnica and Applied Clay Science",
    body_ko: "지오폴리머로 안정화한 연약 점토, 그리고 준설토를 활용한 반응성 점토에 관한 연구가 게재되었습니다.",
    body_en: "Work on geopolymer-stabilized soft clay and dredged-sediment-derived reactive clay has been published."
  },
  {
    date: "2026",
    tag: "Service",
    title_ko: "한국복합신소재구조학회 이사 및 학회지 편집위원 선임",
    title_en: "Board of Directors & Editorial Board, KOSACS",
    body_ko: "지구철 교수가 한국복합신소재구조학회(KOSACS) 이사 및 학회지 편집위원으로 선임되었습니다.",
    body_en: "Prof. Ji was appointed to the Board of Directors and the Magazine Editorial Board of the Korean Society for Advanced Composite Structures."
  }
];

/* ---- Projects ----------------------------------------------------------- */
const PROJECTS = [
  {
    year: "2026",
    role: "Sub-PI",
    title_ko: "지능형 궤도설계를 위한 TrackGenAI 기술 개발",
    title_en: "TrackGenAI Technology for Intelligent Track Design",
    funder_ko: "한국철도기술연구원",
    funder_en: "Korea Railroad Research Institute (KRRI)",
    amount_ko: "1억 원",
    amount_en: "KRW 100M",
    desc_ko: "생성형 AI, RAG, 멀티에이전트 시스템으로 설계기준에 부합하는 궤도 선형설계를 자동화하고 독립적으로 검증하는 기술 개발.",
    desc_en: "Generative AI, RAG, and multi-agent systems for automated, code-compliant railway track geometry design with independent verification."
  },
  {
    year: "2025",
    role: "PI",
    title_ko: "레일패드 및 침목의 자유형상 최적화 연구",
    title_en: "Free-Form Shape Optimization of Rail Pads and Sleepers",
    funder_ko: "한국철도기술연구원",
    funder_en: "Korea Railroad Research Institute (KRRI)",
    amount_ko: "5천만 원",
    amount_en: "KRW 50M",
    desc_ko: "구조 및 진동 성능 향상을 위한 궤도 부품의 자유형상 설계 최적화.",
    desc_en: "Free-form design shape optimization of railway track components for improved structural and vibration performance."
  },
  {
    year: "2025",
    role: "Sub-PI",
    title_ko: "지능형 궤도설계 TrackGenAI 기술개발 기획연구",
    title_en: "Development Planning of TrackGenAI for Intelligent Track Design",
    funder_ko: "한국철도기술연구원",
    funder_en: "Korea Railroad Research Institute (KRRI)",
    amount_ko: "2천만 원",
    amount_en: "KRW 20M",
    desc_ko: "AI 기반 궤도설계 자동화를 위한 TrackGenAI 연구사업 기획.",
    desc_en: "Planning study for the TrackGenAI research program on AI-driven railway track design automation."
  },
  {
    year: "2024",
    role: "PI",
    title_ko: "하이브리드 탄소재료 기반 철도구조물용 저전력 융빙 콘크리트 개발",
    title_en: "Low-Power De-icing Concrete for Railway Structures Using Hybrid Carbon-Based Materials",
    funder_ko: "한국철도기술연구원",
    funder_en: "Korea Railroad Research Institute (KRRI)",
    amount_ko: "2억 원",
    amount_en: "KRW 200M",
    desc_ko: "하이브리드 탄소계 소재를 활용한 철도 인프라용 전기전도성 저전력 융빙 콘크리트 개발.",
    desc_en: "Development of electrically conductive, low-power de-icing concrete using hybrid carbon-based materials for railway infrastructure."
  }
];

/* ---- Publications -------------------------------------------------------
   category: "ai" | "structural" | "compmech" | "materials"
   status:   "published" | "review" | "prep"
   doi:      optional, e.g. "10.1155/stc/6889216" (shown as a link)
   Titles stay in English in both languages.
   Author name "K. Ji" is automatically highlighted.
   ------------------------------------------------------------------------- */
/* ---- Journal metrics (Clarivate JCR) ------------------------------------
   Source: Journal Citation Reports released June 2026 (2025 JIF).
   For journals in several Web of Science categories, the best-ranked
   category is shown. The key must match a publication's "venue" exactly.
   Shown only for published papers. Update once a year after the June release.
   ------------------------------------------------------------------------- */
const JOURNAL_METRICS = {
  "Developments in the Built Environment":                    { quartile: "Q1", rank: 10,  total: 194, category: "Engineering, Civil",                      impact_factor: "8.7" },
  "Construction and Building Materials":                      { quartile: "Q1", rank: 9,   total: 194, category: "Engineering, Civil",                      impact_factor: "8.9" },
  "Engineering Structures":                                   { quartile: "Q1", rank: 16,  total: 194, category: "Engineering, Civil",                      impact_factor: "7.6" },
  "Case Studies in Construction Materials":                   { quartile: "Q1", rank: 18,  total: 194, category: "Engineering, Civil",                      impact_factor: "6.9" },
  "Structural Control and Health Monitoring":                 { quartile: "Q1", rank: 34,  total: 194, category: "Engineering, Civil",                      impact_factor: "5.0" },
  "Engineering Geology":                                      { quartile: "Q1", rank: 3,   total: 68,  category: "Engineering, Geological",                 impact_factor: "10.3" },
  "Acta Geotechnica":                                         { quartile: "Q1", rank: 10,  total: 68,  category: "Engineering, Geological",                 impact_factor: "6.5" },
  "Computers and Geotechnics":                                { quartile: "Q1", rank: 19,  total: 261, category: "Geosciences, Multidisciplinary",          impact_factor: "7.1" },
  "Applied Clay Science":                                     { quartile: "Q1", rank: 2,   total: 30,  category: "Mineralogy",                              impact_factor: "5.2" },
  "International Journal of Concrete Structures and Materials": { quartile: "Q1", rank: 20, total: 104, category: "Construction & Building Technology",    impact_factor: "4.6" },
  "Polymers":                                                 { quartile: "Q1", rank: 18,  total: 96,  category: "Polymer Science",                         impact_factor: "5.8" },
  "Materials":                                                { quartile: "Q2", rank: 25,  total: 97,  category: "Metallurgy & Metallurgical Engineering",  impact_factor: "3.7" },
  "Sustainability":                                           { quartile: "Q2", rank: 70,  total: 202, category: "Environmental Studies",                   impact_factor: "4.1" },
  "Journal of Civil Engineering and Management":              { quartile: "Q2", rank: 75,  total: 194, category: "Engineering, Civil",                      impact_factor: "3.0" },
  "International Journal for Multiscale Computational Engineering": { quartile: "Q3", rank: 114, total: 179, category: "Engineering, Multidisciplinary", impact_factor: "1.1" }
};

const PUB_CATEGORIES = {
  ai: "AI · Machine Learning · Smart Infrastructure",
  structural: "Structural Engineering · Fatigue & Fracture",
  compmech: "Computational Mechanics",
  materials: "Construction Materials & Geotechnics"
};

const PUBLICATIONS = [
  /* ---- Under review / in preparation (newest first) ---- */
  {
    category: "structural", status: "review", year: 2026,
    authors: "K. Ji, Y. Bae, N.-H. Yi, K.-J. Shin, E. Ahn",
    title: "Evaluation of Chloride-Induced Degradation in Low Vibration Track Sleepers: From Non-Destructive Testing to Structural Validation",
    venue: "Nondestructive Testing and Evaluation"
  },
  {
    category: "ai", status: "prep", year: 2026,
    authors: "K. Ji",
    title: "From Binary Certification to Continuous Risk Ranking in Railway Commissioning: A Dual-Index Framework under Domain Shift",
    venue: "Engineering Structures"
  },
  {
    category: "ai", status: "prep", year: 2026,
    authors: "K. Ji, H.-Y. Jung, O. Kwon",
    title: "Data-Driven Inverse Design of Broadband Rainbow Metaconcrete for Railway Track Vibration Attenuation Using TPMS Lattice Structures",
    venue: "Developments in the Built Environment"
  },
  {
    category: "structural", status: "review", year: 2026,
    authors: "K. Ji, O. Kwon",
    title: "Dynamic Performance of Degraded Railway Tracks: Zone-Specific Johnson-Cook Characterization and High-Speed Structural Analysis",
    venue: "Engineering Structures"
  },
  {
    category: "ai", status: "review", year: 2026,
    authors: "K. Ji, H.-Y. Jung",
    title: "From Unstructured Railway Design Codes to Verifiable Calculations: A Neuro-Symbolic Pipeline with Independent Verification for Automated Railway Track Design",
    venue: "Automation in Construction"
  },
  /* ---- Published ---- */
  {
    category: "structural", status: "published", year: 2026,
    authors: "K. Ji, J. Choe",
    title: "Fatigue-Life Assessment and Critical Defect Size of Thermite-Welded Rails Under High-Speed Field Loads",
    venue: "Structural Control and Health Monitoring",
    doi: "10.1155/stc/6889216"
  },
  {
    category: "ai", status: "published", year: 2026,
    authors: "K. Ji, G.-H. Wang, O. Kwon, J.-S. Jeon",
    title: "Risk-Informed Maintenance Optimization of Railway Turnout Components: A 20-Year Empirical Reliability Framework with Imperfect Maintenance",
    venue: "Developments in the Built Environment"
  },
  {
    category: "materials", status: "published", year: 2026,
    authors: "B. Yoon, Y. Seo, K. Ji, H. Choo",
    title: "Gel Ice Packs as a Sustainable Additive for Geopolymer-Stabilized Soft Clay",
    venue: "Acta Geotechnica"
  },
  {
    category: "materials", status: "published", year: 2026,
    authors: "S. Han, S. Wi, K. Ji, K.-H. Yang, F. Rajabipour, K.-H. Khayat, J. Yoon",
    title: "Transforming Dredged Sediment into Reactive Clay: Critical Review of Calcination, Reactivity, and Sustainable Valorization as Supplementary Cementitious Material",
    venue: "Applied Clay Science"
  },
  {
    category: "ai", status: "published", year: 2025,
    authors: "K. Ji, G. Wang, I. Choi, J. Jeon",
    title: "Machine Learning Based Life Prediction of Rail Tracks Using Environmental and Operational Factors",
    venue: "Developments in the Built Environment"
  },
  {
    category: "ai", status: "published", year: 2025,
    authors: "K. Ji, J. Won, I. Choi",
    title: "Reliability Analysis-Based Life Cycle Assessment for Metro-Rails with Long-Term Maintenance Data",
    venue: "Developments in the Built Environment"
  },
  {
    category: "materials", status: "published", year: 2025,
    authors: "A. Oumer, K. Ji, E. Ahn, S. Gwon",
    title: "Efficient Heat Curing of Alkali-Activated Binder Using Self-Heating Cement Composites",
    venue: "Case Studies in Construction Materials"
  },
  {
    category: "materials", status: "published", year: 2025,
    authors: "K. Ji, M. Kim, S. Ju, J. Yoon",
    title: "Thermal and Rheological Framework for PCM-Infused Paint Coatings on High-Speed Rail Profiles",
    venue: "Case Studies in Construction Materials"
  },
  {
    category: "materials", status: "published", year: 2025,
    authors: "K. Ji, S. Wi, H. Jun, J.-I. Suh, H. Song, J. Yoon",
    title: "Development of Thermally Enhanced Cementitious Materials with Microencapsulated PCM for Railway Infrastructure",
    venue: "International Journal of Concrete Structures and Materials",
    doi: "10.1186/s40069-025-00861-6"
  },
  {
    category: "structural", status: "published", year: 2024,
    authors: "H. Lee, Y. Choi, Y. Bae, K. Ji",
    title: "Fatigue Life Assessment of Thermite Welded Rails Based on Laboratory Tests and Field Measurement Data",
    venue: "Case Studies in Construction Materials"
  },
  {
    category: "structural", status: "published", year: 2024,
    authors: "K. Kwon, H. Choi, K. Ji, J. Kong",
    title: "Fragility Analysis of Industrial Building Standing Seam Metal Roofs under Installation Defects",
    venue: "Journal of Civil Engineering and Management"
  },
  {
    category: "compmech", status: "published", year: 2024,
    authors: "K. Ji, J. Won",
    title: "Shear Strength of Silica-NASH Geopolymer Composite Using Molecular Dynamic Simulation",
    venue: "International Journal for Multiscale Computational Engineering"
  },
  {
    category: "materials", status: "published", year: 2023,
    authors: "H. Ko, H. Choo, K. Ji",
    title: "Effect of Temperature on Electrical Conductivity of Soils",
    venue: "Engineering Geology"
  },
  {
    category: "structural", status: "published", year: 2022,
    authors: "K. Ji, H. Choi, K. Kwon, J. Kong",
    title: "Numerical and Experimental Studies of Mechanical Performance and Structural Enhancement of Industrial Building Standing Seam Metal Roofs",
    venue: "Materials"
  },
  {
    category: "compmech", status: "published", year: 2022,
    authors: "K. Ji, L. Stewart, C. Arson",
    title: "Molecular Dynamics Analysis of Silica/PMMA Interface Shear Behavior",
    venue: "Polymers"
  },
  {
    category: "structural", status: "published", year: 2021,
    authors: "K. Ji, N. Gao, P. Wang, L. Stewart, C. Arson",
    title: "Finite Element Model of Concrete Repaired by High Molecular Weight Methacrylate (HMWM)",
    venue: "Engineering Structures"
  },
  {
    category: "structural", status: "published", year: 2021,
    authors: "H. Choi, K. Ji, K. Kwon, J. Kong",
    title: "Sustainability of Industrial Building Standing Seam Metal Roofs under Wind Uplift Load",
    venue: "Sustainability"
  },
  {
    category: "compmech", status: "published", year: 2020,
    authors: "K. Ji, C. Arson",
    title: "Tensile Strength of Calcite/HMWM and Silica/HMWM Interfaces: A Molecular Dynamics Analysis",
    venue: "Construction and Building Materials"
  },
  {
    category: "compmech", status: "published", year: 2020,
    authors: "P. Wang, N. Gao, K. Ji, L. Stewart, C. Arson",
    title: "DEM Analysis on the Role of Aggregates on Concrete Strength",
    venue: "Computers and Geotechnics"
  }
];
