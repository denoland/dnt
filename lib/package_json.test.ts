// Copyright 2018-2024 the Deno authors. MIT license.

import { assertEquals } from "@std/assert";
import { getPackageJson, type GetPackageJsonOptions } from "./package_json.ts";

const versions = {
  nodeTypes: "^20.9.0",
  tsLib: "^2.6.2",
};

Deno.test("single entrypoint", () => {
  const props: GetPackageJsonOptions = {
    transformOutput: {
      main: {
        files: [],
        dependencies: [{
          name: "dep",
          version: "^1.0.0",
        }],
        entryPoints: ["mod.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [{
          name: "test-dep",
          version: "0.1.0",
        }, {
          name: "@deno/shim-deno",
          version: "~0.1.0",
        }],
      },
      warnings: [],
      typesDependencies: [],
      binOnlyFiles: [],
    },
    entryPoints: [{
      name: ".",
      path: "./mod.ts",
    }],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: true,
    includeEsModule: true,
    includeScriptModule: true,
    includeDeclarations: true,
    includeTsLib: false,
    shims: {
      deno: "dev",
    },
  };

  assertEquals(getPackageJson(props), {
    name: "package",
    version: "0.1.0",
    main: "./script/mod.js",
    module: "./esm/mod.js",
    types: "./types/mod.d.ts",
    dependencies: {
      dep: "^1.0.0",
    },
    devDependencies: {
      "@types/node": versions.nodeTypes,
      "test-dep": "0.1.0",
      "@deno/shim-deno": "~0.1.0",
    },
    exports: {
      ".": {
        import: {
          types: "./types/mod.d.ts",
          default: "./esm/mod.js",
        },
        require: {
          types: "./types/mod.d.ts",
          default: "./script/mod.js",
        },
      },
    },
    scripts: {
      test: "node test_runner.cjs",
    },
    _generatedBy: "dnt@dev",
  });

  assertEquals(
    getPackageJson({
      ...props,
      entryPoints: [{ name: ".", path: "./mod.js" }],
      transformOutput: {
        ...props.transformOutput,
        main: { ...props.transformOutput.main, entryPoints: ["mod.js"] },
      },
    }),
    getPackageJson(props),
  );

  assertEquals(
    getPackageJson({
      ...props,
      transformOutput: props.transformOutput,
      testEnabled: false,
    }),
    {
      name: "package",
      version: "0.1.0",
      main: "./script/mod.js",
      module: "./esm/mod.js",
      types: "./types/mod.d.ts",
      dependencies: {
        dep: "^1.0.0",
      },
      devDependencies: {
        "@types/node": versions.nodeTypes,
      },
      scripts: {},
      exports: {
        ".": {
          import: {
            types: "./types/mod.d.ts",
            default: "./esm/mod.js",
          },
          require: {
            types: "./types/mod.d.ts",
            default: "./script/mod.js",
          },
        },
      },
      _generatedBy: "dnt@dev",
    },
  );

  assertEquals(
    getPackageJson({
      ...props,
      testEnabled: false,
      includeScriptModule: false,
    }),
    {
      name: "package",
      version: "0.1.0",
      main: undefined,
      module: "./esm/mod.js",
      types: "./types/mod.d.ts",
      dependencies: {
        dep: "^1.0.0",
      },
      devDependencies: {
        "@types/node": versions.nodeTypes,
      },
      scripts: {},
      exports: {
        ".": {
          import: {
            types: "./types/mod.d.ts",
            default: "./esm/mod.js",
          },
          require: undefined,
          default: {
            types: "./types/mod.d.ts",
            default: "./esm/mod.js",
          },
        },
      },
      _generatedBy: "dnt@dev",
    },
  );

  assertEquals(
    getPackageJson({
      ...props,
      testEnabled: false,
      includeEsModule: false,
    }),
    {
      name: "package",
      version: "0.1.0",
      main: "./script/mod.js",
      module: undefined,
      types: "./types/mod.d.ts",
      dependencies: {
        dep: "^1.0.0",
      },
      devDependencies: {
        "@types/node": versions.nodeTypes,
      },
      scripts: {},
      _generatedBy: "dnt@dev",
    },
  );

  assertEquals(
    getPackageJson({
      ...props,
      testEnabled: false,
      includeScriptModule: false,
      includeDeclarations: false,
    }),
    {
      name: "package",
      version: "0.1.0",
      main: undefined,
      module: "./esm/mod.js",
      types: undefined,
      dependencies: {
        dep: "^1.0.0",
      },
      devDependencies: {
        "@types/node": versions.nodeTypes,
      },
      scripts: {},
      exports: {
        ".": {
          import: "./esm/mod.js",
          require: undefined,
          default: "./esm/mod.js",
        },
      },
      _generatedBy: "dnt@dev",
    },
  );

  // tslib
  assertEquals(
    getPackageJson({
      ...props,
      testEnabled: false,
      includeScriptModule: false,
      includeDeclarations: false,
      includeTsLib: true,
    }),
    {
      name: "package",
      version: "0.1.0",
      main: undefined,
      module: "./esm/mod.js",
      types: undefined,
      dependencies: {
        tslib: versions.tsLib,
        dep: "^1.0.0",
      },
      devDependencies: {
        "@types/node": versions.nodeTypes,
      },
      scripts: {},
      exports: {
        ".": {
          import: "./esm/mod.js",
          require: undefined,
          default: "./esm/mod.js",
        },
      },
      _generatedBy: "dnt@dev",
    },
  );
});

