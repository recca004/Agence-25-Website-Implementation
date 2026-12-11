import { useI18n } from '../i18n/I18nContext';
import { getLegalDocs } from '../i18n/data/legal-i18n';
import { LegalDocument } from '../components/LegalDocument';

interface LegalNoticePageProps {
  onNavigate: (path: string) => void;
}

export function LegalNoticePage({ onNavigate }: LegalNoticePageProps) {
  const { locale } = useI18n();
  return (
    <LegalDocument
      doc={getLegalDocs(locale).legalNotice}
      headingId="legal-page-heading"
      onNavigate={onNavigate}
    />
  );
}
