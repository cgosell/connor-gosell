import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const fontDir = path.join(process.cwd(), 'node_modules/@fontsource/inter/files');
let fonts: { name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[] | null = null;

async function loadFonts() {
  if (!fonts) {
    const [regular, bold] = await Promise.all([
      fs.readFile(path.join(fontDir, 'inter-latin-400-normal.woff')),
      fs.readFile(path.join(fontDir, 'inter-latin-700-normal.woff')),
    ]);
    fonts = [
      { name: 'Inter', data: regular, weight: 400, style: 'normal' },
      { name: 'Inter', data: bold, weight: 700, style: 'normal' },
    ];
  }
  return fonts;
}

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): El => ({
  type,
  props: { style, children },
});

/** 1200x630 PNG with the page title, in the site's palette. */
export async function renderOg(title: string, kicker: string): Promise<Uint8Array> {
  const titleSize = title.length > 60 ? 54 : title.length > 36 ? 64 : 76;
  const tree = h(
    'div',
    {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: '100%',
      height: '100%',
      padding: '72px 80px',
      background: '#f5f2ea',
      color: '#1c1e1a',
      fontFamily: 'Inter',
      borderTop: '18px solid #2f6a3a',
    },
    [
      h('div', { display: 'flex', fontSize: 28, color: '#2f6a3a', letterSpacing: 2, textTransform: 'uppercase' }, kicker),
      h('div', { display: 'flex', fontSize: titleSize, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }, title),
      h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 28, color: '#5a5e55' }, [
        h('div', { display: 'flex', alignItems: 'center' }, [
          h(
            'div',
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 12,
              background: '#2f6a3a',
              color: '#ffffff',
              fontSize: 24,
              fontWeight: 700,
              marginRight: 18,
            },
            'CG',
          ),
          h('div', { display: 'flex', color: '#1c1e1a', fontWeight: 700 }, 'Connor Gosell'),
        ]),
        h('div', { display: 'flex' }, 'connorgosell.com'),
      ]),
    ],
  );

  // satori accepts React-element-shaped objects.
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: await loadFonts() });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Uint8Array(png);
}
