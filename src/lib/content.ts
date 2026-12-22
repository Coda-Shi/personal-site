export type TrackId = "scholarly" | "professional" | "creative";

export type Entry = {
  /**
   * Stable key for translation lookup. Deliberately not derived from org and
   * period: those are themselves translated, and a key that moves when the copy
   * moves fails by silently dropping back to English — the one failure mode a
   * CV cannot afford, because it looks like an oversight rather than a bug.
   */
  id: string;
  org: string;
  unit?: string;
  role: string;
  location: string;
  period: string;
  detail: string[];
  /**
   * Several posts held at one place, each with its own dates and record. The
   * place is named once and the masthead carries the span and a summary of
   * the roles; the posts open underneath it. `detail` stays empty when this
   * is set — the record belongs to the posts.
   */
  posts?: Post[];
  /**
   * Kept in full but not shown by default: folded, with the others like it,
   * under one "Additional experience" line at the end of its section. Opened,
   * it behaves exactly as the entries above it do. Nothing is cut — this only
   * says what a reader sees first. The owner's ordering, 2026-10-22 (D50).
   */
  secondary?: true;
};

export type Post = {
  title: string;
  unit?: string;
  /** Only where the posts were held in different places. */
  location?: string;
  period: string;
  detail: string[];
};

/**
 * The flatter shape used by education and advocacy: one paragraph rather than
 * a list of bullets. Same `id` contract as Entry — see the note there.
 */
export type CvRecord = {
  id: string;
  org: string;
  role: string;
  location: string;
  period: string;
  detail: string;
  /**
   * Something done under this record rather than beside it — Harvard's
   * cross-registration, taken during the Brown degree. Shown inside the
   * record, not as an institution of its own.
   */
  attached?: Attached[];
  /** As on Entry: folded under "Additional experience" at the section's end. */
  secondary?: true;
};

export type Attached = { org: string; role: string; location: string; period: string; detail: string };

export type Track = {
  id: TrackId;
  title: string;
  /** Character form. For `mark: "coda"` this is a fallback only — see below. */
  glyph: string;
  glyphName: string;
  /**
   * Anything other than "char" is drawn as SVG rather than set as type.
   *
   * Cormorant Garamond contains no logic or mathematical notation at all —
   * measured by advance width, ⊨ ∀ ◇ ∴ Λ χ every one of them falls through to
   * the generic serif, so they render as Times New Roman on Windows and as
   * something else on macOS, and may be missing outright elsewhere. U+1D10C,
   * the coda sign, is absent from essentially every text font.
   *
   * § is the exception and stays as a character: it is a genuine typographic
   * mark, Cormorant has a beautiful one, and it should be set, not traced.
   */
  mark: "char" | "coda" | "turnstile";
  /**
   * One line per sentence, one or two of them. The owner asked for the break
   * to hold on every screen (分行), so it is structure rather than
   * punctuation — a single string would break wherever the measure happened
   * to run out, which on a phone was mid-sentence and on a laptop was
   * nowhere. Professional is down to one: its second sentence, about what
   * the work was in service of, came out as trying too hard.
   *
   * Joined with a space for the page description, where a line break has no
   * meaning and a search result wants one sentence after another.
   */
  lede: readonly [string, ...string[]];
  entries: Entry[];
};

export const NAME = 'Yixuan "Coda" Shi';

/** The three faces, named. Sits between the name and the sentence below it. */
/**
 * The questions the Scholarly track is actually organised around. Each carries
 * a second line, because a bare list of topics says what he reads and not what
 * he thinks — the angle is the content.
 */
export type Question = { id: string; lead: string; note: string };

export const QUESTIONS: Question[] = [
  {
    id: "measurement",
    lead: "Whether psychological constructs can be measured precisely, and whether the measurement holds across cultures.",
    note: "Invariance across sex, age and culture is the precondition for comparing a construct at all — and most cross-cultural versions of screening instruments have yet to be tested on a sample large enough to settle it.",
  },
  {
    id: "death-suffering",
    lead: "How the suffering that death, loss and trauma bring changes a person.",
    note: "How the awareness of death, and psychic suffering in its many forms, are given a place in different cultures; and how the part of a person that is changed in turn shapes how they feel, interpret and integrate these experiences.",
  },
  {
    id: "selfhood",
    lead: "Which part of a coherent identity is a need, and which a norm.",
    note: "By what mechanisms a person comes to feel one consistent identity across time and across situations; and whether meaning sustains that continuity, or follows from it.",
  },
  {
    id: "intervention",
    lead: "How mindfulness-based, psychodynamic and existential interventions actually work.",
    note: "How their efficacy can be established, and the conditions under which each holds; and how, through practice, to relieve another person’s suffering and their fear of death.",
  },
];



