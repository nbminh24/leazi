import React from 'react'
import { Heart } from 'phosphor-react'

export default function TestScreen() {
    return (
        <div style={{ padding: 40, textAlign: 'center' }}>
            <h1>Test Phosphor Icons</h1>
            <Heart size={32} color="red" weight="fill" />
            <p>If you see a heart above, Phosphor is working!</p>
        </div>
    )
}
