import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RenderItemParams, ScaleDecorator } from 'react-native-draggable-flatlist';
import { ScannedImage } from '../../../redux/slices/ScanSlice';
import { IMAGES } from '../../../assets/images';
import { ACTIVE_OPACITY, COLORS, FONT, hp, WIDTH } from '../../../enums/StyleGuide';

interface Props extends RenderItemParams<ScannedImage> {
    index: number;
    onDelete: (item: ScannedImage) => void;
}

const ScannedImagesCard = ({
    item,
    drag,
    isActive,
    index,
    onDelete,
}: Props) => {
    return (
        <ScaleDecorator activeScale={1.02}>
            <TouchableOpacity
                activeOpacity={1}
                onLongPress={drag}
                delayLongPress={250}
                disabled={isActive}
                style={[
                    listStyles.card,
                    isActive && listStyles.cardActive,
                ]}
            >
                <Image
                    source={{ uri: item.uri }}
                    resizeMode="contain"
                    style={listStyles.pageImage}
                />

                <View style={listStyles.overlayTop} pointerEvents="none" />
                <View style={listStyles.overlayBottom} pointerEvents="none" />

                <View style={listStyles.pageBadge}>
                    <Text
                        allowFontScaling={false}
                        style={listStyles.pageBadgeText}
                    >
                        {index + 1}
                    </Text>
                </View>

                <View
                    style={listStyles.dragHandle}
                    pointerEvents="none"
                >
                    {[0, 1].map(row => (
                        <View key={row} style={listStyles.dragRow}>
                            {[0, 1, 2].map(col => (
                                <View
                                    key={`${row}-${col}`}
                                    style={listStyles.dot}
                                />
                            ))}
                        </View>
                    ))}
                </View>

                <TouchableOpacity
                    activeOpacity={ACTIVE_OPACITY}
                    onPress={() => onDelete(item)}
                    style={listStyles.deleteBtn}
                    hitSlop={{
                        top: 10,
                        right: 10,
                        bottom: 10,
                        left: 10,
                    }}
                >
                    <Image
                        source={IMAGES.CROSS}
                        style={{
                            width: 9,
                            height: 9,
                            tintColor: COLORS.white,
                        }}
                    />
                </TouchableOpacity>

                {isActive && (
                    <View
                        style={listStyles.activeBorder}
                        pointerEvents="none"
                    />
                )}
            </TouchableOpacity>
        </ScaleDecorator>
    );
};

export default memo(ScannedImagesCard);

const listStyles = StyleSheet.create({
    card: {
        marginBottom: 16,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: COLORS.white,
        elevation: 5,
        shadowColor: '#1A2340',
        shadowOpacity: 0.1,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
    },
    cardActive: {
        elevation: 18,
        shadowOpacity: 0.22
    },
    pageImage: {
        width: '100%',
        height: hp('45%'),
        backgroundColor: COLORS.light_blue
    },
    overlayTop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 80,
        backgroundColor: 'rgba(10,18,40,0.32)'
    },
    overlayBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 56,
        backgroundColor: 'rgba(10,18,40,0.22)'
    },
    pageBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        minWidth: 28,
        height: 28,
        borderRadius: 9,
        backgroundColor: 'rgba(255,255,255,0.92)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 7
    },
    pageBadgeText: {
        fontSize: 13,
        fontFamily: FONT.semiBold,
        color: COLORS.darkBlue,
        letterSpacing: -0.2
    },
    dragHandle: {
        position: 'absolute',
        top: 14,
        alignSelf: 'center',
        left: WIDTH / 2 - 24,
        gap: 3
    },
    dragRow: {
        flexDirection: 'row',
        gap: 4,
        marginBottom: 3
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.grey
    },
    deleteBtn: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 28,
        height: 28,
        borderRadius: 9,
        backgroundColor: 'rgba(20,28,55,0.65)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    activeBorder: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 16,
        borderWidth: 2.5,
        borderColor: COLORS.darkBlue
    },
})
