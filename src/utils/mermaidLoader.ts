let mermaidPromise: Promise<typeof import('mermaid')['default']> | null = null;

export async function getMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((m) => m.default);
  }
  return mermaidPromise;
}

export async function renderMermaidSvg(
  idPrefix: string,
  code: string,
  config?: any
): Promise<string> {
  const mermaid = await getMermaid();
  if (config) {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      ...config,
    });
  }
  const id = `${idPrefix}-${Math.random().toString(36).slice(2, 10)}`;
  const { svg } = await mermaid.render(id, code);
  return svg;
}