Deno.test("exports have default last", () => {
  const props: GetPackageJsonOptions = {
    transformOutput: {
      main: {
        files: [],
        dependencies: [],
        entryPoints: ["mod.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [],
      },
      warnings: [],
      typesDependencies: [],
      binOnlyFiles: [],
    },
    entryPoints: [
      {
        name: ".",
        path: "./mod.ts",
      },
    ],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: true,
    includeEsModule: true,
    includeScriptModule: true,
    includeDeclarations: true,
    includeTsLib: false,
    shims: {
      deno: "dev",
    },
  };

  const result: any = getPackageJson(props);
  assertEquals(Object.keys(result.exports), ["."]);
  assertEquals(Object.keys(result.exports["."]), ["import", "require"]);

  // "types" must always be first and "default" last: https://github.com/denoland/dnt/issues/228
  assertEquals(Object.keys(result.exports["."].import), ["types", "default"]);
  assertEquals(Object.keys(result.exports["."].require), ["types", "default"]);
});

Deno.test("multiple entrypoints", () => {
  const props: GetPackageJsonOptions = {
    transformOutput: {
      main: {
        files: [],
        dependencies: [{
          name: "@deno/shim-deno",
          version: "~0.1.0",
        }],
        entryPoints: ["mod.ts", "other.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [],
      },
      warnings: [],
      typesDependencies: [],
      binOnlyFiles: [],
    },
    entryPoints: [{
      name: ".",
      path: "./mod.ts",
    }, {
      name: "./my-other-entrypoint.js",
      path: "./other.ts",
    }],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: false,
    includeEsModule: true,
    includeScriptModule: true,
    includeDeclarations: true,
    includeTsLib: false,
    shims: { deno: true },
  };

  assertEquals(getPackageJson(props), {
    name: "package",
    version: "0.1.0",
    main: "./script/mod.js",
    module: "./esm/mod.js",
    types: "./types/mod.d.ts",
    dependencies: {
      "@deno/shim-deno": "~0.1.0",
    },
    devDependencies: {
      "@types/node": versions.nodeTypes,
    },
    exports: {
      ".": {
        import: {
          types: "./types/mod.d.ts",
          default: "./esm/mod.js",
        },
        require: {
          types: "./types/mod.d.ts",
          default: "./script/mod.js",
        },
      },
      "./my-other-entrypoint.js": {
        import: {
          types: "./types/other.d.ts",
          default: "./esm/other.js",
        },
        require: {
          types: "./types/other.d.ts",
          default: "./script/other.js",
        },
      },
    },
    scripts: {},
    _generatedBy: "dnt@dev",
  });
});

Deno.test("binary entrypoints", () => {
  const props: GetPackageJsonOptions = {
    transformOutput: {
      main: {
        files: [],
        dependencies: [{
          name: "@deno/shim-deno",
          version: "~0.1.0",
        }],
        entryPoints: ["mod.ts", "bin.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [],
      },
      warnings: [],
      typesDependencies: [],
      binOnlyFiles: [],
    },
    entryPoints: [{
      name: ".",
      path: "./mod.ts",
    }, {
      kind: "bin",
      name: "my_bin",
      path: "./bin.ts",
    }],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: false,
    includeEsModule: true,
    includeScriptModule: true,
    includeDeclarations: true,
    includeTsLib: false,
    shims: { deno: true },
  };

  assertEquals(getPackageJson(props), {
    name: "package",
    version: "0.1.0",
    main: "./script/mod.js",
    module: "./esm/mod.js",
    types: "./types/mod.d.ts",
    bin: {
      my_bin: "./esm/bin.js",
    },
    dependencies: {
      "@deno/shim-deno": "~0.1.0",
    },
    devDependencies: {
      "@types/node": versions.nodeTypes,
    },
    exports: {
      ".": {
        import: {
          types: "./types/mod.d.ts",
          default: "./esm/mod.js",
        },
        require: {
          types: "./types/mod.d.ts",
          default: "./script/mod.js",
        },
      },
    },
    scripts: {},
    _generatedBy: "dnt@dev",
  });
});

Deno.test("peer dependencies", () => {
  const props: GetPackageJsonOptions = {
    transformOutput: {
      main: {
        files: [],
        dependencies: [{
          name: "dep",
          version: "^1.0.0",
        }, {
          name: "peerDep",
          version: "^2.0.0",
          peerDependency: true,
        }],
        entryPoints: ["mod.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [{
          name: "test-dep",
          version: "0.1.0",
          // should be ignored
          peerDependency: true,
        }, {
          name: "@deno/shim-deno",
          version: "~0.1.0",
        }],
      },
      warnings: [],
      typesDependencies: [],
      binOnlyFiles: [],
    },
    entryPoints: [{
      name: ".",
      path: "./mod.ts",
    }],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: true,
    includeEsModule: true,
    includeScriptModule: true,
    includeDeclarations: true,
    includeTsLib: false,
    shims: {
      deno: "dev",
    },
  };

  // the stringify ensures that the order looks ok as well
  assertEquals(
    JSON.stringify(getPackageJson(props), null, 2),
    JSON.stringify(
      {
        name: "package",
        version: "0.1.0",
        main: "./script/mod.js",
        module: "./esm/mod.js",
        types: "./types/mod.d.ts",
        exports: {
          ".": {
            import: {
              types: "./types/mod.d.ts",
              default: "./esm/mod.js",
            },
            require: {
              types: "./types/mod.d.ts",
              default: "./script/mod.js",
            },
          },
        },
        scripts: {
          test: "node test_runner.cjs",
        },
        dependencies: {
          dep: "^1.0.0",
        },
        peerDependencies: {
          peerDep: "^2.0.0",
        },
        devDependencies: {
          "@types/node": versions.nodeTypes,
          "test-dep": "0.1.0",
          "@deno/shim-deno": "~0.1.0",
        },
        _generatedBy: "dnt@dev",
      },
      null,
      2,
    ),
  );
});

Deno.test("types dependencies", () => {
  const props: GetPackageJsonOptions = {
    transformOutput: {
      main: {
        files: [],
        dependencies: [{
          name: "svg-path-parser",
          version: "1.1.0",
        }, {
          name: "other",
          version: "^1.0.0",
        }],
        entryPoints: ["mod.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [],
      },
      warnings: [],
      typesDependencies: [{
        name: "@types/svg-path-parser",
        version: "~1.1.6",
      }, {
        // a types package that's already a dependency is not duplicated
        name: "other",
        version: "^1.0.0",
      }],
      binOnlyFiles: [],
    },
    entryPoints: [{
      name: ".",
      path: "./mod.ts",
    }],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: false,
    includeEsModule: true,
    includeScriptModule: true,
    includeDeclarations: true,
    includeTsLib: false,
    shims: {},
  };

  const packageJson = getPackageJson(props);
  assertEquals(packageJson.dependencies, {
    "svg-path-parser": "1.1.0",
    "other": "^1.0.0",
  });
  assertEquals(packageJson.devDependencies, {
    "@types/svg-path-parser": "~1.1.6",
  });
});

Deno.test("binary entrypoint without a name", () => {
  const props = getBinaryProps({ includeEsModule: true, name: undefined });
  // the package name is used as the name of the command
  assertEquals(getPackageJson(props).bin, "./esm/mod.js");
});

Deno.test("binary entrypoint without an esm output", () => {
  const props = getBinaryProps({ includeEsModule: false, name: "cmd" });
  assertEquals(getPackageJson(props).bin, { cmd: "./script/mod.js" });
});

function getBinaryProps(
  options: { includeEsModule: boolean; name: string | undefined },
): GetPackageJsonOptions {
  return {
    transformOutput: {
      main: {
        files: [],
        dependencies: [],
        entryPoints: ["mod.ts"],
      },
      test: {
        entryPoints: [],
        files: [],
        dependencies: [],
      },
      warnings: [],
      typesDependencies: [],
      binOnlyFiles: [],
    },
    entryPoints: [{
      kind: "bin",
      name: options.name,
      path: "./mod.ts",
    }],
    package: {
      name: "package",
      version: "0.1.0",
    },
    testEnabled: false,
    includeEsModule: options.includeEsModule,
    includeScriptModule: true,
    includeDeclarations: false,
    includeTsLib: false,
    shims: {},
  };
}
