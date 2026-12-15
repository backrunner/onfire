/** Keep feature detection independent of the lazy-loaded catalogue and runtime. */
export function getWebMcpContext(window: object, document: object, navigator: object): WebMcpContext | undefined {
  for (const [owner, key] of [[window, "toolManager"], [document, "modelContext"], [navigator, "modelContext"]] as const) {
    const context = Reflect.get(owner, key) as WebMcpContext | undefined;
    if (typeof context?.registerTool === "function") return context;
  }
}

interface ToolProperties {
  description: string;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  annotations: { readOnlyHint: boolean; consequentialHint: boolean; untrustedContentHint: boolean };
}

// ToolManager reads naturalLanguageProperties. Earlier ModelContext implementations
// read the same fields at the top level. Web IDL ignores unknown dictionary members.
export interface WebMcpTool extends ToolProperties {
  name: string;
  naturalLanguageProperties: ToolProperties;
  execute: (input: unknown, options?: { signal?: AbortSignal }) =>
    Promise<{ content: { type: "text"; text: string }[]; isError?: boolean }>;
}

export interface WebMcpContext {
  registerTool(tool: WebMcpTool, options?: { signal: AbortSignal }): void | Promise<void>;
  unregisterTool?(name: string): void | Promise<void>;
  waitForToolsUntil?(ready: Promise<void>): void;
}
