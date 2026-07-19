import React from 'react'
import { TouchableOpacity, View, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import DraggableFlatList from 'react-native-draggable-flatlist'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { ACTIVE_OPACITY, COLORS, commonStyles, hp } from '../../../enums/StyleGuide'
import { SVGS } from '../../../assets/svgs'
import { IMAGES } from '../../../assets/images'
import { reorderDocPages, renameDoc, deleteDoc } from '../../../redux/slices/ScanDocSlice'
import { showToast } from '../../../utils/ScanExportUtils'
import { RenameModal, ScannedDocHeader, ScannedImagesCard, ShareModal, WarningModal } from '../../../components'
import { IconButton, Label, NavBar } from '../../../commons'
import useScannedDocModalView from './useScannedDocModalView'
import { listStyles, screenStyles } from './Styles'

const ScannedDocScreen = () => {
    const {
        doc,
        headerAnimStyle,
        setRenameDocVisible,
        navigation,
        setDeleteDocModal,
        setShareModalVisible,
        dispatch,
        handleDeletePage,
        insets,
        handleAddPages,
        isScanning,
        shareModalVisible,
        handleExportAction,
        renamePdfVisible,
        renamePdfDefault,
        setRenamePdfVisible,
        renamePdfResolveRef,
        deletePageModal,
        setPendingDeletePageId,
        setDeletePageModal,
        confirmDeletePage,
        renameDocVisible,
        deleteDocModal,
    } = useScannedDocModalView()

    if (!doc) {
        return (
            <SafeAreaView style={commonStyles.safeArea}>
                <NavBar
                    title="Scanned Document"
                    leftIcon={IMAGES.LEFT_ARROW}
                    leftPress={() => navigation.goBack()}
                />
                <View style={screenStyles.noDocContainer}>
                    <Label style={screenStyles.noDocText} label='No document found.' />
                </View>
            </SafeAreaView>
        )
    }

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaView style={commonStyles.safeArea}>
                <NavBar
                    title='ScanX'
                    leftIcon={IMAGES.LEFT_ARROW}
                    leftIconStyle={screenStyles.leftArrowStyle}
                    leftPress={() => navigation.goBack()}
                    rightContainer={
                        <View style={screenStyles.headerActions}>
                            <IconButton
                                icon={IMAGES.TRASH}
                                onPress={() => setDeleteDocModal(true)}
                                iconStyle={{ height: 18, width: 18, tintColor: COLORS.red }}
                                iconContainer={{ backgroundColor: '#FEF2F2', elevation: 5, height: 42, width: 42 }}
                            />

                            <IconButton
                                icon={IMAGES.SHARE}
                                onPress={() => setShareModalVisible(true)}
                                iconStyle={{ height: 18, width: 18 }}
                                iconContainer={{ backgroundColor: COLORS.white, elevation: 5, height: 42, width: 42 }}
                            />
                        </View>
                    }
                />
                <DraggableFlatList
                    data={doc.pages}
                    keyExtractor={item => item.id}
                    onDragEnd={({ data }) => dispatch(reorderDocPages({ docId: doc.id, pages: data }))}
                    renderItem={(params) => (
                        <ScannedImagesCard
                            {...params}
                            index={params.getIndex() ?? 0}
                            onDelete={(item) => handleDeletePage(item.id)}
                        />
                    )}
                    ListHeaderComponent={
                        <ScannedDocHeader
                            doc={doc}
                            headerAnimStyle={headerAnimStyle}
                            setRenameDocVisible={setRenameDocVisible}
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

                <TouchableOpacity
                    activeOpacity={ACTIVE_OPACITY} onPress={handleAddPages} disabled={isScanning}
                    style={[screenStyles.fab, { bottom: insets.bottom + hp('2.5%') }]}
                >
                    {isScanning
                        ? <ActivityIndicator size="small" color={COLORS.white} />
                        : <>
                            <SVGS.CAMERA />
                            <Label style={screenStyles.fabLabel} label='Add' />
                        </>
                    }
                </TouchableOpacity>

                {
                    shareModalVisible &&
                    <ShareModal
                        visible={shareModalVisible}
                        onClose={() => setShareModalVisible(false)}
                        pageCount={doc.pages.length}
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
                        onConfirm={(name) => {
                            setRenamePdfVisible(false)
                            renamePdfResolveRef.current?.(name)
                            renamePdfResolveRef.current = null
                        }}
                        onCancel={() => {
                            setRenamePdfVisible(false)
                            renamePdfResolveRef.current?.(null)
                            renamePdfResolveRef.current = null
                        }}
                    />
                }

                {
                    deletePageModal &&
                    <WarningModal
                        visible={deletePageModal}
                        cancelPress={() => { setPendingDeletePageId(null); setDeletePageModal(false) }}
                        mainFuncPress={confirmDeletePage}
                        title='Remove Page?'
                        subTitle='This page will be permanently removed from your scan.'
                        mainFuncTitle='Remove'
                    />
                }
                {
                    renameDocVisible &&
                    <RenameModal
                        icon={IMAGES.SAVE_AS_PDF}
                        title='Rename Document'
                        subTitle='Give this scan a memorable name.'
                        placeHolder='e.g. Invoice_June'
                        mainActionTitle='Rename'
                        visible={renameDocVisible}
                        defaultName={doc.title}
                        onConfirm={(name) => {
                            if (!name?.trim()) return
                            dispatch(renameDoc({ docId: doc.id, title: name }))
                            setRenameDocVisible(false)
                            showToast('success', 'Document Renamed')
                        }}
                        onCancel={() => setRenameDocVisible(false)}
                    />
                }
                {
                    deleteDocModal &&
                    <WarningModal
                        visible={deleteDocModal}
                        title='Delete Document?'
                        subTitle='This will permanently delete all the pages in this document.'
                        mainFuncTitle='Delete'
                        mainFuncPress={() => {
                            if (doc) {
                                dispatch(deleteDoc(doc.id))
                            }
                            navigation.goBack()
                        }}
                        cancelPress={() => setDeleteDocModal(false)}
                    />
                }
            </SafeAreaView>
        </GestureHandlerRootView>
    )
}

export default ScannedDocScreen