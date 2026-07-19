import { StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { ACTIVE_OPACITY, COLORS, FONT, hp } from '../../../enums/StyleGuide'
import { Label } from '../../../commons'

const LevelChip = ({
    level,
    active,
    onPress,
}: {
    level: string
    active: boolean
    onPress: () => void
}) => (
    <TouchableOpacity
        activeOpacity={ACTIVE_OPACITY}
        onPress={onPress}
        style={[styles.chip, active && styles.chipActive]}
    >
        <Label style={[styles.chipText, active && styles.chipTextActive]} label={level} />
    </TouchableOpacity>
)

export default LevelChip

const styles = StyleSheet.create({
    chip: {
        paddingHorizontal: 18,
        paddingVertical: 7,
        borderRadius: 20,
        backgroundColor: COLORS.light_blue,
        marginTop: hp('1%'),
        marginBottom: hp('1%')
    },
    chipActive: {
        backgroundColor: COLORS.darkBlue,
    },
    chipText: {
        color: COLORS.grey2,
        fontSize: 13,
        fontFamily: FONT.regular
    },
    chipTextActive: {
        color: COLORS.white,
    },
})