// "Researcher", not "scholar": what he does now, without claiming a standing
// he has not yet had time to earn. The owner's change, 2026-10-22.
export const ROLES = "Psychology researcher · Game producer · Organizational leader";

/**
 * Five nouns and no adjectives. The owner cut it back from a sentence that
 * listed every practice by name, on the principle that the site was trying
 * too hard — 减少用力感. Also the CV's opening line and the link-preview
 * description, so it has to stand on its own in all three.
 */
export const PROFILE = "Research, games, music, writing, and organizational work.";

/**
 * Shown top-right on the home screen. Both are published at the owner's
 * explicit instruction — the studio address and his personal one.
 *
 * A published address cannot be unpublished: scrapers keep it. This is his
 * decision, not a default. A forwarding address on the domain itself (the
 * Porkbun MX records were kept for exactly this, see D20) would still be the
 * better long-term answer for the personal one.
 */
/**
 * Performances. Four, all as lead vocals — a music history is not shaped like
 * a job, so it does not go through Entry: no location, no bullet list, and the
 * band matters more than the venue.
 *
 * 解忧杂货店 keeps its Chinese name in the English copy. It has no English one,
 * and CLAUDE.md §8 is explicit that translating a CV is not licence to invent
 * institution names — the same rule that keeps Everglory and Crisis Text Line
 * in Latin on the Chinese side.
 */
export type Performance = {
  id: string;
  /** Absent where the owner did not give one. */
  date?: string;
  event: string;
  hosts: string;
  role: string;
};

export const MUSIC: Performance[] = [
  {
    id: "summer-2022",
    date: "2022.07",
    event: "Summer Music Festival",
    hosts: "UCI Hot Sound Club × 解忧杂货店",
    role: "Lead vocals, Oneirism",
  },
  {
    id: "rechao-2023",
    date: "2023.01",
    event: "Rechao Music Festival",
    hosts: "UCI Hot Sound Club × LSUCI",
    role: "Lead vocals, Oneirism",
  },
  {
    id: "valentine-2023",
    date: "2023.02",
    event: "Valentine's Music Season",
    hosts: "UCI Hot Sound Club × CSU",
    role: "Lead vocals, Oneirism",
  },
  {
    id: "spring-gala",
    date: "2025.04",
    event: "Spring Festival Gala",
    hosts: "Princeton, Rutgers and Stevens CSSA",
    role: "Guest lead vocals, Hyperkinetic",
  },
];

/** Covers live here. */
export const BILIBILI = "https://space.bilibili.com/614759";

/** One cover, embedded on the Creative page. Just the id — see VideoEmbed. */
export const COVER = {
  bvid: "BV1by4y1N7uW",
  title: "LANDMVRKS — Lost in a Wave (short cover)",
};

/** The studio's own site, linked as a card from Selected work. */
export const STUDIO_URL = "https://elegists.studio";

/**
 * DEAR SUSPECT at the 2026 indiePlay China Independent Game Awards: a
 * finalist in Best AI Games (announced 2026-09-30), and its winner at the
 * ceremony on 2026-11-22 on the closing stage of WePlay Expo 2026, Shanghai.
 * `status` is the one word that changed.
 *
 * The category is written as the official laurel writes it (最佳AI游戏作品 /
 * BEST AI GAMES); the news copy shortens it to 最佳AI作品, the graphic does
 * not, and the graphic is the organisers' own wording.
 */
export const INDIEPLAY = {
  edition: "2026 indiePlay",
  category: { zh: "最佳AI游戏作品", en: "BEST AI GAMES" },
  // Was 入围 / FINALIST until the ceremony on 2026-11-22.
  status: { zh: "获奖", en: "WINNER" },
  won: true,
} as const;

/**
 * DEAR SUSPECT at the Tencent Game Awards 2026 (2026腾讯游戏创作大赛 /
 * TENCENT GAME AWARDS 2026, the banner on gameinstitute.qq.com/awards2026):
 * a finalist, then at the ceremony on 2026-11-27 the winner of two awards,
 * 最佳AI原生游戏奖 / Best AI-Native Game and 最佳智能NPC设计奖 / Best
 * Intelligent NPC Design ("Intelligent" is the owner's word, kept). Same words
 * as the studio site's AWARDS[] (data/press.ts in its repo) and the studio's
 * laurel files.
 *
 * The track: the owner had it out of every public line on 2026-11-27 and let
 * it back on 2026-11-29, so the CV line can say how scarce the wins are (360
 * entries in the AI Games track; Best Intelligent NPC Design has two places).
 * The laurels still leave it off: they stay the minimal bone mark (D52, D53).
 * Link to /awards2026, not the track's own page.
 *
 * Not the GWB Game Awards on gameinstitute.tencent.com, where the Chinese
 * site's 英 link goes: that is the institute's international competition, with
 * its own timetable.
 *
 * Each award is indiePlay's shape — edition, category in Chinese large, in
 * English below, status — so one drawing serves all three (laurel.tsx). The
 * Chinese category drops the trailing 奖, as indiePlay's 最佳AI游戏作品 does and
 * as the studio's laurel files do.
 */
