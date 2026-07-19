import { FlatList, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { commonStyles } from '../../enums/StyleGuide'
import { EmptyStateCard, InputField, Label, NavBar } from '../../commons'
import { IMAGES } from '../../assets/images'
import { SVGS } from '../../assets/svgs'
import { CompressedPdfsCard, ScannedDocCard, WarningModal } from '../../components'
import { SCREENS } from '../../enums'
import useFileScreenModalView from './useFileScreenModalView'
import { styles } from './Styles'

const FilesScreen = () => {
    const {
        handleCardPress,
        getRelativeTime,
        handleDeletePress,
        isFullyEmpty,
        navigation,
        filteredCompressedDocs,
        searchQuery,
        setSearchQuery,
        docs,
        filteredDocs,
        compressedDocs,
        isProcessing,
        handleCompressedShare,
        handleCompressedPreview,
        handleCompressedDeletePress,
        handleCompressedDeleteCancel,
        handleCompressedDeleteConfirm,
        deleteCompressedTarget,
        deleteTargetId,
        handleDeleteCancel,
        handleDeleteConfirm,
    } = useFileScreenModalView();

    if (isFullyEmpty) {
        return (
            <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
                <NavBar title="Files" titleStyle={{ lineHeight: 25 }} />
                <View style={styles.emptyScreenContainer}>
                    <EmptyStateCard
                        containerStyle={{ paddingHorizontal: 16 }}
                        image={IMAGES.FILE_SCREEN_BG}
                        title="No files yet"
                        subtitle="Scan a document or compress a PDF to see it here."
                        buttonTitle="Scan Document"
                        onButtonPress={() => navigation.navigate(SCREENS.SCAN_IMAGE_SCREEN)}
                        buttonIcon={<SVGS.PLUS_CIRCLE height={20} width={20} />}
                    />
                </View>
            </SafeAreaView>
        )
    }

    return (
        <SafeAreaView edges={['top']} style={commonStyles.safeArea}>
            <NavBar title='Files' titleStyle={{ lineHeight: 25 }} />

            <FlatList
                data={filteredCompressedDocs}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={
                    <>
                        <InputField
                            label="Search Documents"
                            placeHolder="e.g. Invoice_June"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />

                        {docs.length > 0 && (
                            <>
                                <Label label="Scanned Documents" style={styles.sectionTitle} />

                                {filteredDocs.length === 0 ? (
                                    <Label label={searchQuery.trim() ? `No scanned documents match "${searchQuery}"` : 'No scanned documents yet.'} style={styles.emptyText} />
                                ) : (
                                    <FlatList
                                        data={filteredDocs}
                                        horizontal
                                        showsHorizontalScrollIndicator={false}
                                        keyExtractor={(item) => item.id}
                                        renderItem={({ item }) => (
                                            <ScannedDocCard
                                                item={item}
                                                handleCardPress={handleCardPress}
                                                handleDeletePress={handleDeletePress}
                                                getRelativeTime={getRelativeTime}
                                            />
                                        )}
                                        contentContainerStyle={styles.scannedList}
                                    />
                                )}
                            </>
                        )}

                        {compressedDocs.length > 0 && (
                            <View style={styles.compressedHeader}>
                                <Label label="Compressed PDFs" />
                                <View style={styles.pill}>
                                    <Label label={`${compressedDocs.length} Files`} style={styles.pillText} />
                                </View>
                            </View>
                        )}

                        {compressedDocs.length > 0 && filteredCompressedDocs.length === 0 && (
                            <Label label="No compressed files match your search." style={styles.emptyText} />
                        )}
                    </>
                }
                renderItem={({ item }) => (
                    <CompressedPdfsCard
                        item={item}
                        sharePress={() => !isProcessing && handleCompressedShare(item)}
                        trashPress={() => handleCompressedDeletePress(item)}
                        previewPress={() => !isProcessing && handleCompressedPreview(item)}
                    />
                )}
                contentContainerStyle={{
                    paddingHorizontal: 16,
                    paddingBottom: 100,
                }}
            />

            {deleteTargetId && (
                <WarningModal
                    visible={deleteTargetId !== null}
                    title='Delete Document?'
                    subTitle='This will permanently delete the document and all its scanned pages.'
                    cancelPress={handleDeleteCancel}
                    mainFuncTitle='Delete'
                    mainFuncPress={handleDeleteConfirm}
                />
            )}

            {deleteCompressedTarget && (
                <WarningModal
                    visible={deleteCompressedTarget !== null}
                    title='Delete Compressed PDF?'
                    subTitle='This will permanently delete the compressed file from your device.'
                    cancelPress={handleCompressedDeleteCancel}
                    mainFuncTitle='Delete'
                    mainFuncPress={handleCompressedDeleteConfirm}
                />
            )}

        </SafeAreaView>
    )
}

export default FilesScreen