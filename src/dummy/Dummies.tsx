import { IMAGES } from "../assets/images";
import { SCREENS } from "../enums";
import { COLORS } from "../enums/StyleGuide";
import { ShareActionType } from "../utils/ScanExportUtils";

export type ShareOption = {
    icon: any
    label: string
    sublabel: string
    accent: string
    action: ShareActionType
}

type ChartDataType = {
    value: number
    label: string
}

interface headerDataProps {
    id: number
    label: string
    value: string
}

type SettingItem = {
    id: number;
    title: string;
    icon: any;
    screen?: string;
    isVersion?: boolean;
    isReset?: boolean,
    isSchedule?: boolean
};

type SettingSection = {
    title: string;
    data: SettingItem[];
};


export const utilitiesData = [
    { id: 1, title: 'GPA Calculator', icon: IMAGES.CALCULATOR, screen: SCREENS.CALCULATOR_SCREEN },
    { id: 2, title: 'Scan Image', icon: IMAGES.IMAGE_SCAN, screen: SCREENS.SCAN_IMAGE_SCREEN },
    { id: 3, title: 'PDF Compressor', icon: IMAGES.COMPRESSOR, screen: SCREENS.COMPRESSOR_SCREEN },
    { id: 4, title: 'Bus Routes', icon: IMAGES.BUS_ROUTES, screen: SCREENS.BUS_ROUTES_SCREEN },
]

export const SHARE_OPTIONS: ShareOption[] = [
    { icon: IMAGES.SHARE_AS_PDF, label: 'Share as PDF', sublabel: 'Send via apps', accent: COLORS.darkBlue, action: 'share_pdf' },
    { icon: IMAGES.SAVE_AS_PDF, label: 'Save as PDF', sublabel: 'Download to device', accent: COLORS.red, action: 'save_pdf' },
    { icon: IMAGES.SAVE_AS_IMAGES, label: 'Save Images', sublabel: 'Export all pages', accent: COLORS.green, action: 'save_images' },
    { icon: IMAGES.SHARE_AS_IMAGES, label: 'Share Images', sublabel: 'Send individual pages', accent: COLORS.gold, action: 'share_images' },
]

export const dropDownData = [
    { label: 'By Marks', value: 'By Marks' },
    { label: 'By Grades', value: 'By Grades' },
]

export const PROGRAMS = {
    PhD: {
        label: 'PhD',
        departments: {
            'Agricultural Sciences': [
                'PhD Agricultural Engineering',
                'PhD Agricultural Entomology',
                'PhD Agronomy',
                'PhD Biotechnology',
            ],
            'Business & Management': ['PhD Business Administration'],
            'Engineering': [
                'PhD Chemical Engineering',
                'PhD Electrical Engineering',
                'PhD Mechanical Engineering',
            ],
            'Natural Sciences': [
                'PhD Chemistry',
                'PhD Physics',
                'PhD Environmental Science',
                'PhD Food Technology',
                'PhD Mathematics',
            ],
            'Computing & IT': ['PhD Information Technology'],
        },
    },
    MS: {
        label: 'MS / M.Phil',
        departments: {
            'Business & Management': ['MBA (2 Years)'],
            'Agricultural Sciences': [
                'MS Agricultural Engineering',
                'MS Agricultural Entomology',
                'MS Agronomy',
            ],
            'Accounting & Finance': ['MS Accounting and Finance'],
            'Natural Sciences': [
                'MS Botany',
                'MS Chemistry',
                'MS Physics',
                'MS Zoology',
                'MS Mathematics',
                'MS Food Technology',
                'MS Electronics',
            ],
            'Engineering': [
                'MS Chemical Engineering',
                'MS Civil Engineering',
                'MS Electrical Engineering',
                'MS Mechanical Engineering',
                'MS Medical Imaging Technology',
            ],
            'Computing & IT': [
                'MS Computer Science',
                'MS Information Technology',
                'MS Information Technology (Bridging)',
                'MS Internet of Things',
            ],
            'Islamic & Social Sciences': [
                'MS Islamic Studies',
                'MS Islamic Studies with IT',
                'MS Medical Science',
            ],
        },
    },
    BS: {
        label: 'BS',
        departments: {
            'Business & Management': [
                'BBA',
                'BBA (Bridging)',
                'BS Accounting and Finance',
                'BS Public Administration',
            ],
            'Agricultural Sciences': [
                'BS Agriculture',
                'BS Agronomy (Bridging)',
                'BS Biotechnology',
                'BS Botany',
                'BS Botany (Bridging)',
                'BS Zoology',
                'BS Zoology (Bridging)',
            ],
            'Computing & IT': [
                'BS Artificial Intelligence',
                'BS Computer Engineering',
                'BS Computer Science',
                'BS Computer Science (Bridging)',
                'BS Cyber Security',
                'BS Data Science',
                'BS Information Technology',
                'BS Information Technology (Bridging)',
                'BS Internet of Things',
                'BS Multimedia and Gaming',
                'BS Software Engineering',
            ],
            'Engineering': [
                'BS Civil Engineering',
                'BS Chemical Engineering',
                'BS Electrical Engineering',
                'BS Mechanical Engineering',
                'BS Photonics and Optoelectronics',
                'BS Robotics and Intelligent Systems',
                'BS Textile Design',
            ],
            'Natural Sciences': [
                'BS Applied Physics',
                'BS Biochemistry',
                'BS Chemistry',
                'BS Chemistry (Bridging)',
                'BS Environmental Science',
                'BS Mathematics',
                'BS Mathematics (Bridging)',
                'BS Microbiology',
                'BS Physics',
                'BS Physics (Bridging)',
            ],
            'Social & Human Sciences': [
                'BS Economics',
                'BS English',
                'BS International Relations',
                'BS Media and Communication',
                'BS Urdu',
            ],
            'Health & Allied Sciences': [
                'BS Aesthetics & Cosmetological Sciences',
                'BS Bioinformatics',
                'BS Biophysics and Bioinformatics',
                'BS Clinical Psychology',
                'BS Food Science and Technology',
                'BS Forensic Science',
                'BS Human Nutrition and Dietetics',
                'BS Medical Imaging Technology',
                'BS Medical Laboratory Technology',
                'BS Optometry',
                'BS Orthotics & Prosthetics',
                'BS Physical Education & Sports Sciences',
                'Doctor of Physical Therapy (DPT)',
                'LLB',
                'B.ED 4 Years',
            ],
        },
    },
}

