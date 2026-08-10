import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'primary', subText }) => {
  const colorMap = {
    primary: { bg: '#dbeafe', iconColor: '#1d4ed8' },
    success: { bg: '#d1fae5', iconColor: '#059669' },
    warning: { bg: '#fef3c7', iconColor: '#d97706' },
    danger: { bg: '#fee2e2', iconColor: '#dc2626' },
    purple: { bg: '#f3e8ff', iconColor: '#7e22ce' },
    cyan: { bg: '#e0f2fe', iconColor: '#0284c7' }
  };

  const scheme = colorMap[color] || colorMap.primary;

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '0.875rem',
      padding: '1.25rem 1.5rem',
      border: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
    }}>
      <div>
        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {title}
        </span>
        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--navy-900)', marginTop: '0.25rem', fontFamily: 'var(--font-heading)' }}>
          {value !== undefined && value !== null ? value : 0}
        </div>
        {subText && (
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>
            {subText}
          </div>
        )}
      </div>

      {Icon && (
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '0.75rem',
          backgroundColor: scheme.bg,
          color: scheme.iconColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          <Icon size={26} />
        </div>
      )}
    </div>
  );
};

export default StatCard;
