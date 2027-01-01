import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Seelieve: sites, SEO e automações';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, background: '#020846', color: '#fff' }}>
        <div style={{ display: 'flex', fontSize: 120 }}>Seelieve</div>
        <div style={{ display: 'flex', fontSize: 48, color: '#22d3ff' }}>Sites • SEO • Automações</div>
      </div>
    ),
    size,
  );
}
