import React, { memo } from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import { ACTIVE_OPACITY, COLORS, FONT, hp, wp } from '../../../enums/StyleGuide'
import { IMAGES } from '../../../assets/images'
import { Label } from '../../../commons'
import { ScannedDoc } from '../../../redux/slices/ScanDocSlice'

interface Props {
    item: ScannedDoc
    handleCardPress: (id: string) => void
    handleDeletePress: (id: string) => void
    getRelativeTime: (time: number) => string
}

const ScannedDocsCard = ({
    item,
    handleCardPress,
    handleDeletePress,
    getRelativeTime,
}: Props) => {

    const thumbnailUri = item.pages?.[0]?.uri ?? null

    return (
        <TouchableOpacity
            activeOpacity={ACTIVE_OPACITY}
            style={styles.card}
            onPress={() => handleCardPress(item.id)}
        >
            <View style={styles.imageContainer}>
                {thumbnailUri ? (
                    <Image
                        resizeMode="cover"
                        source={{ uri: thumbnailUri }}
                        style={styles.image}
                    />
                ) : (
                    <Image
                        resizeMode="cover"
                        source={IMAGES.NO_IMAGE}
                        style={styles.image}
                    />
                )}

            </View>
            <View style={styles.cardBottom}>
                <Label
                    label={item.title}
                    style={{ fontSize: 14 }}
                    numberOfLines={1}
                />
                <View style={styles.row}>
                    <Label
                        label={getRelativeTime(item.createdAt)}
                        style={{
                            fontSize: 12,
                            fontFamily: FONT.regular
                        }}
                    />
                    <TouchableOpacity
                        activeOpacity={ACTIVE_OPACITY}
                        onPress={() => handleDeletePress(item.id)}
                    >
                        <Image
                            source={IMAGES.TRASH}
                            style={styles.trash}
                        />

                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default memo(ScannedDocsCard)

const styles = StyleSheet.create({
    card: {
        width: wp('40%'),
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 8,
        marginRight: 12,
        elevation: 5,
    },
    imageContainer: {
        height: hp('10%'),
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
    },
    image: {
        height: '100%',
        width: '100%',
    },
    cardBottom: {
        marginTop: hp('0.8%'),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
    },
    trash: {
        height: 20,
        width: 20,
        tintColor: COLORS.red,
    },
})