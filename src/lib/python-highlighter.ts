export interface HighlightToken {
  content: string;
  color?: string;
}

export type HighlightedLine = HighlightToken[];

/**
 * Tema Shiki kustom yang menyatu dengan palet Swiss: latar kode gelap
 * permanen, komentar abu-abu muted, keyword/string/angka memakai aksen,
 * sisanya tinta terang. Permukaan kode selalu gelap di kedua tema.
 * Aturan diurutkan dari scope umum ke khusus agar komentar dan string
 * tidak tertimpa warna tanda baca.
 */
const KATALOG_THEME = {
  name: "katalog-dark",
  type: "dark" as const,
  colors: {
    "editor.background": "#0d0f12",
    "editor.foreground": "#ecece6",
  },
  tokenColors: [
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter", "meta.bracket"],
      settings: { foreground: "#9b9da6" },
    },
    {
      scope: ["keyword.operator", "keyword.operator.logical", "keyword.operator.word", "operator"],
      settings: { foreground: "#ecece6" },
    },
    {
      scope: ["variable", "variable.other", "variable.parameter", "meta.generic-name"],
      settings: { foreground: "#ecece6" },
    },
    {
      scope: [
        "keyword",
        "keyword.control",
        "keyword.control.flow",
        "keyword.control.import",
        "keyword.control.conditional",
        "keyword.control.loop",
        "keyword.other",
        "storage.type",
        "storage.type.function",
        "storage.type.class",
        "storage.modifier",
      ],
      settings: { foreground: "#6fe3ff" },
    },
    {
      scope: ["string", "string.quoted", "string.quoted.single", "string.quoted.double", "string.quoted.multi"],
      settings: { foreground: "#6fe3ff" },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character.escape", "constant.other"],
      settings: { foreground: "#6fe3ff" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"],
      settings: { foreground: "#ecece6" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "support.function.builtin",
        "meta.function-call.generic.python",
      ],
      settings: { foreground: "#ecece6" },
    },
    {
      scope: [
        "comment",
        "punctuation.definition.comment",
        "comment.line.number-sign.python",
        "comment.block",
      ],
      settings: { foreground: "#9b9da6", fontStyle: "italic" },
    },
  ],
};

type HighlighterCore = Awaited<ReturnType<typeof createCore>>;

let corePromise: Promise<HighlighterCore> | null = null;

async function createCore() {
  const [core, pythonLanguage, engine] = await Promise.all([
    import("shiki/core"),
    import("shiki/langs/python.mjs"),
    import("shiki/engine/javascript"),
  ]);

  return core.createHighlighterCore({
    themes: [KATALOG_THEME],
    langs: pythonLanguage.default,
    engine: engine.createJavaScriptRegexEngine(),
  });
}

function getCore(): Promise<HighlighterCore> {
  if (!corePromise) {
    corePromise = createCore().catch((error) => {
      corePromise = null;
      throw error;
    });
  }
  return corePromise;
}

/** Memuat Shiki secara lazy saat Code Viewer pertama kali dibuka. */
export async function highlightPython(code: string): Promise<HighlightedLine[]> {
  const highlighter = await getCore();
  const result = highlighter.codeToTokens(code, {
    lang: "python",
    theme: "katalog-dark",
  });
  return result.tokens.map((line) =>
    line.map((token) => ({
      content: token.content,
      color: token.color,
    })),
  );
}