export const TENCENT = [
  {
    id: "tencent-ainative",
    edition: "TENCENT GAME AWARDS 2026",
    category: { zh: "最佳AI原生游戏", en: "BEST AI-NATIVE GAME" },
    status: { zh: "获奖", en: "WINNER" },
    won: true,
  },
  {
    id: "tencent-npc",
    edition: "TENCENT GAME AWARDS 2026",
    category: { zh: "最佳智能NPC设计", en: "BEST INTELLIGENT NPC DESIGN" },
    status: { zh: "获奖", en: "WINNER" },
    won: true,
  },
] as const;

/**
 * Outlets that published the finalist list with the game on it, each checked
 * by hand for 亲爱的嫌疑人 under the AI category before it went in. The mark
 * links to that article, so the row is something a reader can check rather
 * than a row of logos.
 *
 * Sized to equal *area*, not equal height — a long wordmark (Tencent) at the
 * height of a stacked one (Sohu) would be twice its weight. The numbers are
 * the bone PNGs' aspect ratios from scripts/press-marks.py, solved for about
 * 1,500 square pixels each; regenerate them together.
 *
 * 搜狐, 腾讯新闻 and 网易 carried the list through accounts on their
 * platforms; indienova and 游研社 published it as their own news.
 */
export const PRESS = [
  {
    id: "indienova",
    name: { en: "indienova", zh: "indienova" },
    url: "https://indienova.com/indie-game-news/2026-indieplay-nominees/",
    w: 82,
    h: 18,
  },
  {
    id: "yystv",
    name: { en: "YYSTV", zh: "游研社" },
    url: "https://www.yystv.cn/p/14458",
    w: 65,
    h: 23,
  },
  {
    id: "tencent",
    name: { en: "Tencent News", zh: "腾讯新闻" },
    url: "https://news.qq.com/rain/a/20260930A072EB00",
    w: 105,
    h: 14,
  },
  {
    id: "sohu",
    name: { en: "Sohu", zh: "搜狐" },
    url: "https://www.sohu.com/a/1082751120_122598898",
    w: 54,
    h: 28,
  },
  {
    id: "netease",
    name: { en: "NetEase", zh: "网易" },
    url: "https://www.163.com/dy/article/L84A2T87053578KG.html",
    w: 90,
    h: 17,
  },
] as const;

/**
 * The two profiles the footer links out to, as icons.
 *
 * Both marks are drawn in the site's own line idiom rather than lifting either
 * company's brand artwork — the same reasoning as the track marks in D9 and the
 * Bilibili mark on Creative, and it keeps somebody else's trademark off the
 * page. GitHub gets a branch, which is the generic version-control glyph, not
 * the Octocat; Instagram gets the generic camera pictogram.
 *
 * The Instagram share link arrives with igsh and utm_source tracking
 * parameters. They are stripped: this is a link to a profile, not a campaign.
 */
export const INSTAGRAM = "https://www.instagram.com/coda_shi_77721";

export const STUDIO_EMAIL = "elegistsstudio@gmail.com";

/**
 * Lines rather than a string, so that where there is more than one the break
 * is the owner's and holds at every measure. Now there is one: the invitation
 * ("select which part you came to know him by") came out with the rest of
 * what the owner felt was trying too hard, and what is left is only what to
 * do.
 */
export const HINT: readonly [string, ...string[]] = ["Explore by hover and tap on areas."];

// Tailwind cannot see class names assembled at runtime, so every track's classes
// are written out in full here rather than interpolated from the track id.
// `cssVar` is for SVG fills and inline transforms, where a utility class won't do.
export const TRACK_CLASSES: Record<
  TrackId,
  { text: string; bg: string; border: string; cssVar: string }
