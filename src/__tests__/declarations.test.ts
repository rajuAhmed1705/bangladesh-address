import fs from "fs";
import path from "path";
import ts from "typescript";

describe("Published type declarations", () => {
  it("do not import the JSON data files, so they compile without resolveJsonModule", () => {
    const root = path.resolve(__dirname, "../..");
    const config = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
    const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
    const sources = parsed.fileNames.filter((file) => !file.includes("__tests__"));
    const program = ts.createProgram(sources, {
      ...parsed.options,
      declaration: true,
      emitDeclarationOnly: true,
    });

    const declarations: string[] = [];
    const withJsonImport: string[] = [];
    program.emit(undefined, (fileName, text) => {
      declarations.push(fileName);
      if (/\.json["']/.test(text)) {
        withJsonImport.push(path.relative(root, fileName));
      }
    });

    expect(declarations.length).toBeGreaterThan(0);
    expect(withJsonImport).toEqual([]);
  });
});

describe("Published data files", () => {
  it("the build has every JSON data file, also the ones that only a test imports", () => {
    const root = path.resolve(__dirname, "../..");
    const config = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
    const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
    // The compiled tests are not published, so a file must not depend on them
    const sources = parsed.fileNames.filter((file) => !file.includes("__tests__"));
    const program = ts.createProgram(sources, parsed.options);

    const emitted: string[] = [];
    program.emit(undefined, (fileName) => {
      if (fileName.endsWith(".json")) {
        emitted.push(path.relative(root, fileName).split(path.sep).join("/"));
      }
    });

    const expected = fs
      .readdirSync(path.join(root, "src/json"))
      .filter((file) => file.endsWith(".json"))
      .map((file) => `build/json/${file}`);

    expect(expected.length).toBeGreaterThan(0);
    expect(emitted.sort()).toEqual(expected.sort());
  });
});
