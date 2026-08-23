'use client';

import { useState, useRef, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { explainCharacter } from '@/actions/explain';
import type { ExplanationErrorType } from '@/types/ai';

interface ExplainButtonProps {
  characterId: string;
  locale: string;
}

type ExplainStatus = 'idle' | 'loading' | 'success' | 'error';

const ERROR_MESSAGE_KEYS: Record<ExplanationErrorType, string> = {
  missing_config: 'errorMissingConfig',
  auth_error: 'errorAuth',
  rate_limited: 'errorRateLimit',
  blocked: 'errorBlocked',
  empty_response: 'errorEmpty',
  server_error: 'errorServer',
};

export default function ExplainButton({ characterId, locale }: ExplainButtonProps) {
  const t = useTranslations('AI');
  const [status, setStatus] = useState<ExplainStatus>('idle');
  const [explanation, setExplanation] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<ExplanationErrorType | null>(null);
  const cacheKeyRef = useRef<string>('');

  const currentCacheKey = `${characterId}-${locale}`;

  if (cacheKeyRef.current !== currentCacheKey) {
    cacheKeyRef.current = currentCacheKey;
    if (status !== 'idle') {
      setStatus('idle');
      setExplanation(null);
      setErrorType(null);
    }
  }

  const handleExplain = useCallback(async () => {
    setStatus('loading');
    setErrorType(null);

    const result = await explainCharacter(characterId, locale);

    if (result.explanation) {
      setExplanation(result.explanation);
      setStatus('success');
    } else {
      setErrorType(result.error);
      setStatus('error');
    }
  }, [characterId, locale]);

  return (
    <div className="ai-explain-section" data-testid="ai-explain-section">
      {status === 'idle' && (
        <button
          type="button"
          className="btn ai-explain-btn"
          onClick={handleExplain}
          data-testid="ai-explain-trigger"
        >
          {t('explainButton')}
        </button>
      )}

      {status === 'loading' && (
        <div className="ai-loading" data-testid="ai-loading">
          <div className="ai-spinner" />
          <span>{t('loading')}</span>
          <button
            type="button"
            className="btn ai-explain-btn"
            disabled
            data-testid="ai-explain-trigger"
          >
            {t('explainButton')}
          </button>
        </div>
      )}

      {status === 'success' && explanation && (
        <div className="ai-result-panel" data-testid="ai-result-panel">
          <p className="ai-explanation-text" data-testid="ai-explanation-text">
            {explanation}
          </p>
          <p className="ai-disclaimer" data-testid="ai-disclaimer">
            ⚠️ {t('disclaimer')}
          </p>
          <button
            type="button"
            className="btn ai-regenerate-btn"
            onClick={handleExplain}
            data-testid="ai-regenerate-btn"
          >
            {t('regenerate')}
          </button>
        </div>
      )}

      {status === 'error' && errorType && (
        <div className="ai-error" data-testid="ai-error">
          <p className="ai-error-message">
            {t(ERROR_MESSAGE_KEYS[errorType])}
          </p>
          <button
            type="button"
            className="btn ai-retry-btn"
            onClick={handleExplain}
            data-testid="ai-retry-btn"
          >
            {t('retry')}
          </button>
        </div>
      )}
    </div>
  );
}
