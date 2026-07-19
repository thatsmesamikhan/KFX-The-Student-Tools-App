import React, { memo } from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { IMAGES } from '../../../assets/images'
import { Label } from '../../../commons'
import { COLORS, FONT } from '../../../enums/StyleGuide'

interface Props {
    doc: any
    headerAnimStyle: any
    setRenameDocVisible: (value: boolean) => void
}

const ScannedDocHeader = ({
    doc,
    headerAnimStyle,
    setRenameDocVisible,
}: Props) => {

    if (!doc) return null

    return (
        <Animated.View style={[styles.listHeaderWrap, headerAnimStyle]}>
            <View style={styles.docMetaRow}>
                <View style={styles.docTitleWrap}>
                    <Label label={doc.title} style={styles.docTitle} />
                    <TouchableOpacity
                        onPress={() => setRenameDocVisible(true)}
                        hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
                    >
                        <Image source={IMAGES.EDIT} style={{ width: 14, height: 14, tintColor: '#4F7FFA' }} />
                    </TouchableOpacity>
                </View>
                <Label
                    style={styles.docMeta}
                    label={`${doc.pageCount} page${doc.pageCount !== 1 ? 's' : ''} · ${new Date(
                        doc.createdAt
                    ).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                    })}`}
                />
            </View>
            <Label style={styles.listHeaderHint} label='Long-press to reorder' />
        </Animated.View>
    )
}

export default memo(ScannedDocHeader)

const styles = StyleSheet.create({
    listHeaderWrap: {
        marginBottom: 16,
        marginTop: 4
    },
    docMetaRow: {
        marginBottom: 2
    },
    docTitleWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4
    },
    docTitle: {
        fontSize: 20,
        fontFamily: FONT.semiBold,
        color: COLORS.darkBlue,
        letterSpacing: -0.4,
        flex: 1
    },
    docMeta: {
        fontSize: 12,
        color: '#8A93A8'
    },
    listHeaderHint: {
        fontSize: 11,
        color: '#AAB0C0',
        letterSpacing: 0.2,
        marginTop: 4
    },
})