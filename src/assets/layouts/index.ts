import layoutsConfigData from './config.json';
import type {Language} from '../../type/Interface.ts';
import type {AppTheme} from '../../type/themes.ts';
import {getReadableTextColor} from '../../utils/color.ts';

export type LayoutMode = 'light' | 'dark';

interface LayoutTemplate {
    id: string;
    mode: LayoutMode;
    colors: {
        background: string;
        primary: string;
        secondary: string;
        text: string;
        textSecondary: string;
        cardBackground: string;
        cardBorder: string;
        error: string;
    };
    components?: {
        header?: { backgroundColor?: string };
        footer?: { backgroundColor?: string };
    };
}

export interface LayoutConfigItem {
    id: string;
    name: string;
    author: string;
    file: string;
    preview: string;
    supportsLightAndDarkModes: boolean;
    supportsLightAndDarkModesReference?: string;
    mode: LayoutMode;
}

interface LayoutsConfig {
    hideThemeSelector: boolean;
    langDefault: Language;
    themeDefault: string;
    layouts: LayoutConfigItem[];
}

const layoutsConfig = layoutsConfigData as LayoutsConfig;
const templateModules = import.meta.glob<LayoutTemplate>('./templates/*.json', {eager: true, import: 'default'});

const sanitizeReference = (reference: string | undefined): string | null => {
    if (!reference) return null;
    return reference.replace(/-(dark|light)$/i, '').toLowerCase();
};

const getLayoutReferenceKey = (layout: LayoutConfigItem): string => {
    const fromReference = sanitizeReference(layout.supportsLightAndDarkModesReference);
    if (fromReference) return fromReference;
    return sanitizeReference(layout.id) ?? layout.id.toLowerCase();
};

export const getHideThemeSelector = (): boolean => layoutsConfig.hideThemeSelector;

export const getDefaultLanguage = (): Language => layoutsConfig.langDefault;

export const getAllLayouts = (): LayoutConfigItem[] => layoutsConfig.layouts;

export const getLayoutById = (layoutId: string): LayoutConfigItem | undefined =>
    layoutsConfig.layouts.find((layout) => layout.id === layoutId);

export const getDefaultLayout = (): LayoutConfigItem =>
    getLayoutById(layoutsConfig.themeDefault) ?? layoutsConfig.layouts[0];

export const getInitialLayoutId = (savedLayoutId: string | null): string => {
    if (savedLayoutId && getLayoutById(savedLayoutId)) {
        return savedLayoutId;
    }
    return getDefaultLayout().id;
};

export const getLayoutForModeByReference = (layoutId: string, targetMode: LayoutMode): LayoutConfigItem | undefined => {
    const currentLayout = getLayoutById(layoutId);
    if (!currentLayout) return undefined;

    const reference = getLayoutReferenceKey(currentLayout);
    return layoutsConfig.layouts.find((layout) => (
        getLayoutReferenceKey(layout) === reference && layout.mode === targetMode
    ));
};

export const getSelectableLayoutsByMode = (mode: LayoutMode): LayoutConfigItem[] => {
    const grouped = new Map<string, LayoutConfigItem[]>();

    layoutsConfig.layouts.forEach((layout) => {
        const key = getLayoutReferenceKey(layout);
        const current = grouped.get(key) ?? [];
        current.push(layout);
        grouped.set(key, current);
    });

    return Array.from(grouped.values(), (group) => group.find((layout) => layout.mode === mode) ?? group[0]);
};

export const resolveLayoutIdForModeSwitch = (layoutId: string, targetMode: LayoutMode): string => {
    const pairedLayout = getLayoutForModeByReference(layoutId, targetMode);
    if (pairedLayout) return pairedLayout.id;

    const modeMatch = getSelectableLayoutsByMode(targetMode)[0];
    return modeMatch?.id ?? getDefaultLayout().id;
};

const mapTemplateToTheme = ({colors, components}: LayoutTemplate): AppTheme => ({
    background: colors.background,
    headerBackground: components?.header?.backgroundColor ?? colors.background,
    footerBackground: components?.footer?.backgroundColor ?? colors.background,
    text: colors.text,
    primary: colors.primary,
    onPrimary: getReadableTextColor(colors.primary),
    secondary: colors.secondary,
    border: colors.cardBorder,
    scrollbar: colors.primary,
    scrollbarThumb: colors.cardBorder,
    scrollbarTrack: colors.background,
    blockquote: colors.textSecondary,
    codeBackground: colors.cardBackground,
    codeText: colors.text,
    link: colors.primary,
    error: colors.error,
    onError: getReadableTextColor(colors.error),
});

export const getThemeByLayoutId = (layoutId: string): AppTheme => {
    const layout = getLayoutById(layoutId) ?? getDefaultLayout();
    const template = templateModules[`./${layout.file}`];

    if (!template) {
        throw new Error(`Template "${layout.file}" not found for layout "${layout.id}"`);
    }

    return mapTemplateToTheme(template);
};
