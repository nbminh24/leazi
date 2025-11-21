import React from 'react'

// IconBadge component - Phosphor style với background tròn
export default function IconBadge({
    icon: IconComponent,
    bgColor = '#E8F0FF',
    iconColor = '#4B7BFF',
    size = 32,
    iconSize = 20,
    shape = 'circle' // 'circle' or 'square'
}) {
    return (
        <div style={{
            width: size,
            height: size,
            borderRadius: shape === 'circle' ? '50%' : '8px',
            background: bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            <IconComponent size={iconSize} color={iconColor} weight="regular" />
        </div>
    )
}
