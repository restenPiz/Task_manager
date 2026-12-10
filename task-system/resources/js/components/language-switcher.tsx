import { router } from '@inertiajs/react';
import { Languages } from 'lucide-react';
import { useState } from 'react';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useTranslation } from '@/lib/i18n';

export function LanguageSwitcher() {
    const { locale, t } = useTranslation();
    const [processing, setProcessing] = useState(false);
    const nextLocale = locale === 'en' ? 'pt-PT' : 'en';
    const nextLanguage = nextLocale === 'en' ? t('English') : t('Portuguese');

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    type="button"
                    tooltip={t('Switch to {language}', {
                        language: nextLanguage,
                    })}
                    aria-label={t('Switch to {language}', {
                        language: nextLanguage,
                    })}
                    disabled={processing}
                    onClick={() => {
                        router.patch(
                            '/locale',
                            { locale: nextLocale },
                            {
                                preserveScroll: true,
                                onStart: () => setProcessing(true),
                                onFinish: () => setProcessing(false),
                            },
                        );
                    }}
                >
                    <Languages />
                    <span>
                        {t('Language')}:{' '}
                        {locale === 'en' ? 'English' : 'Português'}
                    </span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
