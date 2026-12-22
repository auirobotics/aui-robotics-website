import path from 'node:path';
import { loadContent } from './content-loader.mjs';
import { prerender } from './prerender.mjs';
import { writeStaticPages } from './static-pages.mjs';

export default function contentPlugin() {
  const id = 'virtual:club-content';
  const resolved = '\0' + id;
  let root;
  let config;
  return {
    name: 'club-markdown-content',
    configResolved(resolvedConfig) { config = resolvedConfig; root = config.root; },
    buildStart() { loadContent(root); },
    resolveId(source) { if (source === id) return resolved; },
    load(source) { if (source === resolved) return `export default ${JSON.stringify(loadContent(root))};`; },
    closeBundle() { if (config.command === 'build') writeStaticPages(path.resolve(root, config.build.outDir), loadContent(root)); },
    // A replacer function, so a "$" in the content is never read as a replacement pattern such as $& or $'.
    transformIndexHtml(html) { return html.replace('<!--prerender-->', () => prerender(loadContent(root))); },
    configureServer(server) {
      const contentDir = path.join(root, 'content') + path.sep;
      const uploadsDir = path.join(root, 'public/uploads') + path.sep;
      server.watcher.add([contentDir, uploadsDir]);
      const reload = file => {
        if (!file.startsWith(contentDir) && !file.startsWith(uploadsDir)) return;
        const module = server.moduleGraph.getModuleById(resolved);
        if (module) server.moduleGraph.invalidateModule(module);
        // Add, change and unlink all rebuild the content index, including new files.
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', reload).on('change', reload).on('unlink', reload);
      server.httpServer?.once('close', () => { for (const event of ['add', 'change', 'unlink']) server.watcher.off(event, reload); });
    },
  };
}
