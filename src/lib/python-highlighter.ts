export interface HighlightToken {
  content: string;
  className?: string;
}

export type HighlightedLine = HighlightToken[];

const COLOR_TO_CLASS: Record<string, string> = {
  "#c586c0": "tok-kw",
  "#60cdff": "tok-fn",
  "#ce9178": "tok-str",
  "#b5cea8": "tok-num",
  "#6a9955": "tok-com",
  "#4ec9b0": "tok-type",
  "#9cdcfe": "tok-prop",
  "#94a3b8": "tok-punct",
};

// Scope diurutkan dari umum ke khusus agar komentar & string tidak tertimpa.
const FLUENT_THEME = {
  name: "fluent-python",
  type: "dark" as const,
  colors: {
    "editor.background": "#14161b",
    "editor.foreground": "#e2e8f0",
  },
  tokenColors: [
    {
      scope: ["punctuation", "meta.brace", "meta.delimiter", "meta.bracket"],
      settings: { foreground: "#94a3b8" },
    },
    {
      scope: ["variable", "variable.other", "variable.parameter", "meta.generic-name"],
      settings: { foreground: "#9cdcfe" },
    },
    {
      scope: [
        "keyword",
        "keyword.control",
        "keyword.control.flow",
        "keyword.control.import",
        "keyword.control.conditional",
        "keyword.control.loop",
        "keyword.operator.logical",
        "keyword.operator.word",
        "keyword.other",
        "storage.type",
        "storage.type.function",
        "storage.type.class",
        "storage.modifier",
      ],
      settings: { foreground: "#c586c0" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"],
      settings: { foreground: "#4ec9b0" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "support.function.builtin",
        "meta.function-call.generic.python",
      ],
      settings: { foreground: "#60cdff" },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character.escape", "constant.other"],
      settings: { foreground: "#b5cea8" },
    },
    {
      scope: [
        "string",
        "string.quoted",
        "string.quoted.single",
        "string.quoted.double",
        "string.quoted.multi",
      ],
      settings: { foreground: "#ce9178" },
    },
    {
      scope: [
        "comment",
        "punctuation.definition.comment",
        "comment.line.number-sign.python",
        "comment.block",
      ],
      settings: { foreground: "#6a9955" },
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
    themes: [FLUENT_THEME],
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

export async function highlightPython(code: string): Promise<HighlightedLine[]> {
  const highlighter = await getCore();
  const result = highlighter.codeToTokens(code, {
    lang: "python",
    theme: "fluent-python",
  });
  return result.tokens.map((line) =>
    line.map((token) => {
      const key = token.color?.toLowerCase();
      return {
        content: token.content,
        className: key ? COLOR_TO_CLASS[key] : undefined,
      };
    }),
  );
}
