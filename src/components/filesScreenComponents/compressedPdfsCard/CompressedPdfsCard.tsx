import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { IconButton, Label } from '../../../commons'
import { IMAGES } from '../../../assets/images'
import { ACTIVE_OPACITY, COLORS, hp, TEXT_STYLE } from '../../../enums/StyleGuide'

interface CompressedPdfsProps {
    id: string
    docName: string
    size: string
    date?: string
}

interface CompressedPdfsPropsItem {
    item: CompressedPdfsProps
    sharePress?: () => void
    trashPress?: () => void
    previewPress?: () => void
}

/**
 * Truncates a filename to 16 visible characters + '…' so that action buttons
 * are never pushed off the right edge of the card, no matter how long the name.
 */
const truncateName = (name: string, limit = 16): string =>
    name.length > limit ? `${name.slice(0, limit)}…` : name

const CompressedPdfsCard = ({
    item,
    sharePress,
    trashPress,
    previewPress,
}: CompressedPdfsPropsItem) => {
    return (
        <TouchableOpacity
            activeOpacity={ACTIVE_OPACITY}
            onPress={previewPress}
            style={styles.pdfCard}
        >
            {/*
             * pdfInfo has flex:1 so it takes all available space.
             * The inner text container also has flex:1 + minWidth:0 so that long
             * names shrink (and get truncated) instead of overflowing into pdfActions.
             */}
            <View style={styles.pdfInfo}>
                <Image source={IMAGES.SAVE_AS_PDF} style={styles.pdfIcon} />
                <View style={styles.textContainer}>
                    <Label
                        label={truncateName(item.docName)}
                        style={styles.activityTitle}
                        numberOfLines={1}
                    />
                    <Label
                        label={item.size}
                        style={styles.activitySubtitle}
                        numberOfLines={1}
                    />
                    {!!item.date && (
                        <Label
                            label={item.date}
                            style={styles.activityDate}
                            numberOfLines={1}
                        />
                    )}
                </View>
            </View>

            {/*
             * pdfActions has flexShrink:0 so it never gets squeezed by a long name.
             * It will always be fully visible on the right side of the card.
             */}
            <View style={styles.pdfActions}>
                <IconButton
                    onPress={sharePress}
                    icon={IMAGES.SHARE}
                    iconStyle={styles.actionIcon}
                    iconContainer={styles.shareButton}
                />
                <IconButton
                    onPress={trashPress}
                    icon={IMAGES.TRASH}
                    iconStyle={styles.deleteIcon}
                />
            </View>
        </TouchableOpacity>
    )
}

export default CompressedPdfsCard

const styles = StyleSheet.create({
    pdfCard: {
        width: '100%',
        borderRadius: 16,
        backgroundColor: COLORS.light_blue,
        padding: 10,
        marginTop: hp('1%'),
        flexDirection: 'row',
        alignItems: 'center',
        // Do NOT use justifyContent:'space-between' here — that lets the name
        // grow without limit. Instead, flex layout (flex:1 on pdfInfo,
        // flexShrink:0 on pdfActions) handles the distribution correctly.
    },
    pdfInfo: {
        flex: 1,           // take all available horizontal space
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minWidth: 0,       // allow flex child to shrink below its content size
        marginRight: 8,    // always keep a gap between name and action buttons
    },
    pdfIcon: {
        height: 30,
        width: 30,
        tintColor: COLORS.red,
        flexShrink: 0,     // icon never shrinks
    },
    textContainer: {
        flex: 1,
        minWidth: 0,       // required so Text truncates instead of overflowing
    },
    activityTitle: {
        ...TEXT_STYLE.textSemiBold,
        color: COLORS.textDarkColor,
    },
    activitySubtitle: {
        ...TEXT_STYLE.smallText,
        color: COLORS.muted,
        marginTop: -4,
    },
    activityDate: {
        ...TEXT_STYLE.smallText,
        color: COLORS.muted,
        fontSize: 10,
        marginTop: 1,
    },
    pdfActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flexShrink: 0,     // action buttons never shrink or wrap — always visible
    },
    actionIcon: {
        height: 20,
        width: 20,
        tintColor: COLORS.light_blue,
    },
    deleteIcon: {
        height: 20,
        width: 20,
        tintColor: COLORS.red,
    },
    shareButton: {
        backgroundColor: COLORS.darkBlue,
    },
})