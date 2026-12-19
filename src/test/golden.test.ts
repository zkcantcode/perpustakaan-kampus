import { describe, expect, it } from "vitest";
import { runScript } from "../lib/library-engine";

interface GoldenFixture {
  name: string;
  description: string;
  inputs: string[];
  lines: string[];
}

const modules = import.meta.glob<GoldenFixture>("./fixtures/*.json", {
  eager: true,
  import: "default",
});

const fixtures = Object.entries(modules).sort(([a], [b]) => a.localeCompare(b));

describe("golden test: engine TypeScript vs keluaran perpustakaan.py", () => {
  it("memiliki fixture yang dihasilkan scripts/make-fixtures.py", () => {
    expect(fixtures.length).toBeGreaterThanOrEqual(10);
  });

  for (const [file, fixture] of fixtures) {
    it(`${fixture.name} (${file.split("/").pop()})`, () => {
      const run = runScript(fixture.inputs);

      // Setiap baris keluaran print() harus identik dengan program Python.
      expect(run.lines).toEqual(fixture.lines);
      // Semua skrip berakhir dengan 'keluar' sehingga program selesai.
      expect(run.state.stage).toBe("selesai");
    });
  }
});
