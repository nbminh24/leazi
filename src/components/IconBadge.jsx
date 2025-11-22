import React from 'react'

// IconBadge component - Filled Phosphor icons với màu tươi
export default function IconBadge({
    icon: IconComponent,
    color = '#4B7BFF', // Main vibrant color for filled icon
    size = 32,
    iconSize = 20,
    shape = 'circle' // 'circle' or 'square'
}) {
    return (
        <div style={{
            width: size,
            height: size,
            borderRadius: shape === 'circle' ? '50%' : '8px',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            <IconComponent size={iconSize} color={color} weight="fill" />
        </div>
    )
}
