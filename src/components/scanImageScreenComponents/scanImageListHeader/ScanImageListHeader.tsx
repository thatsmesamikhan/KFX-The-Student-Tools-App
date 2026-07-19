import React, { memo } from 'react'
import { StyleSheet, View } from 'react-native'
import { Label } from '../../../commons'
import { COLORS, FONT } from '../../../enums/StyleGuide'

interface Props {
    hasPages: boolean
    pageCount: number
}

const ScanImageListHeader = ({
    hasPages,
    pageCount,
}: Props) => {

    if (!hasPages) return null

    return (
        <View style={styles.listHeaderWrap}>
            <Label
                style={styles.listHeaderText}
                label={`${pageCount} Page${pageCount !== 1 ? 's' : ''}`}
            />
            <Label
                style={styles.listHeaderHint}
                label="Long-press to reorder"
            />
        </View>
    )
}

export default memo(ScanImageListHeader)

const styles = StyleSheet.create({
    listHeaderWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        marginTop: 4
    },
    listHeaderText: {
        fontSize: 15,
        fontFamily: FONT.medium,
        color: COLORS.darkBlue,
        letterSpacing: -0.2
    },
    listHeaderHint: {
        fontSize: 11,
        color: COLORS.grey3,
        fontFamily: FONT.regular,
        letterSpacing: 0.2
    },
})