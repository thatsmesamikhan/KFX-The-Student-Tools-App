import RNBlobUtil from 'react-native-blob-util'
import Share from 'react-native-share'
import { showToast } from './ScanExportUtils'
import { open } from 'react-native-file-viewer-turbo'

interface SharePdfParams {
    uri: string
    docName: string
    toPlainPath: (path: string) => string
}

interface OpenPdfParams {
    uri: string
    toPlainPath: (path: string) => string
}

export const sharePdfFile = async ({
    uri,
    docName,
    toPlainPath,
}: SharePdfParams): Promise<void> => {

    const safeName = docName.replace(/[^a-zA-Z0-9._-]/g, '_')
    const fileName = safeName.endsWith('.pdf')
        ? safeName
        : `${safeName}.pdf`

    const destPath =
        `${RNBlobUtil.fs.dirs.CacheDir}/${fileName}`

    try {
        const plainPath = toPlainPath(uri)
        const exists = await RNBlobUtil.fs.exists(plainPath)

        if (!exists) {
            showToast(
                'info',
                'File Not Found',
                'The compressed file no longer exists.'
            )
            return
        }

        await RNBlobUtil.fs.cp(plainPath, destPath)
        await Share.open({
            url: `file://${destPath}`,
            type: 'application/pdf',
            filename: fileName,
            showAppsToView: true,
            failOnCancel: false,
        })

    } catch (err: any) {

        if (
            err?.message === 'User did not share' ||
            err?.dismissedAction === true ||
            err?.message?.includes('User did not share')
        ) {
            return
        }

        showToast(
            'error',
            'Share Failed',
            'Could not share the file. Please try again.'
        )

    } finally {
        try {
            await RNBlobUtil.fs.unlink(destPath)
        } catch { }
    }
}

export const openPdfFile = async ({
    uri,
    toPlainPath,
}: OpenPdfParams): Promise<void> => {

    try {
        const plainPath = toPlainPath(uri)
        const exists = await RNBlobUtil.fs.exists(plainPath)

        if (!exists) {
            showToast(
                'info',
                'File Not Found',
                'The file no longer exists.'
            )
            return
        }

        await open(plainPath)

    } catch (err) {

        showToast(
            'error',
            'Preview Failed',
            'Could not open the file. Please try again.'
        )
    }
}