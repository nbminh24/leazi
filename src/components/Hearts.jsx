import React from 'react'
import { Heart } from 'phosphor-react'
import theme from '../theme'

export default function Hearts({ current, max, style = {} }) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            ...style
        }}>
            {Array.from({ length: max }).map((_, index) => (
                <Heart
                    key={index}
                    size={20}
                    weight={index < current ? 'fill' : 'regular'}
                    color={index < current ? '#FF5C8D' : '#E5E7EB'}
                />
            ))}
        </div>
    )
}
