import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';

const CollegeLogo = ({ height = 42, showText = true, className = '', textStyle = {} }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }} className={className}>
      {!imgError ? (
        <img
          src="/images/college-logo.png"
          alt="Chanakya Institute of Technology"
          style={{ height: `${height}px`, objectFit: 'contain' }}
          onError={() => setImgError(true)}
        />
      ) : (
        <div style={{
          height: `${height}px`,
          width: `${height}px`,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #1e40af, #0f172a)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(30,64,175,0.3)'
        }}>
          <GraduationCap size={height * 0.55} />
        </div>
      )}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2, ...textStyle }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.125rem', color: 'inherit', letterSpacing: '-0.02em' }}>
            CHANAKYA
          </span>
          <span style={{ fontSize: '0.675rem', fontWeight: 600, color: 'var(--primary-600)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Institute of Technology
          </span>
        </div>
      )}
    </div>
  );
};

export default CollegeLogo;
