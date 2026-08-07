/* ==========================================================================
   RAILS Lab — site data
   To add a news item, publication, or project, add one entry to the
   corresponding array below. Newest items first.
   ========================================================================== */

/* ---- News --------------------------------------------------------------- */
const NEWS = [
  {
    date: "Aug 2026",
    tag: "Paper",
    title: "New paper in Developments in the Built Environment",
    body: "\"Risk-Informed Maintenance Optimization of Railway Turnout Components: A 20-Year Empirical Reliability Framework with Imperfect Maintenance\" is now in press (available online, Aug 2026)."
  },
  {
    date: "Aug 2026",
    tag: "Lab",
    title: "RAILS Lab launches at KNUT",
    body: "Prof. Koochul Ji joins the Department of Railway Infrastructure Engineering at Korea National University of Transportation as an Assistant Professor, founding the Railway AI & Intelligent Life-cycle Systems (RAILS) Lab."
  },
  {
    date: "Aug 2026",
    tag: "Recruiting",
    title: "We are recruiting founding members!",
    body: "RAILS Lab is looking for its first graduate students (M.S. / Ph.D. / combined) and undergraduate research interns. See the Join Us page for details."
  },
  {
    date: "2026",
    tag: "Award",
    title: "KRRI Excellence Paper Award",
    body: "Prof. Ji received the Excellence Paper Award from the Korea Railroad Research Institute."
  },
  {
    date: "2026",
    tag: "Paper",
    title: "New papers in Acta Geotechnica and Applied Clay Science",
    body: "Work on geopolymer-stabilized soft clay and dredged-sediment-derived reactive clay has been published."
  },
  {
    date: "2026",
    tag: "Service",
    title: "Board of Directors & Editorial Board, KOSACS",
    body: "Prof. Ji was appointed to the Board of Directors and the Magazine Editorial Board of the Korean Society for Advanced Composite Structures."
  }
];

/* ---- Projects ----------------------------------------------------------- */
const PROJECTS = [
  {
    year: "2026",
    role: "Sub-PI",
    title: "TrackGenAI Technology for Intelligent Track Design",
    funder: "Korea Railroad Research Institute (KRRI)",
    amount: "KRW 100M",
    desc: "Generative AI, RAG, and multi-agent systems for automated, code-compliant railway track geometry design with independent verification."
  },
  {
    year: "2025",
    role: "PI",
    title: "Free-Form Shape Optimization of Rail Pads and Sleepers",
    funder: "Korea Railroad Research Institute (KRRI)",
    amount: "KRW 50M",
    desc: "Free-form design shape optimization of railway track components for improved structural and vibration performance."
  },
  {
    year: "2025",
    role: "Sub-PI",
    title: "Development Planning of TrackGenAI for Intelligent Track Design",
    funder: "Korea Railroad Research Institute (KRRI)",
    amount: "KRW 20M",
    desc: "Planning study for the TrackGenAI research program on AI-driven railway track design automation."
  },
  {
    year: "2024",
    role: "PI",
    title: "Low-Power De-icing Concrete for Railway Structures Using Hybrid Carbon-Based Materials",
    funder: "Korea Railroad Research Institute (KRRI)",
    amount: "KRW 200M",
    desc: "Development of electrically conductive, low-power de-icing concrete using hybrid carbon-based materials for railway infrastructure."
  }
];

/* ---- Publications -------------------------------------------------------
   category: "ai" | "structural" | "compmech" | "materials"
   status:   "published" | "review" | "prep"
   Author name "K. Ji" is automatically highlighted.
   ------------------------------------------------------------------------- */
const PUB_CATEGORIES = {
  ai: "AI · Machine Learning · Smart Infrastructure",
  structural: "Structural Engineering · Fatigue & Fracture",
  compmech: "Computational Mechanics",
  materials: "Construction Materials & Geotechnics"
};

const PUBLICATIONS = [
  /* ---- Under review / in preparation (newest first) ---- */
  {
    category: "ai", status: "review", year: 2026,
    authors: "K. Ji, H.-Y. Jung",
    title: "From Unstructured Railway Design Codes to Verifiable Calculations: A Neuro-Symbolic Pipeline with Independent Verification for Automated Railway Track Design",
    venue: "Automation in Construction"
  },
  {
    category: "ai", status: "review", year: 2026,
    authors: "K. Ji, G.-H. Wang, J.-S. Jeon",
    title: "Probabilistic Life-Cycle Assessment of Railway Turnout Components Incorporating Imperfect Maintenance and Structural Failure Risk",
    venue: "Structural Safety"
  },
  {
    category: "structural", status: "review", year: 2026,
    authors: "K. Ji, J. Choe",
    title: "Fatigue Life Assessment and Critical Defect Size of Thermite-Welded Rails under High-Speed Field Loads",
    venue: "Engineering Failure Analysis"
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
    category: "ai", status: "prep", year: 2026,
    authors: "K. Ji, J. Won",
    title: "Zero-Shot Machine-Learning-Based Cross-Sensor Prediction Framework for Railway Commissioning Assessment",
    venue: "Engineering Structures"
  },
  {
    category: "structural", status: "prep", year: 2026,
    authors: "K. Ji, E. Ahn, Y.-H. Bae",
    title: "Long-Term Chloride-Induced Damage Monitoring and Performance Classification of LVT Track Sleepers",
    venue: "Engineering Structures"
  },
  {
    category: "structural", status: "prep", year: 2026,
    authors: "K. Ji, O. Kwon",
    title: "Dynamic Performance of Degraded Railway Tracks: Zone-Specific Johnson-Cook Characterization and High-Speed Structural Analysis",
    venue: "Engineering Structures"
  },

  /* ---- Published ---- */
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
    authors: "K. Ji, S. Wi, H. Jun, J. Suh, H. Song, J. Yoon",
    title: "Development of Thermal Enhanced Cementitious Materials with Micro-Encapsulated PCM",
    venue: ""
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
