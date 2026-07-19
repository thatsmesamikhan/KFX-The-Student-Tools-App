import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { COLORS, FONT, hp } from '../../../enums/StyleGuide';
import { Label } from '../../../commons';

interface SegmentSwitchProps {
    options: { label: string; value: string }[]
    value: string
    onChange: (value: string) => void
}

const SegmentSwitch: React.FC<SegmentSwitchProps> = ({ options, value, onChange }) => {
    return (
        <View style={switchStyles.track}>
            {options.map((opt) => {
                const active = opt.value === value
                return (
                    <Pressable
                        key={opt.value}
                        onPress={() => onChange(opt.value)}
                        style={[switchStyles.pill, active && switchStyles.pillActive]}
                    >
                        <Label label={opt.label} style={[switchStyles.label, active && switchStyles.labelActive]} />
                    </Pressable>
                )
            })}
        </View>
    )
}

export default SegmentSwitch

const switchStyles = StyleSheet.create({
    track: {
        flexDirection: 'row',
        backgroundColor: COLORS.grey,
        borderRadius: 10,
        padding: 3,
        marginTop: hp('2%')
    },
    pill: {
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    pillActive: {
        backgroundColor: COLORS.white,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    label: {
        fontSize: 13,
        fontFamily: FONT.medium,
        color: COLORS.grey3,
    },
    labelActive: {
        color: COLORS.darkBlue,
        fontFamily: FONT.bold,
    },
})