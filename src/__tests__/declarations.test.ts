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