> = {
  scholarly: {
    text: "text-klein",
    bg: "bg-klein",
    border: "border-klein",
    cssVar: "var(--color-klein)",
  },
  professional: {
    text: "text-gilt",
    bg: "bg-gilt",
    border: "border-gilt",
    cssVar: "var(--color-gilt)",
  },
  creative: {
    text: "text-oxblood",
    bg: "bg-oxblood",
    border: "border-oxblood",
    cssVar: "var(--color-oxblood)",
  },
};

// Where each track sits on the disc. Angles are SVG convention: 0deg points
// right, positive turns clockwise. Scholarly crowns the disc; creative and
// professional take the lower left and lower right.
export const TRACK_ARCS: Record<TrackId, { start: number; end: number; mid: number }> = {
  scholarly: { start: 212, end: 328, mid: 270 },
  creative: { start: 92, end: 208, mid: 150 },
  professional: { start: 332, end: 448, mid: 30 },
};

export const TRACKS: Track[] = [
  {
    id: "scholarly",
    title: "Scholarly",
    // Model-theoretic entailment: M ⊨ φ, "the structure M satisfies φ". Both
    // halves of this track in one mark — a factor model asking whether it
    // satisfies the data, and the formal semantics behind the Tractatus.
    glyph: "⊨",
    glyphName: "double turnstile — models, satisfies",
    mark: "turnstile",
    lede: [
      "Philosophy, public affairs, psychological research and practice.",
      "An intellectual obsession with the psyche, a care for its well-being.",
    ],
    entries: [
      {
        id: "tsinghua",
        org: "Tsinghua University",
        unit: "Department of Psychology and Cognitive Science",
        role: "Research Assistant, Center for Cultural Psychology",
        location: "Beijing",
        period: "Aug 2026 — Present",
        detail: [
          "Supports the Center's daily research operations: project management, document organisation, meeting and academic-event coordination, and external communications.",
          "Contributes to interdisciplinary projects spanning cultural-psychology theory, culturally grounded psychological interventions, depression neuroimaging and multimodal intervention, and applications of artificial intelligence to mental health.",
          "Assists with literature review, study-design documentation, ethics materials, participant recruitment, and collection of questionnaire, behavioural, neuroimaging, physiological, and wearable-device data.",
          "Supports MRI scanning, TMS intervention, behavioural assessment, data quality control, and preliminary analysis after required training; contributes figures and manuscript material under team supervision.",
          "Principal investigator: Prof. Chao-Gan Yan.",
        ],
      },
      {
        // Two concurrent posts in one department, one entry: the university
        // once, each post with its own dates and record. Merged at the
        // owner's request, 2026-10-18.
        id: "smu",
        org: "Southern Methodist University",
        unit: "Department of Psychology",
        role: "Lead Analyst, Research Assistant",
        location: "Dallas, TX",
        period: "Oct 2025 — Present",
        detail: [],
        posts: [
          {
            title: "Independent Research — Lead Analyst",
            period: "Spring 2026 — Present",
            detail: [
              "Leads Phase I on the full analytic sample (N = 10,080) and Phase II on a ~1,500 subsample testing Sex × Age invariance: measurement invariance of the PHQ-9 and GAD-7 in a Shanghai tertiary-hospital psychiatric outpatient sample, addressing a gap where Chinese invariance studies typically sit below N = 1,000.",
              "Built a reproducible R pipeline in tidyverse, psych, lavaan, semTools, and flextable, following Putnick & Bornstein (2016) and Fischer & Karl (2019) reporting standards; Phase II adds ordinal multi-group CFA with the WLSMV estimator and an MNFA extension.",
              "Completed end-to-end data cleaning, sample accounting, Table 1 demographics, and a missingness audit confirming complete PHQ-9/GAD-7 item data; produced pairwise cross-tabulations with Cramér's V and a three-tier data-quality flagging system supporting primary and sensitivity analyses.",
              "Manuscript in preparation with Dr. Quanfa He; targeting an APS / APA / SRP poster and a clinical-methodological journal, Fall 2026.",
            ],
          },
          {
            title: "Research Assistant",
            unit: "Delta Adult Attachment & Personality Development Lab",
            period: "Oct 2025 — Present",
            detail: [
              "Co-piloted two Sonar studies, coded 500 entries for an ongoing friendship research project, and cleaned 1,500 raw questionnaire entries for a longitudinal volitional personality-change study using SPSS syntax.",
            ],
          },
        ],
      },
      {
        id: "watson",
        org: "Providence City Council",
        unit: "Brown University Watson Institute",
        role: "Policy in Action Project Researcher",
        location: "Providence, RI",
        period: "Jan 2025 — May 2025",
        detail: [
          "Conducted comparative inclusionary-zoning research across East Palo Alto, Fairfax County, and further U.S. cases; used HUD and local housing data to produce choropleth and dot-density maps, and contributed to the final difference-in-differences analysis.",
          "Co-authored a policy brief on zoning and sustainable parking policy with actionable recommendations, and presented findings to Providence City Council officials.",
        ],
      },
    ],
  },
  {
    id: "professional",
    title: "Professional",
    glyph: "§",
    glyphName: "section sign",
    mark: "char",
    lede: [
      "Operations, analysis, design of organizational systems.",
      "Long horizons, deliberate choices, careful work.",
    ],
    entries: [
      // One company, two separate stints: a project role in 2022, and the
      // analyst-to-director tenure in 2025–26. One entry with two posts, and
      // the span written as two dates rather than one range — they were not
      // continuous, and a range would say they were. Merged 2026-10-22 (D50).
      {
        id: "everglory",
        org: "Everglory Products Corporation",
        role: "Director of Operations & Compliance, Project Assistant",
        location: "Dallas–Fort Worth, TX",
        period: "2022 · 2025 — 2026",
        detail: [],
        posts: [
          {
            // One continuous tenure, so the analyst post and the directorship
            // read as a promotion rather than as two jobs.
            title: "Management Analyst, then Director of Operations & Compliance",
            location: "Denton, TX",
            period: "Jul 2025 — Apr 2026",
            detail: [
              "Held full-cycle HR, compliance, facility, and operating authority for a $6M office and paper-plate conversion plant spanning five departments, 30 employees, and two production lines; directed capacity alignment, Kaizen and 6S initiatives, and ERP/EDI data accuracy.",
              "Designed and enforced company policies, order-to-fulfilment workflows, safety and supervisor protocols, SOPs, preventive-maintenance and lockout/tagout procedures, and production reporting and crisis-handling systems.",
              "Acquired and developed one large retail account through tradeshow cold outreach, contributing to a 15% revenue increase during the tenure.",
              "Supported cross-department teams through a $4M factory setup and audit phase, aligning compliance, equipment, HR, and operational documentation for a smooth launch.",
              "Led internal compliance investigations and implemented cross-check controls across vendor and contractor relationships, reducing an estimated $500K exposure.",
            ],
          },
          {
            title: "Project Assistant",
            location: "Irving, TX",
            period: "Jul 2022 — Nov 2022",
            detail: [
              "Supported Dallas-area market entry and factory and office site selection through competitive research in the North American food-grade paper-products industry; the subsidiary later reached $700K in 2023 sales, 8% of group revenue.",
              "Defined profiles and salary bands for seven roles, built LinkedIn and Indeed talent pools, and recruited a Regional General Manager, avoiding approximately $24,000 in headhunter fees.",
            ],
          },
        ],
      },
      {
        id: "nimte",
        org: "Ningbo Institute of Materials Technology & Engineering",
        unit: "Chinese Academy of Sciences",
        role: "Strategic Analyst Intern, Department of Strategic Planning",
        location: "Ningbo",
        period: "Jul 2023 — Sep 2023",
        detail: [
          "Authored a 17-page comparative report on novel polymer materials and international regulation; its section on Japan's bottom-up plastic regulation was incorporated into the institute's annual report.",
          "Processed 3,000+ policy and market data entries in Excel, built a market-data pivot table for Ningbo's new-materials sector, and produced Power BI visualisations supporting two market-research presentations.",
          "Organised a conference with ten CAS researchers and Ningbo industry entrepreneurs, drafted interview protocols, and conducted follow-up interviews that refined a materials-application product project.",
        ],
      },
      {
        id: "china-securities",
        org: "China Securities Co., Ltd.",
        secondary: true,
        role: "Research Intern",
        location: "Remote",
        period: "May 2023 — Jun 2023",
        detail: [
          "Used SQL and public datasets to analyse semiconductor IC manufacturing at market and company level, visualised growth trends in Tableau, and authored a weekly five-page industry report.",
          "Assessed policy and supply-demand drivers behind semiconductor shortages, mapped the global IC raw-material supply chain, and produced two six-page reports and two presentation decks.",
          "Screened niche-sector startups by financing round, lead investor, and business profile, producing four detailed target briefs.",
        ],
      },
    ],
  },
  {
    id: "creative",
    title: "Creative",
    glyph: "𝄌",
    glyphName: "coda — the sign marking a work's final passage",
    mark: "coda",
    lede: [
      "Music collective, game studio, works of art.",
      "Visions too insistent to stay unmade.",
    ],
    entries: [
      {
        id: "elegists",
        org: "ELEGISTS STUDIO",
        role: "Co-Founder & Creative Director",
        location: "Remote",
        period: "May 2026 — Present",
        detail: [
          "Co-founded a remote independent game studio and manages all eight team members across creative and production functions.",
          "Conceived DEAR SUSPECT, an AI-native deduction game, and leads its creative vision, aesthetic direction, narrative and gameplay design, planning, and design-system development.",
          "Wrote approximately 100,000 Chinese characters of game script and owns the project's production, publishing, financing, and business-development workstreams.",
          "DEAR SUSPECT won Best AI Games at the 2026 indiePlay China Independent Game Awards (700+ entries, 5 finalists).",
          "DEAR SUSPECT won Best AI-Native Game and Best Intelligent NPC Design in the AI Games track of the Tencent Game Awards 2026 (360 entries; the latter has only two places).",
          "Invited to the AI game creators' roundtable at the Chuguang AI Game Forum (Tencent Game Awards 2026, Wuhan, 26 November), moderated by Alex Xu.",
          "Invited to judge the BOKE NEW WAVE AI Game Creation Competition (Boke Technology, 2026).",
        ],
      },
      {
        id: "hot-sound",
        org: "Hot Sound Club",
        role: "Vice President & Co-Founder",
        location: "Irvine, CA",
        period: "Mar 2022 — Jul 2023",
        detail: [
          "Co-founded and led a cultural collective of 100 students and artists, developed six student bands and their operating teams, and helped grow it into one of the five largest music-focused student associations on campus within six months, with event attendance exceeding comparable events by 100%.",
          "Orchestrated two large on-campus concerts and one off-campus bar concert, personally managing sponsorship acquisition, event design, promotion, and venue logistics; raised approximately $6,000 and attracted a combined audience of 5,000+.",
          "Negotiated long-term sponsorships with six companies, partnered with two student associations on two events, and generated 5,000 social-media views.",
        ],
      },
    ],
  },
];

