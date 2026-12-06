import {
  ActivityEvent,
  FeatureCandidate,
  PackageFileNode,
  Repository,
} from '../types/codeforge';

export const SAMPLE_REPOSITORIES: Repository[] = [
  {
    id: 'click',
    slug: 'pallets/click',
    owner: 'pallets',
    name: 'click',
    language: 'Python',
    description:
      'Python composable command-line interface toolkit built around decorators, context propagation, and nested command groups.',
    status: 'Analyzed',
    defaultSha: '9c8e4d7a2f1b608a3e54d1f9b7c3e20a14d8f5c2',
    branch: 'main',
    filesCount: 84,
    testFramework: 'pytest',
    runtimeVersion: 'Python 3.12',
    keyModules: [
      'src/click/core.py',
      'src/click/decorators.py',
      'src/click/formatting.py',
      'src/click/termui.py',
    ],
    analysisSummary: [
      'Parsed 84 Python modules and mapped 19 public decorator entry points in src/click/decorators.py.',
      'Detected HelpFormatter and Context.make_formatter hooks suitable for structured output serialization.',
      'Indexed 412 existing pytest cases in tests/ covering command invocation via CliRunner.',
    ],
  },
  {
    id: 'zod',
    slug: 'colinhacks/zod',
    owner: 'colinhacks',
    name: 'zod',
    language: 'TypeScript',
    description:
      'TypeScript-first schema declaration and validation library with static type inference and composable parsing pipelines.',
    status: 'Ready',
    defaultSha: '4b71f0e8c9d2a1357f8e6c4b2a9d0e1f3c5a7b9d',
    branch: 'main',
    filesCount: 62,
    testFramework: 'vitest',
    runtimeVersion: 'Node 20 · TS 5.6',
    keyModules: [
      'src/types.ts',
      'src/helpers/parseUtil.ts',
      'src/ZodError.ts',
      'src/locales/en.ts',
    ],
    analysisSummary: [
      'Mapped AST exports across src/types.ts including ZodType._parseAsync and ParseContext.',
      'Identified synchronous vs. asynchronous refinement dispatchers in src/helpers/parseUtil.ts.',
      'Indexed 530+ schema validation test assertions for zero-regression baseline compatibility.',
    ],
  },
  {
    id: 'jsoncpp',
    slug: 'open-source-parsers/jsoncpp',
    owner: 'open-source-parsers',
    name: 'jsoncpp',
    language: 'C++',
    description:
      'C++ library for parsing, manipulating, and serializing JSON documents with configurable reader/writer builders.',
    status: 'Indexed',
    defaultSha: '7f32a19d8e4c5b6a0f1e2d3c4b5a69788796a5b4',
    branch: 'master',
    filesCount: 49,
    testFramework: 'ctest / jsoncpp_test',
    runtimeVersion: 'C++17 · CMake 3.24',
    keyModules: [
      'include/json/reader.h',
      'src/lib_json/json_reader.cpp',
      'src/lib_json/json_value.cpp',
      'src/test_lib_json/main.cpp',
    ],
    analysisSummary: [
      'Analyzed CharReaderBuilder settings registry in src/lib_json/json_reader.cpp.',
      'Located recursive OurReader::readValue stack guard points for depth-limit enforcement.',
      'Mapped existing CMake and CTest unit targets for automated baseline regression checks.',
    ],
  },
];

