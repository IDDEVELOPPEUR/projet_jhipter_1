import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'findLanguageFromKey',
})
export default class FindLanguageFromKeyPipe implements PipeTransform {
  private readonly languages: Record<string, { name: string; rtl?: boolean }> = {
    fr: { name: 'Français' },
    'ar-ly': { name: 'العربية', rtl: true },
    nl: { name: 'Nederlands' },
    en: { name: 'English' },
    hi: { name: 'हिंदी' },
    id: { name: 'Bahasa Indonesia' },
    ko: { name: '한국어' },
    ru: { name: 'Русский' },
    es: { name: 'Español' },
    // jhipster-needle-i18n-language-key-pipe - JHipster will add/remove languages in this object
  };

  transform(lang: string): string {
    return this.languages[lang].name;
  }

  isRTL(lang: string): boolean {
    return Boolean(this.languages[lang].rtl);
  }
}
