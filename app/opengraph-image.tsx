import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Muhammed Shinas P — Web Developer & AI Enthusiast Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          backgroundImage:
            'linear-gradient(#E8E8E8 1px, transparent 1px), linear-gradient(90deg, #E8E8E8 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          padding: '56px 64px',
          border: '12px solid #111111',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              backgroundColor: '#E4FF00',
              border: '4px solid #111111',
              boxShadow: '6px 6px 0 #111111',
              borderRadius: '10px',
              padding: '10px 22px',
              fontSize: 28,
              fontWeight: 900,
              color: '#111111',
            }}
          >
            SHINAS P.
          </div>
          <div
            style={{
              backgroundColor: '#FFAD79',
              border: '4px solid #111111',
              boxShadow: '6px 6px 0 #111111',
              borderRadius: '10px',
              padding: '10px 22px',
              fontSize: 24,
              fontWeight: 800,
              color: '#111111',
            }}
          >
            CALICUT, KERALA
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 1.02,
              color: '#111111',
              letterSpacing: '-0.03em',
            }}
          >
            MUHAMMED SHINAS P
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#E4FF00',
              border: '4px solid #111111',
              boxShadow: '8px 8px 0 #111111',
              borderRadius: '12px',
              padding: '16px 28px',
              fontSize: 34,
              fontWeight: 800,
              color: '#111111',
            }}
          >
            BCA Student • Aspiring Web Developer • AI Enthusiast
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 24,
            fontWeight: 800,
            color: '#111111',
          }}
        >
          <span>shinasp.vercel.app</span>
          <span style={{ color: '#9234D8' }}>PORTFOLIO 2026</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