export const SAMPLE_FEATURE_CANDIDATES: FeatureCandidate[] = [
  {
    id: 'click-output-formatting',
    repoId: 'click',
    title: 'Add Configurable Command Output Formatting',
    description:
      'Introduce an extensible output-formatting option to support structured command output across Click commands and groups.',
    complexity: 'Moderate',
    estimatedEffort: '45–60 min agent horizon',
    implementationScope: [
      'Add an output_format attribute and formatter registry hook to click.core.Context.',
      'Introduce a configurable @click.output_format_option() decorator in click.decorators.',
      'Provide built-in plain, json, and table serializers via click.formatting.OutputFormatter.',
      'Ensure CliRunner captures structured stdout cleanly without breaking existing click.echo calls.',
    ],
    expectedBehavior: [
      'Commands decorated with @click.output_format_option() accept --format with choices ("plain", "json", "table"), defaulting to "plain".',
      'Calling ctx.emit(data) dispatches to the active OutputFormatter registered for the selected format.',
      'Custom formatters can be registered through Context.register_output_formatter(name, callable).',
      'Unrecognized format names raise click.BadParameter with a clear list of available formats.',
    ],
    acceptanceCriteria: [
      'Default behavior for existing commands without the option remains 100% unchanged.',
      '--format json outputs valid UTF-8 JSON with deterministic key ordering when sort_keys is enabled.',
      '--format table aligns column headers and rows cleanly for lists of dictionaries.',
      'Custom formatters registered on a parent Group Context are inherited by nested subcommands.',
    ],
    suggestedTestScenarios: [
      'Invoke command with --format json and validate json.loads(result.output) matches payload.',
      'Verify parent Group propagates custom formatter registration to child Command contexts.',
      'Confirm invalid --format xml exits with code 2 and standard Click usage error message.',
      'Run existing formatting and context inheritance regression suite without modification.',
    ],
    targetFiles: [
      'src/click/core.py',
      'src/click/decorators.py',
      'src/click/formatting.py',
      'src/click/__init__.py',
    ],
  },
  {
    id: 'click-env-prefix-group',
    repoId: 'click',
    title: 'Support Hierarchical Environment Variable Prefix Inheritance',
    description:
      'Allow Click Group commands to propagate an envvar_prefix setting down nested subcommand option lookups.',
    complexity: 'Moderate',
    estimatedEffort: '40–55 min agent horizon',
    implementationScope: [
      'Extend Context with an optional auto_envvar_prefix chain resolution helper.',
      'Update Option.resolve_envvar_value to combine parent group prefixes with subcommand names.',
      'Respect explicit envvar overrides declared directly on leaf options.',
    ],
    expectedBehavior: [
      'Setting auto_envvar_prefix="APP" on a root Group resolves subcommand "db" option "--host" from APP_DB_HOST.',
      'Explicitly passed CLI flags always take precedence over inherited environment variables.',
    ],
    acceptanceCriteria: [
      'Nested groups compose prefixes with underscore separation in uppercase.',
      'Explicit option envvar="..." arguments bypass automatic prefix synthesis.',
      'No regressions in existing auto_envvar_prefix test cases.',
    ],
    suggestedTestScenarios: [
      'Invoke 3-level nested group with APP_CLUSTER_REGION set in CliRunner env.',
      'Verify CLI argument overrides inherited environment variable.',
      'Verify explicit envvar="CUSTOM_TOKEN" ignores parent group prefix.',
    ],
    targetFiles: ['src/click/core.py', 'src/click/decorators.py'],
  },
  {
    id: 'zod-async-concurrency',
    repoId: 'zod',
    title: 'Add Bounded Concurrency Mode to Async Refinements',
    description:
      'Introduce an optional concurrency limit in ParseParams for parseAsync and safeParseAsync across arrays and object fields.',
    complexity: 'High',
    estimatedEffort: '60–75 min agent horizon',
    implementationScope: [
      'Extend ParseParams in src/helpers/parseUtil.ts with an optional concurrency?: number field.',
      'Implement a deterministic semaphore scheduler inside ParseContext for async child validations.',
      'Preserve exact issue ordering regardless of asynchronous resolution order.',
    ],
    expectedBehavior: [
      'schema.parseAsync(data, { concurrency: 2 }) executes at most 2 concurrent async refinements at a time.',
      'Error paths and ZodIssue array ordering match unbounded parseAsync output identically.',
    ],
    acceptanceCriteria: [
      'Invalid concurrency values (<= 0 or non-integer) throw a descriptive RangeError.',
      'Zero change in behavior when concurrency is omitted.',
      'Concurrency cap is respected across nested z.array and z.object schemas.',
    ],
    suggestedTestScenarios: [
      'Track peak in-flight async refinement counter on a 10-element array with concurrency: 3.',
      'Compare ZodError.issues ordering between sequential and concurrent async refinements.',
      'Verify RangeError on concurrency: 0 or concurrency: -1.',
    ],
    targetFiles: ['src/helpers/parseUtil.ts', 'src/types.ts'],
  },
  {
    id: 'zod-issue-path-map',
    repoId: 'zod',
    title: 'Expose Structured Path-Indexed Error Map Adapter',
    description:
      'Provide a deterministic path-indexed diagnostic formatter on ZodError alongside existing flatten() and format() helpers.',
    complexity: 'Moderate',
    estimatedEffort: '35–50 min agent horizon',
    implementationScope: [
      'Add ZodError.toPathMap(options?) method in src/ZodError.ts.',
      'Support dot-and-bracket path serialization with configurable separator.',
    ],
    expectedBehavior: [
      'Converts nested issue paths like ["users", 0, "email"] into "users[0].email" keys.',
      'Aggregates multiple issues on the same path in declaration order.',
    ],
    acceptanceCriteria: [
      'Handles root-level issues under a configurable rootKey (default "_root").',
      'Preserves full TypeScript return signature with strict mode enabled.',
    ],
    suggestedTestScenarios: [
      'Format nested array-of-objects validation failure into dot-bracket map.',
      'Confirm multiple errors on one field preserve array order.',
    ],
    targetFiles: ['src/ZodError.ts', 'src/index.ts'],
  },
  {
    id: 'jsoncpp-nesting-depth',
    repoId: 'jsoncpp',
    title: 'Add Configurable Maximum Nesting Depth in CharReader',
    description:
      'Allow callers to configure a maxNestingDepth limit on CharReaderBuilder to prevent unbounded stack recursion on untrusted payloads.',
    complexity: 'Architectural',
    estimatedEffort: '65–85 min agent horizon',
    implementationScope: [
      'Register "maxNestingDepth" setting in CharReaderBuilder::setDefaults and validate in strictMode.',
      'Track active recursion depth inside OurReader::readValue and abort cleanly when exceeded.',
      'Emit formatted diagnostic error message including line and column offset.',
    ],
    expectedBehavior: [
      'CharReaderBuilder["maxNestingDepth"] = 32 rejects payloads nested 33 levels deep and returns false.',
      'getFormattedErrorMessages() reports "Maximum nesting depth exceeded".',
    ],
    acceptanceCriteria: [
      'Default behavior maintains backward compatibility with existing stack limits.',
      'Applies uniformly to nested arrays and nested objects.',
      'Cleanly unwinds partial Value tree without memory leaks.',
    ],
    suggestedTestScenarios: [
      'Parse 16-level nested array with maxNestingDepth=16 (succeeds) and 17-level (fails cleanly).',
      'Test interleaved objects and arrays exceeding configured limit.',
      'Run full jsoncpp_test suite to verify zero regressions.',
    ],
    targetFiles: ['include/json/reader.h', 'src/lib_json/json_reader.cpp'],
  },
];