export const EDUCATION: CvRecord[] = [
  {
    id: "brown",
    org: "Brown University",
    role: "Master of Public Affairs",
    location: "Providence, RI",
    period: "Jun 2024 — Jun 2025",
    detail: "Econometrics, probability, data analysis and visualisation, public policy, corporate finance, public administration.",
    // Taken during the Brown degree, not beside it, so it sits inside the
    // Brown record (D50).
    attached: [
      {
        org: "Harvard University",
        role: "International Business / Trade / Commerce (non-degree)",
        location: "Cambridge, MA",
        period: "Aug 2024 — Dec 2024",
        detail: "Cross-registration during the Brown MPA.",
      },
    ],
  },
  {
    id: "uci",
    org: "University of California, Irvine",
    role: "Bachelor of Arts in Philosophy",
    location: "Irvine, CA",
    period: "Sep 2020 — Dec 2023",
    detail: "Dean's List for all eight quarters. Philosophy of mind, ethics, symbolic logic, general psychology, advanced statistical methods.",
  },
];

/**
 * The faint layer that fills a sector's beam once it is lit.
 *
 * Copyright rule for this layer: full quotations only from public-domain
 * sources. Kant, Hegel and the Tractatus are clear. Heidegger, Bion, Klein,
 * Winnicott and Anna Freud are all still in copyright, so they appear as terms
 * and titles — neither of which is protectable — never as sentences. Song
 * lyrics are excluded outright; they are the most aggressively enforced text
 * there is, and no amount of faintness makes reproducing them fair use.
 */
