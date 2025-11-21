import React from 'react'
import theme from '../theme'
import Text from '../components/Text'
import Card from '../components/Card'
import Button from '../components/Button'
import { shopItems } from '../data/userData'

export default function ShopScreen({ user, onBuy, onBack }) {
    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={onBack} style={styles.backButton}>←</button>
                <Text variant="title" weight="bold">Shop</Text>
                <div style={styles.gems}>
                    <span style={styles.gemIcon}>💎</span>
                    <Text variant="body" weight="bold">{user.gems}</Text>
                </div>
            </div>

            {/* Items Grid */}
            <div style={styles.content}>
                <Text variant="body" weight="semibold" style={{ marginBottom: 16 }}>
                    Power-ups
                </Text>

                {shopItems.filter(item => item.type === 'consumable').map(item => (
                    <Card key={item.id} style={styles.itemCard}>
                        <div style={styles.itemIcon}>{item.icon}</div>
                        <div style={styles.itemInfo}>
                            <Text variant="body" weight="semibold">{item.name}</Text>
                            <Text variant="caption" color="textMuted">{item.description}</Text>
                        </div>
                        <Button
                            variant="primary"
                            size="small"
                            onClick={() => onBuy(item.id)}
                            disabled={user.gems < item.price}
                        >
                            💎 {item.price}
                        </Button>
                    </Card>
                ))}

                <Text variant="body" weight="semibold" style={{ marginTop: 24, marginBottom: 16 }}>
                    Outfits
                </Text>

                {shopItems.filter(item => item.type === 'outfit').map(item => (
                    <Card key={item.id} style={styles.itemCard}>
                        <div style={styles.itemIcon}>{item.icon}</div>
                        <div style={styles.itemInfo}>
                            <Text variant="body" weight="semibold">{item.name}</Text>
                            <Text variant="caption" color="textMuted">{item.description}</Text>
                        </div>
                        <Button
                            variant="primary"
                            size="small"
                            onClick={() => onBuy(item.id)}
                            disabled={user.gems < item.price}
                        >
                            💎 {item.price}
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    )
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: theme.colors.background,
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        background: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.border}`,
    },
    backButton: {
        fontSize: 24,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        width: 32,
    },
    gems: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 16px',
        background: theme.colors.primaryPale,
        borderRadius: 999,
    },
    gemIcon: {
        fontSize: 20,
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: 20,
    },
    itemCard: {
        padding: 16,
        marginBottom: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    itemIcon: {
        fontSize: 40,
    },
    itemInfo: {
        flex: 1,
    }
}