export const INITIAL_ACTIVITY_FEED: ActivityEvent[] = [
  {
    id: 'evt-1',
    action: 'Repository snapshot indexed',
    detail: 'pallets/click pinned at baseline SHA 9c8e4d7a…f5c2 (84 modules)',
    timestamp: '10 mins ago',
    category: 'repository',
    read: false,
  },
  {
    id: 'evt-2',
    action: 'Feature candidate selected',
    detail: 'Add Configurable Command Output Formatting queued for task generation',
    timestamp: '8 mins ago',
    category: 'discovery',
    read: false,
  },
  {
    id: 'evt-3',
    action: 'Harbor directory assembled',
    detail: 'Sample package structure prepared with instruction.md and task.toml',
    timestamp: '5 mins ago',
    category: 'package',
    read: true,
  },
  {
    id: 'evt-4',
    action: 'Demo validation blueprint ready',
    detail: 'NOP & Oracle test specifications staged for preview simulation',
    timestamp: '2 mins ago',
    category: 'validation',
    read: true,
  },
];

export function buildSamplePackageTree(
  repo: Repository,
  feature: FeatureCandidate,
  customTitle?: string,
  customDescription?: string,
  customCriteria?: string[]
): PackageFileNode[] {
  const title = customTitle?.trim() || feature.title;
  const description = customDescription?.trim() || feature.description;
  const criteria =
    customCriteria && customCriteria.length > 0
      ? customCriteria
      : feature.acceptanceCriteria;
  const sha = repo.defaultSha;

  const instructionMd = `# Task: ${title}

> **Repository:** \`${repo.slug}\`
> **Baseline Commit:** \`${sha}\`
> **Language / Runtime:** ${repo.language} (${repo.runtimeVersion})
> **Complexity:** ${feature.complexity}

## Objective

${description}

## Required Behavior

${feature.expectedBehavior.map((item) => `- ${item}`).join('\n')}

## Target Modules

${feature.targetFiles.map((file) => `- \`${file}\``).join('\n')}