/**
 * `han` is Chinese, set upright in Song — never italic, which does not exist
 * for Han script (D17), and never the vendored Fangsong, which would put its
 * 400 KB onto the English home page for eight short phrases. Song is the
 * classical face on the Chinese side (D23), and Google's slicing loads only
 * the glyphs used.
 */
export type SymbolItem = { text: string; face: "mono" | "serif" | "han" };

/**
 * Three tiers, and only three. Font size stops working as an encoding past
 * large/medium/small, so a continuous ramp just reads as noise. Which tier a
 * thing belongs to is an editorial decision about what this sector is arguing,
 * which is why it lives here rather than in the layout code.
 *
 * Nothing may appear twice — not across tiers, and not as both a standalone
 * mark and the sector's own glyph on the ring.
 */
export type SymbolLayer = {
  /** The two or three ideas the sector is actually about. */
  anchors: SymbolItem[];
  /** Named sources and working notation. */
  support: SymbolItem[];
  /** Terms and single marks, read as grain rather than as statements. */
  texture: SymbolItem[];
};

export const SYMBOL_LAYERS: Record<TrackId, SymbolLayer> = {
  scholarly: {
    // Σ = ΛΦΛ′ + Θ says everything observable decomposes into what is shared
    // and what is unique to each thing. Λ_g = Λ asks whether a construct means
    // the same thing across groups — the empirical form of the Tractatus line
    // sitting beside it. The layer is an argument, not a word cloud.
    // The two mottos are anchors because the owner says they are what he
    // actually lives by; the factor equation earns its place as the one thing
    // the research half is built on.
    anchors: [
      { text: "Memento mori", face: "serif" },
      { text: "Amplectere omnia", face: "serif" },
      { text: "Σ = ΛΦΛ′ + Θ", face: "mono" },
    ],
    support: [
      { text: "Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.", face: "serif" },
      { text: "Der bestirnte Himmel über mir, und das moralische Gesetz in mir.", face: "serif" },
      { text: "Das Wahre ist das Ganze.", face: "serif" },
      { text: "Wovon man nicht sprechen kann, darüber muß man schweigen.", face: "serif" },
      { text: "Wo Es war, soll Ich werden.", face: "serif" },
      { text: "Sapere aude", face: "serif" },
      { text: "Sein zum Tode", face: "serif" },
      { text: "Λ_g = Λ", face: "mono" },
      { text: "M ⊨ φ", face: "mono" },
      { text: "∀x(Px → Qx)", face: "mono" },
      // Bayes, in place of the sample size the owner asked to drop.
      // No-break spaces: the wrapper splits on plain spaces, and a formula
      // is one word to it — it may overrun a line, never break across two.
      { text: "P(θ\u00a0|\u00a0x)\u00a0∝\u00a0P(x\u00a0|\u00a0θ)\u00a0P(θ)", face: "mono" },
      { text: "Δχ²(df)", face: "mono" },
      // 书不尽言，言不尽意 answers the Tractatus lines above it from the other
      // side of the world; the rest are the owner's.
      //
      // 知行合一 and 见群龙无首 were anchors and are here at his word — he
      // wanted them the size of 反者道之动, and size is a property of the
      // tier, not of the item. Which is the right reading of them anyway:
      // five Chinese lines at one weight are a body of thought, where two of
      // them shouted over the other three.
      { text: "书不尽言，言不尽意", face: "han" },
      { text: "反者道之动", face: "han" },
      { text: "知行合一", face: "han" },
      { text: "见群龙无首", face: "han" },
      { text: "凡所有相，皆是虚妄", face: "han" },
    ],
    // Trimmed 2026-08-10. Legible type and forty-seven items do not both fit in
    // one 120° wedge — the arithmetic is about 1.5M square units against nearly
    // twice that. What went is what nobody asked for: the duplicate invariance
    // identities (Λ_g = Λ carries that idea in the tier above), a second fit
    // index, and half the bare logic marks. Everything the owner named by hand
    // stays.
    texture: [
      // Ordered by how much it would cost to lose the item, because that is
      // exactly what the order decides. Placement runs down the queue against a
      // board that fills as it goes, so whatever is last is what gets dropped.
      // Everything the owner named by hand is at the front; the bare logic
      // marks and the duplicate fit index are at the back, where nobody will
      // miss one.
      { text: "慎独", face: "han" },
      { text: "paranoid-schizoid position", face: "serif" },
      { text: "β → α", face: "mono" },
      { text: "L · H · K", face: "mono" },
      { text: "transitional object", face: "serif" },
      { text: "identification with the aggressor", face: "serif" },
      { text: "collective unconscious", face: "serif" },
      // Hegel's, and the one word in the field that names a movement rather
      // than a thing: what is cancelled, kept and lifted in the same act.
      { text: "Aufhebung", face: "serif" },
      // The cultural-psychology term in the sector. Without it the field reads
      // as continental philosophy and gives no sign that the work at Tsinghua
      // is quantitative and cross-cultural.
      { text: "tight vs loose cultures", face: "serif" },
      // The Delta Lab's own subject.
      { text: "volitional personality change", face: "serif" },
      { text: "Lichtung", face: "serif" },
      { text: "Nachträglichkeit", face: "serif" },
      { text: "complex PTSD", face: "serif" },
      { text: "dissociation", face: "serif" },
      { text: "window of tolerance", face: "serif" },
      { text: "posttraumatic growth", face: "serif" },
      { text: "disorganised attachment", face: "serif" },
      { text: "HEXACO", face: "mono" },
      { text: "WLSMV", face: "mono" },
      // The bare logic marks are gone as of 2026-08-10. Legible type and a
      // long list do not both fit: the wedge seats about 32 items at sizes
      // worth reading, so the list is 32. Single glyphs carried the least and
      // went first. ⊨ was never here anyway — it is this sector's mark on the
      // ring — and Φ lives in the knot as JΦ.
    ],
  },
  creative: {
    // Deliberately sparse. The two line plates carry this sector until the
    // owner's own poems and script lines arrive. Nothing borrowed goes in, and
    // an empty stretch beats filler.
    anchors: [],
    support: [],
    // Music notation removed: seven small glyphs scattered across a wedge this
    // large read as litter, not as texture. The two line plates hold the
    // sector on their own until real material arrives.
    texture: [],
  },
  professional: {
    // Real citations rather than abstract flowchart shapes. 29 CFR 1910.147 is
    // the federal lockout/tagout standard he actually wrote procedures
    // against, so anyone in the trade recognises it on sight and everyone else
    // reads texture. That is a better trade than invented diagram furniture.
    anchors: [{ text: "29 CFR 1910.147", face: "mono" }],
    support: [
      { text: "ISO 9001", face: "mono" },
      { text: "ISO 45001", face: "mono" },
      { text: "Kaizen", face: "serif" },
      { text: "takt time", face: "serif" },
      { text: "lockout / tagout", face: "serif" },
      // Guiguzi's opening and closing — placed here rather than in Scholarly
      // at the owner's nod: it is a manual of dealing, and sharper among the
      // standards than among the philosophers.
      { text: "捭阖", face: "han" },
    ],
    texture: [
      { text: "6S", face: "mono" },
      { text: "OEE", face: "mono" },
      { text: "P&ID", face: "mono" },
      { text: "ERP / EDI", face: "mono" },
      { text: "SOP", face: "mono" },
      { text: "preventive maintenance", face: "serif" },
      { text: "order to fulfilment", face: "serif" },
      { text: "capacity alignment", face: "serif" },
      { text: "root cause", face: "serif" },
      // No § here — it is this sector's mark on the ring.
    ],
  },
};

