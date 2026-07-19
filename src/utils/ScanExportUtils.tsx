import { Platform, PermissionsAndroid } from 'react-native'
import { PERMISSIONS, RESULTS, check, request, openSettings } from 'react-native-permissions'
import { Linking } from 'react-native'
import { createPdf } from 'react-native-pdf-from-image'
import RNBlobUtil from 'react-native-blob-util'
import Share from 'react-native-share'
import Toast from 'react-native-toast-message'

export const showToast = (
    type: 'success' | 'error' | 'info',
    title: string,
    message?: string,
) => {
    Toast.show({ type, text1: title, text2: message, visibilityTime: 3000, topOffset: 56 })
}

export function timestamp(): string {
    const now = new Date()
    return now.toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    })
}


const CAMERA_PERMISSION = Platform.select({
    android: PERMISSIONS.ANDROID.CAMERA,
    ios: PERMISSIONS.IOS.CAMERA,
})!

export async function ensureCameraPermission(): Promise<boolean> {
    const status = await check(CAMERA_PERMISSION)
    switch (status) {
        case RESULTS.GRANTED:
        case RESULTS.LIMITED:
            return true
        case RESULTS.DENIED: {
            const result = await request(CAMERA_PERMISSION)
            return result === RESULTS.GRANTED || result === RESULTS.LIMITED
        }
        case RESULTS.BLOCKED:
            showToast('error', 'Camera Permission Blocked', 'Enable camera access in your device Settings.')
            setTimeout(() => { openSettings().catch(() => Linking.openSettings()) }, 1800)
            return false
        default:
            showToast('error', 'Camera Unavailable', 'This device does not support camera scanning.')
            return false
    }
}

export async function ensureStoragePermission(): Promise<boolean> {
    if (Platform.OS !== 'android') return true
    if (Number(Platform.Version) >= 29) return true
    const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
            title: 'Storage Permission',
            message: 'ScanX needs storage access to save files to your device.',
            buttonPositive: 'Allow',
            buttonNegative: 'Deny',
        },
    )
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        showToast('error', 'Permission Denied', 'Storage permission is required to save files.')
        return false
    }
    return true
}

export function getScanXDir(): string {
    const base = Platform.OS === 'android'
        ? RNBlobUtil.fs.dirs.DownloadDir
        : RNBlobUtil.fs.dirs.DocumentDir
    return `${base}/ScanX`
}

export async function ensureDir(dir: string): Promise<void> {
    const exists = await RNBlobUtil.fs.isDir(dir)
    if (!exists) await RNBlobUtil.fs.mkdir(dir)
}

export function toBarePath(uri: string | undefined | null): string {
    if (!uri || typeof uri !== 'string') throw new Error(`Invalid image URI: ${uri}`)
    return uri.replace(/^file:\/\//, '')
}


export async function buildPdf(imageUris: string[], pdfName: string): Promise<string> {
    if (!imageUris?.length) throw new Error('No images to convert.')
    const imagePaths = imageUris.map(toBarePath)
    const dir = getScanXDir()
    await ensureDir(dir)

    const { filePath: tempPath } = await createPdf({ imagePaths, name: pdfName, paperSize: 'A4' })
    if (!tempPath) throw new Error('PDF creation failed: no output path returned.')

    const finalPath = `${dir}/${pdfName}.pdf`
    const tempExists = await RNBlobUtil.fs.exists(tempPath)
    if (!tempExists) throw new Error('Generated PDF file does not exist.')

    const finalExists = await RNBlobUtil.fs.exists(finalPath)
    if (finalExists) await RNBlobUtil.fs.unlink(finalPath)
    await RNBlobUtil.fs.cp(tempPath, finalPath)

    const savedOk = await RNBlobUtil.fs.exists(finalPath)
    if (!savedOk) throw new Error('Failed to save generated PDF.')
    return finalPath
}


export async function saveImagesToDisk(imageUris: string[]): Promise<string[]> {
    if (!imageUris?.length) throw new Error('No images to save.')
    const dir = getScanXDir()
    await ensureDir(dir)
    const ts = timestamp()
    const savedPaths: string[] = []
    for (let i = 0; i < imageUris.length; i++) {
        const src = toBarePath(imageUris[i])
        const ext = src.split('.').pop()?.split('?')[0] ?? 'jpg'
        const dest = `${dir}/ScanX_${ts}_page${i + 1}.${ext}`
        await RNBlobUtil.fs.cp(src, dest)
        savedPaths.push(dest)
    }
    return savedPaths
}

export type ShareActionType = 'share_pdf' | 'save_pdf' | 'save_images' | 'share_images'

export async function performSharePdf(imageUris: string[]): Promise<void> {
    if (!imageUris.length) {
        showToast('error', 'No Pages', 'Add at least one page before sharing.')
        return
    }
    const pdfName = `ScanX_${timestamp()}`
    const pdfPath = await buildPdf(imageUris, pdfName)
    const cachePath = `${RNBlobUtil.fs.dirs.CacheDir}/${pdfName}.pdf`
    const cacheExists = await RNBlobUtil.fs.exists(cachePath)
    if (cacheExists) await RNBlobUtil.fs.unlink(cachePath)
    await RNBlobUtil.fs.cp(pdfPath, cachePath)

    await Share.open({
        title: 'Share PDF',
        url: `file://${cachePath}`,
        type: 'application/pdf',
        filename: `${pdfName}.pdf`,
        showAppsToView: true,
        failOnCancel: false,
    })
}

export async function performSavePdf(imageUris: string[], pdfName: string): Promise<void> {
    const hasStorage = await ensureStoragePermission()
    if (!hasStorage) return

    const pdfPath = await buildPdf(imageUris, pdfName)

    if (Platform.OS === 'android') {
        await RNBlobUtil.MediaCollection.copyToMediaStore(
            { name: `${pdfName}.pdf`, parentFolder: 'ScanX', mimeType: 'application/pdf' },
            'Download',
            pdfPath,
        ).catch(() => { })
    }
    showToast('success', 'PDF Saved', `"${pdfName}.pdf" saved to Downloads/ScanX/`)
}

export async function performSaveImages(imageUris: string[]): Promise<void> {
    const hasStorage = await ensureStoragePermission()
    if (!hasStorage) return

    const savedPaths = await saveImagesToDisk(imageUris)

    if (Platform.OS === 'android') {
        await Promise.allSettled(
            savedPaths.map(p =>
                RNBlobUtil.MediaCollection.copyToMediaStore(
                    { name: p.split('/').pop()!, parentFolder: 'ScanX', mimeType: 'image/jpeg' },
                    'Download',
                    p,
                ),
            ),
        )
    }
    showToast(
        'success',
        'Images Saved',
        `${savedPaths.length} image${savedPaths.length !== 1 ? 's' : ''} saved to Downloads/ScanX/`,
    )
}

export async function performShareImages(imageUris: string[]): Promise<void> {
    if (!imageUris.length) {
        showToast('error', 'No Pages', 'Add at least one page before sharing.')
        return
    }
    const urls = imageUris.map(uri => uri.startsWith('file://') ? uri : `file://${uri}`)
    await Share.open({ title: 'Share Images', type: 'image/*', urls, failOnCancel: false })
}