## Acceptance Criteria

${criteria.map((c, idx) => `${idx + 1}. ${c}`).join('\n')}

## Evaluation Notes

- Existing unit and regression tests must continue to pass without modification.
- Do not modify files inside \`tests/\` or alter baseline test fixtures.
- Ensure public exports and type annotations remain consistent with repository conventions.
`;

  const taskToml = `[task]
id = "${feature.id}"
title = "${title.replace(/"/g, '\\"')}"
repository = "${repo.slug}"
baseline_commit = "${sha}"
language = "${repo.language.toLowerCase()}"
complexity = "${feature.complexity.toLowerCase()}"
schema_version = "harbor/v1"

[environment]
image = "codeforge/${repo.id}-base:demo"
workdir = "/workspace"
test_runner = "${repo.testFramework}"
timeout_sec = 300

[evaluation]
mode = "nop_and_oracle"
fail_to_pass_manifest = "tests/fail_to_pass.json"
pass_to_pass_manifest = "tests/pass_to_pass.json"
reference_patch = "solution/reference.patch"
`;

  const referencePatch =
    repo.id === 'click'
      ? `diff --git a/src/click/formatting.py b/src/click/formatting.py
index 4b9c210..8f2d11e 100644
--- a/src/click/formatting.py
+++ b/src/click/formatting.py
@@ -1,6 +1,7 @@
 from __future__ import annotations
 
 import contextlib
+import json
 import typing as cabc
 from gettext import gettext as _
 
@@ -14,6 +15,38 @@ FORCED_WIDTH: int | None = None
 
+class OutputFormatter:
+    """Structured command output serializer for plain, JSON, and table modes."""
+
+    @staticmethod
+    def format_plain(data: cabc.Any) -> str:
+        if isinstance(data, (list, tuple)):
+            return "\\n".join(str(item) for item in data)
+        return str(data)
+
+    @staticmethod
+    def format_json(data: cabc.Any, sort_keys: bool = True) -> str:
+        return json.dumps(data, indent=2, sort_keys=sort_keys, ensure_ascii=False)
+
+    @staticmethod
+    def format_table(rows: cabc.Sequence[cabc.Mapping[str, cabc.Any]]) -> str:
+        if not rows:
+            return ""
+        headers = list(rows[0].keys())
+        widths = {
+            h: max(len(str(h)), *(len(str(r.get(h, ""))) for r in rows))
+            for h in headers
+        }
+        header_line = "  ".join(str(h).ljust(widths[h]) for h in headers)
+        rule_line = "  ".join("-" * widths[h] for h in headers)
+        body = [
+            "  ".join(str(r.get(h, "")).ljust(widths[h]) for h in headers)
+            for r in rows
+        ]
+        return "\\n".join([header_line, rule_line, *body])
+
diff --git a/src/click/core.py b/src/click/core.py
index 9012aa1..c7e8320 100644
--- a/src/click/core.py
+++ b/src/click/core.py
@@ -412,6 +412,18 @@ class Context:
         self.show_default = show_default
         self.resilient_parsing = resilient_parsing
+        self.output_format: str = (
+            parent.output_format if parent is not None else "plain"
+        )
+        self._output_formatters: dict[str, cabc.Callable[[cabc.Any], str]] = (
+            dict(parent._output_formatters)
+            if parent is not None
+            else {
+                "plain": OutputFormatter.format_plain,
+                "json": OutputFormatter.format_json,
+                "table": OutputFormatter.format_table,
+            }
+        )
`
      : repo.id === 'zod'
      ? `diff --git a/src/helpers/parseUtil.ts b/src/helpers/parseUtil.ts
index 2e1b441..a93d720 100644
--- a/src/helpers/parseUtil.ts
+++ b/src/helpers/parseUtil.ts
@@ -42,6 +42,7 @@ export type ParseParams = {
   path: (string | number)[];
   errorMap: ZodErrorMap;
   async: boolean;
+  concurrency?: number;
 };
 
+export function createConcurrencyLimiter(limit?: number) {
+  if (limit !== undefined && (!Number.isInteger(limit) || limit <= 0)) {
+    throw new RangeError("Zod parseAsync concurrency must be a positive integer.");
+  }
+  let active = 0;
+  const queue: Array<() => void> = [];
+  return async function run<T>(task: () => Promise<T>): Promise<T> {
+    if (limit === undefined) return task();
+    if (active >= limit) {
+      await new Promise<void>((resolve) => queue.push(resolve));
+    }
+    active += 1;
+    try {
+      return await task();
+    } finally {
+      active -= 1;
+      const next = queue.shift();
+      if (next) next();
+    }
+  };
+}
`
      : `diff --git a/include/json/reader.h b/include/json/reader.h
index 7a11c02..c318e94 100644
--- a/include/json/reader.h
+++ b/include/json/reader.h
@@ -214,6 +214,7 @@ public:
    *   - "allowSpecialFloats": false
+   *   - "maxNestingDepth": 1000
    */
   Json::Value settings_;
diff --git a/src/lib_json/json_reader.cpp b/src/lib_json/json_reader.cpp
index 3e109b2..814c51f 100644
--- a/src/lib_json/json_reader.cpp
+++ b/src/lib_json/json_reader.cpp
@@ -1182,6 +1182,10 @@ bool OurReader::readValue() {
   if (stackDepth_g >= stackLimit_g)
     throwRuntimeError("Exceeded stackLimit in readValue().");
+  if (features_.maxNestingDepth_ > 0 && currentDepth_ > features_.maxNestingDepth_) {
+    return addError("Maximum nesting depth exceeded", currentToken);
+  }
   ++stackDepth_g;
`;

  const testFeaturePy =
    repo.id === 'click'
      ? `import json
import pytest
import click


def test_output_format_json_serialization(runner):
    @click.command()
    @click.output_format_option()
    @click.pass_context
    def inspect(ctx):
        ctx.emit({"service": "codeforge", "ok": True})

    result = runner.invoke(inspect, ["--format", "json"])
    assert result.exit_code == 0
    payload = json.loads(result.output)
    assert payload == {"ok": True, "service": "codeforge"}


def test_output_format_table_alignment(runner):
    @click.command()
    @click.output_format_option()
    @click.pass_context
    def list_items(ctx):
        ctx.emit([{"id": "01", "status": "ready"}, {"id": "02", "status": "indexed"}])

    result = runner.invoke(list_items, ["--format", "table"])
    assert result.exit_code == 0
    lines = result.output.strip().splitlines()
    assert len(lines) == 4
    assert "id" in lines[0] and "status" in lines[0]


def test_invalid_format_rejected_with_bad_parameter(runner):
    @click.command()
    @click.output_format_option()
    @click.pass_context
    def noop(ctx):
        ctx.emit("ok")

    result = runner.invoke(noop, ["--format", "xml"])
    assert result.exit_code == 2
    assert "Invalid value for '--format'" in result.output
`
      : `"""
Harbor verification harness invoking ${repo.testFramework} for ${repo.slug}.
Feature: ${title}
"""
import subprocess
import pytest


def test_feature_specification_suite():
    """Executes targeted feature assertions against the workspace build."""
    cmd = ${
      repo.id === 'zod'
        ? '["npx", "vitest", "run", "src/__tests__/feature_spec.test.ts"]'
        : '["ctest", "--output-on-failure", "-R", "FeatureDepthLimitTest"]'
    }
    proc = subprocess.run(cmd, cwd="/workspace", capture_output=True, text=True)
    assert proc.returncode == 0, proc.stderr or proc.stdout
`;

  const testRegressionPy = `import subprocess
import pytest


def test_baseline_regression_suite():
    """Ensures existing repository tests continue passing without regressions."""
    cmd = ${
      repo.id === 'click'
        ? '["pytest", "tests/test_formatting.py", "tests/test_context.py"]'
        : repo.id === 'zod'
        ? '["npx", "vitest", "run", "src/__tests__/async.test.ts"]'
        : '["ctest", "--output-on-failure", "-E", "FeatureDepthLimitTest"]'
    }
    proc = subprocess.run(cmd, cwd="/workspace", capture_output=True, text=True)
    assert proc.returncode == 0, proc.stderr or proc.stdout
`;

  const failToPassJson = JSON.stringify(
    {
      task_id: feature.id,
      repository: repo.slug,
      baseline_commit: sha,
      expected_on_nop: 'FAIL',
      expected_on_oracle: 'PASS',
      tests: feature.suggestedTestScenarios.map((scenario, i) => ({
        id: `tests/test_feature.py::test_case_${i + 1}`,
        description: scenario,
      })),
    },
    null,
    2
  );

  const passToPassJson = JSON.stringify(
    {
      task_id: feature.id,
      repository: repo.slug,
      baseline_commit: sha,
      expected_on_nop: 'PASS',
      expected_on_oracle: 'PASS',
      regression_suites: [
        repo.id === 'click'
          ? 'tests/test_formatting.py'
          : repo.id === 'zod'
          ? 'src/__tests__/async.test.ts'
          : 'jsoncpp_test::ReaderSuite',
        repo.id === 'click'
          ? 'tests/test_context.py'
          : repo.id === 'zod'
          ? 'src/__tests__/error.test.ts'
          : 'jsoncpp_test::ValueSuite',
      ],
    },
    null,
    2
  );

  const dockerfile =
    repo.id === 'click'
      ? `FROM python:3.12-slim

WORKDIR /workspace

RUN apt-get update && apt-get install -y --no-install-recommends git \\
    && rm -rf /var/lib/apt/lists/*

COPY . /workspace
RUN git checkout ${sha} && pip install --no-cache-dir -e ".[dev]" pytest

CMD ["pytest", "-q"]
`
      : repo.id === 'zod'
      ? `FROM node:20-alpine

WORKDIR /workspace
RUN apk add --no-cache git python3 py3-pytest

COPY . /workspace
RUN git checkout ${sha} && npm ci

CMD ["pytest", "-q", "tests/"]
`
      : `FROM ubuntu:24.04

WORKDIR /workspace
RUN apt-get update && apt-get install -y --no-install-recommends \\
    git cmake g++ ninja-build python3 python3-pytest \\
    && rm -rf /var/lib/apt/lists/*

COPY . /workspace
RUN git checkout ${sha} && cmake -B build -G Ninja && cmake --build build

CMD ["pytest", "-q", "tests/"]
`;

  return [
    {
      name: 'task-package',
      path: 'task-package',
      type: 'folder',
      children: [
        {
          name: 'instruction.md',
          path: 'task-package/instruction.md',
          type: 'file',
          language: 'markdown',
          size: `${instructionMd.length} B`,
          modified: 'Demo preview',
          content: instructionMd,
        },
        {
          name: 'task.toml',
          path: 'task-package/task.toml',
          type: 'file',
          language: 'toml',
          size: `${taskToml.length} B`,
          modified: 'Demo preview',
          content: taskToml,
        },
        {
          name: 'solution',
          path: 'task-package/solution',
          type: 'folder',
          children: [
            {
              name: 'reference.patch',
              path: 'task-package/solution/reference.patch',
              type: 'file',
              language: 'diff',
              size: `${referencePatch.length} B`,
              modified: 'Demo preview',
              content: referencePatch,
            },
          ],
        },
        {
          name: 'tests',
          path: 'task-package/tests',
          type: 'folder',
          children: [
            {
              name: 'test_feature.py',
              path: 'task-package/tests/test_feature.py',
              type: 'file',
              language: 'python',
              size: `${testFeaturePy.length} B`,
              modified: 'Demo preview',
              content: testFeaturePy,
            },
            {
              name: 'test_regression.py',
              path: 'task-package/tests/test_regression.py',
              type: 'file',
              language: 'python',
              size: `${testRegressionPy.length} B`,
              modified: 'Demo preview',
              content: testRegressionPy,
            },
            {
              name: 'fail_to_pass.json',
              path: 'task-package/tests/fail_to_pass.json',
              type: 'file',
              language: 'json',
              size: `${failToPassJson.length} B`,
              modified: 'Demo preview',
              content: failToPassJson,
            },
            {
              name: 'pass_to_pass.json',
              path: 'task-package/tests/pass_to_pass.json',
              type: 'file',
              language: 'json',
              size: `${passToPassJson.length} B`,
              modified: 'Demo preview',
              content: passToPassJson,
            },
          ],
        },
        {
          name: 'environment',
          path: 'task-package/environment',
          type: 'folder',
          children: [
            {
              name: 'Dockerfile',
              path: 'task-package/environment/Dockerfile',
              type: 'file',
              language: 'dockerfile',
              size: `${dockerfile.length} B`,
              modified: 'Demo preview',
              content: dockerfile,
            },
          ],
        },
      ],
    },
  ];
}
