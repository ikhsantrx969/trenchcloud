import { ImageResponse } from 'next/og';

// Ukuran standar Favicon
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

// Generate Icon Pake Code
export default function Icon() {
  return new ImageResponse(
    (
      // Container Icon
      <div
        style={{
          fontSize: 24,
          background: '#050505', // Background Hitam Pekat
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#dc2626', // Warna Merah Darah (Red-600)
          borderRadius: '20%', // Kotak tumpul dikit (Squircle)
          border: '1px solid #7f1d1d', // Border merah gelap
        }}
      >
        {/* SVG Shield (Manual Path biar ga perlu import Lucide) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Bentuk Perisai */}
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
