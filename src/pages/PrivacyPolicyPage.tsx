import { useI18n } from '../i18n/I18nContext';
import { getLegalDocs } from '../i18n/data/legal-i18n';
import { LegalDocument } from '../components/LegalDocument';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  const { locale } = useI18n();
  return (
    <LegalDocument
      doc={getLegalDocs(locale).privacy}
      headingId="privacy-page-heading"
      onNavigate={onNavigate}
    />
  );
}
