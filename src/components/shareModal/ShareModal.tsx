import React, { useState } from 'react'
import { Modal, View, TouchableOpacity, Image, Pressable, ActivityIndicator, StyleSheet } from 'react-native'
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ACTIVE_OPACITY, COLORS, WIDTH } from '../../enums/StyleGuide'
import { IMAGES } from '../../assets/images'
import { ShareActionType } from '../../utils/ScanExportUtils'
import { SHARE_OPTIONS } from '../../dummy/Dummies'
import { IconButton, Label } from '../../commons'

interface ShareModalProps {
    visible: boolean
    onClose: () => void
    pageCount: number
    onAction: (action: ShareActionType) => Promise<void>
}

export const ShareModal: React.FC<ShareModalProps> = ({ visible, onClose, pageCount, onAction }) => {
    const [loadingAction, setLoadingAction] = useState<ShareActionType | null>(null)
    const insets = useSafeAreaInsets()

    const handlePress = async (action: ShareActionType) => {
        setLoadingAction(action)
        try {
            await onAction(action)
            onClose()
        } catch (err: any) {
            const msg = err?.message ?? ''
            const isCancelled = msg.includes('User did not share') || msg.includes('cancel') || err?.dismissedAction === true
            if (isCancelled) onClose()
        } finally {
            setLoadingAction(null)
        }
    }

    if (!visible) return null

    return (
        <Modal transparent visible={visible} statusBarTranslucent animationType="none" onRequestClose={loadingAction ? undefined : onClose}>
            <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(160)} style={StyleSheet.absoluteFill}>
                <Pressable
                    style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,18,40,0.52)' }]}
                    onPress={loadingAction ? undefined : onClose}
                />
            </Animated.View>
            <Animated.View
                entering={SlideInDown.springify().damping(20).stiffness(160)}
                exiting={SlideOutDown.duration(200)}
                style={[shareStyles.sheet, { paddingBottom: insets.bottom + 16 }]}
            >
                <View style={shareStyles.pill} />
                <View style={shareStyles.sheetHeader}>
                    <View style={shareStyles.headerLeft}>
                        <Label label='Export Document' />
                        <View style={shareStyles.pagePill}>
                            <Label label={`${pageCount} page${pageCount !== 1 ? 's' : ''}`} style={shareStyles.pagePillText} />
                        </View>
                    </View>
                    <IconButton icon={IMAGES.CROSS} onPress={loadingAction ? undefined : onClose} iconContainer={shareStyles.closeBtn} iconStyle={shareStyles.crossStyle} />
                </View>

                <View style={shareStyles.divider} />
                <View style={shareStyles.optionsGrid}>
                    {SHARE_OPTIONS.map((opt) => {
                        const isLoading = loadingAction === opt.action
                        const isDisabled = !!loadingAction && !isLoading
                        return (
                            <TouchableOpacity
                                key={opt.action} activeOpacity={ACTIVE_OPACITY} disabled={!!loadingAction}
                                onPress={() => handlePress(opt.action)}
                                style={[shareStyles.optionCard, isLoading && shareStyles.optionCardActive, isDisabled && shareStyles.optionCardDisabled]}
                            >
                                <View style={[shareStyles.accentBar, { backgroundColor: opt.accent }]} />
                                <View style={[shareStyles.optionIconWrap, { backgroundColor: opt.accent + '1A' }]}>
                                    {isLoading
                                        ? <ActivityIndicator size="small" color={opt.accent} />
                                        : <Image source={opt.icon} style={[shareStyles.optionIcon, { tintColor: opt.accent }]} />
                                    }
                                </View>
                                <Label label={opt.label} style={shareStyles.optionLabel} />
                                <Label label={isLoading ? 'Processing…' : opt.sublabel} style={shareStyles.optionSub} />
                            </TouchableOpacity>
                        )
                    })}
                </View>
            </Animated.View>
        </Modal>
    )
}

const shareStyles = StyleSheet.create({
    sheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        elevation: 24,
        shadowColor: '#000',
        shadowOpacity: 0.22,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: -4 }
    },
    pill: {
        alignSelf: 'center',
        marginTop: 12,
        marginBottom: 4,
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.light_blue
    },
    sheetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 22,
        paddingTop: 14,
        paddingBottom: 6
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    pagePill: {
        backgroundColor: COLORS.light_blue,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 3
    },
    pagePillText: {
        fontSize: 11,
        color: COLORS.darkBlue
    },
    crossStyle: {
        width: 10,
        height: 10,
        tintColor: COLORS.white
    },
    closeBtn: {
        backgroundColor: COLORS.red,
        height: 32,
        width: 32
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.grey,
        marginHorizontal: 22,
        marginVertical: 10
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 12,
        justifyContent: 'space-between',
        marginTop: 4
    },
    optionCard: {
        width: (WIDTH - 56) / 2,
        backgroundColor: COLORS.light_blue,
        borderRadius: 18,
        paddingVertical: 18,
        paddingHorizontal: 16,
        alignItems: 'flex-start',
        overflow: 'hidden'
    },
    optionCardActive: {
        backgroundColor: '#EEF2FF'
    },
    optionCardDisabled: {
        opacity: 0.42
    },
    accentBar: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18
    },
    optionIconWrap: {
        width: 46,
        height: 46,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        marginTop: 8
    },
    optionIcon: {
        width: 22,
        height: 22
    },
    optionLabel: {
        fontSize: 14,
        color: COLORS.darkBlue,
        letterSpacing: -0.2
    },
    optionSub: {
        fontSize: 11,
        color: COLORS.grey3,
        marginTop: 3
    },
})
