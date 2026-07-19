import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Label } from '../../../commons'
import { COLORS } from '../../../enums/StyleGuide'

const SectionHeader = ({ section }: { section: any }) => (
    <View style={styles.sectionHeaderContainer}>
        <Label label={section.title} style={styles.sectionHeaderLabel} />
    </View>
)

export default SectionHeader

const styles = StyleSheet.create({
    sectionHeaderContainer: {
        paddingBottom: 7,
        paddingTop: 6,
        paddingHorizontal: 6,
    },

    sectionHeaderLabel: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.darkBlue,
        textTransform: 'uppercase',
        letterSpacing: 1.1,
        opacity: 0.4,
    },
})