export const headerData: headerDataProps[] = [
    {
        id: 1,
        label: 'Output limit',
        value: '≤ 2.0 MB'
    },
    {
        id: 2,
        label: 'Page size',
        value: 'A4'
    },
    {
        id: 3,
        label: 'Rounds',
        value: 'Auto'
    }
]

export const policyData = [
    {
        section: 'Overview',
        badge: 'Summary',
        title: 'What This App Is',
        tag: 'Info',
        points: [
            'This app is a student utility toolkit offering a SGPA/CGPA calculator with progress graphs, a document scanner and a PDF compressor.',
            'It is designed to work entirely on your device, without requiring an account, login, or personal profile.',
            'The app displays advertisements through Google AdMob to keep these tools free to use.',
        ],
    },

    {
        section: 'Data We Collect',
        badge: 'Minimal',
        title: 'No Personal Data Collected By Us',
        tag: 'Step 1',
        points: [
            'We do not collect your name, email, phone number or any account information because no account is ever created.',
            'We do not track your location, contacts or browsing activity.',
            'We do not run our own analytics or tracking — any data collection comes solely from the AdMob SDK described below.',
        ],
    },

    {
        section: 'Advertising',
        badge: 'Google AdMob',
        title: 'Ads Shown In This App',
        tag: 'Third Party',
        points: [
            'This app uses Google AdMob to display ads. AdMob may collect device identifiers, IP address, device information and approximate location.',
            'AdMob may use this information to personalize ads according to Google policies.',
            'You can opt out of personalized ads through Android ad settings.',
            'We do not control AdMob data collection.',
        ],
    },

    {
        section: 'GPA Calculator',
        badge: 'On-Device',
        title: 'Grades & Progress Data',
        tag: 'Local',
        points: [
            'Subjects, grades, marks, credits, and saved semesters are stored only on your device.',
            'This data is never uploaded or shared.',
            'Clearing app storage or uninstalling removes this data permanently.',
        ],
    },

    {
        section: 'Document Scanner',
        badge: 'Camera Access',
        title: 'Scanned Assignments',
        tag: 'Local',
        points: [
            'Camera access is requested only for scanning documents.',
            'Scanned files are processed and stored on your device.',
            'We never access or upload your scanned documents.',
        ],
    },

    {
        section: 'PDF Compressor',
        badge: 'File Access',
        title: 'Compressed Documents',
        tag: 'Local',
        points: [
            'File access is used only to select PDFs and save compressed output.',
            'Compression happens locally on your device.',
            'Your PDF files are never uploaded or inspected.',
        ],
    },

    {
        section: 'Permissions',
        badge: 'Why We Ask',
        title: 'Permissions We Request',
        tag: 'Minimal',
        points: [
            'Camera — to scan assignments and documents.',
            'Storage / Media — to open and save files.',
            'Network — required for AdMob ads.',
            'No contacts, location or microphone permissions are requested.',
        ],
    },

    {
        section: 'Third Parties',
        badge: 'Google AdMob',
        title: 'Data Sharing',
        tag: 'Info',
        points: [
            'We do not sell or share your data with third parties.',
            'Grades, scans and PDFs remain on your device.',
            'Future changes will be reflected in this policy.',
        ],
    },

    {
        section: 'Children’s Privacy',
        badge: 'Info',
        title: 'Use by Students',
        tag: 'Info',
        points: [
            'This app is intended for university students and is not directed at children under 13.',
            'We do not knowingly collect children’s personal information.',
        ],
    },
]

export const sections: SettingSection[] = [
    {
        title: 'Academic Tools',
        data: [
            { id: 1, title: 'Buses schedule', icon: IMAGES.BUS_SCHEDULE, isSchedule: true },
            { id: 2, title: 'Programs offered', icon: IMAGES.COURSES, screen: SCREENS.COURSES_OFFERED_SCREEN },
            { id: 3, title: 'GPA calculation formulas', icon: IMAGES.FORMULAS, screen: SCREENS.GPA_FORMULA_SCREEN },
        ]
    },
    {
        title: 'About',
        data: [
            { id: 6, title: 'Privacy policy', icon: IMAGES.PRIVACY_POLICY, screen: SCREENS.PRIVACY_POLICY_SCREEN },
            { id: 7, title: 'App version', icon: IMAGES.VERSION, isVersion: true },
            { id: 8, title: 'Reset app data', icon: IMAGES.RESET_APP, isReset: true },
        ]
    },
]