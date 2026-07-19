import React from 'react'
import { TouchableOpacity, View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import DraggableFlatList from 'react-native-draggable-flatlist'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { ACTIVE_OPACITY, COLORS, commonStyles, hp } from '../../../enums/StyleGuide'
import { SVGS } from '../../../assets/svgs'
import { IMAGES } from '../../../assets/images'
import { reorderImages, requestDelete, confirmDelete, cancelDelete, openShareModal, closeShareModal, closeRenamePdfModal } from '../../../redux/slices/ScanSlice'
import { EmptyStateCard, IconButton, Label, NavBar, ScreenHeader } from '../../../commons'
import { RenameModal, ScanImageListHeader, ScannedImagesCard, ShareModal, WarningModal } from '../../../components'
import useScanImageViewModal from './useScanImageViewModal'
import { listStyles, screenStyles } from './Styles'

const ScanImageScreen = () => {
    const {
        hasPages,
        images,
        navigation,
        dispatch,
        handleComplete,
        insets,
        handleScan,
        isScanning,
        shareModalVisible,
        handleExportAction,
        renamePdfVisible,
        renamePdfDefault,
        renamePdfResolveRef,
        deleteModalVisible,
        handleSharePress,
    } = useScanImageViewModal();

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaView style={commonStyles.safeArea}>

                <NavBar
                    title='ScanX'
                    leftIcon={IMAGES.LEFT_ARROW}
                    leftIconStyle={screenStyles.leftArrowStyle}
                    leftPress={() => navigation.goBack()}
                    rightContainer={
                        hasPages && (
                            <View style={screenStyles.headerActions}>
                                <IconButton
                                    icon={IMAGES.SHARE}
                                    onPress={handleSharePress}
                                    iconStyle={{ height: 18, width: 18 }}
                                    iconContainer={{ backgroundColor: COLORS.white, elevation: 5, height: 42, width: 42 }}
                                />

                                <TouchableOpacity
                                    activeOpacity={ACTIVE_OPACITY}
                                    onPress={handleComplete}
                                    style={screenStyles.completeBtn}
                                >
                                    <Text style={screenStyles.completeBtnText}>Complete</Text>
                                </TouchableOpacity>
                            </View>
                        )
                    }
                />

                <ScreenHeader
                    headerLabel="Scan Documents"
                    subHeaderLabel="Capture, crop and save documents instantly."
                    headerLabelStyle={screenStyles.headerLabel}
                    subHeaderLabelStyle={screenStyles.subHeaderLabel}
                    containerStyle={{ marginTop: hp('1%'), paddingHorizontal: 16 }}
                />

                {hasPages ? (
                    <DraggableFlatList
                        data={images}
                        keyExtractor={item => item.id}
                        onDragEnd={({ data }) => dispatch(reorderImages(data))}
                        renderItem={(params) => (
                            <ScannedImagesCard
                                {...params}
                                index={params.getIndex() ?? 0}
                                onDelete={(item) => dispatch(requestDelete(item.id))}
                            />
                        )}
                        ListHeaderComponent={
                            <ScanImageListHeader
                                hasPages={hasPages}
                                pageCount={images.length}
                            />
                        }
                        activationDistance={20}
                        autoscrollThreshold={60}
                        autoscrollSpeed={120}
                        dragItemOverflow={false}
                        contentContainerStyle={[
                            listStyles.listContent,
                            { paddingBottom: insets.bottom + hp('12%') },
                        ]}
                        showsVerticalScrollIndicator={false}
                    />
                ) : (
                    <EmptyStateCard
                        containerStyle={{ paddingHorizontal: 16 }}
                        image={IMAGES.SCAN_DOC}
                        title="Ready to digitize?"
                        subtitle="Tap the button below to scan your first document."
                        buttonTitle="Scan Now"
                        onButtonPress={handleScan}
                        buttonIcon={<SVGS.CAMERA height={20} width={20} />}
                        loading={isScanning}
                    />

                )}

                {
                    hasPages &&
                    <IconButton
                        disabled={isScanning}
                        icon={IMAGES.CAMERA}
                        onPress={handleScan}
                        iconStyle={screenStyles.fabIcon}
                        iconContainer={screenStyles.fab}
                    />
                }


                {
                    shareModalVisible &&
                    <ShareModal
                        visible={shareModalVisible}
                        onClose={() => dispatch(closeShareModal())}
                        pageCount={images.length}
                        onAction={handleExportAction}
                    />
                }

                {
                    renamePdfVisible &&
                    <RenameModal
                        icon={IMAGES.SAVE_AS_PDF}
                        title='Name your PDF'
                        subTitle='Choose a filename before saving to your device.'
                        placeHolder='e.g. Invoice_June'
                        mainActionTitle='Save PDF'
                        visible={renamePdfVisible}
                        defaultName={renamePdfDefault}
                        onConfirm={(name: string | null) => {
                            dispatch(closeRenamePdfModal())
                            renamePdfResolveRef.current?.(name)
                            renamePdfResolveRef.current = null
                        }}
                        onCancel={() => {
                            dispatch(closeRenamePdfModal())
                            renamePdfResolveRef.current?.(null)
                            renamePdfResolveRef.current = null
                        }}
                    />
                }

                {
                    deleteModalVisible &&
                    <WarningModal
                        visible={deleteModalVisible}
                        cancelPress={() => dispatch(cancelDelete())}
                        mainFuncPress={() => dispatch(confirmDelete())}
                        title='Remove Page?'
                        subTitle='This page will be permanently removed from your scan.'
                        mainFuncTitle='Remove'
                    />
                }

            </SafeAreaView>
        </GestureHandlerRootView>
    )
}

export default ScanImageScreen