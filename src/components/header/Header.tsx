import {FaLightbulb, FaRegLightbulb} from 'react-icons/fa6';
import {useNavigate} from 'react-router-dom';
import translations, {isLanguage} from '../../assets/lang/index.ts';
import {getHideThemeSelector, type LayoutConfigItem} from '../../assets/layouts/index.ts';
import {useGlobalAdvancedOptions} from '../../type/context/GlobalUIAdvancedOptions.tsx';
import type {Language} from '../../type/Interface.ts';
import Dropdown, {type DropdownOption} from '../dropdown/Dropdown.tsx';
import {ControlsContainer, HeaderContainer, Title} from './styleds/header.styles.ts';

interface HeaderProps {
    language: Language;
    onChangeLanguage: (language: Language) => void;
    selectedLayoutId: string;
    onChangeLayout: (layoutId: string) => void;
    layoutOptions: LayoutConfigItem[];
    isDarkMode: boolean;
    onToggleDarkMode: () => void;
    isFocusMode: boolean;
    onToggleFocusMode: () => void;
}

export default function Header({
                                   language,
                                   onChangeLanguage,
                                   selectedLayoutId,
                                   onChangeLayout,
                                   layoutOptions,
                                   isDarkMode,
                                   onToggleDarkMode,
                                   isFocusMode,
                                   onToggleFocusMode
                               }: Readonly<HeaderProps>) {
    const navigate = useNavigate();
    const {isAdvancedOptions, toggleAdvancedOptions} = useGlobalAdvancedOptions();
    const langData = translations[language];

    const languageItems: DropdownOption[] = Object.entries(langData.menu)
        .map(([code, label]) => ({
            id: code,
            label,
            onSelect: () => {
                if (isLanguage(code)) onChangeLanguage(code);
            }
        }));

    const layoutItems: DropdownOption[] = layoutOptions.map(({id, name}) => ({
        id,
        label: name,
        onSelect: () => onChangeLayout(id)
    }));

    const optionItems: DropdownOption[] = [
        {
            id: 'mode',
            label: isDarkMode ? <FaRegLightbulb/> : <FaLightbulb/>,
            ariaLabel: isDarkMode ? langData.textLightMode : langData.textDarkMode,
            keepOpen: true,
            onSelect: onToggleDarkMode
        },
        {
            id: 'focus',
            label: isFocusMode ? langData.textShowTools : langData.textFocusMode,
            onSelect: onToggleFocusMode
        },
        {
            id: 'advanced',
            label: isAdvancedOptions ? langData.textNormalOptions : langData.textAdvancedOptions,
            keepOpen: true,
            onSelect: toggleAdvancedOptions
        },
        {
            id: 'back',
            label: langData.textBack,
            onSelect: () => void navigate('/')
        }
    ];

    return (
        <HeaderContainer>
            <Title>Markdown Editor Pro</Title>
            <nav>
                <ControlsContainer>
                    <Dropdown
                        title={langData.textLanguage}
                        closeLabel={langData.textClose}
                        label={langData.menu[language]}
                        options={languageItems}
                        selectedId={language}
                    />
                    {!getHideThemeSelector() && (
                        <Dropdown
                            title={langData.textTheme}
                            closeLabel={langData.textClose}
                            label={layoutOptions.find(({id}) => id === selectedLayoutId)?.name ?? selectedLayoutId}
                            options={layoutItems}
                            selectedId={selectedLayoutId}
                        />
                    )}
                    <Dropdown
                        title={langData.textOptions}
                        closeLabel={langData.textClose}
                        label={langData.textOptions}
                        options={optionItems}
                    />
                </ControlsContainer>
            </nav>
        </HeaderContainer>
    );
}