export const SKILLS = [
  {
    id: "skills-stats",
    heading: "Statistical & programming",
    items:
      "R (tidyverse, psych, lavaan, semTools, flextable) · Python (NumPy, pandas) · SPSS · SQL · Tableau · Power BI · Quarto / R Markdown · Git",
  },
  {
    id: "skills-methods",
    heading: "Research methods",
    items:
      "Ordinal and multi-group CFA · measurement invariance testing · Cramér's V diagnostics · missingness audits · MNFA · econometrics · reproducible research workflows",
  },
  {
    id: "skills-leadership",
    heading: "Leadership & operations",
    items:
      "Creative direction · narrative and gameplay design · project management · business-process and organisational design · negotiation and conflict resolution · HR and compliance systems",
  },
  {
    id: "skills-languages",
    heading: "Languages",
    items: "Mandarin Chinese (native) · English (bilingual, extensive academic writing)",
  },
];

// Phone numbers from the source CV are deliberately omitted — a personal site is
// a scraping target, and email is sufficient for anyone with a real reason to write.
export const CONTACT_EMAIL = "shiyixuan1116@gmail.com";

/** Both addresses, in the order the home screen lists them. */
export const EMAILS = [STUDIO_EMAIL, CONTACT_EMAIL] as const;

// The centre of the site. Deliberately carries no track colour and no glyph —
// the three public identities are encoded; this one is not.
export const ADVOCACY: CvRecord[] = [
  {
    id: "crisis-text-line",
    org: "Crisis Text Line",
    role: "Certified Volunteer Crisis Counselor",
    location: "Remote",
    period: "Mar 2026 — Present",
    detail:
      "Completed 30+ hours of evidence-based crisis-counselling training and certification in February 2026, and logged 50+ hours of text-based crisis support on academic stress, relational distress, depression, and self-harm risk.",
  },
  {
    id: "xunzheng",
    secondary: true,
    org: "XunZheng Mental Health Clinic",
    role: "Mental Health Hotline Operator",
    location: "Ningbo",
    period: "Jan 2021 — Jun 2021",
    detail:
      "Managed EHR records and front-desk operations for a 12-clinician practice, de-escalated waiting-room conflicts, and received six unsolicited patient commendations; after reflective-listening training, supported crisis-hotline rotations through active listening and de-escalation.",
  },
  {
    id: "adoption-day",
    secondary: true,
    org: "Adoption Day Ningbo",
    role: "Animal Rescuer",
    location: "Ningbo",
    period: "Jan 2024 — May 2024",
    detail:
      "Rescued stray cats, provided weekend feline care and animal first aid, followed up with adopters, and coordinated with charities, independent rescuers, and shelters.",
  },
];
